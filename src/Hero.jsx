import React from 'react'

const Hero = () => {
   const HeroData = 
    {
    heading : "Discover Your Taste",
        text : "We belive good food offer great smile",
        text2 :" Ut enim ad minim veniam, quis n ostrud exercitation ullamco laboris nisi ut",
        button : "Reservation",
    };
  return (
   <>
    <section className="hero-section min-vh-100">
      <div className="container-fluid h-100">
        <div className="row h-100">
          
          {/* Left Text */}
          <div className="col-md-6 d-flex flex-column justify-content-center align-items-start p-5">
            <p className="text-warning fw-semibold hero-heading">{HeroData.heading}</p>
            <h1 className="fw-bold display-3 hero-text">
             {HeroData.text}
            </h1>
            <p className="text-muted mt-3 fs-5 hero-text2">
             {HeroData.text2}
            </p>
            <a href="#" className="btn btn-warning mt-3 px-4 py-2 fw-semibold hero-btn">
            {HeroData.button}
            </a>
          </div>

          {/* Right Image Full Screen */}
          <div className="col-md-6 p-0">
            <img
              src="/images/banner.png"
              alt="food"
              className="img-fluid w-100 h-100 hero-image"
              style={{ objectFit: "cover" }}
            />
          </div>

        </div>


      </div>



      
    </section>
   
   
   </>
  )
}

export default Hero