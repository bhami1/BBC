// Home.tsx

import React from 'react';
import SplashScreen from '../components/SplashScreen';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutUs from '../components/AboutUs';
import Events from '../components/Events';
import PastEvents from '../components/PastEvents';
import Team from '../components/Team';
import ContactSection from '../components/ContactSection';

const Home: React.FC = () => {
  React.useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <SplashScreen />
      <Navbar/>
      <div id="hero">
        <HeroSection />
      </div>
      <div id="about">
        <AboutUs />
      </div>
      <div id="events">
        <Events />
      </div>
      <div id="past-events">
        <PastEvents />
      </div>
      <div id="team">
        <Team />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
    </>
  );
};

export default Home;
