import React from "react";
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart } from "../redux/action";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartItems = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();

  /* ---------------- Empty Cart ---------------- */
  const EmptyCart = () => (
    <div className="container py-5 text-center">
      <h2 className="fw-bold mb-3">Your cart is empty 🛒</h2>
      <p className="text-muted mb-4">
        Looks like you haven’t added anything yet.
      </p>
      <Link to="/" className="btn btn-primary px-4 rounded-pill">
        Continue Shopping
      </Link>
    </div>
  );

  /* ---------------- Cart Calculations ---------------- */
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const shipping = subtotal > 0 ? 30 : 0;
  const total = subtotal + shipping;

  /* ---------------- Cart UI ---------------- */
  const ShowCart = () => (
    <section className="container my-5">
      <div className="row">
        {/* Items */}
        <div className="col-md-8">
          {cartItems.map((item) => (
            <div
              className="card mb-4 border-0 shadow-sm cart-card"
              key={item.id}
            >
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-3 text-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid"
                      style={{ height: "90px", objectFit: "contain" }}
                    />
                  </div>

                  <div className="col-md-4">
                    <h6 className="fw-bold">{item.title}</h6>
                    <p className="text-muted mb-1">₹ {item.price}</p>
                  </div>

                  <div className="col-md-3 d-flex align-items-center justify-content-center gap-3">
                    <button
                      className="btn btn-outline-secondary rounded-circle"
                      onClick={() => dispatch(delCart(item))}
                    >
                      −
                    </button>

                    <span className="fw-bold">{item.qty}</span>

                    <button
                      className="btn btn-outline-secondary rounded-circle"
                      onClick={() => dispatch(addCart(item))}
                    >
                      +
                    </button>
                  </div>

                  <div className="col-md-2 text-end">
                    <h6 className="fw-bold">
                      ₹ {Math.round(item.price * item.qty)}
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="col-md-4">
          <div className="card border-0 shadow-lg sticky-top cart-summary">
            <div className="card-body">
              <h5 className="fw-bold mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Items ({totalItems})</span>
                <span>₹ {Math.round(subtotal)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>₹ {shipping}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold mb-4">
                <span>Total</span>
                <span>₹ {Math.round(total)}</span>
              </div>

              <Link
                to="/checkout"
                className="btn btn-dark w-100 rounded-pill py-2"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <Navbar />
      {cartItems.length > 0 ? <ShowCart /> : <EmptyCart />}
      <Footer />
    </>
  );
};

export default Cart;
