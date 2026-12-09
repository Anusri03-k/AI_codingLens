package backend;

import backend.analysis.MistakeAnalysisService;
import backend.analysis.MistakeAnalysisService.AnalysisReport;
import backend.execution.ExecutionService;
import backend.execution.ExecutionService.ExecutionResult;
import backend.execution.ExecutionService.TestCaseItem;
import backend.execution.OutputMatcher;
import backend.model.Language;
import backend.model.Mistake;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class BackendApplicationTests {

    @Autowired
    private ExecutionService executionService;

    @Autowired
    private MistakeAnalysisService mistakeAnalysisService;

    @Autowired
    private AuthService authService;

    @Test
    void contextLoads() {
        assertNotNull(executionService);
        assertNotNull(mistakeAnalysisService);
        assertNotNull(authService);
    }

    @Test
    void testLanguagesStatus() {
        Map<String, Object> status = executionService.getLanguagesStatus();
        assertEquals(5, status.size());
        assertTrue(status.containsKey("java"));
        assertTrue(status.containsKey("python"));
        assertTrue(status.containsKey("javascript"));
        assertTrue(status.containsKey("c"));
        assertTrue(status.containsKey("cpp"));
    }

    @Test
    void testJavaExecutionAndTesting() {
        String code = """
                import java.util.Scanner;
                public class Main {
                    public static void main(String[] args) {
                        Scanner sc = new Scanner(System.in);
                        if (sc.hasNextInt()) {
                            int n = sc.nextInt();
                            System.out.println(n * 2);
                        }
                    }
                }
                """;
        List<TestCaseItem> tests = List.of(
                new TestCaseItem("5\n", "10"),
                new TestCaseItem("21\n", "42")
        );
        ExecutionResult result = executionService.execute(Language.JAVA, code, "Double Number", "", "", tests, 3);
        assertTrue(result.isSuccess(), "Java code should execute successfully");
        assertEquals(2, result.getPassedTests());
        assertEquals(0, result.getFailedTests());
    }

    @Test
    void testPythonExecutionAndTesting() {
        String code = """
                import sys
                tokens = sys.stdin.read().split()
                if tokens:
                    n = int(tokens[0])
                    print(n * 2)
                """;
        List<TestCaseItem> tests = List.of(
                new TestCaseItem("5\n", "10"),
                new TestCaseItem("21\n", "42")
        );
        ExecutionResult result = executionService.execute(Language.PYTHON, code, "Double Number", "", "", tests, 3);
        assertTrue(result.isSuccess(), "Python code should execute successfully");
        assertEquals(2, result.getPassedTests());
    }

    @Test
    void testJavaScriptExecutionAndTesting() {
        String code = """
                const fs = require('fs');
                const input = fs.readFileSync(0, 'utf-8').trim();
                if (input) {
                    const n = parseInt(input, 10);
                    console.log(n * 2);
                }
                """;
        List<TestCaseItem> tests = List.of(
                new TestCaseItem("5\n", "10"),
                new TestCaseItem("21\n", "42")
        );
        ExecutionResult result = executionService.execute(Language.JAVASCRIPT, code, "Double Number", "", "", tests, 3);
        assertTrue(result.isSuccess(), "JavaScript code should execute successfully");
        assertEquals(2, result.getPassedTests());
    }

    @Test
    void testCExecutionAndTesting() {
        String code = """
                #include <stdio.h>
                int main() {
                    int n;
                    if (scanf("%d", &n) == 1) {
                        printf("%d\\n", n * 2);
                    }
                    return 0;
                }
                """;
        List<TestCaseItem> tests = List.of(
                new TestCaseItem("5\n", "10"),
                new TestCaseItem("21\n", "42")
        );
        ExecutionResult result = executionService.execute(Language.C, code, "Double Number", "", "", tests, 3);
        assertTrue(result.isSuccess(), "C code should compile and execute");
        assertEquals(2, result.getPassedTests());
    }

    @Test
    void testCppExecutionAndTesting() {
        String code = """
                #include <iostream>
                using namespace std;
                int main() {
                    int n;
                    if (cin >> n) {
                        cout << (n * 2) << endl;
                    }
                    return 0;
                }
                """;
        List<TestCaseItem> tests = List.of(
                new TestCaseItem("5\n", "10"),
                new TestCaseItem("21\n", "42")
        );
        ExecutionResult result = executionService.execute(Language.CPP, code, "Double Number", "", "", tests, 3);
        assertTrue(result.isSuccess(), "C++ code should compile and execute");
        assertEquals(2, result.getPassedTests());
    }

    @Test
    void testCompilationErrorDetection() {
        String invalidJava = "public class Main { public static void main(String[] args) { int x = \"text\"; } }";
        ExecutionResult result = executionService.execute(Language.JAVA, invalidJava, "Test", "", "", List.of(), 3);
        assertTrue(result.isCompilationFailed(), "Invalid Java code should fail compilation");
        assertFalse(result.getError().isBlank());

        AnalysisReport report = mistakeAnalysisService.analyze(Language.JAVA, invalidJava, "Test", "", result.getError(), List.of(), "", "");
        assertFalse(report.mistakes().isEmpty(), "Mistake analyzer should detect compilation errors");
        Mistake mistake = report.mistakes().getFirst();
        assertEquals("Compilation Error", mistake.category());
        assertFalse(mistake.whatWentWrong().isBlank());
        assertFalse(mistake.learningHint().isBlank());
    }

    @Test
    void testTimeoutInfiniteLoopDetection() {
        String infiniteLoop = """
                public class Main {
                    public static void main(String[] args) {
                        while (true) {}
                    }
                }
                """;
        ExecutionResult result = executionService.execute(Language.JAVA, infiniteLoop, "Infinite Loop", "", "", List.of(new TestCaseItem("1", "1")), 2);
        assertFalse(result.isSuccess());
        assertEquals(1, result.getFailedTests());
        assertEquals("TIMEOUT", result.getTestCases().getFirst().status());

        AnalysisReport report = mistakeAnalysisService.analyze(Language.JAVA, infiniteLoop, "Infinite Loop", "", "", result.getTestCases(), "", "");
        assertFalse(report.mistakes().isEmpty());
        assertTrue(report.mistakes().stream().anyMatch(m -> m.category().equals("Performance Issue")));
    }

    @Test
    void testLogicalBubbleSortReversalAnalysis() {
        String reversedBubble = """
                public class Main {
                    public static void bubbleSort(int[] arr, int n) {
                        for (int i = 0; i < n; i++) {
                            for (int j = 0; j > n - 1 - i; j++) {
                                if (arr[j] < arr[j+1]) {
                                    int temp = arr[j];
                                    arr[j] = arr[j+1];
                                    arr[j+1] = temp;
                                }
                            }
                        }
                    }
                }
                """;
        AnalysisReport report = mistakeAnalysisService.analyze(Language.JAVA, reversedBubble, "Bubble Sort", "", "", List.of(), "", "");
        assertTrue(report.mistakes().stream().anyMatch(m -> m.title().contains("Bubble Sort Inner Loop")));
    }

    @Test
    void testOutputMatcherLogic() {
        assertTrue(OutputMatcher.matches("5 4 3 2 1", "5 4 3 2 1", "Reverse Array", ""));
        assertTrue(OutputMatcher.matches("[5, 4, 3, 2, 1]", "5 4 3 2 1", "Reverse Array", ""));
        assertTrue(OutputMatcher.matches("2.000", "2", "Square Root", ""));
        assertTrue(OutputMatcher.matches("0 1", "1 0", "Two Sum", "2\n3 3\n6"));
        assertFalse(OutputMatcher.matches("1 2", "3 4", "Test", ""));
    }

    @Test
    void testAuthServicePasswordHashingAndVerification() {
        String email = "testuser_" + System.currentTimeMillis() + "@example.com";
        String password = "StrongPassword123!";

        AuthService.Session session = authService.register(email, password);
        assertNotNull(session);
        assertEquals(email, session.email());

        Optional<AuthService.Session> loginSuccess = authService.login(email, password);
        assertTrue(loginSuccess.isPresent(), "Login with correct password should succeed");

        Optional<AuthService.Session> loginFail = authService.login(email, "WrongPassword");
        assertTrue(loginFail.isEmpty(), "Login with incorrect password must fail");
    }
}
