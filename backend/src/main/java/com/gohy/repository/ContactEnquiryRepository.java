package com.gohy.repository;

import com.gohy.entity.ContactEnquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * ContactEnquiryRepository — Data Access Object (DAO) Interface
 *
 * Beginner Java Full-Stack Concepts:
 * 1. JpaRepository<ContactEnquiry, Long>:
 *    - Extends Spring Data JPA's generic JpaRepository interface.
 *    - Type Parameters:
 *      a) ContactEnquiry: The entity class this repository manages.
 *      b) Long: The type of the primary key (@Id) field.
 *
 * 2. Inherited Methods Out-of-the-Box:
 *    - Spring Data JPA dynamically generates the implementation at runtime!
 *    - You automatically get:
 *      - save(entity): INSERT or UPDATE a record.
 *      - findById(id): SELECT record by primary key.
 *      - findAll(): SELECT all records.
 *      - count(): Returns total row count.
 *      - deleteById(id): DELETE a record.
 *    - No raw SQL or boilerplate JDBC code needed.
 *
 * 3. @Repository:
 *    - Spring stereotype annotation indicating this component handles database access.
 *    - Enables automatic exception translation (converts low-level SQLExceptions into
 *      Spring's DataAccessException hierarchy).
 */
@Repository
public interface ContactEnquiryRepository extends JpaRepository<ContactEnquiry, Long> {
    // Standard CRUD operations are fully inherited from JpaRepository.
    // No custom queries are needed for this phase.
}
