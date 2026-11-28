# GoHy Digitals — Project Architecture Specification

This document provides a comprehensive technical overview of the architecture of the **GoHy Digitals** full-stack application. It details the separation of concerns across both the React frontend and Spring Boot backend layers, traces the end-to-end request/response lifecycle, and outlines the role of the relational database.

---

## 1. High-Level System Architecture

The application adopts a decoupled **Client-Server Architecture**:

```mermaid
flowchart LR
    subgraph Client["Frontend Client (Port 5173)"]
        UI["React 18 Components<br/>(ContactForm.jsx)"]
        API_UTIL["API Utility<br/>(contactApi.js)"]
    end

    subgraph DevProxy["Vite Dev Server"]
        PROXY["Reverse Proxy<br/>(/api -> :8080)"]
    end

    subgraph Server["Backend Server (Port 8080)"]
        CTRL["ContactController"]
        SERV["ContactService"]
        REPO["ContactEnquiryRepository"]
        ENT["ContactEnquiry Entity"]
    end

    subgraph Storage["Database Layer (Port 3306)"]
        DB[("MySQL Database<br/>gohy_digitals")]
    end

    UI --> API_UTIL
    API_UTIL --> PROXY
    PROXY --> CTRL
    CTRL --> SERV
    SERV --> REPO
    REPO --> ENT
    REPO -.-> DB
```

---

## 2. Frontend Layer Breakdown

```
User Action ──> React Components ──> API Utility ──> Vite Proxy ──> Backend API
```

### 1. Presentation Layer (`React 18`)
- **Single Page Application (SPA)**: Renders user interface elements declaratively without requiring full-page browser refreshes.
- **Components**: Modular, reusable UI blocks (e.g., `Navbar.jsx`, `Hero.jsx`, `Portfolio.jsx`, `ContactForm.jsx`).
- **State Management**:
  - `useState`: Manages localized form inputs (`formData.name`, `formData.phone`, `formData.message`), loading status (`isLoading`), validation errors (`errors`), and fallback status (`serverUnavailable`).
  - `useEffect`: Manages side effects like keyboard shortcuts (`Escape` key modal dismissal) and DOM body scroll locking.

### 2. Form & Component Abstraction (`ContactForm.jsx`)
- Reusable form component embedded both in the page's `#contact` section and inside the `ConsultationModal.jsx` popup.
- Performs fast client-side format checks (name length, 10-digit phone number, message length).
- Disables the submit button and displays an inline spinner during in-flight network requests to prevent accidental duplicate submissions.

### 3. API Utility Layer (`contactApi.js`)
- Isolates all HTTP network communication logic from visual React components.
- Uses the standard native browser `fetch()` API with zero third-party dependencies (no Axios).
- Issues HTTP POST requests with headers:
  - `Content-Type: application/json`
  - `Accept: application/json`
- Classifies HTTP responses into three standardized categories:
  1. `HTTP 201 Created` $\rightarrow$ Genuine persistence success.
  2. `HTTP 400 Bad Request` $\rightarrow$ Server-side Bean Validation failures mapped to field errors.
  3. Network Error / 5xx $\rightarrow$ Flags `isServerUnavailable: true` to trigger the interactive WhatsApp fallback.

### 4. Vite Development Proxy (`vite.config.js`)
- Configured to forward all requests starting with `/api` from `http://localhost:5173` to `http://localhost:8080`.
- Eliminates browser **CORS (Cross-Origin Resource Sharing)** restrictions during local development without needing hacky browser extensions or insecure header overrides.

---

## 3. Backend Layer Breakdown

The backend follows the enterprise **Layered Architecture Pattern**:

$$\text{Controller} \longrightarrow \text{Service} \longrightarrow \text{Repository} \longrightarrow \text{Entity}$$

```
+-------------------------------------------------------------+
|                     ContactController                       |
|   - Handles HTTP routing (/api/contact)                     |
|   - Performs @Valid Bean Validation on ContactRequestDTO    |
|   - Translates validation exceptions to HTTP 400            |
+-------------------------------------------------------------+
                              │
                              ▼
+-------------------------------------------------------------+
|                       ContactService                        |
|   - Manages business operations and transaction scopes      |
|   - Transforms DTOs into persistent Entities                |
|   - Maps saved Entities into ContactResponseDTO             |
+-------------------------------------------------------------+
                              │
                              ▼
+-------------------------------------------------------------+
|                  ContactEnquiryRepository                   |
|   - Extends Spring Data JpaRepository                       |
|   - Generates dynamic SQL queries via Hibernate             |
+-------------------------------------------------------------+
                              │
                              ▼
+-------------------------------------------------------------+
|                    ContactEnquiry Entity                    |
|   - Maps to 'contact_enquiries' database table              |
|   - Encapsulates ID, name, phone, message, and createdAt    |
+-------------------------------------------------------------+
```

### 1. Presentation Layer (`ContactController.java`)
- Annotated with `@RestController` and `@RequestMapping("/api/contact")`.
- Receives the raw HTTP POST request body and deserializes it via Jackson into `ContactRequestDTO`.
- Enforces `@Valid` declarative validation.
- Implements an `@ExceptionHandler(MethodArgumentNotValidException.class)` to extract field-level validation errors and package them into a structured JSON dictionary with `HTTP 400 Bad Request`.
- Returns `ResponseEntity<ContactResponseDTO>` with `HTTP 201 Created` upon successful processing.

### 2. Business Logic Layer (`ContactService.java`)
- Annotated with `@Service` and managed as a Spring singleton bean.
- Uses **Constructor Injection** to receive `ContactEnquiryRepository`, guaranteeing dependency immutability and facilitating unit testing.
- Annotated with `@Transactional` to ensure data consistency.
- Responsibilities:
  1. Converts validated `ContactRequestDTO` data into a persistent `ContactEnquiry` entity.
  2. Passes the entity to the repository.
  3. Translates the persisted entity into an outgoing `ContactResponseDTO`.

### 3. Data Access Layer (`ContactEnquiryRepository.java`)
- Extends Spring Data JPA's `JpaRepository<ContactEnquiry, Long>`.
- Provides out-of-the-box CRUD methods (`save()`, `findById()`, `findAll()`, `delete()`) without requiring manual JDBC boilerplate or raw SQL writing.

### 4. Domain & Persistence Layer (`ContactEnquiry.java`)
- Annotated with `@Entity` and `@Table(name = "contact_enquiries")`.
- Represents the tabular schema in the database:
  - `id` (`@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)`): Auto-incrementing primary key.
  - `name` (`@Column(nullable = false, length = 100)`): Customer name.
  - `phone` (`@Column(nullable = false, length = 15)`): Mobile number.
  - `message` (`@Column(nullable = false, columnDefinition = "TEXT")`): Project enquiry text.
  - `createdAt` (`@Column(nullable = false, updatable = false)`): Automatically populated timestamp using `@PrePersist`.

---

## 4. End-to-End Request & Response Flow

Here is the step-by-step lifecycle of a contact enquiry submission:

```
[User] ──(1. Clicks "Send Enquiry")──> [ContactForm.jsx]
                                            │
                                            ├── (2. validateForm() checks name, phone, message)
                                            ├── (3. Sets isLoading = true, disables button)
                                            ▼
                                    [contactApi.js]
                                            │
                                            ├── (4. fetch POST /api/contact)
                                            ▼
                                   [Vite Dev Proxy]
                                            │
                                            ├── (5. Proxies request to :8080)
                                            ▼
                                  [ContactController]
                                            │
                                            ├── (6. Jakarta @Valid validates constraints)
                                            │   ├── [If Invalid]: Returns HTTP 400 Bad Request
                                            │
                                            ├── (7. Passes ContactRequestDTO to Service)
                                            ▼
                                   [ContactService]
                                            │
                                            ├── (8. Instantiates ContactEnquiry entity)
                                            ├── (9. Calls contactEnquiryRepository.save())
                                            ▼
                              [ContactEnquiryRepository]
                                            │
                                            ├── (10. Hibernate issues INSERT INTO SQL)
                                            ▼
                                   [MySQL Database]
                                            │
                                            ├── (11. Generates ID & stores record)
                                            ▼
                                   [ContactService]
                                            │
                                            ├── (12. Maps to ContactResponseDTO)
                                            ▼
                                  [ContactController]
                                            │
                                            ├── (13. Returns HTTP 201 Created JSON)
                                            ▼
                                   [ContactForm.jsx]
                                            │
                                            ├── (14. Sets submissionResult, clears form)
                                            └── (15. Displays Reference ID confirmation card)
```

---

## 5. Where MySQL Fits into the Architecture

The relational database (**MySQL 8.0**) serves as the persistent system of record:

```mermaid
flowchart TD
    subgraph SpringApp["Spring Boot Application"]
        JPA["Spring Data JPA Repository"]
        HIBERNATE["Hibernate ORM Engine"]
        HIKARI["HikariCP Connection Pool"]
        DRIVER["MySQL Connector/J Driver"]
    end

    subgraph MySQLServer["MySQL 8.0 Server (Port 3306)"]
        DATABASE[("gohy_digitals")]
        TABLE["Table: contact_enquiries"]
    end

    JPA --> HIBERNATE
    HIBERNATE --> HIKARI
    HIKARI --> DRIVER
    DRIVER -- "TCP/IP Socket (:3306)" --> MySQLServer
    MySQLServer --> DATABASE
    DATABASE --> TABLE
```

1. **Connection Pooling (`HikariCP`)**:
   Spring Boot automatically manages a high-performance connection pool (`HikariCP`), maintaining reusable database connections and reducing connection overhead.
2. **Schema Synchronization (`Hibernate ddl-auto`)**:
   When database access is active, Hibernate reads `@Entity` definitions and automatically verifies or creates the underlying `contact_enquiries` table schema.
3. **Active Operation & Fail-Safe Resilience**:
   - The application is connected to the `gohy_digitals` database. Hibernate automatically maintains the `contact_enquiries` schema, and live records are stored upon submission.
   - If the backend service or database becomes unreachable, `contactApi.js` catches network errors and gracefully switches to the interactive **WhatsApp Fallback Card** (+91 77995 74077).
   - Unit tests remain completely decoupled from MySQL using Mockito and standalone MockMvc, ensuring rapid CI/CD test execution without database dependencies.
