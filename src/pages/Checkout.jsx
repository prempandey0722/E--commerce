import React, { useState } from "react";
import { Footer, Navbar } from "../components";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Checkout = () => {
  const cart = useSelector((state) => state.handleCart);

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [upiId, setUpiId] = useState("");

  /* ---------------- Calculations ---------------- */
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const shipping = cart.length ? 40 : 0;
  const total = subtotal + shipping;

  const isUpiValid = upiId.includes("@");

  /* ---------------- Empty Cart ---------------- */
  const EmptyCart = () => (
    <div className="container py-5 text-center">
      <h2 className="fw-bold mb-3">Your cart is empty 🛒</h2>
      <p className="text-muted mb-4">
        Add products to your cart to continue checkout.
      </p>
      <Link to="/" className="btn btn-dark rounded-pill px-4">
        Continue Shopping
      </Link>
    </div>
  );

  /* ---------------- Checkout UI ---------------- */
  const ShowCheckout = () => (
    <section className="container my-5">
      <div className="row g-4">
        {/* Billing + Payment */}
        <div className="col-md-7">
          <div className="card border-0 shadow-lg">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">Billing Details</h4>

              {/* Billing Form */}
              <div className="row g-3">
                <div className="col-md-6">
                  <input className="form-control" placeholder="First Name" />
                </div>
                <div className="col-md-6">
                  <input className="form-control" placeholder="Last Name" />
                </div>
                <div className="col-12">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email address"
                  />
                </div>
                <div className="col-12">
                  <input
                    className="form-control"
                    placeholder="Delivery Address"
                  />
                </div>
              </div>

              <hr className="my-4" />

              {/* Payment Method */}
              <h5 className="fw-bold mb-3">Payment Method</h5>

              <div className="d-flex gap-2 mb-4">
                <button
                  className={`btn ${
                    paymentMethod === "card"
                      ? "btn-dark"
                      : "btn-outline-dark"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  💳 Card
                </button>

                <button
                  className={`btn ${
                    paymentMethod === "upi"
                      ? "btn-dark"
                      : "btn-outline-dark"
                  }`}
                  onClick={() => setPaymentMethod("upi")}
                >
                  📱 UPI
                </button>

                <button
                  className={`btn ${
                    paymentMethod === "cod"
                      ? "btn-dark"
                      : "btn-outline-dark"
                  }`}
                  onClick={() => setPaymentMethod("cod")}
                >
                  🚚 COD
                </button>
              </div>

              {/* Card Payment */}
              {paymentMethod === "card" && (
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      className="form-control"
                      placeholder="Name on Card"
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      className="form-control"
                      placeholder="Card Number"
                    />
                  </div>
                  <div className="col-md-3">
                    <input className="form-control" placeholder="MM/YY" />
                  </div>
                  <div className="col-md-3">
                    <input className="form-control" placeholder="CVV" />
                  </div>
                </div>
              )}

              {/* UPI Payment */}
              {paymentMethod === "upi" && (
                <div className="mt-3">
                  <label className="form-label fw-semibold">
                    Enter UPI ID
                  </label>
                  <input
                    className="form-control"
                    placeholder="example@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                  <small className="text-muted">
                    Supported: GPay, PhonePe, Paytm
                  </small>
                </div>
              )}

              {/* COD */}
              {paymentMethod === "cod" && (
                <p className="text-muted mt-3">
                  Pay cash when your order is delivered 🚚
                </p>
              )}

              <button
                className="btn btn-success w-100 rounded-pill py-2 mt-4"
                disabled={
                  paymentMethod === "upi" && !isUpiValid
                }
              >
                🔒 Place Order Securely
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-md-5">
          <div className="card border-0 shadow-lg sticky-top">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between">
                <span>Items ({totalItems})</span>
                <span>₹ {Math.round(subtotal)}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Shipping</span>
                <span>₹ {shipping}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>₹ {Math.round(total)}</span>
              </div>

              <p className="text-muted small mt-3">
                🔐 100% Secure | AI Fraud Detection Ready
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <Navbar />
      {cart.length ? <ShowCheckout /> : <EmptyCart />}
      <Footer />
    </>
  );
};

export default Checkout;
