import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, clearCart } = useContext(CartContext);

  if (!removeFromCart) {
    console.error("removeFromCart function is missing from context!");
    return null; // Prevent crashes if function is undefined
  }

  const placeOrder = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/orders/place-order", {
        items: cartItems,
      });
      alert("Order placed successfully!");
      clearCart(); // ✅ Clear cart after order
    } catch (error) {
      console.error("Order error:", error);
    }
  };

  return (
    <div className="container">
      <h2 className="text-center mt-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-center">Your cart is empty.</p>
      ) : (
        <div className="row">
          {cartItems.map((item, index) => (
            <div key={index} className="card mb-3" style={{ maxWidth: "500px", margin: "auto" }}>
              <div className="row g-0">
                <div className="col-md-4 text-center">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    style={{ width: "100px", height: "100px", objectFit: "cover" }} 
                    className="img-fluid rounded-start" 
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">Price: ${item.price.toFixed(2)}</p>
                    <p className="card-text">Quantity: {item.quantity}</p>
                    <button className="btn btn-success me-2" onClick={() => addToCart(item)}>
                      Add More
                    </button>
                    <button className="btn btn-danger" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <button className="btn btn-primary mt-3" onClick={placeOrder}>
        Order Now
      </button>
    </div>
  );
};

export default Cart;