package com.gohy.service;

import com.gohy.dto.ContactRequestDTO;
import com.gohy.dto.ContactResponseDTO;
import com.gohy.entity.ContactEnquiry;
import com.gohy.repository.ContactEnquiryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * ContactService — Business Logic Layer
 *
 * Beginner Java Full-Stack Concepts:
 * 1. @Service:
 *    - Marks this class as a Spring Service component in the service layer.
 *    - Spring automatically instantiates it as a singleton bean and manages its lifecycle.
 *
 * 2. Constructor Injection:
 *    - We inject ContactEnquiryRepository through the class constructor.
 *    - Why constructor injection over field injection (@Autowired on private fields)?
 *      a) Immutability: The repository reference can be declared `final`.
 *      b) Testability: Makes unit testing straightforward by allowing mock repositories to be passed directly.
 *      c) Safety: Prevents NullPointerExceptions by ensuring the class cannot be instantiated without its dependencies.
 *
 * 3. @Transactional:
 *    - Ensures the database operation runs within a managed transaction.
 *    - If an error occurs, changes are rolled back automatically to maintain data consistency.
 *
 * 4. Separation of Concerns (DTO to Entity Mapping):
 *    - Receives a clean, validated ContactRequestDTO from the controller.
 *    - Converts it into a persistent ContactEnquiry entity.
 *    - Saves it through the repository.
 *    - Converts the saved entity back into a structured ContactResponseDTO for the caller.
 */
@Service
public class ContactService {

    private final ContactEnquiryRepository contactEnquiryRepository;

    /**
     * Constructor injection of the repository dependency.
     * In modern Spring (4.3+), if a class has a single constructor, @Autowired is implicit and optional.
     */
    public ContactService(ContactEnquiryRepository contactEnquiryRepository) {
        this.contactEnquiryRepository = contactEnquiryRepository;
    }

    /**
     * Processes and saves an incoming contact enquiry.
     *
     * @param request the validated enquiry data transfer object
     * @return a structured response DTO with persistence details
     */
    @Transactional
    public ContactResponseDTO saveEnquiry(ContactRequestDTO request) {
        // 1. Map DTO to Entity
        ContactEnquiry enquiry = new ContactEnquiry(
                request.getName().trim(),
                request.getPhone().trim(),
                request.getMessage().trim()
        );

        // 2. Persist to database via repository
        ContactEnquiry savedEnquiry = contactEnquiryRepository.save(enquiry);

        // 3. Map Entity to Response DTO
        return new ContactResponseDTO(
                true,
                "Enquiry received successfully. Our team will contact you shortly.",
                savedEnquiry.getId(),
                savedEnquiry.getName(),
                savedEnquiry.getCreatedAt()
        );
    }
}
