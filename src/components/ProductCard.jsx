import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img src={product.thumbnail} alt={product.title} width="120" />
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
    </div>
  );
};

export default ProductCard;