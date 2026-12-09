package backend.execution;

import backend.execution.ExecutionService.TestCaseItem;
import java.util.*;

public class CatalogProblemTests {

    public static List<TestCaseItem> getTests(String rawTitle) {
        if (rawTitle == null || rawTitle.isBlank()) return List.of();
        String title = rawTitle.toLowerCase(Locale.ROOT).trim();

        if (title.contains("missing number")) {
            return List.of(
                    new TestCaseItem("5\n3 0 1 4 2\n", "5"),
                    new TestCaseItem("3\n0 1 3\n", "2"),
                    new TestCaseItem("1\n0\n", "1")
            );
        }

        if (title.contains("reverse array")) {
            return List.of(
                    new TestCaseItem("5\n1 2 3 4 5\n", "5 4 3 2 1"),
                    new TestCaseItem("4\n-2 7 0 3\n", "3 0 7 -2"),
                    new TestCaseItem("1\n42\n", "42")
            );
        }

        if (title.contains("two sum")) {
            return List.of(
                    new TestCaseItem("4\n2 7 11 15\n9\n", "0 1"),
                    new TestCaseItem("3\n3 2 4\n6\n", "1 2"),
                    new TestCaseItem("2\n3 3\n6\n", "0 1"),
                    new TestCaseItem("4\n1 4 2 3\n5\n", "0 1")
            );
        }

        if (title.contains("move zeroes")) {
            return List.of(
                    new TestCaseItem("5\n0 1 0 3 12\n", "1 3 12 0 0"),
                    new TestCaseItem("4\n0 0 1 2\n", "1 2 0 0"),
                    new TestCaseItem("3\n1 2 3\n", "1 2 3")
            );
        }

        if (title.contains("remove duplicates from sorted array")) {
            return List.of(
                    new TestCaseItem("5\n1 1 2 2 3\n", "3"),
                    new TestCaseItem("3\n1 1 1\n", "1"),
                    new TestCaseItem("1\n7\n", "1")
            );
        }

        if (title.contains("best time to buy and sell stock")) {
            return List.of(
                    new TestCaseItem("6\n7 1 5 3 6 4\n", "5"),
                    new TestCaseItem("5\n7 6 4 3 1\n", "0"),
                    new TestCaseItem("2\n1 5\n", "4")
            );
        }

        if (title.contains("maximum subarray")) {
            return List.of(
                    new TestCaseItem("9\n-2 1 -3 4 -1 2 1 -5 4\n", "6"),
                    new TestCaseItem("4\n1 2 3 4\n", "10"),
                    new TestCaseItem("3\n-5 -2 -8\n", "-2")
            );
        }

        if (title.contains("product of array except self")) {
            return List.of(
                    new TestCaseItem("4\n1 2 3 4\n", "24 12 8 6"),
                    new TestCaseItem("4\n-1 1 0 -3\n", "0 0 3 0"),
                    new TestCaseItem("2\n5 7\n", "7 5")
            );
        }

        if (title.contains("contains duplicate")) {
            return List.of(
                    new TestCaseItem("4\n1 2 3 1\n", "true"),
                    new TestCaseItem("3\n1 2 3\n", "false"),
                    new TestCaseItem("3\n0 0 1\n", "true")
            );
        }

        if (title.contains("reverse string")) {
            return List.of(
                    new TestCaseItem("hello\n", "olleh"),
                    new TestCaseItem("Java\n", "avaJ"),
                    new TestCaseItem("a\n", "a")
            );
        }

        if (title.contains("valid palindrome")) {
            return List.of(
                    new TestCaseItem("racecar\n", "true"),
                    new TestCaseItem("hello\n", "false"),
                    new TestCaseItem("A\n", "true")
            );
        }

        if (title.contains("valid anagram")) {
            return List.of(
                    new TestCaseItem("anagram nagaram\n", "true"),
                    new TestCaseItem("rat car\n", "false"),
                    new TestCaseItem("a a\n", "true")
            );
        }

        if (title.contains("first unique character")) {
            return List.of(
                    new TestCaseItem("leetcode\n", "0"),
                    new TestCaseItem("loveleetcode\n", "2"),
                    new TestCaseItem("aabb\n", "-1")
            );
        }

        if (title.equals("binary search")) {
            return List.of(
                    new TestCaseItem("6\n-1 0 3 5 9 12\n9\n", "4"),
                    new TestCaseItem("4\n1 3 5 6\n2\n", "-1"),
                    new TestCaseItem("1\n5\n5\n", "0")
            );
        }

        if (title.contains("bubble sort") || title.contains("selection sort") || title.contains("insertion sort")) {
            return List.of(
                    new TestCaseItem("5\n5 1 4 2 8\n", "1 2 4 5 8"),
                    new TestCaseItem("4\n-2 3 0 -1\n", "-2 -1 0 3"),
                    new TestCaseItem("1\n7\n", "7")
            );
        }

        if (title.contains("valid parentheses")) {
            return List.of(
                    new TestCaseItem("()[]{}\n", "true"),
                    new TestCaseItem("(]\n", "false"),
                    new TestCaseItem("([])\n", "true")
            );
        }

        if (title.contains("fibonacci number")) {
            return List.of(
                    new TestCaseItem("0\n", "0"),
                    new TestCaseItem("4\n", "3"),
                    new TestCaseItem("10\n", "55")
            );
        }

        if (title.contains("power of two")) {
            return List.of(
                    new TestCaseItem("1\n", "true"),
                    new TestCaseItem("16\n", "true"),
                    new TestCaseItem("3\n", "false")
            );
        }

        return List.of();
    }
}
