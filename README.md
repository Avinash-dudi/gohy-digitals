# GoHy Digitals — Full-Stack Web Application & Contact API

A modern, high-performance full-stack web application built for **GoHy Digitals** (a professional digital agency specializing in Web Development, Mobile App Development, SEO, Digital Marketing, and UI/UX Design).

The application features a responsive React single-page application (SPA) on the frontend and an enterprise-grade Spring Boot REST API on the backend, structured according to industry-standard layered architecture.

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Project Objectives](#2-project-objectives)
- [3. Key Features](#3-key-features)
- [4. Technologies Used](#4-technologies-used)
- [5. Frontend Architecture](#5-frontend-architecture)
- [6. Backend Architecture](#6-backend-architecture)
- [7. Project Directory Structure](#7-project-directory-structure)
- [8. Frontend Setup Instructions](#8-frontend-setup-instructions)
- [9. Backend Setup Instructions](#9-backend-setup-instructions)
- [10. API Endpoint Documentation](#10-api-endpoint-documentation)
- [11. Database Configuration for Future Use](#11-database-configuration-for-future-use)
- [12. Unit Testing Instructions](#12-unit-testing-instructions)
- [13. Current Status & Known Limitations](#13-current-status--known-limitations)
- [14. Future Improvements](#14-future-improvements)

---

## 1. Project Overview

**GoHy Digitals** showcases the services, portfolio, client testimonials, agency statistics, and contact channels of a digital marketing and software development agency based in Hyderabad, India. 

The application is structured into two decoupled subsystems:
1. **Frontend**: A client-side Single Page Application built with **React 18**, **Vite**, **Bootstrap 5**, and custom CSS design systems supporting light/dark themes.
2. **Backend**: A RESTful microservice built with **Java 17+ / 25**, **Spring Boot 3.3.5**, **Spring Data JPA**, and **Hibernate**, providing a structured API endpoint for incoming contact enquiries.

---

## 2. Project Objectives

1. **Brand Presence**: Deliver a modern, authentic web presence for GoHy Digitals matching verified real-world business details, services, and live portfolio projects.
2. **Full-Stack Decoupling**: Separate visual rendering (React) from business logic and data persistence (Spring Boot) via clean REST APIs and DTOs.
3. **Layered Architecture**: Adhere strictly to the **Controller $\rightarrow$ Service $\rightarrow$ Repository $\rightarrow$ Entity** pattern for maintainability, testability, and security.
4. **Resilience & Fallback**: Implement graceful error handling with loading spinners, duplicate submission prevention, and an interactive WhatsApp handoff when the backend database is offline.
5. **Educational Excellence**: Provide readable, beginner-friendly code with clear documentation suitable for academic and internship evaluations.

---

## 3. Key Features

- **Modern Hero Section**: High-impact agency banner with verified value propositions and direct consultation triggers.
- **Why Choose Us**: 6 verified agency strengths highlighting delivery speed, client satisfaction, and custom solutions.
- **Verified Portfolio Showcase**: 9 real-world projects categorized across E-Commerce, Corporate, and Web Applications with live external links.
- **Service Offerings**: 6 core digital services with detailed deliverables and feature highlights.
- **Agency Statistics**: Counter metrics showcasing 50+ completed projects, 40+ happy clients, and 99% satisfaction rate.
- **Client Testimonials**: Verified client reviews with ratings and company attributions.
- **Dual Contact Channels**:
  - Direct Spring Boot REST API submission (`POST /api/contact`).
  - Standby WhatsApp handoff (`https://wa.me/917799574077` / `+91 77995 74077`) with pre-filled customer details.
- **Theme Switching**: Light and Dark mode toggle with persistent state stored in `localStorage`.
- **Accessibility & Security**: All external links use `rel="noopener noreferrer"` and `target="_blank"`, landmarks follow semantic HTML5, and forms implement client and server-side validation.

---

## 4. Technologies Used

### Frontend
- **React 18.3**: Declarative UI component library.
- **Vite 5.4**: Next-generation frontend build tool and dev server.
- **Bootstrap 5.3 & Bootstrap Icons 1.11**: Responsive grid and iconography.
- **Native JavaScript Fetch API**: Lightweight, zero-dependency HTTP communication.

### Backend
- **Java 17+ / Java 25**: Core object-oriented programming language.
- **Spring Boot 3.3.5**: Rapid enterprise application framework.
- **Spring Web**: MVC framework for building RESTful web services.
- **Spring Data JPA & Hibernate**: Object-Relational Mapping (ORM) and repository abstractions.
- **Jakarta Bean Validation**: Declarative input validation annotations (`@NotBlank`, `@Size`, `@Pattern`).
- **MySQL Connector/J 8.3**: Relational database driver.
- **Apache Maven 3.9**: Build automation and dependency management.
- **JUnit 5 & Mockito**: Unit testing and dependency mocking.

---

## 5. Frontend Architecture

The frontend follows a component-driven architecture:

```
src/
├── main.jsx                     # Application bootstrap and DOM mounting
├── App.jsx                      # Root component, theme state, layout wrapper
├── index.css                    # Design system variables (light & dark theme)
├── services/
│   └── contactApi.js            # Network service: fetch() calls to /api/contact
└── components/
    ├── Navbar.jsx               # Navigation bar, mobile menu, theme switch
    ├── Hero.jsx                 # Hero section with primary CTAs
    ├── WhyChooseUs.jsx          # Agency advantages grid
    ├── Portfolio.jsx            # 9 verified live portfolio cards
    ├── Services.jsx             # 6 service capability cards
    ├── Statistics.jsx           # Quantitative achievement metrics
    ├── Testimonials.jsx         # Client reviews and ratings
    ├── ContactSection.jsx       # Physical address, hours, direct contact details
    ├── ContactForm.jsx          # Reusable enquiry form with API & WhatsApp fallback
    ├── ConsultationModal.jsx    # Accessible modal embedding ContactForm
    ├── FloatingWhatsApp.jsx     # Floating WhatsApp quick-connect button
    └── Footer.jsx               # Footer links, social icons, copyright
```

---

## 6. Backend Architecture

The backend implements a classic four-tier enterprise architecture:

```
com.gohy/
├── GoHyApplication.java         # Spring Boot entry point (@SpringBootApplication)
├── dto/
│   ├── ContactRequestDTO.java   # Validated incoming payload (name, phone, message)
│   └── ContactResponseDTO.java  # Structured outgoing response (id, timestamp, status)
├── controller/
│   └── ContactController.java   # REST Controller: /api/contact endpoints & error mapping
├── service/
│   └── ContactService.java      # Business logic, DTO <-> Entity mapping, @Transactional
├── repository/
│   └── ContactEnquiryRepository.java # Spring Data JPA interface extending JpaRepository
└── entity/
    └── ContactEnquiry.java      # JPA entity mapped to 'contact_enquiries' table
```

### Flow of Execution:
$$\text{HTTP Request} \xrightarrow{} \text{ContactController} \xrightarrow{\text{DTO}} \text{ContactService} \xrightarrow{\text{Entity}} \text{ContactEnquiryRepository} \xrightarrow{} \text{MySQL DB}$$

---

## 7. Project Directory Structure

```
GOHY/
├── backend/
│   ├── pom.xml                  # Maven build configuration and dependencies
│   └── src/
│       ├── main/
│       │   ├── java/com/gohy/   # Java source packages (controller, service, repository, etc.)
│       │   └── resources/
│       │       └── application.properties # App & database configuration placeholders
│       └── test/
│           └── java/com/gohy/   # Unit tests (ContactServiceTest, ContactControllerTest)
├── frontend/
│   ├── index.html               # Single page HTML entry point
│   ├── package.json             # NPM project manifest
│   ├── vite.config.js           # Vite dev server and /api proxy configuration
│   └── src/                     # React components, styles, and API utilities
├── docs/                        # Project audit reports and architecture guides
└── README.md                    # Project documentation (this file)
```

---

## 8. Frontend Setup Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

### Steps
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Access the web application in your browser:
   ```
   http://localhost:5173
   ```
5. Build for production:
   ```bash
   npm run build
   ```

---

## 9. Backend Setup Instructions

### Prerequisites
- Java JDK 17 or higher (tested on Java 25 LTS)
- Apache Maven 3.9+

### Steps
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Compile and package the application:
   ```bash
   mvn clean compile
   ```
3. Run the unit test suite:
   ```bash
   mvn test
   ```
4. Run the Spring Boot application (requires active MySQL connection):
   ```bash
   mvn spring-boot:run
   ```

---

## 10. API Endpoint Documentation

### Base URL: `/api/contact`

#### 1. Submit Contact Enquiry
- **Method**: `POST`
- **URL**: `/api/contact`
- **Headers**: `Content-Type: application/json`

**Sample Request Body**:
```json
{
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "message": "We need a custom web application for our digital agency."
}
```

**Success Response (`HTTP 201 Created`)**:
```json
{
  "success": true,
  "message": "Enquiry received successfully. Our team will contact you shortly.",
  "id": 1,
  "name": "Rahul Sharma",
  "createdAt": "2026-11-28T19:45:00"
}
```

**Validation Error Response (`HTTP 400 Bad Request`)**:
```json
{
  "success": false,
  "message": "Validation failed. Please correct the invalid fields.",
  "errors": {
    "phone": "Phone number must be exactly 10 numeric digits.",
    "name": "Name must be between 2 and 100 characters."
  }
}
```

#### 2. Health Check
- **Method**: `GET`
- **URL**: `/api/contact/health`
- **Response (`HTTP 200 OK`)**:
  ```json
  {
    "service": "GoHy Digitals Contact API",
    "status": "UP"
  }
  ```

---

## 11. Database Configuration & Environment Setup

The Spring Boot backend uses environment variables for sensitive database credentials to ensure zero credentials are committed to version control.

In `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/gohy_digitals?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

To run the application with environment credentials:
```powershell
# Set environment variables for the session
$env:DB_URL="jdbc:mysql://localhost:3306/gohy_digitals"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="<YourSecurePassword>"

# Run the Spring Boot backend
mvn spring-boot:run
```

---

## 12. Unit Testing Instructions

The backend includes a comprehensive, isolated unit testing suite that uses **JUnit 5** and **Mockito**. Tests run without requiring an active MySQL database connection.

### Run Tests:
```bash
cd backend
mvn test
```

### Test Classes:
1. `ContactServiceTest`:
   - Validates DTO-to-entity transformation.
   - Verifies `contactEnquiryRepository.save()` invocation using Mockito.
   - Ensures response DTO mapping accuracy.
2. `ContactControllerTest`:
   - Validates HTTP response codes (`201 Created` for valid payloads).
   - Validates Bean Validation rules (`400 Bad Request` on invalid name, phone, or message).
   - Verifies `/api/contact/health` status endpoint.

**Test Results**: 8 tests run, 0 failures, 0 errors, 100% pass rate.

---

## 13. Current Status

- **Frontend**: 100% implemented, responsive, and tested across Dark and Light modes.
- **Backend Architecture & Unit Tests**: 100% compiled, verified, and unit-tested (8/8 tests passed).
- **MySQL Integration**: Live database persistence is **verified and operational** on `gohy_digitals`. Incoming enquiries submitted via `POST /api/contact` are committed to the `contact_enquiries` table with auto-incrementing primary keys.
- **WhatsApp Fallback**: Standby fail-safe active. If the Spring Boot service is unreachable, visitors can seamlessly submit their enquiry via WhatsApp (+91 77995 74077) without losing form data.
- **Local Development**: Configured for local development with a seamless Vite proxy on port 5173 routing API traffic to port 8080.

---

## 14. Future Improvements

1. Implement automated email notifications (via JavaMailSender) to agency administrators upon new enquiry submission.
2. Add an authenticated admin dashboard (Spring Security + JWT) for viewing and managing incoming leads.
3. Containerize both frontend and backend using Docker and Docker Compose.
4. Deploy to cloud infrastructure (e.g., AWS EC2/ECS or Render + Railway).
