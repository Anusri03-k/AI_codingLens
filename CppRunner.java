package backend.execution;

import backend.model.Language;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Component
public class CppRunner implements LanguageRunner {
    private static final long COMPILE_TIMEOUT = 8;

    @Override
    public Language getLanguage() {
        return Language.CPP;
    }

    @Override
    public boolean isAvailable() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("g++", "--version"), null, null, 3);
            return res.getExitCode() == 0;
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public String getToolchainInfo() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("g++", "--version"), null, null, 3);
            String firstLine = res.getOutput().split("\\R")[0];
            return firstLine.trim();
        } catch (Exception e) {
            return "G++ C++ compiler not available";
        }
    }

    @Override
    public ProcessResult compile(Path workDir, String code) {
        try {
            Path file = workDir.resolve("solution.cpp");
            Files.writeString(file, code, StandardCharsets.UTF_8);

            return ProcessRunner.run(
                    List.of("g++", "-O2", "-Wall", "solution.cpp", "-o", "solution.exe"),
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
        String exePath = workDir.resolve("solution.exe").toAbsolutePath().toString();
        return ProcessRunner.run(
                List.of(exePath),
                workDir,
                input,
                timeoutSeconds
        );
    }
}
