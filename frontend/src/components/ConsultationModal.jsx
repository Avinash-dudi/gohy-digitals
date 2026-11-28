import React, { useEffect } from 'react';
import ContactForm from './ContactForm.jsx';

/**
 * ConsultationModal Component — Accessible Free Consultation Modal
 *
 * Beginner React Concepts:
 * 1. Modal State & Visibility:
 *    - Controlled by `isOpen` prop. If false, returns `null` to avoid cluttering the DOM.
 * 2. Side Effect Management (useEffect):
 *    - Listens for the `Escape` key to close the modal.
 *    - Disables background scrolling (`document.body.style.overflow = 'hidden'`) while active.
 * 3. Component Reuse:
 *    - Embeds the exact same `ContactForm` component, avoiding code duplication.
 */
function ConsultationModal({ isOpen, onClose }) {
  // Listen for Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="custom-modal-backdrop d-flex align-items-center justify-content-center p-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultationModalTitle"
    >
      {/* Modal Dialog Box — stops click propagation so clicking inside does not dismiss */}
      <div
        className="custom-modal-dialog gohy-card rounded-4 p-4 p-md-5 position-relative shadow-lg"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px', width: '100%' }}
      >
        {/* Modal Close Button */}
        <button
          type="button"
          className="btn-modal-close position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center"
          onClick={onClose}
          aria-label="Close consultation modal"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        {/* Modal Header */}
        <div className="mb-4 text-center">
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-2">
            <i className="bi bi-chat-dots-fill"></i>
            <span>Consultation</span>
          </div>

          <h3 id="consultationModalTitle" className="fw-bold fs-4 mb-1">
            Schedule a Free Consultation
          </h3>

          <p className="text-secondary small mb-0">
            Tell us about your project goals. We will connect with you directly.
          </p>
        </div>

        {/* Reused Contact Form Component */}
        <ContactForm formId="modal" onSubmitted={() => {}} />
      </div>
    </div>
  );
}

export default ConsultationModal;
