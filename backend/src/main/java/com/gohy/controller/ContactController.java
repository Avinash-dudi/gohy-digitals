package com.gohy.controller;

import com.gohy.dto.ContactRequestDTO;
import com.gohy.dto.ContactResponseDTO;
import com.gohy.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * ContactController — REST API Presentation Layer
 *
 * Beginner Java Full-Stack Concepts:
 * 1. @RestController:
 *    - Combines @Controller and @ResponseBody.
 *    - Informs Spring MVC that methods in this class return domain data serialized directly into
 *      JSON responses (rather than rendering an HTML view template).
 *
 * 2. @RequestMapping("/api/contact"):
 *    - Establishes the base URI path for all endpoints in this controller.
 *    - Matches the proxy configuration in the React frontend (frontend/vite.config.js).
 *
 * 3. @CrossOrigin:
 *    - Configures Cross-Origin Resource Sharing (CORS).
 *    - Permits the React development server running on http://localhost:5173 to send HTTP requests
 *      to this backend without being blocked by browser origin policies.
 *
 * 4. @PostMapping & @RequestBody:
 *    - Maps HTTP POST requests to this method.
 *    - @RequestBody instructs Jackson to read the incoming JSON payload from the HTTP request body
 *      and deserialize it into a ContactRequestDTO object.
 *
 * 5. @Valid:
 *    - Triggers Jakarta Bean Validation on the incoming ContactRequestDTO before executing the method.
 *    - If any field violates constraints (@NotBlank, @Pattern, @Size), Spring intercepts the request
 *      and throws a MethodArgumentNotValidException.
 *
 * 6. @ExceptionHandler:
 *    - Captures validation exceptions and converts them into structured HTTP 400 Bad Request responses
 *      with field-by-field error descriptions.
 */
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ContactController {

    private final ContactService contactService;

    /**
     * Constructor injection of the ContactService dependency.
     */
    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    /**
     * POST /api/contact — Submits and stores a new contact enquiry.
     *
     * @param request the validated request payload
     * @return HTTP 201 Created with the response DTO
     */
    @PostMapping
    public ResponseEntity<ContactResponseDTO> submitContact(@Valid @RequestBody ContactRequestDTO request) {
        ContactResponseDTO response = contactService.saveEnquiry(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    /**
     * GET /api/contact/health — Simple lightweight health check endpoint.
     * Useful for verifying controller routing without triggering database queries.
     *
     * @return HTTP 200 OK with status message
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "UP");
        status.put("service", "GoHy Digitals Contact API");
        return ResponseEntity.ok(status);
    }

    /**
     * Exception Handler for validation errors (@Valid).
     * Collects all field validation failures and returns a clean HTTP 400 Bad Request JSON response.
     *
     * @param ex the validation exception thrown by Spring
     * @return HTTP 400 Bad Request with a map of field names to error messages
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();

        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            errors.put(error.getField(), error.getDefaultMessage());
        }

        Map<String, Object> responseBody = new HashMap<>();
        responseBody.put("success", false);
        responseBody.put("message", "Validation failed. Please correct the invalid fields.");
        responseBody.put("errors", errors);

        return new ResponseEntity<>(responseBody, HttpStatus.BAD_REQUEST);
    }
}
