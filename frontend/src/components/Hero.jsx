import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import Robot from './Robot';
import '../styles/Hero.css';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Building Digital Excellence Through Innovation';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.substring(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-particles"></div>
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Innovation Studio</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-name">INOSPHERE</span>
            <span className="hero-tagline">The World of Innovation</span>
          </h1>

          <p className="hero-description">{typedText}<span className="cursor">|</span></p>

          <p className="hero-value">
            We are a technology-driven creative studio where three engineering students 
            transform curiosity into cutting-edge digital solutions.
          </p>

          <div className="hero-cta">
            <button className="btn-primary" onClick={scrollToProjects}>
              Explore Our Work
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToContact}>
              Start a Project
            </button>
          </div>
        </div>

        <div className="hero-robot">
          <Robot />
        </div>
      </div>
    </section>
  );
};

export default Hero;