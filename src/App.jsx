import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductsLayout from "./pages/ProductsLayout";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";
import { NavLink } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "20px", borderBottom: "1px solid #ddd" }}>
  <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
    Home
  </NavLink>
  {" | "}
  <NavLink to="/products" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
    Products
  </NavLink>
</nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsLayout />}>
          <Route index element={<ProductList />} />
          <Route path=":id" element={<ProductDetails />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

const activeStyle = {
  fontWeight: "bold",
  color: "blue",
};

