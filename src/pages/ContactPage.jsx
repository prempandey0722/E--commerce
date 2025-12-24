import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Footer, Navbar } from "../components";

const ContactPage = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [aiHint, setAiHint] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          formRef.current.reset();
          setAiHint("");
        },
        () => {
          alert("❌ Failed to send message. Try again.");
        }
      )
      .finally(() => setLoading(false));
  };

  /* 🤖 AI-Style Smart Message Hint */
  const handleMessageChange = (e) => {
    const value = e.target.value;
    if (value.length < 15) {
      setAiHint("🤖 Tip: Add more details for faster response.");
    } else {
      setAiHint("✅ Message looks good!");
    }
  };

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-dark text-white py-5 text-center">
        <h1 className="fw-bold">Get in Touch</h1>
        <p className="text-muted mt-2">
          We’d love to hear from you. Our AI-assisted team replies fast ⚡
        </p>
      </section>

      {/* Contact Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-3 text-center">
                  📩 Contact Form
                </h4>

                <form ref={formRef} onSubmit={sendEmail}>
                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Enter your name"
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
                      className="form-control"
                      name="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      rows="5"
                      name="message"
                      placeholder="Tell us how we can help you..."
                      onChange={handleMessageChange}
                      required
                    />
                    {aiHint && (
                      <small className="text-muted">{aiHint}</small>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-dark w-100 rounded-pill py-2"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "🚀 Send Message"}
                  </button>

                  <p className="text-muted small text-center mt-3">
                    🔒 Your message is secure & encrypted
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

export default ContactPage;
