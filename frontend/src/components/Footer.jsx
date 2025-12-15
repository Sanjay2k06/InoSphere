import React from 'react';
import { Github, Instagram, Mail, Heart } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo" onClick={scrollToTop}>INOSPHERE</h3>
            <p className="footer-tagline">The World of Innovation</p>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-section">
              <h4>Connect</h4>
              <a href="https://github.com/Sanjay2k06" target="_blank" rel="noopener noreferrer">
                <Github size={16} /> GitHub
              </a>
              <a href="https://instagram.com/tech_lifter__" target="_blank" rel="noopener noreferrer">
                <Instagram size={16} /> Instagram
              </a>
              <a href="mailto:contact@inosphere.com">
                <Mail size={16} /> Email
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Inosphere. All rights reserved.</p>
          <p className="footer-credit">
            Made with <Heart size={14} className="heart-icon" /> by Inosphere
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;