/**
 * Contact API Service — Handles HTTP communication with the Spring Boot backend
 *
 * Beginner Full-Stack Concepts:
 * 1. Separation of Concerns:
 *    - Network communication logic (fetch options, endpoints, HTTP status parsing) is
 *      encapsulated in this service utility, keeping React UI components clean and focused on rendering.
 *
 * 2. Native fetch() API:
 *    - Uses standard modern browser fetch() with no third-party libraries (like Axios).
 *    - Sends standard HTTP POST requests with 'Content-Type: application/json'.
 *
 * 3. Graceful Error Handling:
 *    - HTTP 201 Created: The backend successfully persisted the enquiry to the database.
 *    - HTTP 400 Bad Request: Backend validation failed; returns field-specific error messages.
 *    - Network Error / 5xx: Handles server unavailable errors gracefully without crashing the UI,
 *      allowing the component to activate a WhatsApp handoff fallback.
 */

const API_BASE_URL = '/api/contact';

/**
 * Submits contact enquiry payload to the Spring Boot backend.
 *
 * @param {Object} enquiryData - { name: string, phone: string, message: string }
 * @returns {Promise<Object>} Standardized outcome object:
 *   {
 *     success: boolean,
 *     isServerUnavailable: boolean,
 *     data: Object | null,
 *     errors: Object,
 *     message: string
 *   }
 */
export async function submitContactEnquiry(enquiryData) {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name: enquiryData.name.trim(),
        phone: enquiryData.phone.trim(),
        message: enquiryData.message.trim(),
      }),
    });

    // Check if the response contains JSON
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    const responseData = isJson ? await response.json() : null;

    // HTTP 201 Created — Genuine backend persistence success
    if (response.status === 201) {
      return {
        success: true,
        isServerUnavailable: false,
        data: responseData,
        errors: {},
        message: responseData?.message || 'Enquiry received successfully.',
      };
    }

    // HTTP 400 Bad Request — Server-side bean validation failure
    if (response.status === 400) {
      return {
        success: false,
        isServerUnavailable: false,
        data: null,
        errors: responseData?.errors || {},
        message: responseData?.message || 'Please correct the invalid fields.',
      };
    }

    // Other HTTP errors (500, 502, 503, 404, etc.)
    return {
      success: false,
      isServerUnavailable: true,
      data: null,
      errors: {},
      message: responseData?.message || `Server returned error status (${response.status}).`,
    };
  } catch (error) {
    // Network failure (e.g. backend server is not running or proxy refused connection)
    return {
      success: false,
      isServerUnavailable: true,
      data: null,
      errors: {},
      message: 'Unable to reach the backend server. Direct online submission is temporarily unavailable.',
    };
  }
}
