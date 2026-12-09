package backend.execution;

import backend.model.Language;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Component
public class JavaScriptRunner implements LanguageRunner {
    private static final long COMPILE_TIMEOUT = 5;

    @Override
    public Language getLanguage() {
        return Language.JAVASCRIPT;
    }

    @Override
    public boolean isAvailable() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("node", "-v"), null, null, 3);
            return res.getExitCode() == 0;
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public String getToolchainInfo() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("node", "-v"), null, null, 3);
            return "Node.js " + res.getOutput().trim();
        } catch (Exception e) {
            return "Node.js runtime not available";
        }
    }

    @Override
    public ProcessResult compile(Path workDir, String code) {
        try {
            Path file = workDir.resolve("solution.js");
            Files.writeString(file, code, StandardCharsets.UTF_8);

            // node --check parses and verifies JavaScript syntax without execution
            return ProcessRunner.run(
                    List.of("node", "--check", "solution.js"),
                    workDir,
                    null,
                    COMPILE_TIMEOUT
            );
        } catch (IOException e) {
            return new ProcessResult(-1, "", e.getMessage(), "File write error: " + e.getMessage(), false, 0);
        }
    }

    @Override
    public ProcessResult execute(Path workDir, String code, String input, long timeoutSeconds) {
        return ProcessRunner.run(
                List.of("node", "solution.js"),
                workDir,
                input,
                timeoutSeconds
        );
    }
}
