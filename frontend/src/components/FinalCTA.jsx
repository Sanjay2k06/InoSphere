import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import '../styles/FinalCTA.css';

const FinalCTA = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="finalcta-section">
      <div className="finalcta-container">
        <div className="finalcta-content">
          <h2 className="finalcta-title">Have an idea or need a website or design?</h2>
          <p className="finalcta-subtitle">Let's turn it into something professional.</p>
          
          <div className="finalcta-buttons">
            <button className="btn-primary" onClick={scrollToContact}>
              Start a Project
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToContact}>
              <Mail size={20} />
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;