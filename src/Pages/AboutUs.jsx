import React, { useEffect } from "react";
import './About.css';
import AOS from 'aos';
import "aos/dist/aos.css";

const AboutUs = () => {
 
 useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // whether animation should happen only once
        });
      }, []);
  return (
    <>
    <section className="about-full d-flex align-items-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 text-light">
            <h1 className="fw-bold display-3" data-aos="fade-right">About Us</h1>
            <p className="lead" data-aos="fade-right">
              We are passionate about serving delicious food with the best
              quality and customer experience. Our chefs bring authentic taste
              and unique recipes to your table.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-5 bg-white">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Image */}
          <div className="col-md-6 mb-4 mb-md-0" data-aos="fade-right">
            <img
              src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/about2.png"
              alt="About food"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right Content */}
          <div className="col-md-6" data-aos="fade-left">
            <p className="text-uppercase fw-semibold text-warning mb-2">
              About Our Restaurant
            </p>

            <h2 className="fw-bold display-5 mb-3">
              We Provide Good Food <br /> For Your Family!
            </h2>

            <p className="text-muted mb-3">
              Ut enim acgsd minim veniam, quxcis nostrud exercitation ullamco
              laboris nisi ufist aliquip ex ea commodo consequat is aute irure m,
              quis nostrud exer.
            </p>

            <p className="text-muted">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don't look even
              slightly believable. If you are going to use a passage.
            </p>
          </div>
        </div>
      </div>
    </section>

    </>
  );
};

export default AboutUs;
