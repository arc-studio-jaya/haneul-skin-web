import React from 'react';

const ProductCard = ({ product }) => {
  // Use price from json or placeholder
  const price = product.price || "Rp 150.000";
  
  return (
    <div className="product-card">
      <div className="product-image-placeholder">
        {/* Placeholder image representation */}
        <span>{product.name ? product.name.substring(0,2).toUpperCase() : 'NO'} IMAGE</span>
      </div>
      <h3 className="product-name">{product.name || "Nama Produk"}</h3>
      <p className="product-desc">{product.description || "Deskripsi produk tidak tersedia."}</p>
      
      <div className="product-footer">
        <span className="product-price">{price}</span>
        <button className="btn-primary">Beli</button>
      </div>
    </div>
  );
};

export default ProductCard;
