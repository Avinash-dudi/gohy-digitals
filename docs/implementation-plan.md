# GoHy Digitals Redesign — Implementation Plan

**Project Type:** Full-Stack Web Application (Frontend + Contact API + Database)  
**Target Audience:** Beginner-Friendly Java Full Stack Course Project  
**Status:** Planning Phase (No code written yet — Awaiting User Approval)  

---

## 1. Project Overview & Architecture

This project is a modern, responsive redesign of the **GoHy Digitals** agency website. It demonstrates core full-stack competencies using a clean, straightforward monolithic architecture:
1. **Frontend Client:** A single-page application built with **React** and **JavaScript**, styled with **HTML5**, **CSS3**, and **Bootstrap 5** for layout and responsiveness, with custom dark-mode styling inspired by the emerald green `#0EAD69` reference site.
2. **Backend REST API:** A lightweight **Java + Spring Boot** application providing a clean REST endpoint (`POST /api/contact`) to receive, validate, and store customer inquiries.
3. **Database Layer:** **MySQL** relational database managed via **Spring Data JPA** (Hibernate) to persist contact submissions.

```
+-----------------------------------------------------------+
|                     Client (Browser)                      |
|  React SPA (Vite + JavaScript + Bootstrap 5 + Custom CSS) |
+-----------------------------+-----------------------------+
                              |
                     HTTP POST /api/contact
                     (JSON Payload)
                              |
                              v
+-----------------------------------------------------------+
|              Backend Server (Spring Boot)                 |
|  - ContactController (REST Controller + Validation)       |
|  - ContactService (Business Logic)                        |
|  - ContactRepository (Spring Data JPA)                    |
+-----------------------------+-----------------------------+
                              |
                        JDBC / JPA
                              |
                              v
+-----------------------------------------------------------+
|                    MySQL Database                         |
|  Table: contact_enquiries                                 |
+-----------------------------------------------------------+
```

### Technology Constraints & Guardrails
- **Included Technologies:** React, JavaScript (ES6+), HTML5, CSS3, Bootstrap 5, Java (17+), Spring Boot 3.x, Spring Data JPA, MySQL.
- **Strictly Excluded Technologies:** No Redux (use React built-in `useState`/`useEffect`), no Kafka, no Redis, no microservices, no Docker/Kubernetes, no AWS or cloud vendor SDKs.
- **Beginner Readability:** Every file will have clear comments, descriptive naming conventions, standard package structures, and minimal abstraction.

---

## 2. Directory Structure

```
GOHY/
├── docs/
│   ├── reference-audit.md       # Audit of reference site
│   └── implementation-plan.md    # This plan
│
├── frontend/                     # React Single Page Application
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── assets/              # Images, icons, logos
│   │   ├── components/
│   │   │   ├── Navbar.jsx       # Fixed header with mobile drawer
│   │   │   ├── Hero.jsx         # Hero banner, agency metrics, CTAs
│   │   │   ├── WhyChooseUs.jsx  # Value proposition cards
│   │   │   ├── Portfolio.jsx    # Client work showcases + filter
│   │   │   ├── Capabilities.jsx # Interactive tabs (Web, Backend, Marketing)
│   │   │   ├── TechStack.jsx    # Categorized skill badges
│   │   │   ├── Testimonials.jsx # Client reviews carousel/cards
│   │   │   ├── Services.jsx     # Detailed services grid
│   │   │   ├── ContactSection.jsx # Contact form + address info
│   │   │   ├── ConsultationModal.jsx # User-triggered quote modal
│   │   │   ├── FloatingActions.jsx   # WhatsApp & quick-contact pill
│   │   │   └── Footer.jsx       # Navigation links & copyright
│   │   ├── services/
│   │   │   └── api.js           # Fetch call to Spring Boot backend
│   │   ├── App.jsx              # Main page container
│   │   ├── App.css              # Custom styling & dark-theme overrides
│   │   ├── index.css            # Global resets and fonts
│   │   └── main.jsx             # React entry point
│   ├── index.html               # HTML5 skeleton with Google Fonts
│   ├── package.json             # React, Bootstrap, Lucide-react (or bootstrap-icons)
│   └── vite.config.js           # Vite build configuration with proxy
│
└── backend/                      # Spring Boot REST API
    ├── src/
    │   ├── main/
    │   │   ├── java/com/gohydigital/api/
    │   │   │   ├── controller/
    │   │   │   │   └── ContactController.java  # POST /api/contact, GET /api/contact/health
    │   │   │   ├── dto/
    │   │   │   │   ├── ContactRequestDto.java   # Input validation
    │   │   │   │   └── ApiResponseDto.java      # Standard JSON response format
    │   │   │   ├── entity/
    │   │   │   │   └── ContactEnquiry.java      # JPA entity mapped to MySQL
    │   │   │   ├── repository/
    │   │   │   │   └── ContactRepository.java   # JpaRepository interface
    │   │   │   ├── service/
    │   │   │   │   └── ContactService.java      # Business logic & saving
    │   │   │   └── GoHyApiApplication.java      # Spring Boot starter
    │   │   └── resources/
    │   │       ├── application.properties       # MySQL connection & server port
    │   │       └── schema.sql                   # Optional SQL DDL reference
    │   └── test/                                # Basic Spring Boot test
    ├── pom.xml                                  # Maven dependencies
    └── mvnw / mvnw.cmd                          # Maven wrapper
```

---

## 3. Database Schema Design (MySQL)

A single relational table `contact_enquiries` stores all submissions from the consultation modal and contact form.

### Table: `contact_enquiries`
| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `BIGINT` | `PRIMARY KEY AUTO_INCREMENT` | Unique identifier for each inquiry |
| `name` | `VARCHAR(100)` | `NOT NULL` | Full name of the client (2–100 chars) |
| `phone` | `VARCHAR(20)` | `NOT NULL` | Phone number (10-digit standard) |
| `message` | `TEXT` | `NOT NULL` | Client message or project details |
| `source` | `VARCHAR(50)` | `DEFAULT 'CONTACT_FORM'` | Source (`CONTACT_FORM`, `CONSULTATION_MODAL`) |
| `status` | `VARCHAR(30)` | `DEFAULT 'NEW'` | Workflow status (`NEW`, `CONTACTED`, `RESOLVED`) |
| `created_at` | `DATETIME` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamp of submission |

### SQL DDL Statement:
```sql
CREATE DATABASE IF NOT EXISTS gohy_db;
USE gohy_db;

CREATE TABLE IF NOT EXISTS contact_enquiries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    source VARCHAR(50) DEFAULT 'CONTACT_FORM',
    status VARCHAR(30) DEFAULT 'NEW',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. Backend Design (Java & Spring Boot)

### 4.1 Dependencies (`pom.xml`)
- `spring-boot-starter-web`: REST endpoints, Jackson JSON mapping, embedded Tomcat.
- `spring-boot-starter-data-jpa`: Hibernate ORM and Spring Data repositories.
- `spring-boot-starter-validation`: Bean validation annotations (`@NotBlank`, `@Size`, `@Pattern`).
- `mysql-connector-j`: MySQL JDBC driver.

### 4.2 Endpoint Specifications

#### `POST /api/contact`
- **Purpose:** Submit a new contact or consultation inquiry.
- **Request Body (JSON):**
  ```json
  {
    "name": "Avinash Sharma",
    "phone": "9618790401",
    "message": "I need a redesign for my healthcare company website.",
    "source": "CONTACT_FORM"
  }
  ```
- **Validation Rules:**
  - `name`: Not blank, between 2 and 100 characters.
  - `phone`: Not blank, regex check for 10-digit numeric value (`^[6-9]\d{9}$` or `^\+?[0-9]{10,14}$`).
  - `message`: Not blank, minimum 10 characters.
- **Response (HTTP 201 Created):**
  ```json
  {
    "success": true,
    "message": "Thank you! Your enquiry has been received. Our team will contact you shortly.",
    "enquiryId": 1
  }
  ```
- **Error Response (HTTP 400 Bad Request):**
  ```json
  {
    "success": false,
    "message": "Validation failed",
    "errors": {
      "phone": "Please enter a valid 10-digit phone number"
    }
  }
  ```

#### `GET /api/contact/health`
- **Purpose:** Simple health check endpoint to test backend connectivity from frontend.
- **Response (HTTP 200 OK):**
  ```json
  {
    "status": "UP",
    "timestamp": "2026-11-28T12:00:00"
  }
  ```

### 4.3 CORS Configuration
Allow requests from React development server (`http://localhost:5173` or `http://localhost:3000`) with `@CrossOrigin` or a simple `WebMvcConfigurer`.

---

## 5. Frontend Design (React + Bootstrap 5 + CSS)

### 5.1 Component Breakdown
1. **`Navbar`**:
   - Fixed top with dark glassmorphism (`backdrop-blur`).
   - Smooth navigation anchor links (`#portfolio`, `#services`, `#technologies`, `#contact`).
   - "Free Consultation" button opening the modal.
   - Mobile hamburger menu with clean toggle animation.
2. **`Hero`**:
   - High-impact headline: "Complete Web Services & Digital Marketing Solutions".
   - Agency credentials and dual CTA buttons.
   - Interactive developer card preview (IDE code snippet, deployment status, real-time agency metrics).
3. **`WhyChooseUs`**:
   - 3 cards: High-Performance Websites, Full-Stack Architecture, Enterprise Security.
4. **`Portfolio`**:
   - Category filter pills: All, Corporate, Healthcare, Education.
   - 9 verified client cards with external link indicators and tags.
5. **`Capabilities`**:
   - Interactive tab switcher: Web Development, Backend Infrastructure, Digital Marketing.
6. **`TechStack`**:
   - Categorized badges with icons (Frontend, Backend, Database, Cloud/DevOps, Tools).
7. **`Testimonials`**:
   - Carousel or card grid featuring verified client reviews (Robestek, Magnum Clinic, Hari Sai, Facile, Mallikarjuna).
8. **`Services`**:
   - 6 detailed cards highlighting Web Development, E-Commerce, Digital Marketing (featured), Maintenance, UI/UX, Redesign.
9. **`ContactSection`**:
   - Split layout: Form with live validation on left; Hyderabad office address, hours, Google Maps, Phone, and WhatsApp on right.
10. **`ConsultationModal`**:
    - Clean modal triggered on demand when user clicks "Free Consultation", without recurring intrusive popups.
11. **`FloatingActions`**:
    - Floating WhatsApp pill and Quick Call button.
12. **`Footer`**:
    - Sitemap columns, social links (Instagram, LinkedIn, Facebook), and updated copyright year.

### 5.2 Form State & User Experience
- React standard `useState` for form fields (`name`, `phone`, `message`).
- Status state: `'idle' | 'submitting' | 'success' | 'error'`.
- Instant inline feedback on validation errors.
- Smooth submission confirmation without page reloads.

---

## 6. Step-by-Step Implementation Roadmap

| Phase | Description | Deliverables |
| :--- | :--- | :--- |
| **Phase 1: Environment & Project Setup** | Initialize standard React + Vite frontend and Spring Boot backend folders. Verify MySQL connectivity. | Folder scaffolding, `package.json`, `pom.xml`, `application.properties`. |
| **Phase 2: Database & Backend API** | Implement MySQL table, JPA entity, repository, service, DTOs, and REST controller in Spring Boot. | Working `POST /api/contact` endpoint verified with curl/Postman. |
| **Phase 3: Frontend Layout & Theme** | Set up Bootstrap 5, custom dark theme CSS variables (`#0EAD69`, dark surfaces), and typography (`Inter`). | Base page shell, colors, and responsive grid ready. |
| **Phase 4: Component Implementation** | Build Navbar, Hero, Portfolio, Services, TechStack, Testimonials, and Footer step by step. | Complete visual presentation matching and improving on GoHy Digitals. |
| **Phase 5: API Integration & Form Handling** | Connect Contact Form and Consultation Modal to Spring Boot backend API with error/success handling. | End-to-end form submission with persisted data in MySQL. |
| **Phase 6: Testing, Polish & Review** | Test mobile responsiveness, form validation edge cases, cross-browser styling, and review against audit document. | Final walkthrough ready for presentation. |

---

## 7. Approval Gate

> [!IMPORTANT]
> **No code will be executed or created until user review and approval.**
> Review both `docs/reference-audit.md` and `docs/implementation-plan.md`. Once approved, we will begin with Phase 1.
