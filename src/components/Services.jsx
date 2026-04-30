import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { id: 1, title: 'Client Support Us.', icon: '🛒' },
    { id: 2, title: 'Learn More', icon: '📋' },
    { id: 3, title: 'Scale Up', icon: '☁️' },
    { id: 4, title: 'Go More', icon: '🌐' }
  ];

  return (
    <section className="services container" id="services">
      <div className="services-grid">
        {services.map((service, index) => (
          <React.Fragment key={service.id}>
            <div className="service-item">
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3>{service.title}</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
            </div>
            {index < services.length - 1 && <div className="service-divider"></div>}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default Services;
