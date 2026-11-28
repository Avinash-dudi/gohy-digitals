# GoHy Digitals — Full-Stack Internship Presentation Guide

A comprehensive, beginner-friendly guide designed for technical interviews, internship viva examinations, and project presentations.

---

## 1. Project Introduction

**Project Title**: GoHy Digitals — Full-Stack Web Application & Contact Service  
**Core Domain**: Digital Agency Web Presence & Lead Generation  
**Technologies**: React 18, Vite, Bootstrap 5, Java 17+/25, Spring Boot 3.3.5, Spring Data JPA, Hibernate, MySQL, JUnit 5, Mockito.

### What is GoHy Digitals?
GoHy Digitals is a modern full-stack web application developed for a professional digital agency based in Hyderabad, India. The application features a dynamic React single-page interface showcasing verified agency capabilities (Web Development, Mobile Apps, SEO, Digital Marketing), 9 live client portfolio projects, client testimonials, and interactive contact channels backed by a Spring Boot REST API.

---

## 2. Problem Being Solved

Digital agencies face three primary challenges with typical static websites:
1. **Lead Leakage**: Potential clients leave when contact forms are slow, lack validation, or provide no instant confirmation.
2. **Monolithic Coupling**: Traditional server-rendered pages (like JSP or PHP) tightly couple HTML views with backend database queries, leading to slow page transitions and poor maintainability.
3. **Single Point of Failure (SPOF)**: If an agency's database experiences downtime or maintenance, customer enquiries are completely lost unless an intelligent fallback mechanism is present.

### How Our Application Solves This:
- **Decoupled Architecture**: Fast client-side rendering with React decoupled from enterprise Spring Boot services via JSON REST APIs.
- **Fail-Safe Resilience**: If the backend database server is offline or undergoing maintenance, the application automatically presents a pre-filled WhatsApp handoff card so prospective clients can continue their conversation without losing typed data.
- **Strict Data Validation**: Dual-layer validation (React client format checks + Jakarta Bean Validation on the server) ensures high data quality.

---

## 3. Why React Was Selected

1. **Component-Based Reusability**: Components like `ContactForm.jsx` are written once and reused seamlessly in both the bottom page section and the modal popup (`ConsultationModal.jsx`).
2. **Virtual DOM**: React updates only the specific elements that change (e.g., button loading state or theme toggling) rather than reloading the entire HTML document.
3. **Modern Ecosystem & Speed**: Built with **Vite**, offering sub-second hot module replacement (HMR) and an optimized production build footprint.
4. **Declarative State Management**: React synchronizes UI elements directly with state variables (`useState`), ensuring the UI is a pure reflection of application data.

---

## 4. Why Spring Boot Was Selected

1. **Enterprise Standard**: Spring Boot is the most widely adopted enterprise Java framework, renowned for stability, security, and scalability.
2. **Convention over Configuration**: Provides built-in autoconfiguration and embedded server support, eliminating tedious XML configuration files.
3. **Layered Separation of Concerns**: Enforces clean boundaries between HTTP routing (`Controller`), business rules (`Service`), and database persistence (`Repository`).
4. **Ecosystem Synergy**: Works natively with **Spring Data JPA** for database interactions and **Hibernate Validator** for input constraints.

---

## 5. Why MySQL Is Used

1. **Relational Data Integrity**: Customer enquiries represent structured tabular data where each enquiry requires a unique primary key, timestamps, and defined field constraints.
2. **ACID Compliance**: MySQL guarantees Atomicity, Consistency, Isolation, and Durability, ensuring enquiries are safely committed.
3. **Industry Alignment**: MySQL is the world's most popular open-source relational database, making it ideal for enterprise-grade full-stack architectures.

---

## 6. Explanation of Backend Architecture

Our Spring Boot backend adheres strictly to the **Controller $\rightarrow$ Service $\rightarrow$ Repository $\rightarrow$ Entity** pattern:

```
[HTTP Client] ──> [Controller] ──> [Service] ──> [Repository] ──> [Entity] ──> [Database]
```

### 1. Controller (`ContactController.java`)
- **Role**: The API gateway / presentation layer.
- **Responsibilities**: Maps incoming HTTP requests (`@PostMapping("/api/contact")`), triggers Jakarta Bean Validation (`@Valid`), converts validation exceptions into `HTTP 400 Bad Request`, and returns `HTTP 201 Created` on success.
- **Rule**: Never contains SQL queries or core business calculations.

### 2. Service (`ContactService.java`)
- **Role**: The business logic layer.
- **Responsibilities**: Acts as the coordinator. It accepts validated DTOs, performs entity transformation, coordinates database transactions (`@Transactional`), and maps saved data back to response DTOs.
- **Rule**: Decoupled from HTTP objects (does not import `HttpServletRequest` or `ResponseEntity`).

### 3. Repository (`ContactEnquiryRepository.java`)
- **Role**: The data access layer.
- **Responsibilities**: Extends Spring Data JPA's `JpaRepository<ContactEnquiry, Long>`. Provides CRUD methods (`save()`, `findById()`, `findAll()`) without writing raw SQL.

### 4. Entity (`ContactEnquiry.java`)
- **Role**: The persistence domain model.
- **Responsibilities**: A plain Java class annotated with `@Entity` that directly models the `contact_enquiries` database table structure.

---

## 7. Explanation of React Components & `useState`

### What is a Component?
A React component is an independent, reusable piece of UI code that returns JSX (JavaScript XML). In our project:
- Functional components like `Hero.jsx`, `Portfolio.jsx`, and `ContactForm.jsx` each encapsulate their own structure, styling, and behavior.

### What is `useState`?
`useState` is a React Hook that allows functional components to maintain internal, reactive memory:
```javascript
const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
const [isLoading, setIsLoading] = useState(false);
```
- When `setIsLoading(true)` is called, React re-renders the component, disables the submit button, and renders a loading spinner.
- Because inputs are bound to state (`value={formData.name}` with `onChange={handleChange}`), they are known as **Controlled Components**.

---

## 8. Explanation of REST APIs & JSON

### What is a REST API?
**REST** (**RE**presentational **S**tate **T**ransfer) is an architectural style for networked systems.
- Resources are identified by standard URIs (e.g., `/api/contact`).
- Operations are defined by standard HTTP verbs:
  - `GET`: Retrieve data (e.g., `/api/contact/health`).
  - `POST`: Create a new resource (e.g., `/api/contact`).
- Communication is **stateless**: every request contains all the information necessary for the server to process it.

### What is JSON?
**JSON** (**J**ava**S**cript **O**bject **N**otation) is a lightweight, language-agnostic data format.
- React serializes a JavaScript object into a JSON string using `JSON.stringify()`.
- Spring Boot's Jackson library deserializes the incoming JSON string into Java fields in `ContactRequestDTO`.
- Jackson serializes the outgoing `ContactResponseDTO` back into JSON for React to consume.

---

## 9. Explanation of JUnit & Mockito

### What is Unit Testing?
Unit testing involves testing individual units or components of code (like a single method in `ContactService`) in complete isolation from external systems like real databases or network connections.

### What is JUnit 5?
JUnit is the standard testing framework for Java:
- `@Test`: Marks a method as a test case.
- `assertEquals()`, `assertNotNull()`: Assertions that verify actual results match expected outcomes.

### What is Mockito?
Mockito is a mocking framework that creates simulated ("mock") instances of dependencies:
- In `ContactServiceTest`, we do not connect to a real MySQL database. Instead, we mock `ContactEnquiryRepository`:
  ```java
  when(contactEnquiryRepository.save(any(ContactEnquiry.class))).thenReturn(mockEnquiry);
  ```
- **Why Mock?**
  1. Tests run in milliseconds.
  2. Tests do not fail due to network drops, password issues, or offline database servers.
  3. Tests isolate the exact logic of the service class being tested.

---

## 10. Known Limitations & Future Work

### Current Status
- **Frontend**: 100% complete, verified with light/dark theme support and updated contact channels (+91 77995 74077).
- **Backend Architecture & Unit Tests**: 100% complete (8/8 tests passed).
- **MySQL Integration**: Live database persistence is verified and active on database `gohy_digitals` (table `contact_enquiries`).
- **Resilience Mechanism**: Active WhatsApp fallback (+91 77995 74077) ensures zero lost enquiries during any database downtime.

### Future Improvements
1. **Email Alerts**: Add JavaMailSender to notify agency staff instantly upon new enquiry submission.
2. **Admin Dashboard**: Build a protected admin portal with Spring Security and JWT authentication.
3. **Containerization**: Package both frontend and backend using Docker and Docker Compose.
4. **Cloud Deployment**: Deploy to cloud infrastructure (e.g., AWS EC2/ECS or Render + Railway).

---

## 11. 15 Likely Internship Interview Questions & Answers

### Q1: What is the difference between a DTO and an Entity?
> **Answer**: An **Entity** represents the persistent database table schema and contains database mapping annotations (`@Entity`, `@Table`, `@Column`). A **DTO (Data Transfer Object)** is a lightweight class designed specifically to transfer data between client and server over the network. Using DTOs prevents over-posting attacks, hides internal database schemas, and allows independent versioning of API contracts.

### Q2: Why did you use constructor injection instead of `@Autowired` on private fields?
> **Answer**: Constructor injection ensures that dependencies are immutable (can be marked `final`), guarantees that an object cannot be instantiated in an incomplete or broken state without its dependencies, and makes unit testing simple because mocks can be passed directly into the constructor without requiring reflection.

### Q3: What is the purpose of the `@Valid` annotation in Spring Boot?
> **Answer**: `@Valid` triggers Jakarta Bean Validation on the request body before the controller method executes. If any field violates constraints (e.g., `@NotBlank` on name or `@Pattern` on phone), Spring intercepts the call and raises a `MethodArgumentNotValidException`, which our custom exception handler catches to return a clean `HTTP 400 Bad Request`.

### Q4: How does React communicate with Spring Boot during development without CORS issues?
> **Answer**: In local development, the React Vite server runs on port 5173 while Spring Boot runs on port 8080. Browsers block direct cross-port fetch calls due to the Same-Origin Policy. We configure a proxy in `frontend/vite.config.js` to route all `/api` calls to port 8080 on the server side, eliminating browser CORS restrictions. In addition, the controller specifies `@CrossOrigin` for defense-in-depth.

### Q5: How do you prevent duplicate form submissions in React?
> **Answer**: We manage an `isLoading` state in `ContactForm.jsx`. When the user clicks "Send Enquiry", `isLoading` is set to `true`, which immediately disables the submit button (`disabled={isLoading}`) and displays a loading spinner. The button remains disabled until the network request completes.

### Q6: What happens if the MySQL database is offline when a user submits the form?
> **Answer**: The application implements a graceful fallback. The network call fails safely and is caught in `contactApi.js`, returning `isServerUnavailable: true`. The form then displays an informative **WhatsApp Fallback Card** explaining that online submission is temporarily offline and providing a button to send the pre-filled enquiry directly to GoHy Digitals' verified WhatsApp number (+91 77995 74077).

### Q7: Why do we use `rel="noopener noreferrer"` on external links?
> **Answer**: When opening links in a new tab (`target="_blank"`), the newly opened page can access the original window's `window.opener` object, creating a security vulnerability called "tabnabbing" where the external site could redirect your page to a phishing URL. `noopener` breaks this reference, and `noreferrer` prevents sending the referrer HTTP header.

### Q8: What is the difference between client-side and server-side validation?
> **Answer**: Client-side validation runs in the user's browser (React) for immediate UI feedback and saves bandwidth. Server-side validation runs in Spring Boot (`@Valid`) and is mandatory for security, because client-side validation can be bypassed using tools like curl or Postman.

### Q9: What is the role of `JpaRepository` in Spring Data JPA?
> **Answer**: `JpaRepository` is an interface provided by Spring Data JPA that contains standard database CRUD methods (`save()`, `findAll()`, `deleteById()`). Spring automatically generates the implementation at runtime using dynamic proxies and Hibernate, saving developers from writing repetitive SQL queries.

### Q10: How does `ContactForm.jsx` get reused across the application?
> **Answer**: `ContactForm` is designed as a standalone, modular component accepting a `formId` prop. It is rendered directly in the page's `#contact` section with `formId="section"` and inside `ConsultationModal.jsx` with `formId="modal"`. Scoping the input IDs ensures there are no duplicate HTML IDs on the page.

### Q11: What is the difference between `HTTP 200` and `HTTP 201`?
> **Answer**: `HTTP 200 OK` indicates that a request succeeded and returned data (typical for `GET` requests). `HTTP 201 Created` indicates that the request succeeded and resulted in the creation of a new resource on the server, which is the standard REST status code for a successful `POST` creation.

### Q12: Why did you write unit tests with Mockito instead of testing against a live database?
> **Answer**: Unit tests are meant to verify specific business logic (such as DTO mapping and service workflows) in total isolation. By mocking the repository, tests execute in milliseconds, do not alter real database records, and run reliably in any CI/CD environment without needing external database credentials or infrastructure.

### Q13: What does the `@Transactional` annotation do on `ContactService.saveEnquiry()`?
> **Answer**: `@Transactional` manages database transaction boundaries. It ensures that the database operations inside the method execute atomically: if an unhandled runtime exception occurs, any partial database changes are rolled back automatically, preventing corrupt or half-written records.

### Q14: How is dark mode implemented and persisted in this project?
> **Answer**: We use CSS custom properties (variables) defined under `[data-theme="dark"]` in `index.css`. In `App.jsx`, a `theme` state toggles between `'light'` and `'dark'`, updates the `document.documentElement.setAttribute('data-theme', theme)`, and persists the choice to the user's browser `localStorage`.

### Q15: If you had to scale this application to 100,000 requests per day, what changes would you make?
> **Answer**:
> 1. Introduce an asynchronous message broker (like Apache Kafka or RabbitMQ) so enquiries are queued immediately without waiting for database writes.
> 2. Add an in-memory cache (like Redis) for frequently read agency data and portfolio items.
> 3. Implement rate limiting (via Spring Cloud Gateway or Redis Bucket4j) to prevent spam.
> 4. Deploy multiple stateless Spring Boot instances behind an AWS Application Load Balancer with a MySQL Read Replica cluster.
