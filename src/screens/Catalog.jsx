import React, { useState, useEffect } from 'react';
import productsData from '../data.json';
import { HeartIcon, StarIcon } from '../icons';

export default function Catalog({ t, filter, onSelectFilter, onSelectProduct, wishlist, toggleWishlist }) {
  const [products, setProducts] = useState(productsData);
  const brands = ["Medicube", "Abib", "Mixsoon", "Dr. Jart+", "Dr.G", "AHC", "Aestura", "Beplain", "Bringgreen", "Numbuzin"];

  useEffect(() => {
    if (filter && filter.type === 'category') setProducts(productsData.filter(p => p.category.toLowerCase() === filter.value.toLowerCase()));
    else if (filter && filter.type === 'brand') setProducts(productsData.filter(p => p.brand.toLowerCase() === filter.value.toLowerCase()));
    else setProducts(productsData);
  }, [filter]);

  const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(p);

  return (
    <>
      <div className="screen-header fade-in">
        <h2 style={{ flex: 1, textAlign: 'center' }}>{filter.value || t.catalog}</h2>
      </div>
      <div className="scroll-area fade-in">
        <div style={{ display: 'flex', overflowX: 'auto', gap: '8px', padding: '16px 20px', scrollbarWidth: 'none', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <div onClick={() => onSelectFilter(null, null)} style={{ padding: '6px 16px', background: (!filter.type ? 'var(--color-text-dark)' : 'var(--color-white)'), color: (!filter.type ? 'var(--color-white)' : 'var(--color-text-dark)'), borderRadius: '20px', fontSize: '12px', cursor: 'pointer', border: '1px solid rgba(0,0,0,0.1)' }}>All</div>
          {brands.map(brand => (
            <div key={brand} onClick={() => onSelectFilter('brand', brand)} style={{ padding: '6px 16px', background: (filter.value === brand ? 'var(--color-text-dark)' : 'var(--color-white)'), color: (filter.value === brand ? 'var(--color-white)' : 'var(--color-text-dark)'), borderRadius: '20px', fontSize: '12px', cursor: 'pointer', border: '1px solid rgba(0,0,0,0.1)', whiteSpace: 'nowrap' }}>{brand}</div>
          ))}
        </div>
        
        <div style={{ padding: '16px 20px 8px' }}><p style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>Showing {products.length} products</p></div>
        
        <div className="product-grid" style={{ paddingBottom: '20px' }}>
          {products.map((prod, idx) => {
            const isWished = wishlist.find(item => item.name === prod.name);
            return (
            <div key={idx} className="product-card" onClick={(e) => { if(e.target.closest('.btn-wishlist')) return; onSelectProduct(prod); }}>
              <button className={`btn-wishlist ${isWished ? 'active' : ''}`} onClick={() => toggleWishlist(prod)}><HeartIcon active={isWished}/></button>
              <div className="product-img-wrapper"><img src={prod.image} loading="lazy" /></div>
              <p className="product-brand">{prod.brand}</p>
              <h4 className="product-name">{prod.name}</h4>
              <div className="rating-row"><StarIcon/><span className="rating-text">4.{Math.floor(Math.random()*5)+5} ({Math.floor(Math.random()*200)+20})</span></div>
              <p className="price" style={{ fontSize: '14px' }}>{formatPrice(prod.price)}</p>
            </div>
          )})}
        </div>
      </div>
    </>
  );
}
