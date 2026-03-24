import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const DashboardPage = () => {
  const { isAdmin } = useAuth();
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [search, setSearch]       = useState('');
  const [category, setCategory]   = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [toast, setToast]         = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search)   params.search   = search;
      if (category) params.category = category;
      const res = await getProducts(params);
      setProducts(res.data);
    } catch {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSave = async (data) => {
    try {
      if (editing) {
        await updateProduct(editing.id, data);
        showToast('Product updated successfully');
      } else {
        await createProduct(data);
        showToast('Product created successfully');
      }
      setModalOpen(false);
      setEditing(null);
      fetchProducts();
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      showToast('Product deleted');
      fetchProducts();
    } catch {
      showToast('Failed to delete product');
    }
  };

  const handleEdit = (product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <div className="page-container">
      {toast && <div className="toast">{toast}</div>}

      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{products.length} item{products.length !== 1 ? 's' : ''} available</p>
        </div>
        {isAdmin() && (
          <button className="btn-primary" onClick={() => { setEditing(null); setModalOpen(true); }}>
            + Add Product
          </button>
        )}
      </div>

      <div className="filter-bar">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          {search && <button className="search-clear" onClick={() => setSearch('')}>✕</button>}
        </div>

        <select className="category-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading && (
        <div className="loading-grid">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton-card" />)}
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">◎</span>
          <p>No products found.</p>
          {isAdmin() && <button className="btn-primary" onClick={() => setModalOpen(true)}>Add the first product</button>}
        </div>
      )}

      {!loading && (
        <div className="product-grid">
          {products.map(p => (
            <ProductCard key={p.id} product={p} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {modalOpen && (
        <ProductModal
          product={editing}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditing(null); }}
        />
      )}
    </div>
  );
};

export default DashboardPage;
