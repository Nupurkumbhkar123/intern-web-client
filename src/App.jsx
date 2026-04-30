import React from 'react';
import CanvasAnimation from './components/CanvasAnimation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import GlobalReach from './components/GlobalReach';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <CanvasAnimation />
      <div className="content-layer">
        <Navbar />
        <Hero />
        <Features />
        
        <div className="curved-section top-curve">
          <Services />
          <GlobalReach />
        </div>

        <div className="curved-section bottom-curve">
          <Contact />
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
