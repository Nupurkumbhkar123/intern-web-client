import React from 'react';
import './GlobalReach.css';

const GlobalReach = () => {
  const items = [
    { id: 1, title: 'We Offer Services On Globally' },
    { id: 2, title: 'Our Services On Globally' },
    { id: 3, title: 'Our Year Working On Globally' },
    { id: 4, title: 'Any Business On Globally' }
  ];

  return (
    <div className="dark-bg-section">
      <section className="global-reach container">
        <div className="global-grid">
          {items.map(item => (
            <div className="global-item" key={item.id}>
              <div className="check-icon">✓</div>
              <div className="global-content">
                <h3>{item.title}</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GlobalReach;
