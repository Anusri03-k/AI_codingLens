package backend.model;

import java.util.Locale;

public enum Language {
    JAVA("java", "Java", "java", ".java", true),
    PYTHON("python", "Python", "python", ".py", false),
    JAVASCRIPT("javascript", "JavaScript", "javascript", ".js", false),
    C("c", "C", "c", ".c", true),
    CPP("cpp", "C++", "cpp", ".cpp", true);

    private final String id;
    private final String displayName;
    private final String monacoLanguage;
    private final String fileExtension;
    private final boolean compiled;

    Language(String id, String displayName, String monacoLanguage, String fileExtension, boolean compiled) {
        this.id = id;
        this.displayName = displayName;
        this.monacoLanguage = monacoLanguage;
        this.fileExtension = fileExtension;
        this.compiled = compiled;
    }

    public String getId() {
        return id;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getMonacoLanguage() {
        return monacoLanguage;
    }

    public String getFileExtension() {
        return fileExtension;
    }

    public boolean isCompiled() {
        return compiled;
    }

    public static Language from(String name) {
        if (name == null || name.isBlank()) {
            return JAVA;
        }
        String clean = name.trim().toLowerCase(Locale.ROOT);
        return switch (clean) {
            case "python", "py", "python3" -> PYTHON;
            case "javascript", "js", "node", "nodejs" -> JAVASCRIPT;
            case "c" -> C;
            case "cpp", "c++", "cplusplus" -> CPP;
            default -> JAVA;
        };
    }

    public String getDefaultStarter(String title) {
        String problemTitle = (title != null && !title.isBlank()) ? title : "Coding Problem";
        return switch (this) {
            case JAVA -> """
                import java.util.*;

                public class Main {
                    public static void main(String[] args) {
                        Scanner sc = new Scanner(System.in);

                        // Problem: %s
                        // Write your solution here

                        sc.close();
                    }
                }
                """.formatted(problemTitle).stripIndent();
            case PYTHON -> """
                import sys

                # Problem: %s
                def main():
                    input_data = sys.stdin.read().split()
                    if not input_data:
                        return

                    # Write your solution here
                    pass

                if __name__ == '__main__':
                    main()
                """.formatted(problemTitle).stripIndent();
            case JAVASCRIPT -> """
                const fs = require('fs');

                // Problem: %s
                function main() {
                    const input = fs.readFileSync(0, 'utf-8').trim();
                    if (!input) return;
                    const tokens = input.split(/\\s+/);

                    // Write your solution here
                }

                main();
                """.formatted(problemTitle).stripIndent();
            case C -> """
                #include <stdio.h>
                #include <stdlib.h>
                #include <string.h>

                // Problem: %s
                int main() {
                    // Write your solution here

                    return 0;
                }
                """.formatted(problemTitle).stripIndent();
            case CPP -> """
                #include <iostream>
                #include <vector>
                #include <string>
                #include <algorithm>

                using namespace std;

                // Problem: %s
                int main() {
                    // Write your solution here

                    return 0;
                }
                """.formatted(problemTitle).stripIndent();
        };
    }
}
