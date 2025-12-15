import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Instagram, Send } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import '../styles/Contact.css';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Frontend-only mock submission
    console.log('Form submitted:', formData);
    
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'contact@inosphere.com',
      link: 'mailto:contact@inosphere.com'
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '7200809026 / 6385694926',
      link: 'tel:7200809026'
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      value: 'Sanjay2k06',
      link: 'https://github.com/Sanjay2k06'
    },
    {
      icon: <Instagram size={24} />,
      label: 'Instagram',
      value: 'tech_lifter__.*.*',
      link: 'https://instagram.com/tech_lifter__'
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Tamil Nadu, India',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Get In Touch</h2>
        <p className="contact-subtitle">Let's create something amazing together</p>
        
        <div className="contact-content">
          <div className="contact-info">
            {contactInfo.map((info, index) => (
              <a 
                key={index} 
                href={info.link} 
                className="contact-info-item"
                target={info.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
              >
                <div className="contact-info-icon">{info.icon}</div>
                <div className="contact-info-text">
                  <div className="contact-info-label">{info.label}</div>
                  <div className="contact-info-value">{info.value}</div>
                </div>
              </a>
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <button type="submit" className="btn-primary submit-btn">
              Send Message
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;