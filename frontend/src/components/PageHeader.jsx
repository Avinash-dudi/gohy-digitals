import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable PageHeader component for consistent multi-page hero banners
 */
export default function PageHeader({ badge, title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="page-header-section position-relative py-5 overflow-hidden">
      <div className="container py-4">
        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none">
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return isLast ? (
                <li key={idx} className="breadcrumb-item active" aria-current="page">
                  {crumb.label}
                </li>
              ) : (
                <li key={idx} className="breadcrumb-item">
                  <Link to={crumb.path} className="text-decoration-none">
                    {crumb.label}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Badge & Title */}
        {badge && (
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill gohy-badge mb-3">
            <span className="badge-pulse"></span>
            <span className="small fw-semibold text-uppercase tracking-wider">{badge}</span>
          </div>
        )}
        <h1 className="display-4 fw-bold mb-3 page-header-title">{title}</h1>
        {subtitle && (
          <p className="lead text-secondary max-w-750 mb-0">
            {subtitle}
          </p>
        )}
      </div>
      <div className="page-header-glow" aria-hidden="true"></div>
    </section>
  );
}
