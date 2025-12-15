import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Robot from './Robot';
import '../styles/Hero.css';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Creative Frontend Developer & UI Designer';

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
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-name">INOSPHERE</span>
            <span className="hero-tagline">The World of Innovation</span>
          </h1>

          <div className="hero-intro">
            <p className="hero-person">Sanjay</p>
            <p className="hero-role">{typedText}<span className="cursor">|</span></p>
          </div>

          <p className="hero-value">
            I build modern, fast, and user-focused digital experiences that blend design and technology.
          </p>

          <div className="hero-cta">
            <button className="btn-primary" onClick={scrollToProjects}>
              View My Work
              <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={scrollToContact}>
              Contact Me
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