import React from 'react';
import { ChevronLeft } from '../icons';

export default function Cart({ t, cart, onUpdateQuantity, onRemove, onCheckout }) {
  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.11;
  const total = subtotal + tax;

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="screen-header fade-in">
        <h2 style={{ flex: 1, textAlign: 'center' }}>{t.shopping_bag} ({cart.length})</h2>
      </div>
      <div className="scroll-area fade-in" style={{ paddingBottom: '180px' }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '100px 20px', color: 'var(--color-text-light)' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛍️</div>
            <p>{t.empty_cart}</p>
          </div>
        ) : (
          <div style={{ padding: '16px' }}>
            {cart.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '16px', background: 'var(--color-white)', padding: '16px', borderRadius: 'var(--radius-sm)', marginBottom: '12px', border: '1px solid rgba(0,0,0,0.04)' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '4px', overflow: 'hidden', background: 'var(--color-bg)' }}><img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <p className="product-brand">{item.brand}</p>
                      <h4 style={{ fontSize: '12px', fontWeight: '500', marginBottom: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.4' }}>{item.name}</h4>
                    </div>
                    <button onClick={() => onRemove(item.name)} style={{ background: 'transparent', border: 'none', color: 'var(--color-text-light)', fontSize: '18px', cursor: 'pointer', padding: '0 4px' }}>×</button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <p className="price" style={{ fontSize: '14px' }}>{formatPrice(item.price)}</p>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '4px' }}>
                      <button onClick={() => onUpdateQuantity(item.name, Math.max(1, item.quantity - 1))} style={{ width: '28px', height: '28px', background: 'transparent', border: 'none', fontSize: '16px' }}>-</button>
                      <span style={{ width: '24px', textAlign: 'center', fontSize: '12px', fontWeight: '600' }}>{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.name, item.quantity + 1)} style={{ width: '28px', height: '28px', background: 'transparent', border: 'none', fontSize: '16px' }}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {cart.length > 0 && (
        <div style={{ position: 'fixed', bottom: '60px', left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', background: 'var(--color-white)', padding: '20px', borderTop: '1px solid rgba(0,0,0,0.08)', zIndex: 50 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', color: 'var(--color-text-light)' }}><span>{t.subtotal}</span><span>{formatPrice(subtotal)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '12px', color: 'var(--color-text-light)' }}><span>{t.tax}</span><span>{formatPrice(tax)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px', fontWeight: '600' }}><span>{t.total}</span><span className="price">{formatPrice(total)}</span></div>
          <button className="btn-primary" onClick={onCheckout}>{t.checkout}</button>
        </div>
      )}
    </div>
  );
}
