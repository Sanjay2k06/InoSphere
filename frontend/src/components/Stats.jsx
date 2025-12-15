import React, { useState, useEffect, useRef } from 'react';
import { Clock, Award, CheckCircle, Zap } from 'lucide-react';
import '../styles/Stats.css';

const Stats = () => {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { icon: <Clock size={40} />, value: 1, suffix: '+', label: 'Years of Experience' },
    { icon: <Award size={40} />, value: 10, suffix: '+', label: 'Visiting Cards Completed' },
    { icon: <CheckCircle size={40} />, value: 15, suffix: '+', label: 'Projects Delivered' },
    { icon: <Zap size={40} />, value: 100, suffix: '%', label: 'Client Satisfaction' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = Math.min(Math.floor(increment * currentStep), stat.value);
          return newCounts;
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  };

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-container">
        <h2 className="stats-title">Experience & Impact</h2>
        
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">
                {counts[index]}{stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;