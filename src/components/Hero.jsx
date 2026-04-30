import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container" id="home">
      <div className="hero-content">
        <div className="ai-badge">
          <span className="ai-icon">Ai</span>
        </div>
        <h1>
          AI-generated<br />
          Solutions for<br />
          Our Services,<br />
          Clientces.
        </h1>
        <p className="hero-desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam.
        </p>
        <button className="btn btn-primary discover-btn">
          Discover More <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
