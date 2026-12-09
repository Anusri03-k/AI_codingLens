package backend.execution;

import backend.model.Language;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Component
public class JavaRunner implements LanguageRunner {
    private static final long COMPILE_TIMEOUT = 8;

    @Override
    public Language getLanguage() {
        return Language.JAVA;
    }

    @Override
    public boolean isAvailable() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("javac", "-version"), null, null, 3);
            return res.getExitCode() == 0;
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public String getToolchainInfo() {
        try {
            ProcessResult res = ProcessRunner.run(List.of("javac", "-version"), null, null, 3);
            return res.getOutput().trim();
        } catch (Exception e) {
            return "Java JDK (javac) not available";
        }
    }

    @Override
    public ProcessResult compile(Path workDir, String code) {
        try {
            Path file = workDir.resolve("Main.java");
            Files.writeString(file, code, StandardCharsets.UTF_8);

            return ProcessRunner.run(
                    List.of("javac", "-encoding", "UTF-8", file.getFileName().toString()),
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
                List.of("java", "-Xmx64m", "-XX:ActiveProcessorCount=1", "-cp", ".", "Main"),
                workDir,
                input,
                timeoutSeconds
        );
    }
}
