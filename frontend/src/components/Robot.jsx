import React, { useEffect, useRef } from 'react';
import '../styles/Robot.css';

const Robot = () => {
  const robotRef = useRef(null);
  const eyesRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!robotRef.current || !eyesRef.current) return;

      const robot = robotRef.current.getBoundingClientRect();
      const robotCenterX = robot.left + robot.width / 2;
      const robotCenterY = robot.top + robot.height / 2;

      const deltaX = e.clientX - robotCenterX;
      const deltaY = e.clientY - robotCenterY;

      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY) / 50, 8);

      const moveX = Math.cos(angle) * distance;
      const moveY = Math.sin(angle) * distance;

      const eyes = eyesRef.current.querySelectorAll('.robot-eye-pupil');
      eyes.forEach(eye => {
        eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="robot-container" ref={robotRef}>
      <div className="robot-body">
        <div className="robot-head">
          <div className="robot-antenna">
            <div className="robot-antenna-ball"></div>
          </div>
          
          <div className="robot-eyes" ref={eyesRef}>
            <div className="robot-eye robot-eye-left">
              <div className="robot-eye-pupil"></div>
            </div>
            <div className="robot-eye robot-eye-right">
              <div className="robot-eye-pupil"></div>
            </div>
          </div>

          <div className="robot-mouth"></div>
        </div>

        <div className="robot-torso">
          <div className="robot-panel"></div>
        </div>

        <div className="robot-arms">
          <div className="robot-arm robot-arm-left"></div>
          <div className="robot-arm robot-arm-right"></div>
        </div>
      </div>
    </div>
  );
};

export default Robot;