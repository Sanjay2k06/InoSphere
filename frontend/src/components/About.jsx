import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">About Me</h2>
          <p className="about-text">
            I'm a passionate web developer focused on creating clean, responsive, and scalable digital products. 
            I enjoy transforming ideas into real-world solutions using modern technologies and thoughtful design.
          </p>
          <p className="about-text">
            With a strong foundation in frontend development and UI design, I specialize in building 
            experiences that are not just visually appealing, but also intuitive and performant.
          </p>
        </div>

        <div className="about-visual">
          <div className="about-image-placeholder">
            <div className="tech-circle"></div>
            <div className="tech-circle"></div>
            <div className="tech-circle"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;