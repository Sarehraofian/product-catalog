import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="product-details-container">
        <h2>Product not found</h2>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products">
          <button className="back-btn">Back to Products</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-container">
      <h2>{product.name}</h2>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <button className="back-btn" onClick={() => navigate(-1)}>Back to Products</button>
    </div>
  );
}
