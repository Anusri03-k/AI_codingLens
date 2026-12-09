# CodeLens AI — AI-Powered Coding Mistake Analyzer & Learning Assistant

CodeLens AI is a full-stack educational coding platform designed for college students and beginners. Rather than simply compiling code or giving away solutions, CodeLens AI executes student code against test cases, pinpoints compiler, runtime, and logical errors, and provides **structured, 9-field English mistake explanations** and learning hints that empower students to debug their code independently.

---

## 🌟 Key Features

### 1. Genuine 5-Language Execution
CodeLens AI executes solutions using authentic native toolchains installed on the host system:
- **Java**: Compiled with `javac` and run via the JVM with memory caps (`-Xmx64m`).
- **Python**: Verified with `py_compile` and executed with unbuffered `python -u`.
- **JavaScript**: Syntax checked with `node --check` and executed via `node`.
- **C**: Compiled with `gcc -O2 -Wall` and run as a standalone binary.
- **C++**: Compiled with `g++ -O2 -Wall` and run as a standalone binary.

Toolchains and compiler availability are dynamically inspected via `GET /api/languages`.

### 2. 9-Part Structured Mistake Analysis
Every diagnosed mistake follows a consistent, pedagogical 9-point structure:
1. **Title**: Clear, concise name of the mistake.
2. **Category**: `Syntax Error`, `Compilation Error`, `Runtime Error`, `Logical Mistake`, `Performance Issue`, or `Test Failure`.
3. **Location**: File, line number, and code snippet where detectable.
4. **What Went Wrong**: Concrete explanation of what failed during execution.
5. **Why It Happened**: Underlying cause and common pitfalls in the language.
6. **Potential Impact**: How the error manifests (crash, wrong answer, infinite loop).
7. **Learning Hint**: Guiding advice that helps the student think through the fix without giving away the full solution.
8. **How to Investigate**: Step-by-step debugging steps and test cases to dry-run.
9. **Confidence**: High, Medium, or Low diagnostic certainty.

### 3. Comprehensive Error Detection Layer
- **Syntax & Compilation**: Missing semicolons, mismatched braces, undefined variables, type mismatches, missing headers/imports.
- **Runtime Exceptions**: `NullPointerException` (Java), `IndexError`/`KeyError` (Python), `TypeError`/`ReferenceError` (JavaScript), segmentation faults / memory violations (C/C++).
- **Logical Mistakes**: Array index out of bounds, loop boundary mistakes (`<=` vs `<`), assignment inside conditionals (`if (x = 5)`), string reference equality in Java (`s1 == s2`), Bubble Sort swap inversion.
- **Performance & Timeouts**: Programs running longer than 3.5 seconds or trapped in infinite loops are forcefully terminated using OS process-tree termination (`taskkill /F /T /PID` on Windows), returning a clear timeout analysis.

### 4. Code Preservation Across Languages
Switching between Java, Python, JavaScript, C, and C++ preserves your written code for each language separately in editor memory so your work is never accidentally overwritten.

### 5. Accessible Password Toggle
The authentication modal includes an accessible password visibility toggle button with inline SVG eye/eye-slash icons and appropriate ARIA labels (`aria-label="Show password"` / `aria-label="Hide password"`).

### 6. Seamless Guest Mode & Progress Tracking
Students can immediately select challenges, change languages, and run code in **Guest Mode** without being blocked by a mandatory login screen. When ready, students can sign up or sign in to persist attempt history, review pass rates, and track recurring mistake patterns across topics.

---

## 🏗️ Project Architecture

```
AI-PROJECT/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/backend/
│   │   │   │   ├── analysis/
│   │   │   │   │   └── MistakeAnalysisService.java    # Multi-language error parsing & logic checks
│   │   │   │   ├── execution/
│   │   │   │   │   ├── CatalogProblemTests.java       # Challenge test cases
│   │   │   │   │   ├── CRunner.java                   # GCC C compiler & runner
│   │   │   │   │   ├── CppRunner.java                 # G++ C++ compiler & runner
│   │   │   │   │   ├── ExecutionService.java          # Orchestrator & sandbox cleanup
│   │   │   │   │   ├── JavaRunner.java                # Javac & Java runner
│   │   │   │   │   ├── JavaScriptRunner.java          # Node.js runner
│   │   │   │   │   ├── LanguageRunner.java            # Unified execution interface
│   │   │   │   │   ├── OutputMatcher.java             # Normalizer & order-independent matcher
│   │   │   │   │   ├── ProcessResult.java             # Process output & metrics
│   │   │   │   │   ├── ProcessRunner.java             # Sub-process manager with timeout & tree-kill
│   │   │   │   │   └── PythonRunner.java              # Python 3 runner
│   │   │   │   ├── model/
│   │   │   │   │   ├── Language.java                  # Language enum & toolchain metadata
│   │   │   │   │   └── Mistake.java                   # 9-field structured mistake record
│   │   │   │   ├── AnalysisController.java            # POST /api/analyze
│   │   │   │   ├── AttemptController.java             # GET/POST /api/attempts
│   │   │   │   ├── AuthController.java                # Authentication endpoints
│   │   │   │   ├── CodeExecutionController.java       # POST /api/execute, GET /api/languages
│   │   │   │   └── WebConfig.java                     # CORS & route security filters
│   │   │   └── resources/
│   │   │       └── application.properties             # H2 file database (AUTO_SERVER=TRUE)
│   │   └── test/java/backend/
│   │       └── BackendApplicationTests.java           # 12 automated integration tests
│   ├── data/                                          # Persistent H2 file storage
│   └── pom.xml
└── frontend/
    ├── src/
    │   ├── App.jsx                                    # Main workspace & mistake visualization
    │   ├── App.css                                    # Modern responsive theme & cards
    │   ├── problemsCatalog.js                         # Challenge definitions & starters
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
Make sure the following tools are installed on your machine and available on `PATH`:
- **Java JDK 21+** (`javac -version`)
- **Python 3.8+** (`python --version`)
- **Node.js 18+** (`node -v`)
- **GCC / G++ 5.0+** (`gcc --version`, `g++ --version`)

### 1. Start the Backend (Spring Boot)
Open a terminal in `backend/`:
```bash
cd backend
./mvnw.cmd spring-boot:run
```
The backend starts on port **8081**:
- Health & Toolchain status: `http://localhost:8081/api/languages`
- H2 Console: `http://localhost:8081/h2-console` (JDBC URL: `jdbc:h2:file:./data/codelens`)

### 2. Run Backend Automated Tests
To run all 12 multi-language unit and integration tests:
```bash
cd backend
./mvnw.cmd test
```

### 3. Start the Frontend (React + Vite)
Open a separate terminal in `frontend/`:
```bash
cd frontend
npm install
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 📡 REST API Reference

### 1. Supported Toolchains
- **`GET /api/languages`**
  - Returns metadata for all 5 languages, active toolchain versions, and compiler availability.

### 2. Code Execution & Testing
- **`POST /api/execute`**
  - **Body**:
    ```json
    {
      "code": "print('Hello')",
      "language": "python",
      "questionTitle": "Two Sum",
      "input": "",
      "testCases": [
        { "input": "4 2 7 11 15 9", "expectedOutput": "0 1" }
      ]
    }
    ```
  - **Response**:
    ```json
    {
      "success": true,
      "compilationFailed": false,
      "timedOut": false,
      "passedTests": 1,
      "failedTests": 0,
      "totalTests": 1,
      "testCases": [...],
      "mistakes": [
        {
          "title": "...",
          "category": "...",
          "location": "...",
          "whatWentWrong": "...",
          "whyItHappened": "...",
          "impact": "...",
          "learningHint": "...",
          "howToInvestigate": "...",
          "confidence": "HIGH"
        }
      ],
      "output": "...",
      "executionTimeMs": 120
    }
    ```

### 3. Standalone Analysis
- **`POST /api/analyze`**
  - Analyzes code against known static patterns and logic traps without full test orchestration.

### 4. Authentication & Attempt History
- **`POST /api/auth/register`**: Register a new user account.
- **`POST /api/auth/login`**: Authenticate and receive a JWT bearer token.
- **`GET /api/auth/me`**: Retrieve active profile and admin privileges.
- **`GET /api/attempts`**: Retrieve past attempts and topic statistics.
- **`POST /api/attempts`**: Save an attempt for the logged-in student.
- **`GET /api/admin/users`**: List registered accounts (Admin only).
- **`GET /api/admin/logins`**: Audit log of recent sign-ins (Admin only).

---

## 🛡️ Execution Safety & Sandbox Guarantees
- **Process Isolation**: Each run creates a dedicated temporary directory (`codelens-<lang>-<uuid>`) that is forcefully wiped in a `finally` block upon completion.
- **Resource Limits**: Memory cap (`-Xmx64m` on Java), 3.5s execution timeout.
- **Subtree Termination**: Uses Windows process tree-kill (`taskkill /F /T /PID`) to prevent orphan child processes during infinite loops.
- **Output Capping**: Output is truncated at 64KB to guard against memory exhaustion from high-volume stdout loops.
