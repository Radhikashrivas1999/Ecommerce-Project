import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, addToCart, onBuyNow }) {
  return (
    <section className="product-list">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} addToCart={addToCart} onBuyNow={onBuyNow} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
