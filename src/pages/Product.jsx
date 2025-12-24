import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import { Link, useParams } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Footer, Navbar } from "../components";

const Product = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState({});
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingSimilar, setLoadingSimilar] = useState(true);

  const addProduct = (item) => dispatch(addCart(item));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setLoadingSimilar(true);

        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);

        const res2 = await fetch(
          `https://fakestoreapi.com/products/category/${data.category}`
        );
        const data2 = await res2.json();
        setSimilarProducts(data2.filter((p) => p.id !== data.id));
        setLoadingSimilar(false);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  /* ---------------- Loading Skeleton ---------------- */
  const Loading = () => (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-6">
          <Skeleton height={420} />
        </div>
        <div className="col-md-6">
          <Skeleton height={30} width={200} />
          <Skeleton height={80} />
          <Skeleton height={25} width={120} />
          <Skeleton height={50} width={150} />
          <Skeleton height={120} />
        </div>
      </div>
    </div>
  );

  /* ---------------- Product UI ---------------- */
  const ShowProduct = () => (
    <section className="container my-5">
      <div className="row align-items-center g-4">
        {/* Image */}
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid p-4 rounded shadow-sm"
            style={{ maxHeight: "420px" }}
          />
        </div>

        {/* Details */}
        <div className="col-md-6">
          <span className="badge bg-secondary text-uppercase mb-2">
            {product.category}
          </span>

          <h1 className="fw-bold">{product.title}</h1>

          <div className="d-flex align-items-center my-2">
            <span className="text-warning me-2">
              ★ {product?.rating?.rate}
            </span>
            <small className="text-muted">
              ({product?.rating?.count} reviews)
            </small>
          </div>

          <h3 className="fw-bold text-success my-3">
            ₹ {product.price}
          </h3>

          <p className="text-muted">{product.description}</p>

          {/* AI Suggestion */}
          <div className="alert alert-light border">
            🤖 <strong>Why you’ll love it:</strong> High quality, trending,
            and recommended based on user behavior.
          </div>

          <div className="d-flex gap-3 mt-4">
            <button
              className="btn btn-dark px-4"
              onClick={() => addProduct(product)}
            >
              🛒 Add to Cart
            </button>

            <Link to="/cart" className="btn btn-outline-dark px-4">
              ⚡ Buy Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );

  /* ---------------- Similar Products ---------------- */
  const SimilarProducts = () => (
    <section className="container my-5">
      <h3 className="fw-bold mb-4">✨ You May Also Like</h3>

      <Marquee pauseOnHover speed={45}>
        {loadingSimilar
          ? Array(4)
              .fill()
              .map((_, i) => (
                <Skeleton
                  key={i}
                  height={380}
                  width={260}
                  className="mx-3"
                />
              ))
          : similarProducts.map((item) => (
              <div
                key={item.id}
                className="card mx-3 shadow-sm border-0"
                style={{ width: "260px" }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="card-img-top p-3"
                  style={{ height: "250px", objectFit: "contain" }}
                />
                <div className="card-body text-center">
                  <h6 className="fw-semibold">
                    {item.title.substring(0, 18)}...
                  </h6>
                  <p className="fw-bold text-success">₹ {item.price}</p>

                  <div className="d-flex justify-content-center gap-2">
                    <Link
                      to={`/product/${item.id}`}
                      className="btn btn-sm btn-outline-dark"
                    >
                      View
                    </Link>
                    <button
                      className="btn btn-sm btn-dark"
                      onClick={() => addProduct(item)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
      </Marquee>
    </section>
  );

  return (
    <>
      <Navbar />
      {loading ? <Loading /> : <ShowProduct />}
      <SimilarProducts />
      <Footer />
    </>
  );
};

export default Product;
