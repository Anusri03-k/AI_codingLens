package backend;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthService {
    private static final int ITERATIONS = 150_000;
    private static final int SESSION_HOURS = 12;

    private final JdbcTemplate jdbcTemplate;
    private final SecureRandom secureRandom = new SecureRandom();
    private final Map<String, Session> sessions = new ConcurrentHashMap<>();

    public AuthService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public Session register(String email, String password) {
        byte[] salt = new byte[16];
        secureRandom.nextBytes(salt);
        byte[] passwordHash = hashPassword(password, salt);

        String role = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM app_users", Long.class) == 0 ? "ADMIN" : "USER";
        jdbcTemplate.update(
                "INSERT INTO app_users (email, password_salt, password_hash, role) VALUES (?, ?, ?, ?)",
                email, salt, passwordHash, role);

        Account account = jdbcTemplate.queryForObject(
                "SELECT id, role FROM app_users WHERE email = ?",
                (rs, row) -> new Account(rs.getLong("id"), rs.getString("role")), email);
        jdbcTemplate.update("INSERT INTO login_events (user_id, email) VALUES (?, ?)", account.id(), email);
        return createSession(account.id(), email, account.role());
    }

    public Optional<Session> login(String email, String password) {
        var matches = jdbcTemplate.query(
                "SELECT id, email, password_salt, password_hash, role FROM app_users WHERE email = ?",
                (resultSet, rowNumber) -> new Credentials(
                        resultSet.getLong("id"),
                        resultSet.getString("email"),
                        resultSet.getBytes("password_salt"),
                        resultSet.getBytes("password_hash"),
                        resultSet.getString("role")),
                email);

        if (matches.isEmpty()) return Optional.empty();
        Credentials credentials = matches.getFirst();
        byte[] candidate = hashPassword(password, credentials.salt());
        if (!MessageDigest.isEqual(candidate, credentials.passwordHash())) {
            return Optional.empty();
        }
        jdbcTemplate.update("INSERT INTO login_events (user_id, email) VALUES (?, ?)",
                credentials.id(), credentials.email());
        return Optional.of(createSession(credentials.id(), credentials.email(), credentials.role()));
    }

    public Optional<Session> authenticate(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            return Optional.empty();
        }

        String token = authorizationHeader.substring(7).trim();
        Session session = sessions.get(token);
        if (session == null) return Optional.empty();
        if (session.expiresAt().isBefore(Instant.now())) {
            sessions.remove(token);
            return Optional.empty();
        }
        return Optional.of(session);
    }

    public void logout(String authorizationHeader) {
        if (authorizationHeader != null && authorizationHeader.startsWith("Bearer ")) {
            sessions.remove(authorizationHeader.substring(7).trim());
        }
    }

    private Session createSession(Long userId, String email, String role) {
        String token = Base64.getUrlEncoder().withoutPadding()
                .encodeToString(UUID.randomUUID().toString().getBytes());
        Session session = new Session(userId, email, role, token, Instant.now().plusSeconds(SESSION_HOURS * 3600L));
        sessions.put(token, session);
        return session;
    }

    private byte[] hashPassword(String password, byte[] salt) {
        PBEKeySpec spec = new PBEKeySpec(password.toCharArray(), salt, ITERATIONS, 256);
        try {
            return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
                    .generateSecret(spec).getEncoded();
        } catch (GeneralSecurityException exception) {
            throw new IllegalStateException("Password hashing is unavailable.", exception);
        } finally {
            spec.clearPassword();
        }
    }

    private record Credentials(long id, String email, byte[] salt, byte[] passwordHash, String role) { }
    private record Account(long id, String role) { }

    public record Session(long userId, String email, String role, String token, Instant expiresAt) {
        public boolean isAdmin() { return "ADMIN".equals(role); }
    }
}
