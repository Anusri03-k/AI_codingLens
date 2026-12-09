package backend;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {
        "http://localhost:5173", "http://localhost:5174", "http://localhost:5175"
})
public class AdminController {
    private final JdbcTemplate jdbcTemplate;

    public AdminController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/users")
    public List<Map<String, Object>> users(HttpServletRequest request) {
        requireAdmin(request);
        return jdbcTemplate.query(
                "SELECT id, email, role, created_at FROM app_users ORDER BY id",
                (rs, row) -> {
                    Map<String, Object> user = new LinkedHashMap<>();
                    user.put("id", rs.getLong("id"));
                    user.put("email", rs.getString("email"));
                    user.put("role", rs.getString("role"));
                    user.put("createdAt", rs.getTimestamp("created_at").toInstant());
                    return user;
                });
    }

    @GetMapping("/logins")
    public List<Map<String, Object>> logins(HttpServletRequest request) {
        requireAdmin(request);
        return jdbcTemplate.query(
                "SELECT email, logged_in_at FROM login_events ORDER BY id DESC LIMIT 100",
                (rs, row) -> Map.<String, Object>of(
                        "email", rs.getString("email"),
                        "loggedInAt", rs.getTimestamp("logged_in_at").toInstant()));
    }

    private void requireAdmin(HttpServletRequest request) {
        if (!"ADMIN".equals(request.getAttribute("authenticatedUserRole"))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin access is required.");
        }
    }
}
