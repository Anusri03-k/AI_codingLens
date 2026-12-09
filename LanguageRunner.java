package backend.execution;

import backend.model.Language;
import java.nio.file.Path;

public interface LanguageRunner {
    Language getLanguage();

    boolean isAvailable();

    String getToolchainInfo();

    ProcessResult compile(Path workDir, String code);

    ProcessResult execute(Path workDir, String code, String input, long timeoutSeconds);
}
