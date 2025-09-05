import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import AOS from 'aos';
import "aos/dist/aos.css";

const BlogDetail = ({ blog }) => {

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
            <h1 className="fw-bold display-3">Blog Detail</h1>
            
          </div>
        </div>
      </div>
    </section>
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-8" data-aos="fade-right">
          <img
            src={blog.image}
            alt={blog.title}
            className="img-fluid rounded mb-3"
            data-aos="fade-right" />
          <h2 className="fw-bold">{blog.title}</h2>
          <p className="text-muted">
            {blog.category.join(", ")} | {blog.comments.length} Comments
          </p>
          {blog.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="d-flex align-items-center bg-light p-3 rounded mt-4">
            <img
              src={blog.author.image}
              alt={blog.author.name}
              className="rounded-circle me-3"
              width="60"
              height="60"
            />
            <div>
              <h6 className="fw-bold">{blog.author.name}</h6>
              <p className="mb-0">{blog.author.bio}</p>
            </div>
          </div>

          <h4 className="mt-5">Comments ({blog.comments.length})</h4>
          {blog.comments.map((comment, i) => (
            <div key={i} className="d-flex mb-4 border-bottom pb-3">
              <img
                src={comment.image}
                alt={comment.name}
                className="rounded-circle me-3"
                width="50"
                height="50"
              />
              <div>
                <h6 className="fw-bold">{comment.name}</h6>
                <small className="text-muted">{comment.date}</small>
                <p className="mb-1">{comment.text}</p>
                <a href="#" className="text-primary small">
                  Reply
                </a>
              </div>
            </div>
          ))}
          <h4 className="mt-5">Leave a Reply</h4>
          <form>
            <div className="mb-3">
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write Comment"
              ></textarea>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                />
              </div>
              <div className="col-md-6 mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                />
              </div>
              <div className="col-12 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Website"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-outline-danger px-4">
              Post Comment
            </button>
          </form>
        </div>

        <div className="col-lg-4" data-aos="fade-left">
          <div className="mb-4">
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Search Keyword"
            />
            <button className="btn btn-outline-danger w-100">Search</button>
          </div>

          {/* Categories */}
          <div className="mb-4">
            <h5>Category</h5>
            <ul className="list-unstyled">
              {blog.sidebar.categories.map((cat, i) => (
                <li key={i} className="mb-2">
                  {cat.name} ({cat.count})
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Posts */}
          <div className="mb-4">
            <h5>Recent Posts</h5>
            {blog.sidebar.recentPosts.map((post, i) => (
              <div key={i} className="d-flex mb-3">
                <img
                  src={post.image}
                  alt={post.title}
                  className="me-2 rounded"
                  width="60"
                  height="60"
                />
                <div>
                  <h6 className="mb-0">{post.title}</h6>
                  <small className="text-muted">{post.date}</small>
                </div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="mb-4">
            <h5>Tag Clouds</h5>
            <div>
              {blog.sidebar.tags.map((tag, i) => (
                <span
                  key={i}
                  className="badge bg-light text-dark border me-2 mb-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="mb-4">
            <h5>Newsletter</h5>
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Enter email"
            />
            <button className="btn btn-outline-danger w-100">Subscribe</button>
          </div>
        </div>
      </div>
    </div>

    </>
  );
};

export default BlogDetail;
