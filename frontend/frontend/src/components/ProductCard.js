import React, { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    console.log("Product Data:", product); // ✅ Log product info for debugging
  }, [product]);

  if (!product) return null; // ✅ Prevent crashes if product data is undefined

  return (
    <div className="col-md-4">
      <div className="card" style={{ width: "18rem", margin: "10px auto" }}>
        <img src={product.imageUrl} className="card-img-top" alt={product.name} style={{ height: "200px", objectFit: "cover" }} />
        <div className="card-body text-center">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">${product.price.toFixed(2)}</p>
          <button className="btn btn-primary" onClick={() => addToCart(product)}> {/* ✅ "Add to Cart" Button */}
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;