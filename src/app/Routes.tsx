import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../Pages/Home/Home";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import Cart from "../Pages/Cart/Cart";
import Checkout from "../Pages/Checkout/Checkout";
import PostCheckout from "../Pages/Checkout/PostCheckout";
import ProductDetails from "../Pages/ProductDetails/ProductDetails";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Página principal con lista de productos */}
      <Route path="/" element={<Home />} />

      {/* Login y Registro */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Carrito */}
      <Route path="/cart" element={<Cart />} />

      {/* Checkout */}
      <Route path="/checkout" element={<Checkout />} />

      {/* Confirmación post-compra */}
      <Route path="/checkout/success" element={<PostCheckout />} />

      {/* Ruta por defecto */}
      <Route path="*" element={<Navigate to="/" replace />} />

      {/*Product detail*/}
      <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  );
};

export default AppRoutes;
