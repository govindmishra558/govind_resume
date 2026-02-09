import React from 'react';
import Home from '../Home/Home';
import About from '../About/About';
import Resume from '../Resume/Resume';
import Portfolio from '../Portfolio/Portfolio';
import Services from '../Services/Services';
import Contact from '../Contact/Contact';

const Homepage = () => {
  return (
    <>
    <Home />    
    <About />
    <Resume />
    <Portfolio />
    <Services />
    <Contact />
    </>
  );
}

export default Homepage;
