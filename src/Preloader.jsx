import React from "react";
import "./App.css"; // import css for animation

const Preloader = ({ loading }) => {
    return (
      <div className={`preloader ${!loading ? "fade-out" : ""}`}>
        <div className="loader">
          <img src="images/logo.png" alt="Logo" className="logo" />
        </div>
      </div>
    );
  };

export default Preloader;
