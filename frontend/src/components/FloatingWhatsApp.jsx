import React from 'react';

/**
 * FloatingWhatsApp Component — Fixed Floating WhatsApp Chat Button
 *
 * Beginner React Concepts:
 * 1. Fixed Screen Positioning:
 *    - Pinned to the bottom-right viewport so visitors can initiate a quick chat at any scroll point.
 * 2. Accessibility:
 *    - Includes `aria-label` and `title` attributes for screen readers and tooltips.
 * 3. Security:
 *    - `target="_blank"` and `rel="noopener noreferrer"` for secure external tab navigation.
 */
function FloatingWhatsApp() {
  const verifiedWhatsappUrl =
    'https://wa.me/917799574077?text=Hi!%20I%27m%20interested%20in%20GoHy%20Digitals%20web%20development%20and%20digital%20marketing%20services.';

  return (
    <a
      href={verifiedWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn d-flex align-items-center justify-content-center shadow-lg"
      aria-label="Chat with GoHy Digitals on WhatsApp"
      title="Chat with GoHy Digitals on WhatsApp"
    >
      <i className="bi bi-whatsapp"></i>
    </a>
  );
}

export default FloatingWhatsApp;
