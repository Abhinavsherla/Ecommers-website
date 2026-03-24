import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login } from '../services/api';

const LoginPage = () => {
  const [form, setForm]       = useState({ username: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [serverErr, setServerErr] = useState('');
  const [loading, setLoading] = useState(false);
  const { login: authLogin }  = useAuth();
  const navigate              = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = 'Username is required';
    if (!form.password)        e.password = 'Password is required';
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
      const res = await login(form);
      authLogin(res.data);
      navigate('/dashboard');
    } catch (err) {
      setServerErr(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:8080/oauth2/authorization/google';
  };

  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="art-circles">
          <div className="art-circle c1" /><div className="art-circle c2" />
          <div className="art-circle c3" /><div className="art-circle c4" />
        </div>
        <div className="art-text">
          <h1>Welcome<br/>Back.</h1>
          <p>Your premium shopping experience awaits.</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-card">
          <div className="auth-card-header">
            <Link to="/" className="auth-brand">◈ NEXCART</Link>
            <h2>Sign In</h2>
            <p>Don't have an account? <Link to="/register">Register</Link></p>
          </div>

          {serverErr && <div className="alert alert-error">{serverErr}</div>}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className={`form-field ${errors.username ? 'has-error' : ''}`}>
              <label htmlFor="username">Username</label>
              <input id="username" name="username" type="text"
                     value={form.username} onChange={handleChange}
                     placeholder="Enter your username" autoComplete="username" />
              {errors.username && <span className="field-error">{errors.username}</span>}
            </div>

            <div className={`form-field ${errors.password ? 'has-error' : ''}`}>
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password"
                     value={form.password} onChange={handleChange}
                     placeholder="Enter your password" autoComplete="current-password" />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn-auth" disabled={loading}>
              {loading ? <span className="spinner-sm" /> : 'Sign In'}
            </button>
          </form>

          <div className="auth-divider"><span>or continue with</span></div>

          <button className="btn-google" onClick={handleGoogleLogin}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          </button>

          <p className="auth-hint">
            Demo: <strong>admin / password</strong> &nbsp;|&nbsp; <strong>user / password</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
