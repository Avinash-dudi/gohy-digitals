import React from 'react';
import { Link } from 'react-router-dom';
import { digitalMarketingServices, webServicesList } from '../data/servicesData';

/**
 * Portfolio Component (Capabilities Preview)
 * Clean agency capabilities showcase without fake projects or broken links.
 */
export default function Portfolio() {
  const previewItems = [
    ...digitalMarketingServices.slice(0, 3),
    ...webServicesList.slice(0, 3)
  ];

  return (
    <div className="portfolio-capabilities-preview">
      <div className="row g-4">
        {previewItems.map((item) => (
          <div key={item.id} className="col-lg-4 col-md-6">
            <div className="gohy-card h-100 p-4 rounded-4 border d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="feature-icon-wrapper" style={{ width: '46px', height: '46px' }}>
                    <i className={`bi ${item.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                  </div>
                  <span className="badge rounded-pill px-3 py-1 small"
                        style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', border: '1px solid var(--gohy-border)' }}>
                    {item.badge}
                  </span>
                </div>
                <h4 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {item.title}
                </h4>
                <p className="text-secondary small mb-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-3 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
                <Link to={item.path} className="small fw-semibold text-decoration-none" style={{ color: 'var(--gohy-accent)' }}>
                  View Service Matrix &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}