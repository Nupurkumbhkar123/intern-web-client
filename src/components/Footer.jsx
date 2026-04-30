import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer container">
      <div className="footer-content">
        <p>© 2026 YourBrand. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
