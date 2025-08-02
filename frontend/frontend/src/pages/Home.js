import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/products"); // ✅ Ensure correct API
        console.log("Fetched Products:", response.data); // ✅ Debugging log
        setProducts(response.data);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h2 className="text-center mt-4">Our Products</h2>
      {products.length === 0 ? <p>No products available.</p> : (
        <div className="row">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;