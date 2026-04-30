import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    { id: 1, title: 'Award-Winning', icon: '📊' },
    { id: 2, title: 'Data-Driven', icon: '🧠' },
    { id: 3, title: 'Result-Oriented', icon: '👍' }
  ];

  return (
    <section className="features container" id="features">
      <div className="features-grid">
        {features.map(feature => (
          <div className="feature-card glass-card" key={feature.id}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
