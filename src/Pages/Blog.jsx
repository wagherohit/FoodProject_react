import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from 'aos';
import "aos/dist/aos.css";

const Blog = ({ posts }) => {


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
          <div className="col-md-6 text-light" data-aos="fade-right">
            <h1 className="fw-bold display-3">Blog</h1>
            
          </div>
        </div>
      </div>
    </section>
    <section className="blog-section py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-8" >
            {posts.map((post, index) => (
              <div className="card mb-4 border-0 shadow-sm" key={index}>
                <div className="position-relative" data-aos="fade-right">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="card-img-top"
                  />
                  <div className="position-absolute top-0 start-0 bg-orange text-white p-2 text-center" data-aos="fade-right">
                    <h5 className="mb-0">{post.date}</h5>
                    <small>{post.month}</small>
                  </div>
                </div>
                <div className="card-body" data-aos="fade-right">
                  <h4 className="fw-bold">{post.title}</h4>
                  <p className="text-muted">{post.description}</p>
                  <div className="d-flex gap-3 text-muted small">
                    <span>📂 {post.category}</span>
                    <span>💬 {post.comments} Comments</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="card mb-4 p-3 shadow-sm" data-aos="fade-left">
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Search Keyword"
              />
              <button className="btn btn-outline-danger w-100">SEARCH</button>
            </div>
            <div className="card mb-4 p-3 shadow-sm" data-aos="fade-left">
              <h5 className="fw-bold">Category</h5>
              <ul className="list-unstyled mt-3">
                {["Restaurant food (37)", "Travel news (10)", "Modern technology (03)", "Product (11)", "Inspiration (21)", "Health Care (09)"].map(
                  (cat, i) => (
                    <li key={i} className="mb-2 border-bottom pb-2">
                      {cat}
                    </li>
                  )
                )}
              </ul>
            </div>
            <div className="card mb-4 p-3 shadow-sm" data-aos="fade-left">
              <h5 className="fw-bold">Recent Post</h5>
              {posts.slice(0, 4).map((post, i) => (
                <div className="d-flex mb-3" key={i}>
                  <img
                    src={post.image}
                    alt={post.title}
                    width="70"
                    className="me-3 rounded"
                  />
                  <div>
                    <p className="mb-1">{post.title.substring(0, 25)}...</p>
                    <small className="text-muted">{post.date} {post.month}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );

};

export default Blog;
