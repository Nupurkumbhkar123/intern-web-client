import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        setStatus('Success! We will be in touch.');
        setEmail('');
      } else {
        setStatus('Error submitting form.');
      }
    } catch (error) {
      setStatus('Network error.');
    }
  };

  return (
    <section className="contact container" id="contact">
      <div className="contact-layout">
        <div className="contact-info">
          <h2>Learn More Resources, Contact Us.</h2>
          <p className="contact-desc">
            We're here to help and answer any question you might have. We look
            forward to hearing from you. We're here to help and answer any question
            you might have. We look forward to hearing from you.
          </p>
          <button className="btn btn-primary" style={{ backgroundColor: '#0a1324' }}>
            Learn More <span className="arrow">→</span>
          </button>
          
          <ul className="contact-features">
            <li>✓ Fast & Reliable Business Support/Contact</li>
            <li>✓ Innovative AI Solutions</li>
          </ul>
        </div>
        
        <div className="contact-map">
          {/* Map placeholder */}
          <div className="map-image-placeholder">
            <div className="map-stats">
              <div className="stat"><span>120+</span> Locations Worldwide</div>
              <div className="stat"><span style={{color: '#ff7a00'}}>98%</span> Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="dark-footer-section">
        <div className="contact-bottom container">
          <div className="contact-details">
            <div className="footer-col">
              <h4>Contacts</h4>
              <ul>
                <li>📍 1234 Street Name, City, Country</li>
                <li>✉️ example@email.com</li>
                <li>📞 +1 234 567 8900</li>
                <li>🌐 www.yourwebsite.com</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Follow Us</h4>
              <div className="social-links">
                <span className="social-circle">f</span>
                <span className="social-circle">t</span>
                <span className="social-circle">in</span>
                <span className="social-circle">ig</span>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper">
            <div className="form-header">
              <span className="form-icon">✉️</span>
              <h3>Client Contact Us.</h3>
            </div>
            <p>We're here to help and answer any question you might have. We look forward to hearing from you.</p>
            <form onSubmit={handleSubmit} className="contact-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary submit-btn">Subscribe</button>
            </form>
            {status && <p className="status-msg">{status}</p>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
