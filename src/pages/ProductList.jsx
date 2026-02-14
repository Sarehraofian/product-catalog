import React from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductList() {
  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <Link to={`/products/${product.id}`}>
            <button className="details-btn">View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
