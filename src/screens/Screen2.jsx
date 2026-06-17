import React from 'react';

export default function Screen2({ onSelectFilter, onViewCart, cartItemCount }) {
  const categories = ["Facial Wash", "Toner", "Serum", "Moisturizer", "Sunscreen", "Masker"];
  const brands = ["Medicube", "Abib", "Mixsoon", "Dr. Jart+", "Dr.G", "AHC", "Aestura", "Beplain", "Bringgreen", "Numbuzin"];

  return (
    <>
      <div className="screen-header fade-in">
        <div style={{ textAlign: 'center', width: '100%' }}>
          <h2 style={{ fontSize: '20px', letterSpacing: '2px' }}>HANEUL SKIN</h2>
        </div>
      </div>

      <div className="scroll-area fade-in delay-1">
        
        {/* Elegant Banner */}
        <div style={{ background: 'var(--color-secondary)', padding: '40px 24px', borderRadius: 'var(--radius-md)', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
          <h3 style={{ fontSize: '28px', color: 'var(--color-text-dark)', marginBottom: '8px', zIndex: 1, position: 'relative' }}>The Essence<br/>of Radiance</h3>
          <p style={{ fontSize: '13px', color: 'var(--color-text-dark)', opacity: 0.8, zIndex: 1, position: 'relative' }}>Discover premium Korean skincare.</p>
        </div>

        <h4 className="subtitle">By Category</h4>
        <div style={{ display: 'flex', overflowX: 'auto', gap: '16px', paddingBottom: '24px', scrollbarWidth: 'none' }}>
          {categories.map(cat => (
            <div key={cat} onClick={() => onSelectFilter('category', cat)} style={{ minWidth: '100px', height: '100px', background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)', cursor: 'pointer' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--color-primary)', borderRadius: '50%', marginBottom: '12px' }}></div>
              <span style={{ fontSize: '12px', fontWeight: '500' }}>{cat}</span>
            </div>
          ))}
        </div>

        <h4 className="subtitle">Curated Brands</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {brands.map(brand => (
            <div key={brand} onClick={() => onSelectFilter('brand', brand)} style={{ padding: '12px 20px', background: 'var(--color-white)', borderRadius: '30px', fontSize: '13px', fontWeight: '500', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', border: '1px solid rgba(0,0,0,0.03)' }}>
              {brand}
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
