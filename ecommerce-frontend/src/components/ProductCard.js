import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const { isAdmin } = useAuth();

  const placeholderImg = `https://via.placeholder.com/300x200/1a1a2e/6c63ff?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img
          src={product.imageUrl || placeholderImg}
          alt={product.name}
          className="product-image"
          onError={(e) => { e.target.src = placeholderImg; }}
        />
        {product.category && (
          <span className="product-category-tag">{product.category}</span>
        )}
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description || 'No description available.'}</p>

        <div className="product-footer">
          <span className="product-price">₹{Number(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          <span className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>

        {isAdmin() && (
          <div className="product-admin-actions">
            <button className="btn-edit" onClick={() => onEdit(product)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(product.id)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
