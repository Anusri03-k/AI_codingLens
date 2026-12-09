
package backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175"
})
public class HealthController {

    @GetMapping("/")
    public String home() {
        return "AI Coding Mistake Analyzer Backend is running!";
    }

    @GetMapping("/api/health")
    public String health() {
        return "OK";
    }
}
