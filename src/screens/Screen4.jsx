import React, { useState, useEffect } from 'react';

export default function Screen4({ product, onBack, onAddToCart, onViewCart, cartItemCount }) {
  const [qty, setQty] = useState(1);

  // Scroll to top when product changes
  useEffect(() => {
    const el = document.getElementById('product-scroll');
    if (el) el.scrollTop = 0;
  }, [product]);

  if (!product) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <>
      <div className="screen-header fade-in" style={{ position: 'absolute', background: 'transparent', zIndex: 20 }}>
        <button className="back-btn" onClick={onBack} style={{ background: 'rgba(255,255,255,0.8)', borderRadius: '50%', width: '40px', height: '40px' }}>←</button>
      </div>

      <div id="product-scroll" className="scroll-area fade-in" style={{ padding: '0 0 120px 0' }}>
        
        {/* Product Image */}
        <div style={{ width: '100%', aspectRatio: '4/5', background: 'var(--color-white)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Product Info */}
        <div style={{ padding: '24px 20px', background: 'var(--color-bg)', marginTop: '-20px', borderRadius: '24px 24px 0 0', position: 'relative', zIndex: 10 }}>
          <p className="subtitle">{product.brand}</p>
          <h2 style={{ fontSize: '24px', marginBottom: '16px', lineHeight: '1.3' }}>{product.name}</h2>
          <p className="price" style={{ fontSize: '22px', marginBottom: '32px' }}>{formatPrice(product.price)}</p>

          <h4 style={{ fontSize: '14px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>Description</h4>
          <p style={{ fontSize: '14px', color: 'var(--color-text-light)', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>{product.description}</p>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', background: 'rgba(255, 253, 250, 0.95)', backdropFilter: 'blur(10px)', padding: '20px', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '16px', zIndex: 30 }}>
        
        {/* Quantity Selector */}
        <div style={{ display: 'flex', alignItems: 'center', background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.1)', overflow: 'hidden', height: '52px' }}>
          <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '44px', height: '100%', background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer' }}>-</button>
          <span style={{ width: '40px', textAlign: 'center', fontSize: '16px', fontWeight: '500' }}>{qty}</span>
          <button onClick={() => setQty(qty + 1)} style={{ width: '44px', height: '100%', background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer' }}>+</button>
        </div>

        <button className="btn-primary" style={{ flex: 1, padding: '0', height: '52px' }} onClick={() => onAddToCart(product, qty)}>
          Add to Cart
        </button>
      </div>

      {cartItemCount > 0 && (
        <button className="cart-floating-btn fade-in" style={{ bottom: '100px' }} onClick={onViewCart}>
          🛒
          <div className="cart-badge">{cartItemCount}</div>
        </button>
      )}
    </>
  );
}
