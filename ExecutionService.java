package backend.execution;

import backend.model.Language;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.*;

@Service
public class ExecutionService {
    private final Map<Language, LanguageRunner> runners = new EnumMap<>(Language.class);

    public ExecutionService(List<LanguageRunner> runnerList) {
        for (LanguageRunner runner : runnerList) {
            runners.put(runner.getLanguage(), runner);
        }
    }

    public LanguageRunner getRunner(Language language) {
        return runners.get(language);
    }

    public Map<String, Object> getLanguagesStatus() {
        Map<String, Object> status = new LinkedHashMap<>();
        for (Language lang : Language.values()) {
            LanguageRunner runner = runners.get(lang);
            Map<String, Object> info = new LinkedHashMap<>();
            info.put("id", lang.getId());
            info.put("displayName", lang.getDisplayName());
            info.put("monacoLanguage", lang.getMonacoLanguage());
            info.put("fileExtension", lang.getFileExtension());
            info.put("compiled", lang.isCompiled());
            info.put("available", runner != null && runner.isAvailable());
            info.put("toolchain", runner != null ? runner.getToolchainInfo() : "Unavailable");
            status.put(lang.getId(), info);
        }
        return status;
    }

    public ExecutionResult execute(Language language, String code, String title, String description,
                                   String customInput, List<TestCaseItem> tests, long runTimeoutSeconds) {
        if (code == null || code.isBlank()) {
            return ExecutionResult.error("Please enter your " + language.getDisplayName() + " code before running.");
        }

        LanguageRunner runner = runners.get(language);
        if (runner == null) {
            return ExecutionResult.error("No execution runner found for " + language.getDisplayName() + ".");
        }

        if (!runner.isAvailable()) {
            return ExecutionResult.error(language.getDisplayName() + " toolchain is not available on this server. "
                    + runner.getToolchainInfo());
        }

        Path tempDir = null;
        try {
            tempDir = Files.createTempDirectory("codelens-" + language.getId() + "-");

            // Compile phase (for compiled languages or syntax checks)
            ProcessResult compileResult = runner.compile(tempDir, code);
            if (compileResult != null && (compileResult.getExitCode() != 0 || compileResult.isTimedOut())) {
                boolean timedOut = compileResult.isTimedOut();
                String errOutput = compileResult.getOutput();
                return ExecutionResult.compilationFailure(
                        timedOut ? "Compilation timed out." : "Compilation failed.",
                        errOutput
                );
            }

            // Run test cases if provided
            if (tests != null && !tests.isEmpty()) {
                List<TestCaseRunResult> results = new ArrayList<>();
                int passed = 0;
                StringBuilder combinedOutput = new StringBuilder();

                for (int i = 0; i < tests.size(); i++) {
                    TestCaseItem test = tests.get(i);
                    ProcessResult run = runner.execute(tempDir, code, test.input(), runTimeoutSeconds);

                    boolean success = !run.isTimedOut()
                            && run.getExitCode() == 0
                            && OutputMatcher.matches(run.getStdout(), test.expected(), title, test.input());

                    if (success) {
                        passed++;
                    }

                    String status = run.isTimedOut() ? "TIMEOUT"
                            : run.getExitCode() != 0 ? "RUNTIME_ERROR"
                            : success ? "PASSED" : "FAILED";

                    String actualOutput = run.isTimedOut()
                            ? "Execution timed out."
                            : (run.getExitCode() != 0 && run.getStdout().isBlank())
                            ? run.getStderr()
                            : run.getStdout();

                    results.add(new TestCaseRunResult(
                            i + 1,
                            test.input(),
                            test.expected(),
                            actualOutput,
                            success,
                            status,
                            run.getExecutionTimeMs()
                    ));

                    combinedOutput.append("Test ").append(i + 1).append(": ").append(status).append("\n")
                            .append("Expected: ").append(test.expected()).append("\n")
                            .append("Actual: ").append(actualOutput).append("\n\n");
                }

                int failed = tests.size() - passed;
                return new ExecutionResult(
                        failed == 0,
                        failed == 0 ? "All test cases passed!" : "Some test cases failed.",
                        combinedOutput.toString().trim(),
                        "",
                        false,
                        true,
                        passed,
                        failed,
                        tests.size(),
                        results
                );
            }

            // Single run against custom input
            ProcessResult singleRun = runner.execute(tempDir, code, customInput == null ? "" : customInput, runTimeoutSeconds);
            boolean success = singleRun.isSuccess();
            String output = singleRun.getStdout();
            String error = !success ? (singleRun.getStderr().isBlank() ? singleRun.getOutput() : singleRun.getStderr()) : "";

            return new ExecutionResult(
                    success,
                    singleRun.isTimedOut() ? "Execution timed out."
                            : success ? "Program executed successfully." : "Runtime error occurred.",
                    output,
                    error,
                    false,
                    false,
                    success ? 1 : 0,
                    success ? 0 : 1,
                    1,
                    List.of()
            );

        } catch (Exception e) {
            return ExecutionResult.error("Execution failed: " + e.getMessage());
        } finally {
            if (tempDir != null) {
                deleteDirectory(tempDir);
            }
        }
    }

    private void deleteDirectory(Path directory) {
        try (var paths = Files.walk(directory)) {
            paths.sorted(Comparator.reverseOrder())
                    .map(Path::toFile)
                    .forEach(File::delete);
        } catch (IOException ignored) {}
    }

    public record TestCaseItem(String input, String expected) {}

    public record TestCaseRunResult(
            int testNumber,
            String input,
            String expectedOutput,
            String actualOutput,
            boolean passed,
            String status,
            long executionTimeMs
    ) {
        public Map<String, Object> toMap() {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("testNumber", testNumber);
            map.put("input", input);
            map.put("expectedOutput", expectedOutput);
            map.put("actualOutput", actualOutput);
            map.put("passed", passed);
            map.put("status", status);
            map.put("executionTimeMs", executionTimeMs);
            return map;
        }
    }

    public static class ExecutionResult {
        private final boolean success;
        private final String message;
        private final String output;
        private final String error;
        private final boolean compilationFailed;
        private final boolean testsRun;
        private final int passedTests;
        private final int failedTests;
        private final int totalTests;
        private final List<TestCaseRunResult> testCases;

        public ExecutionResult(boolean success, String message, String output, String error,
                               boolean compilationFailed, boolean testsRun,
                               int passedTests, int failedTests, int totalTests,
                               List<TestCaseRunResult> testCases) {
            this.success = success;
            this.message = message;
            this.output = output;
            this.error = error;
            this.compilationFailed = compilationFailed;
            this.testsRun = testsRun;
            this.passedTests = passedTests;
            this.failedTests = failedTests;
            this.totalTests = totalTests;
            this.testCases = testCases != null ? testCases : List.of();
        }

        public static ExecutionResult compilationFailure(String message, String error) {
            return new ExecutionResult(false, message, "", error, true, false, 0, 0, 0, List.of());
        }

        public static ExecutionResult error(String message) {
            return new ExecutionResult(false, message, "", message, false, false, 0, 0, 0, List.of());
        }

        public boolean isSuccess() {
            return success;
        }

        public String getMessage() {
            return message;
        }

        public String getOutput() {
            return output;
        }

        public String getError() {
            return error;
        }

        public boolean isCompilationFailed() {
            return compilationFailed;
        }

        public boolean isTestsRun() {
            return testsRun;
        }

        public int getPassedTests() {
            return passedTests;
        }

        public int getFailedTests() {
            return failedTests;
        }

        public int getTotalTests() {
            return totalTests;
        }

        public List<TestCaseRunResult> getTestCases() {
            return testCases;
        }

        public Map<String, Object> toMap() {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("success", success);
            map.put("message", message);
            map.put("output", output);
            map.put("error", error);
            map.put("compilationFailed", compilationFailed);
            map.put("testsRun", testsRun);
            map.put("passedTests", passedTests);
            map.put("failedTests", failedTests);
            map.put("totalTests", totalTests);

            List<Map<String, Object>> testList = new ArrayList<>();
            for (TestCaseRunResult tr : testCases) {
                testList.add(tr.toMap());
            }
            map.put("testCases", testList);
            return map;
        }
    }
}
