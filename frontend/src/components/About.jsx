import React, { useEffect, useRef, useState } from 'react';
import { Code, Palette, Zap } from 'lucide-react';
import '../styles/About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={`about-section ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">About Inosphere</h2>
          <p className="about-text">
            We are a technology-driven creative studio founded by three passionate engineering students. 
            Our mission is to transform innovative ideas into exceptional digital experiences through 
            cutting-edge development and thoughtful design.
          </p>
          <p className="about-text">
            Specializing in modern web development, UI/UX design, and brand identity creation, we combine 
            technical excellence with creative vision to deliver solutions that stand out in today's 
            digital landscape.
          </p>
          
          <div className="about-features">
            <div className="feature-item">
              <Code size={24} />
              <span>Modern Development</span>
            </div>
            <div className="feature-item">
              <Palette size={24} />
              <span>Creative Design</span>
            </div>
            <div className="feature-item">
              <Zap size={24} />
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
              alt="Team collaboration" 
              className="about-img"
            />
            <div className="image-overlay"></div>
          </div>
          <div className="floating-element element-1"></div>
          <div className="floating-element element-2"></div>
          <div className="floating-element element-3"></div>
        </div>
      </div>
    </section>
  );
};

export default About;