import React, { useState, useEffect } from 'react';
import productsData from '../data.json';
import { SearchIcon, HeartIcon, StarIcon } from '../icons';
import { ChevronRight, Sparkles, Search, Filter } from 'lucide-react';

export default function Home({ t, onSelectProduct, onSelectFilter, wishlist, toggleWishlist, openRoutineBuilder }) {
  const [search, setSearch] = useState("");
  const flashSale = productsData.slice(40, 44);
  const trending = productsData.slice(10, 16);
  const searchedProducts = search ? productsData.filter(p => p.name.toLowerCase().includes(search.toLowerCase())) : [];

  const [timeLeft, setTimeLeft] = useState(3600 * 2 + 1800); // 2h 30m
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h} : ${m} : ${s}`;
  };

  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);

  const ProductCard = ({ prod, discount }) => {
    const isWished = wishlist.find(item => item.name === prod.name);
    return (
      <div className="product-card" onClick={(e) => { if(e.target.closest('.btn-wishlist')) return; onSelectProduct(prod); }}>
        <button className={`btn-wishlist ${isWished ? 'active' : ''}`} onClick={() => toggleWishlist(prod)}><HeartIcon active={isWished}/></button>
        <div className="product-img-wrapper"><img src={prod.image} loading="lazy" /></div>
        <p className="product-brand">{prod.brand}</p>
        <h4 className="product-name">{prod.name}</h4>
        <div className="rating-row"><StarIcon/><span className="rating-text">4.{Math.floor(Math.random()*5)+5} ({Math.floor(Math.random()*500)+50})</span></div>
        <div>
          {discount && <p className="price" style={{color: 'var(--color-red)'}}>{formatPrice(prod.price * 0.8)} <span className="price-strike">{formatPrice(prod.price)}</span></p>}
          {!discount && <p className="price">{formatPrice(prod.price)}</p>}
        </div>
      </div>
    );
  };

  return (
    <div className="scroll-area fade-in">
      <div style={{ background: 'var(--color-white)', padding: 'max(16px, env(safe-area-inset-top)) 20px 16px', position: 'sticky', top: 0, zIndex: 30, borderBottom: '1px solid rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img src="/images/haneul_logo.png" alt="Haneul Skin" style={{ height: '24px', objectFit: 'contain', cursor: 'pointer' }} onClick={() => window.scrollTo({top:0, behavior:'smooth'})} />
        <div style={{ display: 'flex', alignItems: 'center', background: 'var(--color-bg)', padding: '10px 16px', borderRadius: '30px', flex: 1 }}>
          <SearchIcon />
          <input type="text" aria-label="Search" style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, paddingLeft: '8px', fontSize: '13px', fontFamily: 'var(--font-sans)' }} placeholder={t.search_placeholder} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {search ? (
        <div style={{ padding: '20px 0' }}>
          <div className="product-grid">
            {searchedProducts.map((prod, idx) => <ProductCard key={idx} prod={prod} />)}
          </div>
        </div>
      ) : (
        <>
          <div style={{ width: '100%', aspectRatio: '16/9', background: 'url(/images/image7.png) center/cover', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '40px 20px 20px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: 'white' }}>
              <h2 style={{ color: 'white', fontSize: '24px' }}>Summer Radiance</h2>
              <p style={{ fontSize: '12px', opacity: 0.9 }}>Up to 30% Off on Selected Serums</p>
            </div>
          </div>

          <div style={{ padding: '20px' }}>
            <div onClick={openRoutineBuilder} style={{ background: 'linear-gradient(135deg, #f4a1bb, #ffc2d1)', borderRadius: 'var(--radius-md)', padding: '20px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(244,161,187,0.3)' }}>
              <div>
                <h3 style={{ fontSize: '18px', marginBottom: '4px', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '6px' }}><Sparkles size={18}/> Build Your Routine</h3>
                <p style={{ fontSize: '12px', opacity: 0.9 }}>Take a 1-min quiz for personalized skincare</p>
              </div>
              <ChevronRight color="white" />
            </div>
          </div>

          <div style={{ padding: '12px 20px 12px' }}><h4 className="subtitle">{t.shop_concern}</h4></div>
          <div style={{ display: 'flex', overflowX: 'auto', gap: '12px', padding: '0 20px 20px', scrollbarWidth: 'none' }}>
            {[
              {n: t.cat_fw || 'Facial Wash', c: 'Facial Wash', img: productsData.find(p => p.category === 'Facial Wash')?.image}, 
              {n: t.cat_toner || 'Toner', c: 'Toner', img: productsData.find(p => p.category === 'Toner')?.image}, 
              {n: t.cat_serum || 'Serum', c: 'Serum', img: productsData.find(p => p.category === 'Serum')?.image}, 
              {n: t.cat_moist || 'Moisturizer', c: 'Moisturizer', img: productsData.find(p => p.category === 'Moisturizer')?.image},
              {n: t.cat_sunscreen || 'Sunscreen', c: 'Sunscreen', img: productsData.find(p => p.category === 'Sunscreen')?.image},
              {n: t.cat_mask || 'Sheet Mask', c: 'Sheet Mask', img: productsData.find(p => p.category === 'Sheet Mask')?.image}
            ].map(cat => (
              <div key={cat.n} onClick={() => onSelectFilter('category', cat.c)} style={{ minWidth: '90px', padding: '12px', background: 'var(--color-white)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--color-bg)', borderRadius: '50%', marginBottom: '8px', padding: '0px', overflow: 'hidden' }}>
                  <img src={cat.img} alt={cat.n} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span style={{ fontSize: '10px', fontWeight: '600', textAlign: 'center' }}>{cat.n}</span>
              </div>
            ))}
          </div>

          <div className="flash-sale-banner">
            <div>
              <h3 style={{ color: 'white', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '6px' }}>⚡ {t.flash_sale}</h3>
              <p style={{ fontSize: '11px', opacity: 0.9 }}>{t.ends_in}</p>
            </div>
            <div className="timer-box">{formatTime(timeLeft)}</div>
          </div>
          <div className="h-scroll" style={{ padding: '16px', background: 'var(--color-white)' }}>
            {flashSale.map((prod, idx) => (
              <div key={idx} style={{ minWidth: '140px', maxWidth: '140px' }}><ProductCard prod={prod} discount={true} /></div>
            ))}
          </div>

          <div style={{ padding: '24px 20px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 className="subtitle" style={{ margin: 0 }}>{t.trending}</h4>
            <span style={{ fontSize: '12px', color: 'var(--color-text-light)', cursor: 'pointer', fontWeight: '500' }}>{t.view_all}</span>
          </div>
          <div className="product-grid" style={{ paddingBottom: '20px' }}>
            {trending.map((prod, idx) => <ProductCard key={idx} prod={prod} />)}
          </div>
        </>
      )}
    </div>
  );
}
