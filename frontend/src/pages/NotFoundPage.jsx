import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

/**
 * NotFoundPage (404 Fallback)
 */
export default function NotFoundPage() {
  usePageMeta('404 - Page Not Found', 'The requested page was not found on GoHy Digitals.');

  return (
    <div className="not-found-page py-5 my-5 text-center">
      <div className="container py-5">
        <div className="display-1 fw-bold text-accent mb-2">404</div>
        <h1 className="h3 fw-bold mb-3">Page Not Found</h1>
        <p className="text-secondary max-w-500 mx-auto mb-4">
          The page you are looking for might have been moved, renamed, or is temporarily unavailable.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/" className="btn btn-gohy-primary rounded-pill px-4 py-2 fw-semibold">
            <i className="bi bi-house-door me-1"></i> Return Home
          </Link>
          <Link to="/contact" className="btn btn-gohy-outline rounded-pill px-4 py-2 fw-semibold">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
