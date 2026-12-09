package backend.execution;

import backend.model.Language;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Component
public class PythonRunner implements LanguageRunner {
    private static final long COMPILE_TIMEOUT = 5;

    @Override
    public Language getLanguage() {
        return Language.PYTHON;
    }

    @Override
    public boolean isAvailable() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("python", "--version"), null, null, 3);
            return res.getExitCode() == 0;
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public String getToolchainInfo() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("python", "--version"), null, null, 3);
            return res.getOutput().trim();
        } catch (Exception e) {
            return "Python 3 interpreter not available";
        }
    }

    @Override
    public ProcessResult compile(Path workDir, String code) {
        try {
            Path file = workDir.resolve("solution.py");
            Files.writeString(file, code, StandardCharsets.UTF_8);

            // py_compile performs ahead-of-time syntax checking without executing arbitrary code
            return ProcessRunner.run(
                    List.of("python", "-m", "py_compile", "solution.py"),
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
        // -u flag forces unbuffered binary stdout and stderr
        return ProcessRunner.run(
                List.of("python", "-u", "solution.py"),
                workDir,
                input,
                timeoutSeconds
        );
    }
}
