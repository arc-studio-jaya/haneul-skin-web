import React, { useState, useEffect } from 'react';
import productsData from '../data.json';

export default function Screen3({ filter, onBack, onSelectProduct, onViewCart, cartItemCount }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (filter.type === 'category') {
      setProducts(productsData.filter(p => p.category.toLowerCase() === filter.value.toLowerCase()));
    } else if (filter.type === 'brand') {
      setProducts(productsData.filter(p => p.brand.toLowerCase() === filter.value.toLowerCase()));
    } else {
      setProducts(productsData);
    }
  }, [filter]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <>
      <div className="screen-header fade-in">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 style={{ flex: 1, textAlign: 'center', marginRight: '32px' }}>{filter.value}</h2>
      </div>

      <div className="scroll-area fade-in delay-1">
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>Showing {products.length} products</span>
        </div>

        <div className="product-grid">
          {products.map((prod, idx) => (
            <div key={idx} className="product-card fade-in" style={{ animationDelay: `${(idx % 10) * 0.05}s` }} onClick={() => onSelectProduct(prod)}>
              <div className="product-img-wrapper">
                <img src={prod.image} alt={prod.name} loading="lazy" />
              </div>
              <p className="product-brand">{prod.brand}</p>
              <h4 className="product-name">{prod.name}</h4>
              <p className="price" style={{ fontSize: '14px' }}>{formatPrice(prod.price)}</p>
            </div>
          ))}
        </div>
      </div>

      {cartItemCount > 0 && (
        <button className="cart-floating-btn fade-in" onClick={onViewCart}>
          🛒
          <div className="cart-badge">{cartItemCount}</div>
        </button>
      )}
    </>
  );
}
