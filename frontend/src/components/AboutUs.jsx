import React from 'react';
import '../styles/AboutUs.css';

const AboutUs = () => {
  return (
    <section className="aboutus-section">
      <div className="aboutus-container">
        <h2 className="aboutus-main-title">Where Curiosity Turns Into Creation</h2>
        
        <p className="aboutus-story">
          We began as three engineering students driven by curiosity and a passion for building meaningful 
          digital solutions. Our journey is defined by experimentation, continuous learning, and an 
          engineering-first mindset.
        </p>

        <p className="aboutus-story">
          We work at the intersection of <span className="highlight">technology, design, and problem-solving</span>, 
          crafting digital experiences that are clean, functional, and future-ready.
        </p>

        <p className="aboutus-foundation">
          This is more than a student initiative — <span className="highlight">it's the foundation of a growing 
          tech-driven creative studio.</span>
        </p>

        <div className="aboutus-cards">
          <div className="aboutus-card">
            <h3>Our Purpose</h3>
            <p>To learn relentlessly, build intelligently, and solve real-world problems.</p>
          </div>

          <div className="aboutus-card">
            <h3>What Defines Us</h3>
            <p>Engineers by discipline, creators by mindset.</p>
          </div>

          <div className="aboutus-card">
            <h3>Our Vision</h3>
            <p>To become a trusted technology studio delivering modern and innovative solutions.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;