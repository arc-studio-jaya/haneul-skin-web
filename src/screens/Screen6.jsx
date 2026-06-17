import React, { useState } from 'react';

export default function Screen6({ cart, onBack, onComplete }) {
  const [selectedMethod, setSelectedMethod] = useState(null);
  
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.11;
  const total = subtotal + tax;

  const methods = [
    { id: 'cc', name: 'Credit Card', icon: '💳' },
    { id: 'va', name: 'Virtual Account', icon: '🏦' },
    { id: 'ewallet', name: 'E-Wallet (GoPay/OVO)', icon: '📱' },
  ];

  return (
    <>
      <div className="screen-header fade-in">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 style={{ flex: 1, textAlign: 'center', marginRight: '32px' }}>Payment</h2>
      </div>

      <div className="scroll-area fade-in delay-1">
        <div style={{ background: 'var(--color-white)', padding: '24px', borderRadius: 'var(--radius-md)', marginBottom: '32px', boxShadow: 'var(--shadow-sm)' }}>
          <p className="subtitle">Total to pay</p>
          <p className="price" style={{ fontSize: '28px' }}>{formatPrice(total)}</p>
        </div>

        <h4 className="subtitle">Select Payment Method</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
          {methods.map(method => (
            <div 
              key={method.id} 
              onClick={() => setSelectedMethod(method.id)}
              style={{ 
                display: 'flex', alignItems: 'center', padding: '16px 20px', 
                background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', 
                border: selectedMethod === method.id ? '2px solid var(--color-text-dark)' : '1px solid rgba(0,0,0,0.05)',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: '24px', marginRight: '16px' }}>{method.icon}</span>
              <span style={{ fontSize: '14px', fontWeight: '500', flex: 1 }}>{method.name}</span>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid var(--color-text-dark)', padding: '2px' }}>
                {selectedMethod === method.id && <div style={{ width: '100%', height: '100%', background: 'var(--color-text-dark)', borderRadius: '50%' }}></div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', padding: '24px 20px', zIndex: 30 }}>
        <button 
          className="btn-primary" 
          onClick={onComplete}
          disabled={!selectedMethod}
          style={{ opacity: selectedMethod ? 1 : 0.5, pointerEvents: selectedMethod ? 'auto' : 'none' }}
        >
          Pay {formatPrice(total)}
        </button>
      </div>
    </>
  );
}
