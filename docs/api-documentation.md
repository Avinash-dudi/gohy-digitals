# GoHy Digitals — REST API Documentation

This document describes the REST API endpoints provided by the **GoHy Digitals** Spring Boot backend service.

---

## 1. Overview & Base Configuration

- **Base URI**: `http://localhost:8080/api/contact`
- **Frontend Proxied Path**: `/api/contact` (via Vite development proxy on `http://localhost:5173`)
- **Supported Formats**: JSON (`application/json`)
- **Authentication**: Public (no API key required for client enquiry submission)
- **Current Integration Note**: Full-stack integration is complete and verified. Enquiries submitted to this endpoint are validated and persisted to the MySQL database (`gohy_digitals.contact_enquiries`).

---

## 2. API Endpoints

### 1. Submit Contact Enquiry

Submits a new customer project enquiry to GoHy Digitals.

- **Endpoint**: `/api/contact`
- **HTTP Method**: `POST`
- **Request Headers**:
  | Header | Value | Description |
  | :--- | :--- | :--- |
  | `Content-Type` | `application/json` | Specifies the JSON payload format |
  | `Accept` | `application/json` | Expects JSON in the response |

#### A. Request Body Schema

| Field Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `name` | String | **Required**, 2 to 100 characters, cannot be blank (`@NotBlank`, `@Size`) | Full name of the prospect |
| `phone` | String | **Required**, exactly 10 digits (`@NotBlank`, `@Pattern(regexp = "^[0-9]{10}$")`) | Indian mobile number without country prefix |
| `message` | String | **Required**, 10 to 2000 characters, cannot be blank (`@NotBlank`, `@Size`) | Project enquiry or service requirement description |

#### B. Sample Request Body

```json
{
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "message": "We need a complete website redesign and SEO services for our healthcare clinic."
}
```

---

#### C. Responses

##### 1. Success Response (`HTTP 201 Created`)
Returned when the request passes all validation checks and the record is persisted.

- **Status Code**: `201 Created`
- **Response Body**:
  ```json
  {
    "success": true,
    "message": "Enquiry received successfully. Our team will contact you shortly.",
    "id": 1,
    "name": "Rahul Sharma",
    "createdAt": "2026-11-28T19:45:00.123456"
  }
  ```
- **Field Definitions**:
  - `success` (boolean): `true` indicates successful processing.
  - `message` (string): Human-readable confirmation message.
  - `id` (integer/long): The generated database record identifier.
  - `name` (string): The customer name as recorded.
  - `createdAt` (string/ISO-8601): Server timestamp of enquiry receipt.

---

##### 2. Validation Error Response (`HTTP 400 Bad Request`)
Returned when the incoming payload violates one or more Jakarta Bean Validation constraints (`@Valid`).

- **Status Code**: `400 Bad Request`
- **Response Body**:
  ```json
  {
    "success": false,
    "message": "Validation failed. Please correct the invalid fields.",
    "errors": {
      "phone": "Phone number must be exactly 10 numeric digits.",
      "name": "Name must be between 2 and 100 characters.",
      "message": "Message must be at least 10 characters long."
    }
  }
  ```
- **Field Definitions**:
  - `success` (boolean): Always `false`.
  - `message` (string): General error summary.
  - `errors` (map): Key-value dictionary where keys correspond to field names (`name`, `phone`, `message`) and values contain the exact validation message.

---

##### 3. Backend Offline / Service Unavailable Behavior
If the Spring Boot service is not running or the database connection cannot be established:
- **Observed Behavior**: The browser's native `fetch()` encounters a connection error (`TypeError: Failed to fetch` or `502/503 Bad Gateway` from the proxy).
- **Client Handling (`contactApi.js`)**:
  - Catches the error and returns:
    ```javascript
    {
      success: false,
      isServerUnavailable: true,
      data: null,
      errors: {},
      message: "Unable to reach the backend server. Direct online submission is temporarily unavailable."
    }
    ```
- **UI Behavior (`ContactForm.jsx`)**:
  - Automatically renders the **WhatsApp Fallback Card**.
  - Displays: `"Online form submission is temporarily unavailable (backend service is currently offline)."`
  - Retains the user's name and message so work is not lost.
  - Offers a direct **"Continue to WhatsApp"** button (`https://wa.me/917799574077?text=...`) without forcing automatic popups or redirects.

---

### 2. Service Health Check

Lightweight endpoint used to verify that the Spring Boot Web layer is operating and routing requests properly.

- **Endpoint**: `/api/contact/health`
- **HTTP Method**: `GET`
- **Status Code**: `200 OK`
- **Response Body**:
  ```json
  {
    "service": "GoHy Digitals Contact API",
    "status": "UP"
  }
  ```

---

## 3. Summary of Input Validation Rules

| Rule | React Client Validation | Spring Boot Bean Validation |
| :--- | :--- | :--- |
| **Name Presence** | Checks `trimmedName !== ''` | `@NotBlank(message = "Name is required and cannot be blank.")` |
| **Name Length** | Enforces 2 to 50 characters | `@Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")` |
| **Phone Presence**| Checks `trimmedPhone !== ''` | `@NotBlank(message = "Phone number is required.")` |
| **Phone Format** | Strips non-digits; checks `length === 10` | `@Pattern(regexp = "^[0-9]{10}$", message = "Phone number must be exactly 10 numeric digits.")` |
| **Message Presence**| Checks `trimmedMessage !== ''` | `@NotBlank(message = "Message is required and cannot be blank.")` |
| **Message Length** | Checks `length >= 10` | `@Size(min = 10, max = 2000, message = "Message must be at least 10 characters long.")` |
