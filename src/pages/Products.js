import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/ProductData';

function Products(props) {
 
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Lips', 'Eyes', 'Face'];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  if (selectedProduct) {
    return (
      <div className="products-page">
        <div className="container">
          <button 
            className="back-button"
            onClick={() => setSelectedProduct(null)}
          >
            ← Back to Products
          </button>

          <div className="product-detail">
            <div className="product-detail-content">
              <div className="product-detail-image">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>

              <div className="product-detail-info">
                <span className="category">{selectedProduct.category}</span>
                <h2>{selectedProduct.name}</h2>
                <p className="description">{selectedProduct.desc}</p>
                <p className="price">${selectedProduct.price.toFixed(2)}</p>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => {
                    props.onAddToCart(selectedProduct);
                    alert('Added to cart!');
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        <h2>Our Products</h2>

        <div className="category-filter">
          {categories.map(cat => (
            <button 
              key={cat}
              className={selectedCategory === cat ? 'active' : ''}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p) => {
                props.onAddToCart(p);
                alert('Added to cart!');
              }}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;