import React, { useEffect, useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));

      
  }, []);

  return (
    <div className="container">
      <h1>Products</h1>

      <div className="grid">
        {products.map(item => (
          <ProductCard
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.images[0]}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
