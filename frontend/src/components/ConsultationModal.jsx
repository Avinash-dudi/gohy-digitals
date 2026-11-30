import React, { useEffect } from 'react';
import ContactForm from './ContactForm.jsx';

/**
 * ConsultationModal Component — Free Audit & Consultation Modal
 * Modal accessible via Escape key, backdrop click, or close button.
 * Embeds ContactForm with API verification and WhatsApp fallback.
 */
function ConsultationModal({ isOpen, onClose }) {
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
      <div
        className="custom-modal-dialog gohy-card rounded-4 p-4 p-md-5 position-relative shadow-lg border"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '580px', width: '100%', borderColor: 'var(--gohy-border)' }}
      >
        {/* Modal Close Button */}
        <button
          type="button"
          className="btn-modal-close position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center"
          onClick={onClose}
          aria-label="Close modal"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        {/* Modal Header */}
        <div className="mb-4 text-center">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border"
               style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
            <i className="bi bi-rocket-takeoff" style={{ color: 'var(--gohy-accent)' }}></i>
            <span className="small fw-semibold text-uppercase" style={{ letterSpacing: '0.06em', fontSize: '0.74rem' }}>
              Free Growth Audit
            </span>
          </div>

          <h3 id="consultationModalTitle" className="fw-bold fs-4 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Book a Free Marketing Audit
          </h3>

          <p className="text-secondary small mb-0 leading-relaxed">
            Share your website or advertising goals. Our team will review your requirements and provide actionable growth recommendations.
          </p>
        </div>

        {/* Reused Contact Form Component */}
        <ContactForm formId="modal" onSubmitted={() => {}} />
      </div>
    </div>
  );
}

export default ConsultationModal;