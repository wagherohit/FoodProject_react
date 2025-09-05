import React from "react";



const NavbarComponent = () => {
  return (

  
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#">
          <img
            src="/images/logo.png"
            alt="logo"
            width="40"
            className="me-2"
          />
          <span className="text-orange">All Food</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
  <ul className="navbar-nav fw-semibold gap-5">
    <li className="nav-item">
      <a className="nav-link" href="/">Home</a>
    </li>
    <li className="nav-item">
      <a className="nav-link" href="/about">About</a>
    </li>
    <li className="nav-item">
      <a className="nav-link" href="/menu">Menu</a>
    </li>
    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle"
        href="#"
        id="blogDropdown"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        Blog
      </a>
      <ul className="dropdown-menu" aria-labelledby="blogDropdown">
        <li>
          <a className="dropdown-item" href="/blog">Blog</a>
        </li>
        <li>
          <a className="dropdown-item" href="/blogdetail">Blog Details</a>
        </li>
        <li>
          <a className="dropdown-item" href="/element">Element</a>
        </li>
      </ul>
    </li>

    <li className="nav-item">
      <a className="nav-link" href="/contact">Contact</a>
    </li>
  </ul>
</div>
        <a href="#" className="btn btn-outline-warning fw-semibold px-4">
          Order Online
        </a>
      </div>
    </nav>

    

   
  );
};

export default NavbarComponent;
