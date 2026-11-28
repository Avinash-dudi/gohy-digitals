package com.gohy.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * ContactRequestDTO — Data Transfer Object for Incoming Contact Enquiries
 *
 * Beginner Java Full-Stack Concepts:
 * 1. What is a DTO (Data Transfer Object)?
 *    - A DTO is a plain Java class designed specifically to carry data between processes
 *      (e.g., from the React frontend JSON request over HTTP into the Spring Boot backend).
 *    - Why not use the Entity directly?
 *      Separating DTOs from Entities protects internal database schemas, prevents over-posting
 *      vulnerabilities, and decouples API contracts from database table structures.
 *
 * 2. Jakarta Bean Validation Annotations:
 *    - @NotBlank: Verifies the string is not null and contains at least one non-whitespace character.
 *    - @Size: Enforces minimum and maximum character lengths.
 *    - @Pattern: Validates the string against a regular expression (e.g. exactly 10 digits for mobile).
 */
public class ContactRequestDTO {

    @NotBlank(message = "Name is required and cannot be blank.")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
    private String name;

    @NotBlank(message = "Phone number is required.")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone number must be exactly 10 numeric digits.")
    private String phone;

    @NotBlank(message = "Message is required and cannot be blank.")
    @Size(min = 10, max = 2000, message = "Message must be at least 10 characters long.")
    private String message;

    /**
     * Default no-argument constructor.
     * Required by Jackson (the JSON serializer/deserializer) to convert JSON into this Java object.
     */
    public ContactRequestDTO() {
    }

    /**
     * Parameterized constructor.
     */
    public ContactRequestDTO(String name, String phone, String message) {
        this.name = name;
        this.phone = phone;
        this.message = message;
    }

    // =========================================================================
    // Getters and Setters
    // =========================================================================

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "ContactRequestDTO{" +
                "name='" + name + '\'' +
                ", phone='" + phone + '\'' +
                ", message='" + (message != null && message.length() > 30 ? message.substring(0, 30) + "..." : message) + '\'' +
                '}';
    }
}
