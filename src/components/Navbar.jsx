import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cart = useSelector((state) => state.handleCart);

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top shadow-sm"
      style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="container">
        {/* Brand */}
        <NavLink
          className="navbar-brand fw-bold fs-4"
          to="/"
          style={{
            background: "linear-gradient(90deg, #007cf0, #00dfd8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          AI-Commerce
        </NavLink>

        {/* Toggle */}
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

        {/* Collapse */}
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Links */}
          <ul className="navbar-nav mx-auto text-center mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/product">
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Actions */}
          <div className="d-flex flex-column flex-lg-row align-items-center gap-2">
            <NavLink to="/login" className="btn btn-outline-primary w-100 w-lg-auto">
              <i className="fa fa-sign-in-alt me-1"></i> Login
            </NavLink>

            <NavLink to="/register" className="btn btn-primary w-100 w-lg-auto">
              <i className="fa fa-user-plus me-1"></i> Register
            </NavLink>

            <NavLink
              to="/cart"
              className="btn btn-outline-dark position-relative w-100 w-lg-auto"
            >
              <i className="fa fa-cart-shopping me-1"></i> Cart
              {cart.length > 0 && (
                <span
                  className="badge bg-danger position-absolute top-0 start-100 translate-middle"
                >
                  {cart.length}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
