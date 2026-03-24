import React, { useState, useEffect } from 'react';

const ProductModal = ({ product, onSave, onClose }) => {
  const [form, setForm] = useState({
    name: '', description: '', price: '', imageUrl: '', category: '', stock: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setForm({
        name:        product.name        || '',
        description: product.description || '',
        price:       product.price       || '',
        imageUrl:    product.imageUrl    || '',
        category:    product.category    || '',
        stock:       product.stock       ?? '',
      });
    }
  }, [product]);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.price)        e.price = 'Price is required';
    else if (isNaN(form.price) || Number(form.price) <= 0) e.price = 'Enter a valid positive price';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({
      ...form,
      price: parseFloat(form.price),
      stock: form.stock !== '' ? parseInt(form.stock) : 0,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
              <label>Product Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Wireless Headphones" />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
          </div>

          <div className="form-row two-col">
            <div className={`form-field ${errors.price ? 'has-error' : ''}`}>
              <label>Price (₹) *</label>
              <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </div>
            <div className="form-field">
              <label>Stock</label>
              <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="0" />
            </div>
          </div>

          <div className="form-row two-col">
            <div className="form-field">
              <label>Category</label>
              <input name="category" value={form.category} onChange={handleChange} placeholder="Electronics, Fashion..." />
            </div>
            <div className="form-field">
              <label>Image URL</label>
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
            </div>
          </div>

          <div className="form-field">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
                      rows={3} placeholder="Product description..." />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{product ? 'Update Product' : 'Add Product'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
