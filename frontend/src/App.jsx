import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ConsultationModal from './components/ConsultationModal';
import ScrollToTop from './components/ScrollToTop';

// Page Views
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DigitalMarketingPage from './pages/DigitalMarketingPage';
import WebServicesPage from './pages/WebServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import TechnologiesPage from './pages/TechnologiesPage';
import ContactPage from './pages/ContactPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import NotFoundPage from './pages/NotFoundPage';

import './App.css';

/**
 * Root App Component
 * Enforces dark agency theme, Global Consultation Modal State,
 * Scroll-To-Top on Navigation, and React Router multi-page architecture.
 */
function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    try {
      localStorage.removeItem('gohy-theme');
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const openConsultation = () => setIsConsultationOpen(true);
  const closeConsultation = () => setIsConsultationOpen(false);

  return (
    <div className="app-container d-flex flex-column min-vh-100">
      {/* Auto-scroll to top on route change */}
      <ScrollToTop />

      {/* Global Navigation Bar */}
      <Navbar onOpenConsultation={openConsultation} />

      {/* Main Multi-Page Route Outlet */}
      <main className="main-content flex-grow-1">
        <Routes>
          {/* 1. Home */}
          <Route path="/" element={<HomePage onOpenConsultation={openConsultation} />} />

          {/* 2. About Us */}
          <Route path="/about" element={<AboutPage onOpenConsultation={openConsultation} />} />

          {/* 3. Digital Marketing Services */}
          <Route path="/digital-marketing" element={<DigitalMarketingPage onOpenConsultation={openConsultation} />} />
          <Route path="/digital-marketing-services" element={<DigitalMarketingPage onOpenConsultation={openConsultation} />} />

          {/* 4. Web Development Services */}
          <Route path="/web-services" element={<WebServicesPage onOpenConsultation={openConsultation} />} />

          {/* 5. Our Work / Portfolio */}
          <Route path="/portfolio" element={<PortfolioPage onOpenConsultation={openConsultation} />} />
          <Route path="/work" element={<PortfolioPage onOpenConsultation={openConsultation} />} />

          {/* 6. Technologies */}
          <Route path="/technologies" element={<TechnologiesPage onOpenConsultation={openConsultation} />} />

          {/* 7. Contact Us */}
          <Route path="/contact" element={<ContactPage />} />

          {/* 8 - 14. Individual Dedicated Service Detail Pages */}
          <Route path="/services/:serviceSlug" element={<ServiceDetailPage onOpenConsultation={openConsultation} />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer onOpenConsultation={openConsultation} />

      {/* Floating WhatsApp Quick Action Button (+91 77995 74077) */}
      <FloatingWhatsApp />

      {/* Global Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={closeConsultation}
      />
    </div>
  );
}

export default App;
