import React from 'react';
import { Globe, Code, CreditCard, FileText, User, Sparkles } from 'lucide-react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      icon: <Globe size={40} />,
      title: 'Web Designing',
      description: 'Clean, modern, responsive UI focused on usability & brand identity.'
    },
    {
      icon: <Code size={40} />,
      title: 'Web Development',
      description: 'Fast, functional, and scalable websites using modern technologies.'
    },
    {
      icon: <CreditCard size={40} />,
      title: 'Visiting Card Designing',
      description: 'Professional card designs tailored to brand identity.',
      badge: '10+ designs completed'
    },
    {
      icon: <FileText size={40} />,
      title: 'Pamphlet Designing',
      description: 'Attractive flyers and marketing pamphlets.'
    },
    {
      icon: <User size={40} />,
      title: 'Portfolio Websites',
      description: 'Personal & professional portfolios that stand out.'
    },
    {
      icon: <Sparkles size={40} />,
      title: 'Custom Solutions',
      description: 'Tailored digital solutions for your unique needs.'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2 className="services-title">Services</h2>
        <p className="services-subtitle">Comprehensive digital solutions tailored to your needs</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              {service.badge && <div className="service-badge">{service.badge}</div>}
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;