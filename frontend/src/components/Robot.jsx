import React, { useEffect, useRef, useState } from 'react';
import '../styles/Robot.css';

const Robot = () => {
  const robotRef = useRef(null);
  const eyesRef = useRef(null);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    // Eye tracking
    const handleMouseMove = (e) => {
      if (!robotRef.current || !eyesRef.current) return;

      const robot = robotRef.current.getBoundingClientRect();
      const robotCenterX = robot.left + robot.width / 2;
      const robotCenterY = robot.top + robot.height / 2;

      const deltaX = e.clientX - robotCenterX;
      const deltaY = e.clientY - robotCenterY;

      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY) / 50, 6);

      const moveX = Math.cos(angle) * distance;
      const moveY = Math.sin(angle) * distance;

      const eyes = eyesRef.current.querySelectorAll('.robot-eye-pupil');
      eyes.forEach(eye => {
        eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };

    // Blinking animation
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 3000);

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div className="robot-container" ref={robotRef}>
      <div className="robot-body">
        <div className="robot-head">
          <div className="robot-antenna">
            <div className="robot-antenna-ball"></div>
            <div className="antenna-signal"></div>
          </div>
          
          <div className={`robot-eyes ${blinking ? 'blinking' : ''}`} ref={eyesRef}>
            <div className="robot-eye robot-eye-left">
              <div className="robot-eye-shine"></div>
              <div className="robot-eye-pupil"></div>
            </div>
            <div className="robot-eye robot-eye-right">
              <div className="robot-eye-shine"></div>
              <div className="robot-eye-pupil"></div>
            </div>
          </div>

          <div className="robot-face-panel">
            <div className="face-light"></div>
            <div className="face-light"></div>
            <div className="face-light"></div>
          </div>

          <div className="robot-mouth"></div>
        </div>

        <div className="robot-neck"></div>

        <div className="robot-torso">
          <div className="robot-chest-panel">
            <div className="chest-circle"></div>
            <div className="chest-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <div className="robot-arms">
          <div className="robot-arm robot-arm-left">
            <div className="arm-joint"></div>
            <div className="robot-hand"></div>
          </div>
          <div className="robot-arm robot-arm-right">
            <div className="arm-joint"></div>
            <div className="robot-hand"></div>
          </div>
        </div>
      </div>
      
      <div className="robot-shadow"></div>
    </div>
  );
};

export default Robot;