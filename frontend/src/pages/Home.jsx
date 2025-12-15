import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import SplashScreen from '../components/SplashScreen';
import Hero from '../components/Hero';
import About from '../components/About';
import AboutUs from '../components/AboutUs';
import Skills from '../components/Skills';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Stats from '../components/Stats';
import WhyChoose from '../components/WhyChoose';
import FinalCTA from '../components/FinalCTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import '../styles/Home.css';

const Home = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="home-container">
      <Header />
      <Hero />
      <About />
      <AboutUs />
      <Skills />
      <Services />
      <Projects />
      <Stats />
      <WhyChoose />
      <FinalCTA />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;