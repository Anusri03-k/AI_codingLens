package backend.execution;

public class ProcessResult {
    private final int exitCode;
    private final String stdout;
    private final String stderr;
    private final String output;
    private final boolean timedOut;
    private final long executionTimeMs;

    public ProcessResult(int exitCode, String stdout, String stderr, String output, boolean timedOut, long executionTimeMs) {
        this.exitCode = exitCode;
        this.stdout = stdout == null ? "" : stdout;
        this.stderr = stderr == null ? "" : stderr;
        this.output = output == null ? "" : output;
        this.timedOut = timedOut;
        this.executionTimeMs = executionTimeMs;
    }

    public int getExitCode() {
        return exitCode;
    }

    public String getStdout() {
        return stdout;
    }

    public String getStderr() {
        return stderr;
    }

    public String getOutput() {
        return output;
    }

    public boolean isTimedOut() {
        return timedOut;
    }

    public long getExecutionTimeMs() {
        return executionTimeMs;
    }

    public boolean isSuccess() {
        return !timedOut && exitCode == 0;
    }
}
