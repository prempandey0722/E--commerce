import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Footer, Navbar } from "../components";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiHint, setAiHint] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    /* 🤖 AI-style password check */
    if (name === "password") {
      if (value.length < 6) {
        setAiHint("🤖 Weak password. Add more characters.");
      } else if (value.length < 10) {
        setAiHint("⚠️ Medium strength. Add numbers or symbols.");
      } else {
        setAiHint("✅ Strong password!");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulated secure signup
    setTimeout(() => {
      console.log("User Registered:", formData);
      setLoading(false);
      navigate("/login");
    }, 1500);
  };

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-dark text-white py-5 text-center">
        <h1 className="fw-bold">Create Your Account 🚀</h1>
        <p className="text-muted mt-2">
          Join us with secure & AI-assisted signup
        </p>
      </section>

      {/* Register Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4 text-center">
                  📝 Register
                </h4>

                <form onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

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
                        placeholder="Create a password"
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

                  {/* Login Link */}
                  <div className="mb-3 text-center">
                    <small>
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="text-decoration-underline text-primary"
                      >
                        Login
                      </Link>
                    </small>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-dark w-100 rounded-pill py-2"
                    disabled={loading}
                  >
                    {loading ? "Creating account..." : "🚀 Register"}
                  </button>

                  <p className="text-muted small text-center mt-3">
                    🔒 Secure & AI-ready registration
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

export default Register;
