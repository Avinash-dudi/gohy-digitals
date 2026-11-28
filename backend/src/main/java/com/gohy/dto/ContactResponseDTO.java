package com.gohy.dto;

import java.time.LocalDateTime;

/**
 * ContactResponseDTO — Data Transfer Object for Outgoing API Responses
 *
 * Beginner Java Full-Stack Concepts:
 * 1. Purpose of Response DTO:
 *    - Controls exactly what information is returned to the client.
 *    - Provides a standardized, professional JSON format with a status flag, message,
 *      generated identifier, and timestamp.
 */
public class ContactResponseDTO {

    private boolean success;
    private String message;
    private Long id;
    private String name;
    private LocalDateTime createdAt;

    /**
     * Default no-argument constructor.
     */
    public ContactResponseDTO() {
    }

    /**
     * Parameterized constructor for successful response.
     */
    public ContactResponseDTO(boolean success, String message, Long id, String name, LocalDateTime createdAt) {
        this.success = success;
        this.message = message;
        this.id = id;
        this.name = name;
        this.createdAt = createdAt;
    }

    /**
     * Convenience constructor for error or acknowledgment messages without database entity details.
     */
    public ContactResponseDTO(boolean success, String message) {
        this.success = success;
        this.message = message;
    }

    // =========================================================================
    // Getters and Setters
    // =========================================================================

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "ContactResponseDTO{" +
                "success=" + success +
                ", message='" + message + '\'' +
                ", id=" + id +
                ", name='" + name + '\'' +
                ", createdAt=" + createdAt +
                '}';
    }
}
