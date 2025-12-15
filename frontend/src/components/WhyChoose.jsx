import React from 'react';
import { Star, Target, Users, Clock, TrendingUp, Shield } from 'lucide-react';
import '../styles/WhyChoose.css';

const WhyChoose = () => {
  const reasons = [
    {
      icon: <Star size={32} />,
      title: 'Clean & Modern Designs',
      description: 'Aesthetic and functional designs that stand out'
    },
    {
      icon: <Target size={32} />,
      title: 'Attention to Detail',
      description: 'Every pixel matters, every interaction counts'
    },
    {
      icon: <Users size={32} />,
      title: 'Client-Focused Approach',
      description: 'Your vision, my execution, our success'
    },
    {
      icon: <Clock size={32} />,
      title: 'On-Time Delivery',
      description: 'Reliable timelines, consistent communication'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Continuous Learning',
      description: 'Always adapting to latest trends and technologies'
    },
    {
      icon: <Shield size={32} />,
      title: 'Quality Assurance',
      description: 'Thorough testing and optimization'
    }
  ];

  return (
    <section className="whychoose-section">
      <div className="whychoose-container">
        <h2 className="whychoose-title">Why Choose Me</h2>
        <p className="whychoose-subtitle">Commitment to excellence in every project</p>
        
        <div className="whychoose-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="whychoose-card">
              <div className="whychoose-icon">{reason.icon}</div>
              <h3 className="whychoose-card-title">{reason.title}</h3>
              <p className="whychoose-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;