package backend.model;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Represents a structured educational coding mistake explanation.
 * Satisfies all 9 requirements of the CodeLens AI error explanation model.
 */
public record Mistake(
        String title,
        String category,
        String location,
        String whatWentWrong,
        String whyItHappened,
        String impact,
        String learningHint,
        String howToInvestigate,
        String confidence
) {
    public Mistake {
        if (title == null || title.isBlank()) title = "Identified Issue";
        if (category == null || category.isBlank()) category = "Logical Error";
        if (location == null) location = "";
        if (whatWentWrong == null) whatWentWrong = "";
        if (whyItHappened == null) whyItHappened = "";
        if (impact == null) impact = "";
        if (learningHint == null) learningHint = "";
        if (howToInvestigate == null) howToInvestigate = "";
        if (confidence == null || confidence.isBlank()) confidence = "Likely cause";
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("title", title);
        map.put("category", category);
        map.put("location", location);
        map.put("whatWentWrong", whatWentWrong);
        map.put("whyItHappened", whyItHappened);
        map.put("impact", impact);
        map.put("learningHint", learningHint);
        map.put("howToInvestigate", howToInvestigate);
        map.put("confidence", confidence);

        // Backward compatibility keys for existing frontend
        map.put("message", whatWentWrong);
        map.put("type", category.toLowerCase().contains("syntax") ? "syntax" : "logic");
        map.put("mistake", title);
        map.put("why", whyItHappened);
        return map;
    }
}
