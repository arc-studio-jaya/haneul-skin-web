import React from 'react';

export default function Screen5({ cart, onBack, onCheckout, onUpdateQuantity, onRemove }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.11; // 11% PPN
  const total = subtotal + tax;

  return (
    <>
      <div className="screen-header fade-in">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 style={{ flex: 1, textAlign: 'center', marginRight: '32px' }}>Shopping Bag</h2>
      </div>

      <div className="scroll-area fade-in delay-1" style={{ paddingBottom: '200px' }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--color-text-light)' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛍️</div>
            <p>Your bag is elegantly empty.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
            {cart.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '16px', background: 'var(--color-white)', padding: '16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--color-bg)' }}>
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: '500', marginBottom: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.name}</h4>
                    <p className="price" style={{ fontSize: '14px' }}>{formatPrice(item.price)}</p>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                      <button onClick={() => onUpdateQuantity(item.name, Math.max(1, item.quantity - 1))} style={{ width: '30px', height: '30px', background: 'transparent', border: 'none', cursor: 'pointer' }}>-</button>
                      <span style={{ width: '30px', textAlign: 'center', fontSize: '13px', fontWeight: '500' }}>{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.name, item.quantity + 1)} style={{ width: '30px', height: '30px', background: 'transparent', border: 'none', cursor: 'pointer' }}>+</button>
                    </div>
                    <button onClick={() => onRemove(item.name)} style={{ background: 'transparent', border: 'none', fontSize: '12px', color: '#e74c3c', textDecoration: 'underline', cursor: 'pointer' }}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', background: 'var(--color-white)', padding: '24px 20px', borderTop: '1px solid rgba(0,0,0,0.05)', zIndex: 30, boxShadow: '0 -10px 40px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px', color: 'var(--color-text-light)' }}>
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '14px', color: 'var(--color-text-light)' }}>
            <span>Tax (11%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
            <span>Total</span>
            <span className="price">{formatPrice(total)}</span>
          </div>
          
          <button className="btn-primary" onClick={onCheckout}>
            Proceed to Checkout
          </button>
        </div>
      )}
    </>
  );
}
