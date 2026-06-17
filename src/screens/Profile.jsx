import React, { useState } from 'react';
import { HeartIcon } from '../icons';

export default function Profile({ t, lang, onToggleLang, onTrackOrder, wishlist, onSelectProduct }) {
  const [tab, setTab] = useState('profile'); // profile, wishlist
  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);

  return (
    <>
      <div className="screen-header fade-in" style={{ justifyContent: 'center' }}>
        <img src="/images/haneul_logo.png" alt="Haneul Skin" style={{ height: '30px', objectFit: 'contain' }} />
      </div>
      
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,0,0,0.05)', background: 'var(--color-white)' }}>
        <div onClick={() => setTab('profile')} style={{ flex: 1, textAlign: 'center', padding: '16px', fontSize: '13px', fontWeight: '600', color: tab==='profile'?'var(--color-text-dark)':'var(--color-text-light)', borderBottom: tab==='profile'?'2px solid var(--color-text-dark)':'2px solid transparent', cursor: 'pointer' }}>{t.profile}</div>
        <div onClick={() => setTab('wishlist')} style={{ flex: 1, textAlign: 'center', padding: '16px', fontSize: '13px', fontWeight: '600', color: tab==='wishlist'?'var(--color-text-dark)':'var(--color-text-light)', borderBottom: tab==='wishlist'?'2px solid var(--color-text-dark)':'2px solid transparent', cursor: 'pointer' }}>{t.my_wishlist} ({wishlist.length})</div>
      </div>

      <div className="scroll-area fade-in">
        {tab === 'profile' ? (
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', background: 'var(--color-white)', padding: '20px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ width: '56px', height: '56px', background: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginRight: '16px' }}>🌸</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>Eun-ha Park</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ background: 'var(--color-accent)', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px' }}>GOLD TIER</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
              <div style={{ flex: 1, background: 'var(--color-white)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.05)', textAlign: 'center' }}>
                <p style={{ fontSize: '20px', fontWeight: 'bold', fontFamily: 'var(--font-serif)', color: 'var(--color-accent)' }}>1,450</p>
                <p style={{ fontSize: '11px', color: 'var(--color-text-light)' }}>{t.beauty_points}</p>
              </div>
              <div style={{ flex: 1, background: 'var(--color-white)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.05)', textAlign: 'center' }}>
                <p style={{ fontSize: '20px', fontWeight: 'bold', fontFamily: 'var(--font-serif)' }}>2</p>
                <p style={{ fontSize: '11px', color: 'var(--color-text-light)' }}>Vouchers</p>
              </div>
            </div>

            <h4 className="subtitle">{t.account_settings}</h4>
            <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.05)', marginBottom: '24px' }}>
              <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <span style={{ fontSize: '13px' }}>{t.language}</span>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: lang === 'en' ? 'var(--color-text-dark)' : 'var(--color-text-light)' }}>EN</span>
                  <div onClick={onToggleLang} style={{ width: '36px', height: '20px', background: 'var(--color-text-dark)', borderRadius: '10px', position: 'relative', cursor: 'pointer' }}>
                    <div style={{ width: '14px', height: '14px', background: 'var(--color-white)', borderRadius: '50%', position: 'absolute', top: '3px', left: lang === 'id' ? '19px' : '3px', transition: 'left 0.3s' }}></div>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: lang === 'id' ? 'var(--color-text-dark)' : 'var(--color-text-light)' }}>ID</span>
                </div>
              </div>
              <div onClick={onTrackOrder} style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}>
                <span style={{ fontSize: '13px' }}>{t.my_orders}</span>
                <span style={{ color: 'var(--color-text-light)' }}>→</span>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: '20px 0' }}>
            {wishlist.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--color-text-light)', marginTop: '40px', fontSize: '13px' }}>{t.empty_wishlist}</p>
            ) : (
              <div className="product-grid">
                {wishlist.map((prod, idx) => (
                  <div key={idx} className="product-card fade-in" onClick={() => onSelectProduct(prod)}>
                    <div className="product-img-wrapper"><img src={prod.image} loading="lazy" /></div>
                    <p className="product-brand">{prod.brand}</p>
                    <h4 className="product-name">{prod.name}</h4>
                    <p className="price" style={{ fontSize: '14px' }}>{formatPrice(prod.price)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
