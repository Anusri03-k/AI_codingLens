package backend.analysis;

import backend.AiCodeReviewService;
import backend.execution.ExecutionService.TestCaseRunResult;
import backend.execution.OutputMatcher;
import backend.model.Language;
import backend.model.Mistake;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class MistakeAnalysisService {

    private final AiCodeReviewService aiCodeReviewService;

    public MistakeAnalysisService(AiCodeReviewService aiCodeReviewService) {
        this.aiCodeReviewService = aiCodeReviewService;
    }

    public AnalysisReport analyze(Language language, String code, String questionTitle, String questionDescription,
                                  String compilerOrRuntimeError, List<TestCaseRunResult> testResults,
                                  String singleRunOutput, String singleRunInput) {

        List<Mistake> mistakes = new ArrayList<>();
        String normalizedTitle = (questionTitle == null ? "" : questionTitle).toLowerCase(Locale.ROOT);

        // 1. Check for compiler or syntax error
        if (compilerOrRuntimeError != null && !compilerOrRuntimeError.isBlank()) {
            parseCompilerOrRuntimeError(language, code, compilerOrRuntimeError, mistakes);
        }

        // 2. Multi-language static & logical checks on source code
        performStaticAnalysis(language, code, normalizedTitle, mistakes);

        // 3. Test execution failure analysis
        if (testResults != null && !testResults.isEmpty()) {
            analyzeTestFailures(language, code, normalizedTitle, testResults, mistakes);
        }

        // 4. Generate overall learning hint
        String primaryHint = buildPrimaryHint(mistakes, testResults, normalizedTitle);

        // 5. Query AI if configured, otherwise rely on the comprehensive deterministic analysis
        List<Map<String, Object>> testMaps = new ArrayList<>();
        if (testResults != null) {
            for (TestCaseRunResult tr : testResults) {
                testMaps.add(tr.toMap());
            }
        }

        Optional<String> aiHint = aiCodeReviewService.explain(
                questionTitle, questionDescription, code,
                compilerOrRuntimeError, testMaps, singleRunOutput, singleRunInput
        );

        String finalHint = aiHint.orElse(primaryHint);
        String hintSource = aiHint.isPresent() ? "ai" : "rules";

        return new AnalysisReport(mistakes, finalHint, hintSource);
    }

    private void parseCompilerOrRuntimeError(Language language, String code, String error, List<Mistake> mistakes) {
        String lowerError = error.toLowerCase(Locale.ROOT);

        switch (language) {
            case JAVA -> parseJavaDiagnostics(code, error, lowerError, mistakes);
            case PYTHON -> parsePythonDiagnostics(code, error, lowerError, mistakes);
            case JAVASCRIPT -> parseJavaScriptDiagnostics(code, error, lowerError, mistakes);
            case C, CPP -> parseCAndCppDiagnostics(language, code, error, lowerError, mistakes);
        }
    }

    private void parseJavaDiagnostics(String code, String error, String lower, List<Mistake> mistakes) {
        Matcher lineMatcher = Pattern.compile("Main\\.java:(\\d+):\\s*error:\\s*(.*)").matcher(error);
        String line = "";
        String msg = "";
        if (lineMatcher.find()) {
            line = "Line " + lineMatcher.group(1);
            msg = lineMatcher.group(2).trim();
        }

        if (lower.contains("';' expected")) {
            mistakes.add(new Mistake(
                    "Missing Semicolon",
                    "Syntax Error",
                    line,
                    "A statement on or immediately before this line is missing a terminating semicolon (';').",
                    "In Java, every statement and declaration must end with a semicolon to signal the end of the command.",
                    "The Java compiler cannot determine where this statement ends, preventing compilation.",
                    "Review the end of the line indicated by the compiler and make sure it ends with a semicolon ';'.",
                    "Look at the code on " + line + " and the preceding line to confirm each statement has a terminating ';'.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("cannot find symbol")) {
            Matcher symbolMatcher = Pattern.compile("symbol:\\s*(?:method|variable|class)\\s+([^\\r\\n]+)", Pattern.CASE_INSENSITIVE).matcher(error);
            String symbol = symbolMatcher.find() ? symbolMatcher.group(1).trim() : "identifier";

            if (lower.contains("class scanner")) {
                mistakes.add(new Mistake(
                        "Missing Scanner Import",
                        "Compilation Error",
                        line,
                        "The 'Scanner' class is used but has not been imported into your Java program.",
                        "Classes outside java.lang must be explicitly imported so the compiler knows their full package location.",
                        "The compiler cannot recognize 'Scanner', preventing object creation for reading input.",
                        "Add 'import java.util.Scanner;' or 'import java.util.*;' at the very top of your file.",
                        "Inspect line 1 of your file and verify the import statement is present.",
                        "Confirmed error"
                ));
                return;
            }

            if (lower.contains("package system does not exist")) {
                mistakes.add(new Mistake(
                        "Incorrect Capitalization for System",
                        "Syntax Error",
                        line,
                        "You wrote 'system' with a lowercase 's'. Java is strictly case-sensitive.",
                        "Standard Java core library classes like 'System' and 'String' start with a capital letter.",
                        "The compiler looks for a package named 'system' instead of the built-in 'java.lang.System' class.",
                        "Replace 'system.out.println' with 'System.out.println'.",
                        "Search your code for lowercase 'system.' and capitalize the 'S'.",
                        "Confirmed error"
                ));
                return;
            }

            // Scanner method typos
            Matcher scannerMethod = Pattern.compile("\\.([a-zA-Z_$][a-zA-Z0-9_$]*)\\s*\\(").matcher(code);
            while (scannerMethod.find()) {
                String used = scannerMethod.group(1);
                String correct = switch (used.toLowerCase(Locale.ROOT)) {
                    case "nextint", "nextinteger" -> "nextInt";
                    case "nextline" -> "nextLine";
                    case "nextdouble" -> "nextDouble";
                    case "nextlong" -> "nextLong";
                    default -> "";
                };
                if (!correct.isEmpty() && !used.equals(correct)) {
                    mistakes.add(new Mistake(
                            "Scanner Method Name Capitalization Error",
                            "Compilation Error",
                            line + ": `" + used + "()`",
                            "The method name '" + used + "()' has incorrect capitalization. The correct method name is '" + correct + "()'.",
                            "Java method names follow camelCase naming conventions and are case-sensitive.",
                            "The compiler cannot resolve the method symbol on the Scanner instance.",
                            "Change `" + used + "()` to `" + correct + "()`.",
                            "Review where input is read using the Scanner object and verify the method name spelling.",
                            "Confirmed error"
                    ));
                    return;
                }
            }

            mistakes.add(new Mistake(
                    "Undefined Identifier: '" + symbol + "'",
                    "Compilation Error",
                    line,
                    "The compiler cannot find the variable, method, or class named '" + symbol + "'.",
                    "Identifiers in Java must be declared with their type before use, and their names must match spelling and case exactly.",
                    "The program cannot be compiled because the compiler does not know what '" + symbol + "' refers to.",
                    "Check for spelling mistakes, ensure the variable was declared earlier in this scope, and check if an import is needed.",
                    "Verify the declaration of '" + symbol + "' above " + line + ".",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("incompatible types")) {
            mistakes.add(new Mistake(
                    "Incompatible Data Types",
                    "Compilation Error",
                    line,
                    "A value was assigned or passed to a variable whose data type cannot hold that value.",
                    "Java is a strongly, statically typed language. You cannot implicitly assign incompatible types (e.g. String to int).",
                    "The compiler stops compilation to prevent type-mismatch crashes at runtime.",
                    "Check the expected and found types in the compiler message and use explicit parsing or correct types.",
                    "Look at " + line + " and verify the types on both sides of the '=' assignment or parameter list.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("reached end of file while parsing")) {
            mistakes.add(new Mistake(
                    "Mismatched Braces or Parentheses",
                    "Syntax Error",
                    "End of file",
                    "The file reached the end while the compiler was still expecting a closing brace '}' or parenthesis ')'.",
                    "Every opening brace '{' for a class, method, or loop must have a corresponding closing brace '}'.",
                    "Compilation fails because code blocks remain unclosed.",
                    "Check that every method and loop has a matching closing brace '}'.",
                    "Count your opening and closing braces across classes and methods.",
                    "Confirmed error"
            ));
            return;
        }

        // Generic Java compiler error
        mistakes.add(new Mistake(
                "Java Compilation Error",
                "Compilation Error",
                line.isBlank() ? "Source Code" : line,
                msg.isBlank() ? error : msg,
                "The Java compiler detected a syntax or structural violation according to the Java Language Specification.",
                "The program cannot be executed until compilation succeeds.",
                "Review the indicated line and check surrounding syntax, variable types, and statements.",
                "Read the compiler output carefully and trace the line number reported.",
                "Confirmed error"
        ));
    }

    private void parsePythonDiagnostics(String code, String error, String lower, List<Mistake> mistakes) {
        Matcher lineMatcher = Pattern.compile("File \".*?\", line (\\d+)(?:,\\s*in\\s*.*)?\\R(?:\\s*(.*)\\R)?\\s*([A-Za-z]+Error: .*)").matcher(error);
        String line = "";
        String codeSnippet = "";
        String errorDetail = "";
        if (lineMatcher.find()) {
            line = "Line " + lineMatcher.group(1);
            codeSnippet = lineMatcher.group(2) != null ? lineMatcher.group(2).trim() : "";
            errorDetail = lineMatcher.group(3).trim();
        } else {
            Matcher simpleLine = Pattern.compile("line (\\d+)").matcher(error);
            if (simpleLine.find()) line = "Line " + simpleLine.group(1);
        }

        if (lower.contains("indentationerror")) {
            mistakes.add(new Mistake(
                    "Indentation Error",
                    "Syntax Error",
                    line + (codeSnippet.isBlank() ? "" : ": `" + codeSnippet + "`"),
                    "Python indentation is inconsistent or does not match the expected indentation level.",
                    "Unlike Java or C++, Python uses indentation (spaces or tabs) to delimit code blocks rather than braces.",
                    "Python refuses to parse or execute the script when indentation is malformed.",
                    "Ensure all statements inside a block (such as inside 'def', 'if', 'for', 'while') are indented consistently with 4 spaces.",
                    "Inspect " + line + " and align its indentation with the surrounding block.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("syntaxerror")) {
            String what = "Python syntax error detected: " + (errorDetail.isBlank() ? "Invalid syntax" : errorDetail);
            mistakes.add(new Mistake(
                    "Python Syntax Error",
                    "Syntax Error",
                    line + (codeSnippet.isBlank() ? "" : ": `" + codeSnippet + "`"),
                    what,
                    "Python could not parse this statement. Common causes include a missing colon ':' after an if/for/def, unclosed quotes, or missing parentheses.",
                    "The script fails to run at start.",
                    "Check the end of the condition or loop on " + line + ". Did you forget the trailing colon ':'?",
                    "Check the syntax on " + line + " for unclosed quotes, missing colons, or invalid operator usage.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("nameerror")) {
            mistakes.add(new Mistake(
                    "Undefined Variable (NameError)",
                    "Runtime Error",
                    line + (codeSnippet.isBlank() ? "" : ": `" + codeSnippet + "`"),
                    errorDetail.isBlank() ? "A variable or function name was used that has not been defined." : errorDetail,
                    "Python resolves variables dynamically at runtime. Using a variable before assignment raises a NameError.",
                    "The program crashes when trying to evaluate the undefined name.",
                    "Verify the variable spelling and make sure it was assigned a value before this line.",
                    "Check the spelling of variables on " + line + ".",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("indexerror")) {
            mistakes.add(new Mistake(
                    "List Index Out of Range",
                    "Runtime Error",
                    line,
                    "The program attempted to access a list element at an index that does not exist in the list.",
                    "Python list indices range from 0 to len(list) - 1. Accessing index >= len(list) raises IndexError.",
                    "The program terminates abruptly with an unhandled exception.",
                    "Check your loop bound. When iterating over indices, use 'range(len(list))' so the index never exceeds the last element.",
                    "Print len(list) before this operation or use a debugger to verify the list size.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("recursionerror")) {
            mistakes.add(new Mistake(
                    "Maximum Recursion Depth Exceeded",
                    "Runtime Error",
                    line,
                    "A recursive function called itself repeatedly without reaching a terminating base case.",
                    "Python limits recursion depth to prevent call-stack memory exhaustion.",
                    "The program crashes due to stack overflow from infinite recursion.",
                    "Ensure your recursive function has a base case that returns without calling itself, and that arguments progress toward the base case.",
                    "Check the base case condition at the beginning of your recursive function.",
                    "Confirmed error"
            ));
            return;
        }

        mistakes.add(new Mistake(
                "Python Execution Error",
                "Runtime Error",
                line.isBlank() ? "Runtime" : line,
                errorDetail.isBlank() ? error : errorDetail,
                "Python raised an unhandled exception during execution.",
                "Program terminates prematurely.",
                "Read the traceback details and verify data values and operations on the failing line.",
                "Review the traceback message and check variable values.",
                "Confirmed error"
        ));
    }

    private void parseJavaScriptDiagnostics(String code, String error, String lower, List<Mistake> mistakes) {
        Matcher lineMatcher = Pattern.compile("solution\\.js:(\\d+)").matcher(error);
        String line = lineMatcher.find() ? "Line " + lineMatcher.group(1) : "";

        if (lower.contains("syntaxerror")) {
            mistakes.add(new Mistake(
                    "JavaScript Syntax Error",
                    "Syntax Error",
                    line,
                    "JavaScript encountered an unexpected token or invalid syntax while parsing the file.",
                    "JavaScript requires valid grammar, matching braces, parentheses, and valid variable declarations.",
                    "The script cannot be executed by the Node.js runtime.",
                    "Check for missing closing braces, missing parentheses, or misspelled keywords.",
                    "Inspect " + line + " for unexpected characters or unclosed brackets.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("referenceerror")) {
            mistakes.add(new Mistake(
                    "ReferenceError: Variable Not Defined",
                    "Runtime Error",
                    line,
                    "The code referenced a variable name that has not been declared or is out of scope.",
                    "In JavaScript, accessing an undeclared variable without 'let', 'const', or 'var' causes a ReferenceError.",
                    "Execution halts immediately when the undeclared variable is accessed.",
                    "Make sure the variable is declared with 'let' or 'const' before referencing it.",
                    "Check the spelling of the variable on " + line + ".",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("typeerror")) {
            mistakes.add(new Mistake(
                    "TypeError: Invalid Operation on Type",
                    "Runtime Error",
                    line,
                    "The code attempted to call a non-function or access a property on 'undefined' or 'null'.",
                    "JavaScript values of type undefined or null have no properties. Reading properties on them throws a TypeError.",
                    "The script crashes when attempting the property lookup or function call.",
                    "Check if the object or array is null/undefined before accessing its properties.",
                    "Verify the array or object was initialized properly prior to " + line + ".",
                    "Confirmed error"
            ));
            return;
        }

        mistakes.add(new Mistake(
                "JavaScript Execution Error",
                "Runtime Error",
                line.isBlank() ? "Runtime" : line,
                error,
                "Node.js encountered a runtime failure while executing this script.",
                "Program halts without producing output.",
                "Read the error stack trace to locate the failing line and check variable types.",
                "Trace execution from the reported line.",
                "Confirmed error"
        ));
    }

    private void parseCAndCppDiagnostics(Language language, String code, String error, String lower, List<Mistake> mistakes) {
        Matcher lineMatcher = Pattern.compile("solution\\.(?:c|cpp):(\\d+):(?:\\d+:)?\\s*(?:error|warning):\\s*(.*)").matcher(error);
        String line = "";
        String msg = "";
        if (lineMatcher.find()) {
            line = "Line " + lineMatcher.group(1);
            msg = lineMatcher.group(2).trim();
        }

        if (lower.contains("undefined reference to `main'") || lower.contains("undefined reference to 'main'")) {
            mistakes.add(new Mistake(
                    "Missing 'main' Function",
                    "Compilation Error",
                    "Program Entry Point",
                    "The linker could not find the 'main' function in your " + language.getDisplayName() + " program.",
                    "Every standard C and C++ executable must have an 'int main()' function as the execution entry point.",
                    "The linker cannot build an executable file without an entry point.",
                    "Define 'int main() { ... return 0; }' in your code.",
                    "Verify your function name is spelled exactly 'main' and not 'Main' or 'solve'.",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("expected ';'") || lower.contains("expected ';' before")) {
            mistakes.add(new Mistake(
                    "Missing Semicolon in " + language.getDisplayName(),
                    "Syntax Error",
                    line,
                    "A statement on or before this line is missing a terminating semicolon ';'.",
                    "In C and C++, statements must terminate with a semicolon so the parser knows where one instruction ends and the next begins.",
                    "Compilation fails with a syntax error.",
                    "Add a semicolon ';' to the end of the statement on or before " + line + ".",
                    "Check the end of the previous line and " + line + ".",
                    "Confirmed error"
            ));
            return;
        }

        if (lower.contains("undeclared") || lower.contains("was not declared in this scope")) {
            mistakes.add(new Mistake(
                    "Undeclared Variable or Function",
                    "Compilation Error",
                    line,
                    msg.isBlank() ? "A variable or function was used before being declared." : msg,
                    "In C and C++, all identifiers must be declared with their data type before they are used in statements.",
                    "The compiler cannot generate machine code for an unknown identifier.",
                    "Check the variable spelling and ensure it is declared with a type (e.g. 'int x;', 'vector<int> arr;') before use.",
                    "Inspect the identifier used on " + line + " and verify its declaration above this line.",
                    "Confirmed error"
            ));
            return;
        }

        mistakes.add(new Mistake(
                language.getDisplayName() + " Compilation Issue",
                "Compilation Error",
                line.isBlank() ? "Source Code" : line,
                msg.isBlank() ? error : msg,
                "The C/C++ compiler detected an error according to the language standard.",
                "The program cannot be compiled into an executable binary.",
                "Review the compiler diagnostic message and examine the line specified.",
                "Check the compiler warning and error messages.",
                "Confirmed error"
        ));
    }

    private void performStaticAnalysis(Language language, String code, String title, List<Mistake> mistakes) {
        String compact = code.replaceAll("\\s+", "").toLowerCase(Locale.ROOT);

        // Check 1: Semicolon after if/while/for
        if (language == Language.JAVA || language == Language.C || language == Language.CPP || language == Language.JAVASCRIPT) {
            Matcher emptyControl = Pattern.compile("\\b(if|while|for)\\s*\\(([^)]*)\\)\\s*;").matcher(code);
            while (emptyControl.find()) {
                int line = code.substring(0, emptyControl.start()).split("\\R", -1).length;
                mistakes.add(new Mistake(
                        "Extra Semicolon After " + emptyControl.group(1),
                        "Logical Error",
                        "Line " + line + ": `" + emptyControl.group(0).trim() + "`",
                        "The '" + emptyControl.group(1) + "' control statement ends with an immediate semicolon ';'.",
                        "A semicolon immediately after the condition creates an empty body. The code block following it will execute unconditionally regardless of whether the condition was true or false.",
                        "The condition does not control the intended block of code.",
                        "Remove the semicolon ';' right after the closing parenthesis of the '" + emptyControl.group(1) + "' statement.",
                        "Trace whether the block following " + line + " should be inside braces '{ ... }' attached to the condition.",
                        "Confirmed error"
                ));
            }
        }

        // Check 2: Single assignment '=' inside 'if' condition
        Matcher assignInIf = Pattern.compile("\\bif\\s*\\(([^)]*)\\)").matcher(code);
        while (assignInIf.find()) {
            String cond = assignInIf.group(1);
            if (cond.matches(".*(?<![!=<>])=(?!=).*")) {
                int line = code.substring(0, assignInIf.start()).split("\\R", -1).length;
                // If it contains arithmetic or comparison, it's definitely an accidental assignment
                if (cond.matches(".*[+\\-*/%].*") || cond.contains("target")) {
                    mistakes.add(new Mistake(
                            "Assignment Operator '=' Used in Condition Instead of '=='",
                            "Logical Error",
                            "Line " + line + ": `if (" + cond.trim() + ")`",
                            "You used a single equals sign '=' inside the condition. Single '=' performs variable assignment, while '==' checks for equality.",
                            "In programming, '=' assigns the right operand to the left operand, whereas '==' compares values and produces a boolean result.",
                            "This causes either a compilation error (in Java) or assigns the value and evaluates truthiness (in C/C++/JavaScript), leading to wrong behavior.",
                            "Replace '=' with '==' to check if the two expressions are equal.",
                            "Verify whether you intended to compare values on " + line + ".",
                            "Confirmed error"
                    ));
                }
            }
        }

        // Check 3: String comparison with '==' in Java or C
        if (language == Language.JAVA) {
            Matcher strComp = Pattern.compile("([a-zA-Z_$][a-zA-Z0-9_$]*)\\s*==\\s*\"[^\"]*\"|\"[^\"]*\"\\s*==\\s*([a-zA-Z_$][a-zA-Z0-9_$]*)").matcher(code);
            if (strComp.find()) {
                int line = code.substring(0, strComp.start()).split("\\R", -1).length;
                mistakes.add(new Mistake(
                        "String Compared with '==' Instead of '.equals()'",
                        "Logical Error",
                        "Line " + line,
                        "In Java, strings are being compared using the '==' operator instead of '.equals()'.",
                        "'==' compares object memory references (whether two variables point to the exact same memory location), not the actual character content of the strings.",
                        "Strings with identical text may evaluate to false when compared with '=='.",
                        "Use `str.equals(\"text\")` to compare string contents in Java.",
                        "Change 'str == \"text\"' to 'str.equals(\"text\")'.",
                        "Confirmed error"
                ));
            }
        }

        // Check 4: Bubble Sort inner loop condition reversed
        if (title.contains("bubble sort")) {
            Matcher reversedBound = Pattern.compile("for\\([^;]*;([a-zA-Z_$][a-zA-Z0-9_$]*)>(?:n|[a-zA-Z_$][a-zA-Z0-9_$]*\\.length)-1-i;").matcher(compact);
            if (reversedBound.find()) {
                mistakes.add(new Mistake(
                        "Reversed Bubble Sort Inner Loop Condition",
                        "Logical Error",
                        "Bubble Sort Loop",
                        "The inner loop condition uses '>' ('" + reversedBound.group(1) + " > n - 1 - i') instead of '<'.",
                        "The loop starts with counter at 0. Since 0 is not greater than n - 1 - i for positive n, the condition is immediately false and the loop never runs any iterations.",
                        "The array is never sorted; no elements are compared or swapped.",
                        "Change '>' to '<' in your inner loop condition: `" + reversedBound.group(1) + " < n - 1 - i`.",
                        "Trace the first pass of the inner loop with a small array of 3 elements.",
                        "Confirmed error"
                ));
            }

            Matcher wrongSwap = Pattern.compile("if\\(([a-z_$][a-z0-9_$]*)\\[j]<\\1\\[j\\+1]\\)|if\\(([a-z_$][a-z0-9_$]*)\\[j\\+1]>\\2\\[j]\\)").matcher(compact);
            if (wrongSwap.find()) {
                mistakes.add(new Mistake(
                        "Inverted Bubble Sort Swap Condition",
                        "Logical Error",
                        "Inner Swap Condition",
                        "The swap condition checks if the left element is smaller than the right element (`arr[j] < arr[j+1]`).",
                        "Ascending sort requires moving larger elements towards the end. Swapping when the left element is smaller produces descending order instead of ascending order.",
                        "The array ends up sorted in descending (reverse) order, failing tests expecting ascending order.",
                        "Change the swap condition to check if the left element is strictly greater: `arr[j] > arr[j + 1]`.",
                        "Trace the comparison with two numbers [3, 1]. In ascending order, they should swap because 3 > 1.",
                        "Confirmed error"
                ));
            }
        }

        // Check 5: Selection Sort inverted comparison
        if (title.contains("selection sort") && compact.contains("arr[j]>arr[minindex]")) {
            mistakes.add(new Mistake(
                    "Selection Sort Condition Selects Maximum Instead of Minimum",
                    "Logical Error",
                    "Minimum Index Search",
                    "The comparison uses `arr[j] > arr[minIndex]` while searching for the smallest value.",
                    "Ascending selection sort repeatedly finds the minimum element by updating minIndex whenever a smaller element is seen (`arr[j] < arr[minIndex]`).",
                    "Using '>' selects the largest remaining element instead of the smallest, resulting in descending order.",
                    "Change `arr[j] > arr[minIndex]` to `arr[j] < arr[minIndex]`.",
                    "Verify whether minIndex should point to the smallest or largest remaining value.",
                    "Confirmed error"
            ));
        }

        // Check 6: Two Sum keeps searching after printing
        if (title.contains("two sum") && (compact.contains("system.out.print") || compact.contains("printf") || compact.contains("cout<<"))) {
            if (!compact.contains("return") && !compact.contains("break")) {
                mistakes.add(new Mistake(
                        "Search Continues After Finding Solution",
                        "Logical Error",
                        "Matching Block",
                        "When a matching pair summing to target is found and printed, the loops continue running.",
                        "If the array contains multiple pairs that sum to the target, continuing the search causes extra indices to be printed.",
                        "The output will contain extra numbers, causing test case mismatches.",
                        "Add a 'return;' or 'break;' immediately after printing the first matching pair to terminate the search.",
                        "Test your program with an array like [2, 2, 2, 2] and target 4. Does it print only one pair or multiple?",
                        "Likely cause"
                ));
            }
        }
    }

    private void analyzeTestFailures(Language language, String code, String title, List<TestCaseRunResult> results, List<Mistake> mistakes) {
        TestCaseRunResult firstFail = null;
        for (TestCaseRunResult tr : results) {
            if (!tr.passed()) {
                firstFail = tr;
                break;
            }
        }

        if (firstFail == null) {
            return;
        }

        String status = firstFail.status();
        String expected = OutputMatcher.normalize(firstFail.expectedOutput());
        String actual = OutputMatcher.normalize(firstFail.actualOutput());

        // A. Timeout
        if ("TIMEOUT".equals(status)) {
            mistakes.add(new Mistake(
                    "Execution Exceeded Time Limit (Infinite Loop)",
                    "Performance Issue",
                    "Loop or Recursion",
                    "Your program ran for more than the 3.0 second time limit on Test " + firstFail.testNumber() + ".",
                    "Programs time out when a loop's condition never becomes false (e.g. counter not incremented, or moving away from termination) or when the algorithm's time complexity is too high.",
                    "The execution environment forcefully terminates the program to avoid infinite resource consumption.",
                    "Examine every 'while' and 'for' loop. Verify that the loop variables make forward progress toward the exit condition on every iteration.",
                    "Trace the loop with the test input: [" + firstFail.input().replaceAll("\\s+", " ").trim() + "] to see if the loop condition can terminate.",
                    "Confirmed error"
            ));
            return;
        }

        // B. Runtime crash during test
        if ("RUNTIME_ERROR".equals(status)) {
            String lowerAct = actual.toLowerCase(Locale.ROOT);
            if (lowerAct.contains("arrayindexoutofboundsexception") || lowerAct.contains("indexerror") || lowerAct.contains("out of range")) {
                mistakes.add(new Mistake(
                        "Array Index Out of Bounds on Test " + firstFail.testNumber(),
                        "Runtime Error",
                        "Array Access",
                        "Your code attempted to read or write an array index that does not exist for the input on Test " + firstFail.testNumber() + ".",
                        "Array indices in most programming languages start at 0 and end at length - 1. Reading index 'length' or a negative index is an out-of-bounds violation.",
                        "The runtime terminates execution with an unhandled exception.",
                        "Check your loop boundary. If the loop uses 'i <= n', change it to 'i < n'. If accessing 'arr[i + 1]', stop at 'i < n - 1'.",
                        "Check array indexing when input is: [" + firstFail.input().replaceAll("\\s+", " ").trim() + "].",
                        "Confirmed error"
                ));
                return;
            }

            if (firstFail.actualOutput().contains("0xC0000005") || lowerAct.contains("segmentation fault")) {
                mistakes.add(new Mistake(
                        "Segmentation Fault (Invalid Memory Access)",
                        "Runtime Error",
                        "Memory Access",
                        "The program crashed with a Segmentation Fault (Exit code 0xC0000005).",
                        "A segmentation fault occurs in C/C++ when a program accesses memory that does not belong to it. Common causes include array indexing past allocated bounds, NULL pointer dereferences, or uninitialized pointers.",
                        "The operating system terminates the process immediately to protect memory integrity.",
                        "Check array boundaries in your loops. Ensure dynamically allocated arrays are large enough to hold all input items.",
                        "Trace pointer and array accesses using the test input: [" + firstFail.input().replaceAll("\\s+", " ").trim() + "].",
                        "Confirmed error"
                ));
                return;
            }
        }

        // C. Output Mismatch Analysis
        String[] expTokens = expected.isBlank() ? new String[0] : expected.split("\\s+");
        String[] actTokens = actual.isBlank() ? new String[0] : actual.split("\\s+");

        // Direction mismatch (ascending vs descending)
        if (expTokens.length > 1 && expTokens.length == actTokens.length && isAscending(expTokens) && isDescending(actTokens)) {
            mistakes.add(new Mistake(
                    "Output is in Descending Order Instead of Ascending",
                    "Logical Error",
                    "Sorting / Comparison Condition",
                    "Your code produced elements in descending order (largest first), but this problem requires ascending order (smallest first).",
                    "Comparison operators (< vs >) determine the sort direction. Using the wrong comparison reverses the order of the resulting array.",
                    "The program runs without crashing, but all test cases expecting ascending order fail.",
                    "Inspect the comparison condition in your sorting algorithm. Invert the comparison operator (< vs >) so smaller values come first.",
                    "Compare expected: [" + expected + "] with actual: [" + actual + "]. Notice they are exact reverses.",
                    "Confirmed error"
            ));
            return;
        }

        // Output count mismatch
        if (expTokens.length > actTokens.length && actTokens.length > 0) {
            int missing = expTokens.length - actTokens.length;
            mistakes.add(new Mistake(
                    "Missing Output Elements (Loop May Terminate Prematurely)",
                    "Failed Test Case",
                    "Output Generation / Loop Bound",
                    "Test " + firstFail.testNumber() + " expected " + expTokens.length + " values, but your program only produced " + actTokens.length + " values (missing " + missing + " item" + (missing > 1 ? "s" : "") + ").",
                    "Common cause: a loop condition stops before the last item (e.g. 'i < n - 1' instead of 'i < n'), or an edge-case condition skips outputting the final result.",
                    "The output is incomplete, causing test failure.",
                    "Check your loop exit condition. Does it process all 'n' elements from index 0 up to n - 1?",
                    "Check the last element of the input: [" + firstFail.input().replaceAll("\\s+", " ").trim() + "] and verify whether it was processed.",
                    "Likely cause"
            ));
            return;
        }

        if (actTokens.length > expTokens.length) {
            int extra = actTokens.length - expTokens.length;
            mistakes.add(new Mistake(
                    "Extra Output Generated (Loop May Run Extra Iteration)",
                    "Failed Test Case",
                    "Output Generation / Loop Bound",
                    "Test " + firstFail.testNumber() + " expected " + expTokens.length + " values, but your program produced " + actTokens.length + " values (" + extra + " extra item" + (extra > 1 ? "s" : "") + ").",
                    "Common causes: loop condition running one extra time (e.g. 'i <= n' instead of 'i < n'), printing debugging messages, or failing to break after finding a match.",
                    "The output contains unexpected extra values.",
                    "Verify your loop terminates strictly when 'i < n', and ensure no extra print statements remain in the code.",
                    "Examine the extra output: actual is [" + actual + "] compared to expected [" + expected + "].",
                    "Likely cause"
            ));
            return;
        }

        // First difference position
        int diffIndex = -1;
        for (int i = 0; i < Math.min(expTokens.length, actTokens.length); i++) {
            if (!expTokens[i].equals(actTokens[i])) {
                diffIndex = i;
                break;
            }
        }

        if (diffIndex != -1) {
            mistakes.add(new Mistake(
                    "Value Mismatch at Position " + (diffIndex + 1),
                    "Failed Test Case",
                    "Element " + (diffIndex + 1),
                    "For Test " + firstFail.testNumber() + ", expected value '" + expTokens[diffIndex] + "' at position " + (diffIndex + 1) + ", but your program produced '" + actTokens[diffIndex] + "'.",
                    "The calculation or transformation logic produced an incorrect value for this specific input.",
                    "The test case fails due to output value mismatch.",
                    "Trace your algorithm on Test " + firstFail.testNumber() + " input [" + firstFail.input().replaceAll("\\s+", " ").trim() + "]. Why does element " + (diffIndex + 1) + " become " + actTokens[diffIndex] + "?",
                    "Compare expected [" + expected + "] with actual [" + actual + "].",
                    "Confirmed error"
            ));
            return;
        }

        // General output failure
        mistakes.add(new Mistake(
                "Test " + firstFail.testNumber() + " Output Mismatch",
                "Failed Test Case",
                "Program Output",
                "For input [" + firstFail.input().replaceAll("\\s+", " ").trim() + "], expected output was [" + expected + "], but actual output was [" + actual + "].",
                "The program compiled and ran, but the output did not match the expected problem specification.",
                "The solution is logically incomplete or incorrect for this test case.",
                "Trace each step of your code with the given input on paper and verify each variable state.",
                "Review the problem requirements and compare with actual program output.",
                "Confirmed error"
        ));
    }

    private String buildPrimaryHint(List<Mistake> mistakes, List<TestCaseRunResult> results, String title) {
        if (!mistakes.isEmpty()) {
            Mistake first = mistakes.getFirst();
            return first.title() + ": " + first.learningHint();
        }

        if (results != null && !results.isEmpty()) {
            long passed = results.stream().filter(TestCaseRunResult::passed).count();
            if (passed == results.size()) {
                return "Excellent! All " + results.size() + " test cases passed. Your logic correctly solves the requirements.";
            }
        }

        return "Review the problem requirements. Start by testing with small inputs and boundary edge cases to verify the logic.";
    }

    private boolean isAscending(String[] values) {
        return isMonotonic(values, true);
    }

    private boolean isDescending(String[] values) {
        return isMonotonic(values, false);
    }

    private boolean isMonotonic(String[] values, boolean ascending) {
        if (values.length < 2) return false;
        try {
            for (int i = 1; i < values.length; i++) {
                int comp = new BigDecimal(values[i - 1]).compareTo(new BigDecimal(values[i]));
                if (ascending ? comp > 0 : comp < 0) return false;
            }
            return true;
        } catch (NumberFormatException e) {
            return false;
        }
    }

    public record AnalysisReport(
            List<Mistake> mistakes,
            String learningHint,
            String hintSource
    ) {
        public List<Map<String, Object>> getMistakesAsMaps() {
            List<Map<String, Object>> list = new ArrayList<>();
            for (Mistake m : mistakes) {
                list.add(m.toMap());
            }
            return list;
        }
    }
}
