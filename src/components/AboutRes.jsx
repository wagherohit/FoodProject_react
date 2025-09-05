import React, { useEffect, useState } from "react";
import AOS from 'aos';
import "aos/dist/aos.css";

export default function About({aboutResData}) {
 
 
     useEffect(() => {
            AOS.init({
              duration: 1000, // animation duration
              once: true,     // whether animation should happen only once
            });
          }, []);

  return (
    <>
    <section className="about-section py-5">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img
            src={aboutResData[0].image}
            alt="about"
            className="img-fluid rounded shadow" data-aos="fade-right" // Bootstrap handles responsive image
          />
        </div>
        <div className="col-md-6" data-aos="fade-left">
          <p className="text-orange-500 font-semibold mb-3 uppercase tracking-wide">
            {aboutResData[0].subheading}
          </p>
          <h2 className="fw-bold display-6 mb-4 text-dark">
            {aboutResData[0].heading}
          </h2>
          <p className="text-muted fs-5 mb-3">
            {aboutResData[0].description}
          </p>
          <p className="text-secondary">
            {aboutResData[0].extra}
          </p>
        </div>
      </div>
    </div>
  </section>

  </>
  
  );
}
