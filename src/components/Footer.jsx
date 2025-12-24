import React from "react";

const Footer = () => {
  return (
    <footer
      className="text-center text-dark mt-5"
      style={{
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="container py-5">
        {/* Branding */}
        <h4 className="fw-bold mb-2">Prem Pandey</h4>
        <p className="text-muted mb-4">
          Building modern, scalable & AI-ready web experiences 🚀
        </p>

        {/* Social Links */}
        <div className="d-flex justify-content-center gap-4 mb-4">
          <a
            href="https://github.com/prempandey0722"
            target="_blank"
            rel="noreferrer"
            className="text-dark fs-4"
          >
            <i className="fa fa-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-dark fs-4"
          >
            <i className="fa fa-linkedin"></i>
          </a>

          <a
            href="mailto:your-email@gmail.com"
            className="text-dark fs-4"
          >
            <i className="fa fa-envelope"></i>
          </a>
        </div>

        {/* Navigation */}
        <div className="mb-3">
          <a href="/about" className="mx-3 text-decoration-none text-dark fw-medium">
            About
          </a>
          <a href="/projects" className="mx-3 text-decoration-none text-dark fw-medium">
            Projects
          </a>
          <a href="/contact" className="mx-3 text-decoration-none text-dark fw-medium">
            Contact
          </a>
          <a href="/privacy" className="mx-3 text-decoration-none text-dark fw-medium">
            Privacy
          </a>
        </div>

        {/* Footer Bottom */}
        <hr className="w-50 mx-auto" />

        <p className="small text-muted mb-0">
          © {new Date().getFullYear()} Prem Pandey. All rights reserved.
        </p>

        <p className="small mt-2">
          Made with <span style={{ color: "red" }}>❤️</span> & React
        </p>
      </div>
    </footer>
  );
};

export default Footer;
