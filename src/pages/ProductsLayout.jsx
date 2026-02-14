import React from "react";
import { Outlet } from "react-router-dom";

export default function ProductsLayout() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Products</h1>
      <p>Explore our available products below.</p>
      <hr style={{ margin: "20px 0" }} />
      <Outlet />
    </div>
  );
}

