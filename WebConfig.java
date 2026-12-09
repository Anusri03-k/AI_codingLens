package backend;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    private final AuthInterceptor authInterceptor;

    public WebConfig(AuthInterceptor authInterceptor) {
        this.authInterceptor = authInterceptor;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // Protect user-specific progress attempts and admin dashboards
        // Code execution and analysis remain publicly usable by students
        registry.addInterceptor(authInterceptor)
                .addPathPatterns("/api/attempts", "/api/attempts/**", "/api/admin/**");
    }
}
