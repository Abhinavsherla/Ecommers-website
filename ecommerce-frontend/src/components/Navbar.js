import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-text">NEX<em>CART</em></span>
        </Link>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}>
            Products
          </Link>

          {isAuthenticated() && (
            <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          )}

          {isAdmin() && (
            <Link to="/admin" className={`nav-link nav-link--admin ${isActive('/admin') ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}>
              Admin
            </Link>
          )}

          {isAuthenticated() ? (
            <div className="navbar-user">
              <span className="user-badge">{isAdmin() ? '⚡ Admin' : '◎ User'}</span>
              <span className="user-name">{user?.username}</span>
              <button className="btn-logout" onClick={handleLogout}>Sign Out</button>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="btn-nav-login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn-nav-register" onClick={() => setMenuOpen(false)}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
