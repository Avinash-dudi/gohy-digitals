# Phase 5B — Frontend and Backend Integration Report

## 1. Overview & Objectives

In **Phase 5B**, the **GoHy Digitals** client-side application (React + Vite) was connected to the Spring Boot REST API (`POST /api/contact`) following production full-stack standards:

- **Separation of Concerns**: Extracted API network logic into a dedicated service module (`contactApi.js`) rather than mixing `fetch()` boilerplate directly inside UI view components.
- **Native Browser Fetch**: Implemented lightweight, dependency-free network calls using the standard browser `fetch()` API without third-party libraries (no Axios).
- **Loading State & Double-Submission Guard**: Managed an `isLoading` boolean state that disables the submit button and renders an inline spinner while the request is in-flight.
- **Strict Success Definition**: Form fields are cleared and genuine database confirmation is presented **only** when the backend responds with `HTTP 201 Created`. No simulated database success messages are shown.
- **Graceful WhatsApp Fallback**: Because MySQL database connectivity is currently postponed and the Spring Boot backend is offline, the application catches network/connectivity failures gracefully. Instead of crashing or showing fake confirmations, it displays an informative fallback card with a dedicated **"Continue to WhatsApp"** button, preserving the user's filled data without unwanted automatic popups.

---

## 2. Full-Stack Educational Concepts

### 1. What is `fetch()`?
`fetch()` is a modern, native JavaScript browser API used to make asynchronous network requests over HTTP/HTTPS. It returns a JavaScript `Promise` that resolves to a `Response` object representing the response from the server.
- **Why use native `fetch()`?** It is built directly into all modern web browsers. It eliminates the need to install external libraries like Axios, reducing bundle size and dependency overhead.
- **Basic Syntax**:
  ```javascript
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  ```

### 2. What is an HTTP POST Request?
HTTP (Hypertext Transfer Protocol) defines methods (verbs) to specify the desired action for a given resource:
- **`GET`**: Used to retrieve data from a server without modifying anything (safe & idempotent).
- **`POST`**: Used to send data to a server to create or process a new resource. The submitted data is placed inside the HTTP **request body** (not in the URL parameters), allowing structured, secure, and potentially large payloads (such as our contact enquiry JSON).
- In our application, submitting the contact form sends an `HTTP POST` request to the backend `/api/contact` endpoint.

### 3. What is JSON?
**JSON** stands for **JavaScript Object Notation**. It is a lightweight, human-readable data-interchange format based on key-value pairs and arrays.
- **Universal Standard**: Even though React runs JavaScript in the browser and Spring Boot runs Java on the server, both speak JSON fluently.
- **Serialization & Deserialization**:
  - React converts a JavaScript object into a JSON string using `JSON.stringify()`.
  - Spring Boot receives the JSON string and uses Jackson (`@RequestBody ContactRequestDTO`) to deserialize it into Java fields.
  - Spring Boot serializes Java response DTOs (`ContactResponseDTO`) back into JSON strings sent to the browser.

### 4. How React Communicates with Spring Boot
The complete full-stack request/response lifecycle operates as follows:
```
[User clicks "Send Enquiry"]
        │
        ▼
[React ContactForm.jsx]
  ├── Validates inputs locally (name, phone, message)
  ├── Sets isLoading = true (disables submit button)
  └── Calls submitContactEnquiry(formData)
        │
        ▼
[contactApi.js (Service Layer)]
  └── fetch('/api/contact', { method: 'POST', body: JSON })
        │
        ▼ (proxied via Vite dev proxy :5173 -> :8080)
[Spring Boot ContactController.java]
  ├── Receives @Valid @RequestBody ContactRequestDTO
  ├── If validation fails: returns HTTP 400 Bad Request
  └── If valid: passes to ContactService
        │
        ▼
[ContactService.java]
  ├── Maps DTO to ContactEnquiry entity
  ├── Saves entity via ContactEnquiryRepository (save)
  └── Returns ContactResponseDTO with HTTP 201 Created
        │
        ▼
[React UI Updates]
  ├── If HTTP 201: Shows genuine confirmation card with Reference ID & clears form
  ├── If HTTP 400: Displays field-specific validation errors from backend
  └── If Offline / 5xx: Renders WhatsApp fallback card
```

### 5. What is a Vite Proxy?
In modern local full-stack development, the frontend dev server typically runs on one port (e.g., `http://localhost:5173`) while the backend API runs on another (e.g., `http://localhost:8080`).
- **The Problem (CORS)**: Web browsers enforce the **Same-Origin Policy** to protect users. If JavaScript on port 5173 directly calls port 8080 without special headers, the browser blocks the request with a **CORS (Cross-Origin Resource Sharing)** error.
- **The Solution (Vite Proxy)**: In `frontend/vite.config.js`:
  ```javascript
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  }
  ```
  When the frontend fetches `/api/contact`, Vite's development server intercepts the request and forwards it behind the scenes to `http://localhost:8080/api/contact`. Because this proxying happens server-to-server, no browser CORS issues occur!

### 6. How API Errors Are Handled
In a robust full-stack application, errors are classified and handled gracefully:
1. **Client-Side Validation Errors**: Checked immediately in React before making a network call. Saves server resources and provides instant feedback to the user.
2. **Server-Side Validation Errors (`HTTP 400 Bad Request`)**: If invalid data bypasses client checks or client/server validation rules differ, Spring Boot returns field-specific validation errors. `contactApi.js` parses these errors and binds them directly to `errors.name`, `errors.phone`, or `errors.message`.
3. **Server Offline / Network Errors (`TypeError: Failed to fetch` / `502 / 503`)**: If the backend server is stopped or unreachable, native `fetch()` throws an error or returns a 5xx status. `contactApi.js` catches this and sets `isServerUnavailable: true`. The form then switches to the graceful WhatsApp fallback card.

---

## 3. Implementation Details

### Files Created & Updated

1. **`frontend/src/services/contactApi.js`** *(New File)*:
   - Exported `submitContactEnquiry(enquiryData)`.
   - Sends `POST /api/contact` with JSON headers.
   - Parses `HTTP 201 Created` for genuine persistence.
   - Parses `HTTP 400 Bad Request` with field-level errors.
   - Catches connection errors and returns standardized `{ success, isServerUnavailable, data, errors, message }`.

2. **`frontend/src/components/ContactForm.jsx`** *(Updated)*:
   - Integrated `submitContactEnquiry`.
   - Managed `isLoading`, `submissionResult`, `serverUnavailable`, `globalError`, and `whatsappUrl` states.
   - Disabled button and rendered loading spinner during submission.
   - Displayed genuine database success screen on HTTP 201 with reference ID.
   - Implemented WhatsApp fallback card when backend is offline with explicit "Continue to WhatsApp" and "Back to Form" actions (no forced popups).

---

## 4. Verification & Testing Results

| Test Scenario | Verification Method | Result | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend Production Build** | `vite build` | **PASSED** | 55 modules transformed, 0 errors, gzip bundle 81 kB (`dist/index.html` generated in 1.19s). |
| **Client-Side Validation** | Local validation logic | **PASSED** | Validates name (2–50 chars), phone (10 digits), and message (>= 10 chars). |
| **Loading State & Duplicate Prevention** | Interactive submission | **PASSED** | Submit button changes to "Submitting Enquiry..." with spinner and `disabled={isLoading}`. |
| **Backend Offline Handling** | Headless Browser Subagent | **PASSED** | `POST http://localhost:5173/api/contact` failed (connection refused as backend is offline). |
| **WhatsApp Fallback UI** | Browser Inspection & Screenshot | **PASSED** | Rendered "Connect via WhatsApp" card with warning alert, visitor name, prefilled WhatsApp link, and "Back to Form" button. |
| **No Unwanted Redirects** | Browser Navigation Check | **PASSED** | No automatic popups or redirects triggered. User remains in full control. |
| **Backend Unit Tests (Phase 5A)** | `mvn test` | **PASSED** | 8/8 tests passed (Controller & Service) with mocked repository, zero DB used. |

---

## 5. Architectural Integrity & Rules Adherence

- **No Fake Success**: We did not claim enquiries are saved to MySQL while the database connection is offline.
- **No H2 or External DB**: Maintained project structure without introducing temporary or unauthorized database drivers.
- **No MySQL Service Modification**: MySQL80 service and credentials remained completely untouched.
- **Clean Architecture Preserved**: Frontend `ContactForm.jsx` → `contactApi.js` → Vite Proxy → Spring Boot `ContactController` → `ContactService` → `ContactEnquiryRepository` → `ContactEnquiry` entity.
