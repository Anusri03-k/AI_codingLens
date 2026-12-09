package backend.execution;

import java.math.BigDecimal;
import java.util.*;

public class OutputMatcher {

    public static String normalize(String value) {
        if (value == null) return "";
        return value.replaceAll("[\\[\\],]", " ")
                .trim()
                .replaceAll("\\s+", " ");
    }

    public static boolean matches(String actual, String expected, String title, String input) {
        String normActual = normalize(actual);
        String normExpected = normalize(expected);

        if (normActual.equals(normExpected)) {
            return true;
        }

        String lowerTitle = (title == null ? "" : title).toLowerCase(Locale.ROOT);

        // Two Sum accepts either index order if the values at those indices add up to target
        if (lowerTitle.contains("two sum") && input != null && !input.isBlank()) {
            try {
                String[] values = input.trim().split("\\s+");
                int length = Integer.parseInt(values[0]);
                int target = Integer.parseInt(values[length + 1]);
                String[] indices = normActual.split("\\s+");
                if (indices.length == 2) {
                    int first = Integer.parseInt(indices[0]);
                    int second = Integer.parseInt(indices[1]);
                    int[] numbers = new int[length];
                    for (int i = 0; i < length; i++) {
                        numbers[i] = Integer.parseInt(values[i + 1]);
                    }
                    if (first >= 0 && first < length && second >= 0 && second < length
                            && first != second && numbers[first] + numbers[second] == target) {
                        return true;
                    }
                }
            } catch (RuntimeException ignored) {}
        }

        // Three sum canonical unordered triples
        if (lowerTitle.contains("three sum") && sameUnorderedGroups(normActual, normExpected, 3)) {
            return true;
        }

        // Parentheses combinations in any order
        if (lowerTitle.contains("generate parentheses") && sameUnorderedGroups(normActual, normExpected, 1)) {
            return true;
        }

        // Longest palindromic substring: any valid palindrome of matching maximum length
        if (lowerTitle.contains("longest palindromic substring")) {
            String candidate = normActual.replace(" ", "");
            String expectedSub = normExpected.replace(" ", "");
            if (candidate.length() == expectedSub.length() && isPalindrome(candidate)) {
                return true;
            }
        }

        // Floating point comparison
        try {
            return new BigDecimal(normActual).compareTo(new BigDecimal(normExpected)) == 0;
        } catch (NumberFormatException ignored) {
            return false;
        }
    }

    private static boolean sameUnorderedGroups(String actual, String expected, int groupSize) {
        String[] actualValues = actual.isBlank() ? new String[0] : actual.split("\\s+");
        String[] expectedValues = expected.isBlank() ? new String[0] : expected.split("\\s+");
        if (actualValues.length != expectedValues.length || actualValues.length % groupSize != 0) {
            return false;
        }
        List<String> actualGroups = canonicalGroups(actualValues, groupSize);
        List<String> expectedGroups = canonicalGroups(expectedValues, groupSize);
        Collections.sort(actualGroups);
        Collections.sort(expectedGroups);
        return actualGroups.equals(expectedGroups);
    }

    private static List<String> canonicalGroups(String[] values, int groupSize) {
        List<String> groups = new ArrayList<>();
        for (int i = 0; i < values.length; i += groupSize) {
            String[] group = Arrays.copyOfRange(values, i, i + groupSize);
            Arrays.sort(group);
            groups.add(String.join(" ", group));
        }
        return groups;
    }

    private static boolean isPalindrome(String value) {
        if (value.isEmpty()) return true;
        int left = 0;
        int right = value.length() - 1;
        while (left < right) {
            if (value.charAt(left++) != value.charAt(right--)) return false;
        }
        return true;
    }
}
