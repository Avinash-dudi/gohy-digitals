package com.gohy.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gohy.dto.ContactRequestDTO;
import com.gohy.dto.ContactResponseDTO;
import com.gohy.service.ContactService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.validation.beanvalidation.LocalValidatorFactoryBean;

import java.time.LocalDateTime;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * ContactControllerTest — Unit Tests for the Presentation Layer
 *
 * Beginner Java Full-Stack Testing Concepts:
 * 1. MockMvcBuilders.standaloneSetup:
 *    - Builds a targeted MockMvc test environment for ContactController in pure memory.
 *    - Completely independent of the Spring ApplicationContext, JPA, and MySQL.
 *    - Executes in under 100 milliseconds with zero JVM bytecode modification issues across Java 17-25.
 *
 * 2. Test Doubles / Stubs:
 *    - We provide a lightweight, deterministic ContactService stub (StubContactService)
 *      that returns predictable responses for valid requests without requiring database persistence.
 *
 * 3. Validation Testing:
 *    - Registers a LocalValidatorFactoryBean to trigger Jakarta Bean Validation annotations
 *      (@NotBlank, @Pattern, @Size) on incoming JSON payloads.
 */
class ContactControllerTest {

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;

    /**
     * Test Double (Stub) extending ContactService.
     * Avoids dynamic class instrumentation and returns canned responses in pure memory.
     */
    static class StubContactService extends ContactService {
        public StubContactService() {
            super(null); // No repository needed for controller unit testing
        }

        @Override
        public ContactResponseDTO saveEnquiry(ContactRequestDTO request) {
            return new ContactResponseDTO(
                    true,
                    "Enquiry received successfully. Our team will contact you shortly.",
                    201L,
                    request.getName(),
                    LocalDateTime.now()
            );
        }
    }

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        ContactController contactController = new ContactController(new StubContactService());

        LocalValidatorFactoryBean validator = new LocalValidatorFactoryBean();
        validator.afterPropertiesSet();

        mockMvc = MockMvcBuilders.standaloneSetup(contactController)
                .setValidator(validator)
                .build();
    }

    @Test
    @DisplayName("POST /api/contact — Should return HTTP 201 Created when request payload is valid")
    void shouldReturn201CreatedWhenPayloadIsValid() throws Exception {
        ContactRequestDTO validRequest = new ContactRequestDTO(
                "Ananya Verma",
                "9876543210",
                "Inquiring about full-stack web development and SEO packages."
        );

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                .andExpect(status().isCreated())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.id").value(201))
                .andExpect(jsonPath("$.name").value("Ananya Verma"))
                .andExpect(jsonPath("$.message").value("Enquiry received successfully. Our team will contact you shortly."));
    }

    @Test
    @DisplayName("POST /api/contact — Should return HTTP 400 Bad Request when name is blank")
    void shouldReturn400WhenNameIsBlank() throws Exception {
        ContactRequestDTO invalidRequest = new ContactRequestDTO(
                "",
                "9876543210",
                "Valid message with enough characters."
        );

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors.name").exists());
    }

    @Test
    @DisplayName("POST /api/contact — Should return HTTP 400 Bad Request when phone number is not 10 digits")
    void shouldReturn400WhenPhoneIsNotTenDigits() throws Exception {
        ContactRequestDTO invalidRequest = new ContactRequestDTO(
                "Rahul Sharma",
                "1234",
                "Valid message with enough characters."
        );

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors.phone").value("Phone number must be exactly 10 numeric digits."));
    }

    @Test
    @DisplayName("POST /api/contact — Should return HTTP 400 Bad Request when message is shorter than 10 characters")
    void shouldReturn400WhenMessageIsTooShort() throws Exception {
        ContactRequestDTO invalidRequest = new ContactRequestDTO(
                "Rahul Sharma",
                "9876543210",
                "Hi"
        );

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errors.message").value("Message must be at least 10 characters long."));
    }

    @Test
    @DisplayName("GET /api/contact/health — Should return HTTP 200 OK with health status UP")
    void shouldReturn200OkOnHealthEndpoint() throws Exception {
        mockMvc.perform(get("/api/contact/health"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(jsonPath("$.service").value("GoHy Digitals Contact API"));
    }
}
