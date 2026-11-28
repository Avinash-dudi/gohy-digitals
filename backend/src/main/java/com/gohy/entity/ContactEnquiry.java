package com.gohy.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * ContactEnquiry Entity — Maps to the 'contact_enquiries' table in MySQL
 *
 * Beginner Java Full-Stack Concepts:
 * 1. @Entity:
 *    - Marks this class as a persistent Java Persistence API (JPA) domain object.
 *    - Hibernate reads this annotation to automatically map the class to a relational table.
 *
 * 2. @Table(name = "contact_enquiries"):
 *    - Specifies the exact name of the table in the MySQL database.
 *    - By default, JPA would use the class name ("contact_enquiry"), but @Table gives explicit control.
 *
 * 3. @Id & @GeneratedValue(strategy = GenerationType.IDENTITY):
 *    - @Id marks the primary key of the table.
 *    - GenerationType.IDENTITY delegates ID generation to MySQL's native AUTO_INCREMENT feature.
 *
 * 4. @Column:
 *    - Defines column constraints (nullable, length, columnDefinition, updatable) directly in Java code.
 *
 * 5. @PrePersist:
 *    - A JPA lifecycle callback annotation. Hibernate automatically invokes this method
 *      right before the entity is inserted (INSERT) into the database, guaranteeing a timestamp.
 */
@Entity
@Table(name = "contact_enquiries")
public class ContactEnquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "phone", nullable = false, length = 20)
    private String phone;

    @Column(name = "message", nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /**
     * Default no-argument constructor.
     * REQUIRED by JPA specification so Hibernate can instantiate the entity via reflection.
     */
    public ContactEnquiry() {
    }

    /**
     * Convenience constructor for creating new enquiries without manual ID or timestamp setting.
     *
     * @param name    the visitor's full name
     * @param phone   the visitor's phone number
     * @param message the visitor's enquiry or message
     */
    public ContactEnquiry(String name, String phone, String message) {
        this.name = name;
        this.phone = phone;
        this.message = message;
    }

    /**
     * JPA Lifecycle Hook:
     * Automatically sets the createdAt timestamp to the current system time before insertion.
     */
    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }

    // =========================================================================
    // Getters and Setters (Encapsulation)
    // =========================================================================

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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "ContactEnquiry{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", phone='" + phone + '\'' +
                ", message='" + (message != null && message.length() > 30 ? message.substring(0, 30) + "..." : message) + '\'' +
                ", createdAt=" + createdAt +
                '}';
    }
}
