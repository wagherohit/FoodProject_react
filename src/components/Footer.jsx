import React from "react";

const Footer = ({ navigationLinks, usefulLinks, instagramImages }) => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h3 className="fw-bold text-warning">
            <img
            src="/images/logo.png"
            alt="logo"
            width="40"
            className="me-2"
          />
              <i className="bi bi-egg-fried me-2"></i>All Food
            </h3>
            <p>Food & Drinks</p>
          </div>
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold">Navigation</h5>
            <ul className="list-unstyled">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-light text-decoration-none">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Useful Links</h5>
            <ul className="list-unstyled">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-light text-decoration-none">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Instagram Feed</h5>
            <div className="d-flex flex-wrap gap-2">
              {instagramImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="Instagram"
                  className="img-fluid rounded"
                  style={{ width: "70px", height: "70px", objectFit: "cover" }}
                />
              ))}
            </div>
          </div>
        </div>
        <hr className="border-light" />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} All Food | Designed with ❤️
        </p>
      </div>
    </footer>
  );
};

export default Footer;
