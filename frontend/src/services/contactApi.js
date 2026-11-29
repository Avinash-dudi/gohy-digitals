/**
 * Contact API Service — Handles HTTP communication with the backend
 *
 * Environment & Production Resilience:
 * 1. Configurable Endpoint:
 *    - Uses `import.meta.env.VITE_API_BASE_URL` if defined (e.g., https://api.gohydigital.com or Railway/Render URL).
 *    - Falls back to relative '/api/contact' for local dev with Vite proxy.
 *    - If no backend is configured or reachable, returns isServerUnavailable=true gracefully.
 *
 * 2. WhatsApp Standby Fallback:
 *    - If the backend is unavailable or not deployed, the form immediately presents
 *      a direct prefilled WhatsApp inquiry action, guaranteeing zero lead loss.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  ? `${import.meta.env.VITE_API_BASE_URL.replace(/\/+$/, '')}/api/contact`
  : '/api/contact';

/**
 * Submits contact enquiry payload.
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
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout for fast fallback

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
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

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

    // HTTP 400 Bad Request — Server-side validation failure
    if (response.status === 400) {
      return {
        success: false,
        isServerUnavailable: false,
        data: null,
        errors: responseData?.errors || {},
        message: responseData?.message || 'Please correct the invalid fields.',
      };
    }

    // Other HTTP errors (404, 500, 502, 503, etc.)
    return {
      success: false,
      isServerUnavailable: true,
      data: null,
      errors: {},
      message: responseData?.message || 'Online submission is temporarily unavailable. Please connect via WhatsApp or Phone.',
    };
  } catch (error) {
    // Network failure, abort timeout, or backend not deployed
    return {
      success: false,
      isServerUnavailable: true,
      data: null,
      errors: {},
      message: 'Direct online submission is temporarily unavailable. Please connect with our team directly via WhatsApp.',
    };
  }
}
