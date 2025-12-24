import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import toast from "react-hot-toast";
import "react-loading-skeleton/dist/skeleton.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
    toast.success("Added to cart");
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filterByCategory = (category) => {
    if (category === "all") return setFiltered(products);
    setFiltered(products.filter((item) => item.category === category));
  };

  /* ---------------- Skeleton Loader ---------------- */
  const Loading = () => (
    <>
      {[...Array(6)].map((_, i) => (
        <div className="col-md-4 col-sm-6 mb-4" key={i}>
          <Skeleton height={420} borderRadius={16} />
        </div>
      ))}
    </>
  );

  /* ---------------- Products UI ---------------- */
  const ShowProducts = () => (
    <>
      {/* Filters */}
      <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
        {["all", "men's clothing", "women's clothing", "electronics", "jewelery"].map(
          (cat) => (
            <button
              key={cat}
              className="btn btn-outline-primary rounded-pill px-4"
              onClick={() => filterByCategory(cat)}
            >
              {cat === "all" ? "All Products" : cat}
            </button>
          )
        )}
      </div>

      {/* Cards */}
      {filtered.map((product) => (
        <div className="col-md-4 col-sm-6 mb-4" key={product.id}>
          <div
            className="card h-100 border-0 shadow-lg product-card"
            style={{
              backdropFilter: "blur(10px)",
              borderRadius: "18px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              className="card-img-top p-4"
              style={{ height: "260px", objectFit: "contain" }}
            />

            <div className="card-body text-center">
              <h6 className="fw-bold">
                {product.title.substring(0, 28)}...
              </h6>

              <p className="text-muted small mb-2">
                {product.description.substring(0, 80)}...
              </p>

              <div className="mb-2">
                ⭐ {product.rating?.rate} / 5
              </div>

              <h5 className="fw-bold text-primary">₹ {product.price}</h5>
            </div>

            <div className="card-footer bg-transparent border-0 d-flex justify-content-center gap-2 pb-4">
              <Link
                to={`/product/${product.id}`}
                className="btn btn-outline-dark rounded-pill px-3"
              >
                View
              </Link>

              <button
                className="btn btn-dark rounded-pill px-3"
                onClick={() => addProduct(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );

  return (
    <section className="container my-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-6">AI Curated Products</h2>
        <p className="text-muted">
          Smart recommendations powered by modern UI experience
        </p>
        <hr className="w-25 mx-auto" />
      </div>

      <div className="row">
        {loading ? <Loading /> : <ShowProducts />}
      </div>
    </section>
  );
};

export default Products;
