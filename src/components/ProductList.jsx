import React from 'react';
import ProductCard from './ProductCard';
import productsData from '../data.json';

const ProductList = () => {
  return (
    <div className="product-list">
      {productsData.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
