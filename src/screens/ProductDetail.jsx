import React, { useState, useEffect } from 'react';
import productsData from '../data.json';
import { ChevronLeft, ChevronDown, HeartIcon, StarIcon } from '../icons';

export default function ProductDetail({ t, product, onBack, onAddToCart, wishlist, toggleWishlist, onSelectRelated }) {
  const [qty, setQty] = useState(1);
  const [openTab, setOpenTab] = useState('desc'); // desc, use, ingredients
  const isWished = wishlist.find(item => item.name === product.name);
  const related = productsData.filter(p => p.category === product.category && p.name !== product.name).slice(0, 5);

  useEffect(() => { const el = document.getElementById('product-scroll'); if (el) el.scrollTop = 0; setQty(1); }, [product]);
  if (!product) return null;
  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);

  return (
    <>
      <div className="screen-header fade-in" style={{ position: 'absolute', width: '100%', background: 'linear-gradient(rgba(0,0,0,0.3), transparent)', border: 'none', zIndex: 40 }}>
        <button className="back-btn" onClick={onBack} style={{ color: 'white', background: 'rgba(0,0,0,0.2)', borderRadius: '50%', width: '36px', height: '36px' }}><ChevronLeft/></button>
      </div>
      
      <div id="product-scroll" className="scroll-area fade-in" style={{ padding: '0 0 100px 0', background: 'var(--color-white)' }}>
        <div style={{ width: '100%', aspectRatio: '1', background: 'var(--color-bg)', position: 'relative' }}>
          <img src={product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        
        <div style={{ padding: '24px 20px', borderBottom: '8px solid var(--color-bg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p className="product-brand" style={{ fontSize: '12px' }}>{product.brand}</p>
              <h2 style={{ fontSize: '20px', marginBottom: '8px', lineHeight: '1.3' }}>{product.name}</h2>
              <div className="rating-row" style={{ marginBottom: '16px' }}><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon style={{color: 'var(--color-text-light)'}}/><span className="rating-text" style={{fontSize: '12px', marginLeft: '4px'}}>4.8 (342 {t.reviews})</span></div>
              <p className="price" style={{ fontSize: '22px' }}>{formatPrice(product.price)}</p>
            </div>
            <button className={`btn-wishlist ${isWished ? 'active' : ''}`} style={{ position: 'relative', top: 0, right: 0, width: '40px', height: '40px', background: 'var(--color-bg)' }} onClick={() => toggleWishlist(product)}><HeartIcon active={isWished}/></button>
          </div>
        </div>

        <div style={{ padding: '0 20px', borderBottom: '8px solid var(--color-bg)' }}>
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => setOpenTab(openTab === 'desc' ? '' : 'desc')}>
              <span>Description</span><ChevronDown />
            </div>
            <div className={`accordion-content ${openTab === 'desc' ? 'open' : ''}`}>{product.description}</div>
          </div>
          <div className="accordion-item">
            <div className="accordion-header" onClick={() => setOpenTab(openTab === 'use' ? '' : 'use')}>
              <span>{t.how_to_use}</span><ChevronDown />
            </div>
            <div className={`accordion-content ${openTab === 'use' ? 'open' : ''}`}>Apply an appropriate amount evenly over the face, avoiding eye and lip areas. Pat gently to aid absorption.</div>
          </div>
          <div className="accordion-item" style={{ borderBottom: 'none' }}>
            <div className="accordion-header" onClick={() => setOpenTab(openTab === 'ing' ? '' : 'ing')}>
              <span>{t.ingredients}</span><ChevronDown />
            </div>
            <div className={`accordion-content ${openTab === 'ing' ? 'open' : ''}`}>Water, Glycerin, Niacinamide, Sodium Hyaluronate, Centella Asiatica Extract, Ceramide NP, Panthenol, Butylene Glycol.</div>
          </div>
        </div>

        <div style={{ padding: '24px 0' }}>
          <h4 className="subtitle" style={{ padding: '0 20px' }}>{t.you_may_like}</h4>
          <div className="h-scroll">
            {related.map((prod, idx) => (
              <div key={idx} className="h-product-card" onClick={() => onSelectRelated(prod)}>
                <div className="product-img-wrapper"><img src={prod.image} loading="lazy" /></div>
                <h4 className="product-name">{prod.name}</h4>
                <p className="price" style={{ fontSize: '13px' }}>{formatPrice(prod.price)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', background: 'var(--color-white)', padding: '16px 20px', borderTop: '1px solid rgba(0,0,0,0.08)', display: 'flex', gap: '16px', zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 'var(--radius-sm)' }}>
          <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '40px', height: '48px', background: 'transparent', border: 'none', fontSize: '18px' }}>-</button>
          <span style={{ width: '32px', textAlign: 'center', fontSize: '14px', fontWeight: '600' }}>{qty}</span>
          <button onClick={() => setQty(qty + 1)} style={{ width: '40px', height: '48px', background: 'transparent', border: 'none', fontSize: '18px' }}>+</button>
        </div>
        <button className="btn-primary" style={{ flex: 1, padding: 0, height: '50px' }} onClick={() => onAddToCart(product, qty)}>{t.add_to_cart}</button>
      </div>
    </>
  );
}
