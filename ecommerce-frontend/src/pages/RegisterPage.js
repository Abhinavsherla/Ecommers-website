import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { register } from '../services/api';

const RegisterPage = () => {
  const [form, setForm]       = useState({ username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors]   = useState({});
  const [serverErr, setServerErr] = useState('');
  const [loading, setLoading] = useState(false);
  const { login: authLogin }  = useAuth();
  const navigate              = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.username.trim() || form.username.length < 3) e.username = 'Min 3 characters';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))  e.email    = 'Valid email required';
    if (!form.password || form.password.length < 6)         e.password = 'Min 6 characters';
    if (form.password !== form.confirm)                     e.confirm  = 'Passwords do not match';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setServerErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await register({ username: form.username, email: form.email, password: form.password });
      authLogin(res.data);
      navigate('/dashboard');
    } catch (err) {
      setServerErr(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-art auth-art--register">
        <div className="art-circles">
          <div className="art-circle c1" /><div className="art-circle c2" />
          <div className="art-circle c3" /><div className="art-circle c4" />
        </div>
        <div className="art-text">
          <h1>Join the<br/>Future.</h1>
          <p>Create your account and start shopping.</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-card">
          <div className="auth-card-header">
            <Link to="/" className="auth-brand">◈ NEXCART</Link>
            <h2>Create Account</h2>
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>

          {serverErr && <div className="alert alert-error">{serverErr}</div>}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className={`form-field ${errors.username ? 'has-error' : ''}`}>
              <label>Username</label>
              <input name="username" value={form.username} onChange={handleChange} placeholder="Choose a username" />
              {errors.username && <span className="field-error">{errors.username}</span>}
            </div>

            <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
              <label>Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`form-field ${errors.password ? 'has-error' : ''}`}>
              <label>Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min 6 characters" />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <div className={`form-field ${errors.confirm ? 'has-error' : ''}`}>
              <label>Confirm Password</label>
              <input name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="Re-enter password" />
              {errors.confirm && <span className="field-error">{errors.confirm}</span>}
            </div>

            <button type="submit" className="btn-auth" disabled={loading}>
              {loading ? <span className="spinner-sm" /> : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
