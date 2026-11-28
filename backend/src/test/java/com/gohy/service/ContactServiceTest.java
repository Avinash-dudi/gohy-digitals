package com.gohy.service;

import com.gohy.dto.ContactRequestDTO;
import com.gohy.dto.ContactResponseDTO;
import com.gohy.entity.ContactEnquiry;
import com.gohy.repository.ContactEnquiryRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * ContactServiceTest — Unit Tests for the Business Logic Layer
 *
 * Beginner Java Full-Stack Testing Concepts:
 * 1. @ExtendWith(MockitoExtension.class):
 *    - Integrates the Mockito testing framework with JUnit 5.
 *    - Automatically initializes all fields annotated with @Mock and @InjectMocks
 *      without requiring Spring or a running database.
 *
 * 2. @Mock vs. @InjectMocks:
 *    - @Mock: Creates a simulated, "dummy" instance of ContactEnquiryRepository.
 *      It records method calls and returns canned answers, completely bypassing MySQL.
 *    - @InjectMocks: Creates a real instance of ContactService and automatically injects
 *      the mocked repository into its constructor.
 *
 * 3. Unit Test Isolation:
 *    - Because the repository is mocked, these tests execute in milliseconds and verify
 *      pure Java business logic (validation, trimming, DTO-to-entity mapping, and response mapping).
 */
@ExtendWith(MockitoExtension.class)
class ContactServiceTest {

    @Mock
    private ContactEnquiryRepository contactEnquiryRepository;

    @InjectMocks
    private ContactService contactService;

    @Test
    @DisplayName("Should successfully map request DTO, invoke repository save, and return structured response DTO")
    void shouldSaveValidContactEnquirySuccessfully() {
        // 1. Arrange: Prepare valid test data
        ContactRequestDTO request = new ContactRequestDTO(
                "Rahul Sharma",
                "9876543210",
                "Looking for complete web development and digital marketing services."
        );

        // Instruct the mock repository what to return when save() is called
        ContactEnquiry mockSavedEntity = new ContactEnquiry(
                "Rahul Sharma",
                "9876543210",
                "Looking for complete web development and digital marketing services."
        );
        mockSavedEntity.setId(101L);
        mockSavedEntity.setCreatedAt(LocalDateTime.now());

        when(contactEnquiryRepository.save(any(ContactEnquiry.class))).thenReturn(mockSavedEntity);

        // 2. Act: Call the service method
        ContactResponseDTO response = contactService.saveEnquiry(request);

        // 3. Assert: Verify the response and interactions
        assertThat(response).isNotNull();
        assertThat(response.isSuccess()).isTrue();
        assertThat(response.getId()).isEqualTo(101L);
        assertThat(response.getName()).isEqualTo("Rahul Sharma");
        assertThat(response.getMessage()).contains("Enquiry received successfully");
        assertThat(response.getCreatedAt()).isNotNull();

        // Verify that the repository's save method was called exactly once
        verify(contactEnquiryRepository, times(1)).save(any(ContactEnquiry.class));
    }

    @Test
    @DisplayName("Should trim leading and trailing whitespace from input fields before entity persistence")
    void shouldTrimWhitespaceFromInputFields() {
        // 1. Arrange: Input with excessive whitespace
        ContactRequestDTO request = new ContactRequestDTO(
                "   Priya Patel   ",
                "9812345678",
                "   Please provide an e-commerce website quotation.   "
        );

        ContactEnquiry savedEntity = new ContactEnquiry("Priya Patel", "9812345678", "Please provide an e-commerce website quotation.");
        savedEntity.setId(102L);
        savedEntity.setCreatedAt(LocalDateTime.now());

        when(contactEnquiryRepository.save(any(ContactEnquiry.class))).thenReturn(savedEntity);

        // 2. Act: Execute service
        contactService.saveEnquiry(request);

        // 3. Assert: Capture the entity passed into repository.save() to check trimmed values
        ArgumentCaptor<ContactEnquiry> entityCaptor = ArgumentCaptor.forClass(ContactEnquiry.class);
        verify(contactEnquiryRepository).save(entityCaptor.capture());

        ContactEnquiry capturedEntity = entityCaptor.getValue();
        assertThat(capturedEntity.getName()).isEqualTo("Priya Patel");
        assertThat(capturedEntity.getPhone()).isEqualTo("9812345678");
        assertThat(capturedEntity.getMessage()).isEqualTo("Please provide an e-commerce website quotation.");
    }

    @Test
    @DisplayName("Should propagate runtime exception when repository persistence fails")
    void shouldPropagateExceptionWhenRepositoryFails() {
        // 1. Arrange: Simulate unexpected database/repository failure
        ContactRequestDTO request = new ContactRequestDTO(
                "John Doe",
                "9123456780",
                "Inquiring about UI/UX redesign services."
        );

        when(contactEnquiryRepository.save(any(ContactEnquiry.class)))
                .thenThrow(new RuntimeException("Simulated data access failure"));

        // 2. Act & Assert: Verify that the exception is thrown and not silently swallowed
        assertThrows(RuntimeException.class, () -> contactService.saveEnquiry(request));

        verify(contactEnquiryRepository, times(1)).save(any(ContactEnquiry.class));
    }
}
