import React, { useState } from 'react';
import { ChevronLeft } from '../icons';

export default function Checkout({ t, cart, onBack, onComplete }) {
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [shipping, setShipping] = useState(15000); // Default Regular
  const [method, setMethod] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = (subtotal - discount) * 1.11 + shipping;
  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);

  const applyPromo = () => {
    if (promo.toUpperCase() === 'HANEUL20') setDiscount(subtotal * 0.2);
    else alert('Invalid Promo Code');
  };

  return (
    <>
      <div className="screen-header fade-in"><button className="back-btn" onClick={onBack}><ChevronLeft/></button><h2 style={{ flex: 1, textAlign: 'center', marginRight: '32px' }}>{t.checkout}</h2></div>
      <div className="scroll-area fade-in" style={{ padding: '20px 20px 140px' }}>
        
        <h4 className="subtitle">{t.promo_code}</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
          <input type="text" className="input-field" placeholder="Enter HANEUL20" value={promo} onChange={(e)=>setPromo(e.target.value)} style={{ textTransform: 'uppercase' }} />
          <button className="btn-secondary" style={{ width: 'auto', padding: '0 24px' }} onClick={applyPromo}>{t.apply}</button>
        </div>

        <h4 className="subtitle">Shipping Address</h4>
        <div style={{ marginBottom: '32px' }}>
          <textarea className="input-field" placeholder="Enter your full shipping address (Street, City, Zip Code)" rows="3" style={{ resize: 'none' }}></textarea>
        </div>

        <h4 className="subtitle">{t.shipping}</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
          {[{ n: t.regular, p: 15000 }, { n: t.next_day, p: 35000 }].map((s, i) => (
            <div key={i} onClick={() => setShipping(s.p)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', border: shipping === s.p ? '2px solid var(--color-text-dark)' : '1px solid rgba(0,0,0,0.1)', cursor: 'pointer' }}>
              <span style={{ fontSize: '13px', fontWeight: '500' }}>{s.n}</span>
              <span className="price" style={{ fontSize: '13px' }}>{formatPrice(s.p)}</span>
            </div>
          ))}
        </div>

        <h4 className="subtitle">{t.payment}</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
          {['Credit Card', 'Virtual Account', 'E-Wallet (GoPay/OVO)'].map((m, i) => (
            <div key={i} onClick={() => setMethod(i)} style={{ display: 'flex', alignItems: 'center', padding: '16px', background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', border: method === i ? '2px solid var(--color-text-dark)' : '1px solid rgba(0,0,0,0.1)', cursor: 'pointer' }}>
              <span style={{ fontSize: '13px', fontWeight: '500', flex: 1 }}>{m}</span>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '2px solid var(--color-text-dark)', padding: '2px' }}>
                {method === i && <div style={{ width: '100%', height: '100%', background: 'var(--color-text-dark)', borderRadius: '50%' }}></div>}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--color-white)', padding: '20px', borderRadius: 'var(--radius-sm)', border: '1px dashed rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}><span>{t.subtotal}</span><span>{formatPrice(subtotal)}</span></div>
          {discount > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px', color: 'var(--color-red)' }}><span>{t.discount}</span><span>-{formatPrice(discount)}</span></div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}><span>Shipping</span><span>{formatPrice(shipping)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '12px', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}><span>{t.tax}</span><span>{formatPrice((subtotal-discount)*0.11)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: '600' }}><span>{t.total}</span><span className="price">{formatPrice(total)}</span></div>
        </div>

      </div>
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', padding: '20px', background: 'var(--color-white)', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <button className="btn-primary" disabled={method===null} onClick={() => onComplete(total)} style={{ opacity: method===null ? 0.5 : 1 }}>{t.pay} {formatPrice(total)}</button>
      </div>
    </>
  );
}
