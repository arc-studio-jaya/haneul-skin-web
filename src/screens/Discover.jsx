import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Plus } from 'lucide-react';
import './Discover.css';

export default function Discover({ products, onAddToCart, onToggleWishlist, wishlist }) {
  const [feed, setFeed] = useState([]);
  
  useEffect(() => {
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    setFeed(shuffled.slice(0, 10));
  }, [products]);

  return (
    <div className="discover-container">
      {feed.map((product, index) => {
        const isWishlisted = wishlist.includes(product.id);
        
        return (
          <div key={index} className="discover-slide">
            <img 
              src={product.image} 
              alt={product.name} 
              className="discover-img"
            />

            <div className="discover-overlay"></div>

            <div className="discover-interactions">
              <button 
                onClick={() => onToggleWishlist(product.id)}
                className="interaction-btn"
              >
                <div className={`interaction-icon-wrapper ${isWishlisted ? 'active' : ''}`}>
                  <Heart size={28} fill={isWishlisted ? 'currentColor' : 'none'} />
                </div>
                <span className="interaction-text">{Math.floor(Math.random() * 90) + 10}k</span>
              </button>

              <button className="interaction-btn">
                <div className="interaction-icon-wrapper">
                  <MessageCircle size={28} />
                </div>
                <span className="interaction-text">{Math.floor(Math.random() * 500) + 50}</span>
              </button>

              <button className="interaction-btn">
                <div className="interaction-icon-wrapper">
                  <Share2 size={28} />
                </div>
                <span className="interaction-text">Share</span>
              </button>

              <button 
                onClick={() => {
                  onAddToCart(product);
                  alert("Added to Cart from Discover!");
                }}
                className="add-btn"
              >
                <Plus size={28} />
                <span className="add-badge">Add to Cart</span>
              </button>
            </div>

            <div className="discover-info">
              <div style={{display: 'flex', alignItems: 'center', marginBottom: '12px'}}>
                <span className="discover-brand-tag">{product.brand}</span>
                <span style={{color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: '500'}}>⭐ 4.9 • Official Store</span>
              </div>
              <h2 className="discover-title">{product.name}</h2>
              <p className="discover-desc">{product.description}</p>
              <div className="discover-price-row">
                <span className="discover-price">Rp {product.price.toLocaleString('id-ID')}</span>
                <span className="discover-price-strike">Rp {(product.price * 1.2).toLocaleString('id-ID')}</span>
              </div>
            </div>

            <div className="discover-header">
              <span>Following</span>
              <span className="active">For You</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
