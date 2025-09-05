import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AOS from 'aos';
import "aos/dist/aos.css";


const About = ({data}) => {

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
            <p className="text-warning fw-semibold about-subtitle" data-aos="fade-right" >{data.subtitle}</p>
            <h2 className="fw-bold mb-3 about-title" data-aos="fade-right">{data.title}</h2>
            <p className="text-muted about-desc" data-aos="fade-right">{data.description}</p>
            <div className="row mt-4">
              {data.features.map((feature) => (
                <div className="col-6 d-flex align-items-start mb-3" key={feature.id}>
                  <span className="fs-2 me-2 about-icon" data-aos="fade-right">{feature.icon}</span>
                  <p className="mb-0 about-text" data-aos="fade-right">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img
              src={data.image}
              alt="chef"
              className="img-fluid rounded shadow about-image" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom"
            />
          </div>
        </div>
      </div>
    </section>
    
    </>
  );
};

export default About;
