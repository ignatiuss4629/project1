import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart"; // ✅ Import Cart
import Login from "./pages/Login"; // ✅ Import Login
import Register from "./pages/Register"; // ✅ Import Register

import CartProvider from "./context/CartContext"; // ✅ Import CartProvider

import Navbar from "./components/Navbar";

function App() {
  return (
   <CartProvider>

    <Router>
      <Navbar />
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

      </Routes>
    </Router>
    </CartProvider>

  );
}


export default App;