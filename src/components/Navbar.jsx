import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar container">
      <div className="logo">
        <div className="logo-icon"></div>
        <span>YourBrand</span>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#services">Our Services</a></li>
        <li><a href="#resources">Resources</a></li>
        <li><a href="#clients">Clients</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-actions">
        <button className="btn btn-outline">
          Get Started <span className="arrow">→</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
