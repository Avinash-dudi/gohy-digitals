import React from 'react';
import { statisticsData } from '../data/statisticsData.js';

/**
 * Statistics Component — 4 Verified Agency Metrics
 *
 * Beginner React Concepts:
 * 1. Declarative List Rendering:
 *    - `statisticsData.map()` iterates over our array of 4 metrics and generates
 *      an identical, responsive stat card for each item.
 * 2. Bootstrap 5 Responsive Grid:
 *    - `col-lg-3`: 4 cards across a single horizontal row on desktop (12 / 3 = 4).
 *    - `col-sm-6`: 2 cards per row on tablets/small screens (12 / 6 = 2).
 *    - `col-12`: 1 card per row on narrow mobile phones.
 * 3. Section ID:
 *    - `id="statistics"` identifies the section in the document outline.
 */
function Statistics() {
  return (
    <section id="statistics" className="py-5 statistics-section position-relative">
      <div className="container py-3">
        {/* Responsive 4-Column Metrics Grid */}
        <div className="row g-4">
          {statisticsData.map((stat) => (
            <div className="col-lg-3 col-sm-6 col-12" key={stat.id}>
              <div className="stat-card h-100 p-4 rounded-4 text-center d-flex flex-column align-items-center justify-content-center position-relative">
                {/* Metric Icon */}
                <div className="stat-icon-wrapper mb-3">
                  <i className={`bi ${stat.icon}`}></i>
                </div>

                {/* Published Numerical Value */}
                <div className="stat-value fw-bold display-5 mb-1 text-accent">
                  {stat.value}
                </div>

                {/* Metric Label */}
                <p className="stat-label fw-medium mb-0">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;
