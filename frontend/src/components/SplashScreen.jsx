import React, { useEffect, useState } from 'react';
import '../styles/SplashScreen.css';

const SplashScreen = () => {
  const [scrollRevealed, setScrollRevealed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrollRevealed(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`splash-screen ${scrollRevealed ? 'revealed' : ''}`}>
      <div className="splash-content">
        <img 
          src="https://customer-assets.emergentagent.com/job_inosphere-tech/artifacts/mj639vyw_Screenshot%202025-12-15%20201837.png" 
          alt="Inosphere Logo" 
          className="splash-logo-img"
        />
        <div className="splash-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;