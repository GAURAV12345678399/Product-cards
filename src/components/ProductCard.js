import React from "react";

function ProductCard({ title, price, image, description }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <h4>${price}</h4>
    </div>
  );
}

export default ProductCard;
