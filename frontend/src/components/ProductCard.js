import React from 'react';

function ProductCard({ product, addToCart, onBuyNow }) {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.countInStock === 0 && <div className="out-of-stock">Out of Stock</div>}
      </div>
      
      <div className="product-details">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-category">{product.category}</span>
        </div>

        <p className="product-description">{product.description}</p>

    
        <div className="product-meta">
          <div className="product-price-stock">
            <span className="product-price">₹{product.price.toFixed(2)}</span>
            <span className="stock-info">{product.countInStock} in stock</span>
          </div>
          
          <div className="product-buttons">
            <button 
              onClick={() => addToCart(product)} 
              className="btn-add-cart"
              disabled={product.countInStock === 0}
            >
              Add to Cart
            </button>
            {onBuyNow && (
              <button 
                onClick={() => onBuyNow(product)} 
                className="btn-buy-now"
                disabled={product.countInStock === 0}
              >
                Buy Now
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
