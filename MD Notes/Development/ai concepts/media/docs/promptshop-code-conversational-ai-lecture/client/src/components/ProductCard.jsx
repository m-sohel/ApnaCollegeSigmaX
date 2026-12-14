import React from 'react';
import { money } from '../api.js';
export default function ProductCard({ product, onAdd, quantity }) {
  return <article className="product-card">
    <div className="product-art" style={{ background: product.color }}><span aria-hidden="true">{product.emoji}</span><span className="category-tag">{product.category}</span></div>
    <div className="product-title"><h3>{product.name}</h3><strong>{money(product.priceCents)}</strong></div>
    <p>{product.description}</p>
    <button className="add-button" disabled={quantity >= 10} onClick={() => onAdd(product._id)}>{quantity >= 10 ? 'Limit reached' : 'Add to bag'} <span aria-hidden="true">+</span></button>
  </article>;
}
