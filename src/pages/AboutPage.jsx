import React from "react";
import { Footer, Navbar } from "../components";

const AboutPage = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section
        className="text-white d-flex align-items-center"
        style={{
          height: "320px",
          background:
            "linear-gradient(135deg, rgba(0,124,240,0.9), rgba(0,223,216,0.9))",
        }}
      >
        <div className="container text-center">
          <h1 className="display-5 fw-bold">About AI-Commerce</h1>
          <p className="lead mt-3">
            Smart shopping experiences powered by modern technology
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-10 text-center">
            <p className="lead text-muted">
              Welcome to <strong>AI-Commerce</strong>, your one-stop destination
              for premium products curated using intelligent design and modern
              shopping experiences. We combine cutting-edge UI, performance,
              and reliability to deliver effortless online shopping.
            </p>
          </div>
        </div>

        {/* Mission / Vision */}
        <div className="row text-center mt-5">
          {[
            {
              title: "Our Mission",
              text: "To make online shopping seamless, affordable, and enjoyable for everyone.",
              icon: "fa-bullseye",
            },
            {
              title: "Our Vision",
              text: "To become a global AI-driven e-commerce platform with world-class UX.",
              icon: "fa-lightbulb",
            },
            {
              title: "Our Values",
              text: "Trust, innovation, transparency, and customer-first thinking.",
              icon: "fa-heart",
            },
          ].map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card border-0 shadow h-100 p-4 about-card">
                <i
                  className={`fa ${item.icon} fa-2x text-primary mb-3`}
                ></i>
                <h5 className="fw-bold">{item.title}</h5>
                <p className="text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="container mb-5">
        <h2 className="text-center fw-bold mb-4">Our Product Categories</h2>

        <div className="row">
          {[
            {
              title: "Men's Fashion",
              img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
            },
            {
              title: "Women's Fashion",
              img: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg",
            },
            {
              title: "Jewelry",
              img: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg",
            },
            {
              title: "Electronics",
              img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg",
            },
          ].map((product, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="card border-0 shadow product-card h-100">
                <img
                  src={product.img}
                  alt={product.title}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="fw-bold">{product.title}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutPage;
