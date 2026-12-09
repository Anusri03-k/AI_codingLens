package backend;

import backend.analysis.MistakeAnalysisService;
import backend.analysis.MistakeAnalysisService.AnalysisReport;
import backend.execution.CatalogProblemTests;
import backend.execution.ExecutionService;
import backend.execution.ExecutionService.ExecutionResult;
import backend.execution.ExecutionService.TestCaseItem;
import backend.model.Language;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175"
})
public class CodeExecutionController {

    private final ExecutionService executionService;
    private final MistakeAnalysisService mistakeAnalysisService;

    public CodeExecutionController(ExecutionService executionService, MistakeAnalysisService mistakeAnalysisService) {
        this.executionService = executionService;
        this.mistakeAnalysisService = mistakeAnalysisService;
    }

    @GetMapping("/languages")
    public Map<String, Object> languages() {
        return executionService.getLanguagesStatus();
    }

    @PostMapping("/execute")
    public Map<String, Object> execute(@RequestBody Map<String, Object> request) {
        String code = getString(request, "code");
        String langStr = getString(request, "language");
        Language language = Language.from(langStr);

        String title = firstNonEmpty(request, "questionTitle", "title", "problemTitle", "question");
        String questionDescription = getString(request, "questionDescription");
        String input = getString(request, "input");

        if (code.isBlank()) {
            Map<String, Object> err = new LinkedHashMap<>();
            err.put("success", false);
            err.put("message", "Please enter your " + language.getDisplayName() + " code before running.");
            err.put("output", "");
            err.put("error", "Code submission is empty.");
            err.put("testCases", List.of());
            err.put("testsRun", false);
            err.put("compilationFailed", false);
            err.put("passedTests", 0);
            err.put("failedTests", 0);
            err.put("totalTests", 0);
            err.put("hint", "Write your solution in the code editor, then click Run & Analyze.");
            err.put("hintSource", "rules");
            err.put("mistakes", List.of());
            err.put("issues", List.of());
            return err;
        }

        // 1. Gather test cases: from request first, then fallback to catalog
        List<TestCaseItem> tests = parseRequestTests(request.get("testCases"));
        if (tests.isEmpty()) {
            tests = CatalogProblemTests.getTests(title);
        }

        // 2. Execute code via ExecutionService
        ExecutionResult execResult = executionService.execute(
                language, code, title, questionDescription, input, tests, 3
        );

        // 3. Perform Deep Mistake Analysis
        String compilerOrRuntimeError = execResult.isCompilationFailed() ? execResult.getError()
                : (!execResult.isSuccess() && !execResult.isTestsRun()) ? execResult.getError() : "";

        AnalysisReport analysisReport = mistakeAnalysisService.analyze(
                language,
                code,
                title,
                questionDescription,
                compilerOrRuntimeError,
                execResult.getTestCases(),
                execResult.getOutput(),
                input
        );

        // 4. Build unified response
        Map<String, Object> response = execResult.toMap();
        response.put("language", language.getId());
        response.put("languageDisplayName", language.getDisplayName());
        response.put("hint", analysisReport.learningHint());
        response.put("hintSource", analysisReport.hintSource());
        response.put("mistakes", analysisReport.getMistakesAsMaps());
        response.put("issues", analysisReport.getMistakesAsMaps()); // backward compatibility

        return response;
    }

    private List<TestCaseItem> parseRequestTests(Object rawTests) {
        if (!(rawTests instanceof List<?> list) || list.isEmpty()) return List.of();
        List<TestCaseItem> tests = new ArrayList<>();
        for (Object item : list) {
            if (!(item instanceof Map<?, ?> map)) continue;
            Object in = map.get("input");
            Object exp = map.containsKey("expectedOutput") ? map.get("expectedOutput") : map.get("expected");
            if (in != null && exp != null) {
                tests.add(new TestCaseItem(in.toString(), exp.toString()));
            }
        }
        return tests;
    }

    private String getString(Map<String, Object> request, String key) {
        Object val = request.get(key);
        return val == null ? "" : val.toString();
    }

    private String firstNonEmpty(Map<String, Object> request, String... keys) {
        for (String k : keys) {
            String v = getString(request, k).trim();
            if (!v.isEmpty()) return v;
        }
        return "";
    }
}
