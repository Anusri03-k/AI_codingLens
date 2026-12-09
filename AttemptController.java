package backend;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.servlet.http.HttpServletRequest;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attempts")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175"
})
public class AttemptController {

    private final JdbcTemplate jdbcTemplate;

    public AttemptController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> saveAttempt(
            @RequestBody Map<String, Object> request,
            HttpServletRequest httpRequest) {
        String code = value(request, "code");
        String title = value(request, "questionTitle");
        String topic = value(request, "questionTopic");
        String language = value(request, "language");

        if (code.isBlank() || title.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of(
                    "saved", false,
                    "message", "Question title and submitted code are required."));
        }

        String analysisValue = value(request, "analysisResult");
        String executionValue = value(request, "executionResult");
        String analysis = analysisValue.isBlank() ? "{}" : analysisValue;
        String execution = executionValue.isBlank() ? "{}" : executionValue;
        Object userIdAttr = httpRequest.getAttribute("authenticatedUserId");
        if (userIdAttr == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "saved", false,
                    "message", "Sign in to save this attempt to your learning history."));
        }
        long userId = (Long) userIdAttr;

        try {
            jdbcTemplate.update(
                    "INSERT INTO analysis_attempts "
                            + "(user_id, question_title, question_topic, language, submitted_code, analysis_result, execution_result) "
                            + "VALUES (?, ?, ?, ?, ?, ?, ?)",
                    userId,
                    title,
                    topic.isBlank() ? "Other" : topic,
                    language.isBlank() ? "java" : language,
                    code,
                    analysis,
                    execution);
        } catch (DataAccessException exception) {
            Throwable cause = exception.getMostSpecificCause();
            String detail = cause.getMessage() == null
                    ? "Unknown database error" : cause.getMessage();
            return ResponseEntity.internalServerError().body(Map.of(
                    "saved", false,
                    "message", "Database write failed: " + detail));
        }

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("saved", true);
        response.put("message", "Attempt saved to the database.");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public List<Map<String, Object>> recentAttempts(HttpServletRequest httpRequest) {
        long userId = (long) httpRequest.getAttribute("authenticatedUserId");
        return jdbcTemplate.query(
                "SELECT id, question_title, question_topic, language, submitted_code, analysis_result, execution_result, created_at "
                        + "FROM analysis_attempts WHERE user_id = ? ORDER BY id DESC LIMIT 50",
                (resultSet, rowNumber) -> {
                    Map<String, Object> attempt = new LinkedHashMap<>();
                    attempt.put("id", resultSet.getLong("id"));
                    attempt.put("questionTitle", resultSet.getString("question_title"));
                    attempt.put("questionTopic", resultSet.getString("question_topic"));
                    attempt.put("language", resultSet.getString("language"));
                    attempt.put("code", resultSet.getString("submitted_code"));
                    attempt.put("analysisResult", resultSet.getString("analysis_result"));
                    attempt.put("executionResult", resultSet.getString("execution_result"));
                    attempt.put("createdAt", resultSet.getTimestamp("created_at").toInstant());
                    return attempt;
                }, userId);
    }

    private String value(Map<String, Object> request, String key) {
        Object value = request.get(key);
        return value == null ? "" : value.toString();
    }
}
