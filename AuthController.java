package backend;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Locale;
import java.util.Optional;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175"
})
public class AuthController {
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, Object> request) {
        String email = value(request, "email").toLowerCase(Locale.ROOT);
        String password = value(request, "password");
        if (!EMAIL_PATTERN.matcher(email).matches() || password.length() < 8) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", "Enter a valid email and a password with at least 8 characters."));
        }
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(sessionResponse(
                    authService.register(email, password)));
        } catch (DuplicateKeyException exception) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of(
                    "message", "An account with this email already exists."));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, Object> request) {
        String email = value(request, "email").toLowerCase(Locale.ROOT);
        String password = value(request, "password");
        Optional<AuthService.Session> session = authService.login(email, password);
        if (session.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                    "message", "Email or password is incorrect."));
        }
        return ResponseEntity.ok(sessionResponse(session.get()));
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> me(
            @RequestHeader(value = "Authorization", required = false) String authorization) {
        return authService.authenticate(authorization)
                .map(session -> ResponseEntity.ok(Map.<String, Object>of(
                        "email", session.email(), "role", session.role(), "isAdmin", session.isAdmin())))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of(
                        "message", "Please sign in again.")));
    }

    @PostMapping("/logout")
    public Map<String, Object> logout(
            @RequestHeader(value = "Authorization", required = false) String authorization) {
        authService.logout(authorization);
        return Map.of("success", true);
    }

    private Map<String, Object> sessionResponse(AuthService.Session session) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("token", session.token());
        response.put("email", session.email());
        response.put("role", session.role());
        response.put("isAdmin", session.isAdmin());
        response.put("expiresAt", session.expiresAt());
        return response;
    }

    private String value(Map<String, Object> request, String key) {
        Object value = request.get(key);
        return value == null ? "" : value.toString().trim();
    }
}
