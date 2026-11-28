import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Portfolio from './components/Portfolio.jsx';
import Services from './components/Services.jsx';
import TechStack from './components/TechStack.jsx';
import Testimonials from './components/Testimonials.jsx';
import Statistics from './components/Statistics.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import ConsultationModal from './components/ConsultationModal.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';

/**
 * App Component — Phase 2D (Task 1: Contact Section & WhatsApp)
 *
 * Beginner React Concepts:
 * 1. Global Modal State:
 *    - `isModalOpen` is managed in App.jsx and passed to ConsultationModal.
 *    - The `openModal` function is passed as a prop (`onOpenConsultation`) to both
 *      Navbar and Hero so clicking "Free Consultation" triggers the modal from anywhere.
 * 2. Complete Section Layout:
 *    - Sequential rendering of all verified agency sections.
 * 3. Fixed Accessibility Utilities:
 *    - Floating WhatsApp button pinned to the viewport.
 */
function App() {
  // Theme state persisted in localStorage
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('gohy-theme');
    return savedTheme === 'light' ? 'light' : 'dark';
  });

  // Modal open/close state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Synchronize <html> data-theme attribute and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gohy-theme', theme);
  }, [theme]);

  // Handler to toggle between 'dark' and 'light'
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-container min-vh-100">
      {/* 1. Fixed Navigation Bar with Theme Switcher & Modal Trigger */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenConsultation={openModal}
      />

      {/* 2. Main Page Content */}
      <main>
        {/* Hero Section */}
        <Hero onOpenConsultation={openModal} />

        {/* Why Choose Us Section (#features) */}
        <WhyChooseUs />

        {/* Portfolio Section (#portfolio) */}
        <Portfolio />

        {/* Services Section (#services) */}
        <Services />

        {/* Technologies Section (#technologies) */}
        <TechStack />

        {/* Testimonials Section (#testimonials) */}
        <Testimonials />

        {/* Statistics & Trust Metrics Section (#statistics) */}
        <Statistics />

        {/* Contact Section (#contact) */}
        <ContactSection />
      </main>

      {/* 3. Footer Section */}
      <Footer />

      {/* 4. Free Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />

      {/* 4. Floating WhatsApp CTA Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
