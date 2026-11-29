import React, { useState } from 'react';
import { submitContactEnquiry } from '../services/contactApi.js';

/**
 * ContactForm Component — Full-Stack Reusable Enquiry Form
 *
 * Beginner Full-Stack Concepts:
 * 1. Controlled Components (Form State):
 *    - Each input's `value` is bound to state (`formData.name`, `formData.phone`, `formData.message`).
 *    - The `onChange` handler updates state on every keystroke, keeping React in sync with user input.
 * 2. Client-Side + Server-Side Validation:
 *    - Validates presence and format locally before sending a network request to save bandwidth.
 *    - If the backend returns validation errors (HTTP 400), they are mapped to the respective field inputs.
 * 3. Loading State & Duplicate Submission Prevention:
 *    - While an HTTP request is in-flight, `isLoading` is set to true.
 *    - The submit button is disabled and displays an inline spinner, preventing accidental double submissions.
 * 4. Genuine Database Success:
 *    - Only displays a success confirmation when the Spring Boot backend returns HTTP 201 Created.
 *    - Clears the form fields only upon confirmed success.
 * 5. Graceful WhatsApp Fallback:
 *    - If the backend or database is offline/unreachable, the form does not crash or fake success.
 *    - Instead, it clearly informs the visitor and presents a direct button to connect via WhatsApp
 *      without automatic forced redirection.
 */
function ContactForm({ formId = 'contact', onSubmitted }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [serverUnavailable, setServerUnavailable] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  // Update form fields on user keystroke
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field-level error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    if (globalError) {
      setGlobalError('');
    }
  };

  // Validate form inputs on client side
  const validateForm = () => {
    const newErrors = {};

    // 1. Name validation (2 to 50 characters)
    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      newErrors.name = 'Full name is required.';
    } else if (trimmedName.length < 2 || trimmedName.length > 50) {
      newErrors.name = 'Name must be between 2 and 50 characters.';
    }

    // 2. Phone validation (10 digits)
    const trimmedPhone = formData.phone.trim().replace(/\D/g, '');
    if (!trimmedPhone) {
      newErrors.phone = 'Phone number is required.';
    } else if (trimmedPhone.length !== 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    // 3. Message validation (at least 10 characters)
    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) {
      newErrors.message = 'Please enter your message or project enquiry.';
    } else if (trimmedMessage.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Prepare prefilled WhatsApp URL for the visitor as a standby fallback
    const prefilledText = `Hi GoHy Digitals! I would like to enquire about your services.\n\n*Name:* ${formData.name.trim()}\n*Phone:* ${formData.phone.trim()}\n*Message:* ${formData.message.trim()}`;
    const generatedUrl = `https://wa.me/919618790401?text=${encodeURIComponent(prefilledText)}`;
    setWhatsappUrl(generatedUrl);

    // Enter loading state to prevent duplicate submissions
    setIsLoading(true);
    setGlobalError('');
    setServerUnavailable(false);

    try {
      // Call the API service utility
      const result = await submitContactEnquiry(formData);

      if (result.success) {
        // Genuine backend persistence (HTTP 201 Created)
        setSubmissionResult(result.data);
        setFormData({ name: '', phone: '', message: '' });
        setErrors({});

        if (onSubmitted) {
          onSubmitted();
        }
      } else if (result.isServerUnavailable) {
        // Backend service is offline or unreachable
        setServerUnavailable(true);
        setGlobalError(result.message);
      } else {
        // Backend validation errors (HTTP 400 Bad Request)
        if (result.errors && Object.keys(result.errors).length > 0) {
          setErrors(result.errors);
        }
        setGlobalError(result.message || 'Please correct the highlighted fields.');
      }
    } catch (err) {
      // Unexpected exception handling
      setServerUnavailable(true);
      setGlobalError('An unexpected error occurred while submitting your enquiry.');
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form to send another enquiry
  const handleReset = () => {
    setFormData({ name: '', phone: '', message: '' });
    setErrors({});
    setGlobalError('');
    setIsLoading(false);
    setSubmissionResult(null);
    setServerUnavailable(false);
    setWhatsappUrl('');
  };

  // Case 1: Genuine Database Success Screen (HTTP 201 Created)
  if (submissionResult) {
    return (
      <div className="contact-success-card text-center p-4 rounded-4">
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{
            width: '64px',
            height: '64px',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            color: '#10B981',
            fontSize: '2rem',
          }}
        >
          <i className="bi bi-check-circle-fill"></i>
        </div>

        <h4 className="fw-bold mb-2">Enquiry Received!</h4>
        <p className="text-secondary small mb-3">
          Thank you, <strong style={{ color: 'var(--gohy-text-primary)' }}>{submissionResult.name}</strong>!
          Your enquiry has been successfully recorded in our system.
        </p>

        {submissionResult.id && (
          <div className="badge bg-secondary-subtle text-accent font-monospace p-2 mb-3">
            Reference ID: #{submissionResult.id}
          </div>
        )}

        <div className="d-flex flex-column gap-2 mt-2">
          <button
            type="button"
            className="btn btn-outline-accent btn-sm py-2"
            onClick={handleReset}
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  // Case 2: Server Unavailable Fallback Card (Offline / Maintenance)
  if (serverUnavailable) {
    return (
      <div className="contact-fallback-card text-center p-4 rounded-4">
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{
            width: '64px',
            height: '64px',
            backgroundColor: 'rgba(37, 211, 102, 0.15)',
            color: '#25D366',
            fontSize: '2rem',
          }}
        >
          <i className="bi bi-whatsapp"></i>
        </div>

        <h4 className="fw-bold mb-2">Connect via WhatsApp</h4>

        <div className="alert alert-warning py-2 px-3 small mb-3 text-start" role="alert">
          <i className="bi bi-info-circle me-1"></i>
          Online form submission is temporarily unavailable (backend service is currently offline).
        </div>

        <p className="text-secondary small mb-4">
          Your enquiry details for <strong style={{ color: 'var(--gohy-text-primary)' }}>{formData.name || 'your project'}</strong> are ready.
          You can continue directly to WhatsApp to speak with our team immediately without re-typing.
        </p>

        <div className="d-flex flex-column gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
          >
            <i className="bi bi-whatsapp"></i> Continue to WhatsApp
          </a>

          <button
            type="button"
            className="btn btn-outline-accent btn-sm py-2"
            onClick={() => setServerUnavailable(false)}
          >
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  // Case 3: Interactive Form
  return (
    <form onSubmit={handleSubmit} noValidate className="contact-enquiry-form">
      {/* Global alert for validation errors or warnings */}
      {globalError && (
        <div className="alert alert-danger py-2 px-3 small mb-3 text-start" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {globalError}
        </div>
      )}

      {/* Full Name Field */}
      <div className="mb-3">
        <label htmlFor={`name-${formId}`} className="form-label fw-semibold small mb-1">
          Full Name <span className="text-accent">*</span>
        </label>
        <input
          type="text"
          id={`name-${formId}`}
          name="name"
          disabled={isLoading}
          className={`form-control custom-input ${errors.name ? 'is-invalid' : ''}`}
          placeholder="e.g. Rahul Sharma"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback text-start">{errors.name}</div>}
      </div>

      {/* Phone Number Field */}
      <div className="mb-3">
        <label htmlFor={`phone-${formId}`} className="form-label fw-semibold small mb-1">
          Phone Number <span className="text-accent">*</span>
        </label>
        <div className="input-group">
          <span className="input-group-text country-code-prefix font-monospace">
            +91
          </span>
          <input
            type="tel"
            id={`phone-${formId}`}
            name="phone"
            disabled={isLoading}
            className={`form-control custom-input ${errors.phone ? 'is-invalid' : ''}`}
            placeholder="10-digit mobile number"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        {errors.phone && <div className="invalid-feedback d-block text-start">{errors.phone}</div>}
      </div>

      {/* Message Field */}
      <div className="mb-4">
        <label htmlFor={`message-${formId}`} className="form-label fw-semibold small mb-1">
          Message / Project Requirements <span className="text-accent">*</span>
        </label>
        <textarea
          id={`message-${formId}`}
          name="message"
          rows={4}
          disabled={isLoading}
          className={`form-control custom-input ${errors.message ? 'is-invalid' : ''}`}
          placeholder="Tell us about your website or digital marketing needs..."
          value={formData.message}
          onChange={handleChange}
        ></textarea>
        {errors.message && <div className="invalid-feedback text-start">{errors.message}</div>}
      </div>

      {/* Submit CTA Button with Loading State */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn btn-accent w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Send Enquiry</span>
            <i className="bi bi-arrow-right"></i>
          </>
        )}
      </button>

      <p className="text-secondary extra-small text-center mt-3 mb-0">
        <i className="bi bi-shield-check text-accent me-1"></i>
        Your information is kept secure. We respond quickly during business hours.
      </p>
    </form>
  );
}

export default ContactForm;
