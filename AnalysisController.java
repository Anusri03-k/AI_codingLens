package backend;

import backend.analysis.MistakeAnalysisService;
import backend.analysis.MistakeAnalysisService.AnalysisReport;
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
public class AnalysisController {

    private final MistakeAnalysisService mistakeAnalysisService;

    public AnalysisController(MistakeAnalysisService mistakeAnalysisService) {
        this.mistakeAnalysisService = mistakeAnalysisService;
    }

    @PostMapping("/analyze")
    public Map<String, Object> analyze(@RequestBody Map<String, Object> request) {
        String code = getString(request, "code");
        String langStr = getString(request, "language");
        Language language = Language.from(langStr);
        String questionTitle = firstNonEmpty(request, "questionTitle", "title", "problemTitle", "question");
        String questionDescription = getString(request, "questionDescription");
        String compilerOrRuntimeError = getString(request, "compilerOrRuntimeError");

        if (code.isBlank()) {
            Map<String, Object> res = new LinkedHashMap<>();
            res.put("status", "warning");
            res.put("language", language.getId());
            res.put("message", "Write or paste your " + language.getDisplayName() + " code before analyzing.");
            res.put("issueCount", 0);
            res.put("issues", List.of());
            res.put("mistakes", List.of());
            res.put("learningHint", "Start by writing the main function or structure to solve the problem.");
            return res;
        }

        AnalysisReport report = mistakeAnalysisService.analyze(
                language,
                code,
                questionTitle,
                questionDescription,
                compilerOrRuntimeError,
                null,
                "",
                ""
        );

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "success");
        response.put("language", language.getId());
        response.put("languageDisplayName", language.getDisplayName());
        response.put("message", report.mistakes().isEmpty()
                ? "Static analysis completed. No syntax or common structural errors detected."
                : "Analysis completed. Review the identified issues and learning hints.");
        response.put("issueCount", report.mistakes().size());
        response.put("issues", report.getMistakesAsMaps());
        response.put("mistakes", report.getMistakesAsMaps());
        response.put("receivedCode", code);
        response.put("learningHint", report.learningHint());
        response.put("hintSource", report.hintSource());
        response.put("passedTests", 0);
        response.put("failedTests", 0);

        return response;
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
