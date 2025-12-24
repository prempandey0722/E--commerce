import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Footer, Navbar } from "../components";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [aiHint, setAiHint] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    /* 🤖 AI-style feedback */
    if (name === "password") {
      if (value.length < 6) {
        setAiHint("🤖 Password seems weak. Add more characters.");
      } else {
        setAiHint("✅ Password strength looks good.");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated secure login
    setTimeout(() => {
      console.log("Login Success:", formData);
      setIsSubmitting(false);
      navigate("/"); // redirect after login
    }, 1500);
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-dark text-white py-5 text-center">
        <h1 className="fw-bold">Welcome Back 👋</h1>
        <p className="text-muted mt-2">
          Secure AI-assisted login to your account
        </p>
      </section>

      {/* Login Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4 text-center">
                  🔐 Login to Your Account
                </h4>

                <form onSubmit={handleSubmit}>
                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Password
                    </label>
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "🙈" : "👁️"}
                      </button>
                    </div>
                    {aiHint && (
                      <small className="text-muted">{aiHint}</small>
                    )}
                  </div>

                  {/* Register Link */}
                  <div className="mb-3 text-center">
                    <small>
                      New here?{" "}
                      <Link
                        to="/register"
                        className="text-decoration-underline text-primary"
                      >
                        Create an account
                      </Link>
                    </small>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-dark w-100 rounded-pill py-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Logging in..." : "🚀 Login Securely"}
                  </button>

                  <p className="text-muted small text-center mt-3">
                    🔒 Encrypted & AI-ready authentication
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Login;
