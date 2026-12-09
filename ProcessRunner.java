package backend.execution;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.List;
import java.util.concurrent.*;

public class ProcessRunner {
    private static final int MAX_OUTPUT_BYTES = 64 * 1024; // 64 KB limit

    public static ProcessResult run(List<String> command, Path directory, String input, long timeoutSeconds) {
        long startTime = System.currentTimeMillis();
        ProcessBuilder builder = new ProcessBuilder(command);
        if (directory != null) {
            builder.directory(directory.toFile());
        }

        Process process = null;
        ExecutorService ioExecutor = Executors.newFixedThreadPool(2);

        try {
            process = builder.start();
            long pid = getProcessPid(process);

            // Write input to stdin asynchronously
            if (input != null && !input.isEmpty()) {
                final Process p = process;
                ioExecutor.submit(() -> {
                    try (OutputStream stdin = p.getOutputStream()) {
                        stdin.write(input.getBytes(StandardCharsets.UTF_8));
                        stdin.flush();
                    } catch (IOException ignored) {
                        // Broken pipe if process exits early
                    }
                });
            } else {
                try {
                    process.getOutputStream().close();
                } catch (IOException ignored) {}
            }

            // Read stdout
            final Process proc = process;
            Future<String> stdoutFuture = ioExecutor.submit(() -> readStream(proc.getInputStream()));
            Future<String> stderrFuture = ioExecutor.submit(() -> readStream(proc.getErrorStream()));

            boolean finished = process.waitFor(timeoutSeconds, TimeUnit.SECONDS);

            if (!finished) {
                killProcessTree(proc, pid);
                long elapsed = System.currentTimeMillis() - startTime;
                return new ProcessResult(-1, "", "Execution timed out after " + timeoutSeconds + " seconds.",
                        "Execution timed out after " + timeoutSeconds + " seconds.", true, elapsed);
            }

            String stdout = "";
            String stderr = "";
            try {
                stdout = stdoutFuture.get(1, TimeUnit.SECONDS);
            } catch (Exception e) {
                stdout = "";
            }
            try {
                stderr = stderrFuture.get(1, TimeUnit.SECONDS);
            } catch (Exception e) {
                stderr = "";
            }

            int exitCode = process.exitValue();
            long elapsed = System.currentTimeMillis() - startTime;
            String combined = (stdout + (stderr.isBlank() ? "" : "\n" + stderr)).trim();

            return new ProcessResult(exitCode, stdout, stderr, combined, false, elapsed);

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            if (process != null) {
                killProcessTree(process, getProcessPid(process));
            }
            return new ProcessResult(-1, "", "Execution interrupted.", "Execution interrupted.", true,
                    System.currentTimeMillis() - startTime);
        } catch (Exception e) {
            if (process != null) {
                killProcessTree(process, getProcessPid(process));
            }
            String message = "Process execution error: " + e.getMessage();
            return new ProcessResult(-1, "", message, message, false,
                    System.currentTimeMillis() - startTime);
        } finally {
            if (process != null && process.isAlive()) {
                killProcessTree(process, getProcessPid(process));
            }
            ioExecutor.shutdownNow();
        }
    }

    private static String readStream(InputStream stream) {
        try (stream) {
            byte[] buffer = new byte[2048];
            StringBuilder sb = new StringBuilder();
            int total = 0;
            int read;
            while ((read = stream.read(buffer)) != -1) {
                int keep = Math.min(read, MAX_OUTPUT_BYTES - total);
                if (keep > 0) {
                    sb.append(new String(buffer, 0, keep, StandardCharsets.UTF_8));
                    total += keep;
                }
                if (total >= MAX_OUTPUT_BYTES) {
                    sb.append("\n[Output truncated at 64 KB limit]");
                    break;
                }
            }
            return sb.toString();
        } catch (IOException e) {
            return "";
        }
    }

    private static long getProcessPid(Process process) {
        try {
            return process.pid();
        } catch (Throwable t) {
            return -1;
        }
    }

    private static void killProcessTree(Process process, long pid) {
        try {
            process.destroyForcibly();
        } catch (Exception ignored) {}

        // On Windows, kill child process tree using taskkill
        if (pid > 0 && System.getProperty("os.name", "").toLowerCase().contains("win")) {
            try {
                new ProcessBuilder("taskkill", "/F", "/T", "/PID", String.valueOf(pid))
                        .redirectOutput(ProcessBuilder.Redirect.DISCARD)
                        .redirectError(ProcessBuilder.Redirect.DISCARD)
                        .start()
                        .waitFor(1, TimeUnit.SECONDS);
            } catch (Exception ignored) {}
        }
    }
}
