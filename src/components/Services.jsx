// Services.js
import React, { useEffect } from "react";
import AOS from 'aos';
import "aos/dist/aos.css";
const Services = ({ services }) => {

  
  
 useEffect(() => {
            AOS.init({
              duration: 1000, // animation duration
              once: true,     // whether animation should happen only once
            });
          }, []);
  return (
    <section className="py-5 bg-light text-center">
      <div className="container">
        <h6 className="text-warning" data-aos="fade-right">Services We Offer</h6>
        <h2 className="fw-bold mb-5" data-aos="fade-right">Our Best Services</h2>
        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-md-4 mb-4" data-aos="fade-up">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <div className="mb-3 fs-1" data-aos="zoom-in">{service.icon}</div>
                  <h5 className="card-title fw-bold" data-aos="zoom-in">{service.title}</h5>
                  <p className="card-text text-muted" data-aos="zoom-in">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
