import React from "react";

const Home = () => {
  return (
    <section className="hero-section">
      <div className="card border-0 text-white">
        {/* Background Image */}
        <img
          src="/assets/flight.webp"
          alt="Hero Banner"
          className="card-img img-fluid"
          style={{
            height: "420px",
            objectFit: "cover",
            filter: "brightness(70%)",
          }}
        />

        {/* Overlay */}
        <div
          className="card-img-overlay d-flex align-items-center"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.6), rgba(0,0,0,0.2))",
          }}
        >
          <div className="container">
            <div className="col-md-7">
              <h1 className="fw-bold display-5 mb-3">
                New Season <br />
                <span className="text-warning">Smart Arrivals</span>
              </h1>

              <p className="fs-5 text-light mb-4 d-none d-sm-block">
                Discover AI-curated products, modern designs, and seamless
                shopping experiences crafted for the future.
              </p>

              {/* CTA Buttons */}
              <div className="d-flex gap-3">
                <button className="btn btn-warning px-4 py-2 fw-semibold">
                  Shop Now
                </button>
                <button className="btn btn-outline-light px-4 py-2 fw-semibold">
                  Explore AI Picks
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
