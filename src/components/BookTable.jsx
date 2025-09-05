import React, { useEffect } from "react";
import AOS from 'aos';
import "aos/dist/aos.css";
import './../css/booking.css';
const BookTable = ({ sections = [] }) => {
   
 useEffect(() => {
            AOS.init({
              duration: 1000, // animation duration
              once: true,     // whether animation should happen only once
            });
          }, []);
  return (
    <>
      {sections.map((data, index) => (
  <section
    key={index}
    className="booking-section"
    style={{
      backgroundImage: `url("${data.backgroundImage}")`,
    }}
  >
    <div className="overlay"></div>
    <div className="booking-content" data-aos="fade-up">
      <p className="subheading">{data.subheading}</p>
      <h2 className="heading">{data.heading}</h2>

      <div className="form-container">
        <form className="booking-form">
          <select>
            <option>Person</option>
            {data.personOptions?.map((option, i) => (
              <option key={i}>{option}</option>
            ))}
          </select>

          <input type="date" />
          <input type="time" />

          <button type="submit">
            {data.buttonText || "Book Now"}
          </button>
        </form>
      </div>
    </div>
  </section>
))}

    </>
  );
};

export default BookTable;
