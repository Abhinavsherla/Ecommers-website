import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OAuth2CallbackPage = () => {
  const [params]           = useSearchParams();
  const { login: authLogin } = useAuth();
  const navigate           = useNavigate();

  useEffect(() => {
    const token    = params.get('token');
    const username = params.get('username');
    const role     = params.get('role');

    if (token && username) {
      authLogin({ token, username, email: '', role });
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  }, [params, authLogin, navigate]);

  return (
    <div className="loading-screen">
      <span className="spinner" />
      <p>Completing sign-in…</p>
    </div>
  );
};

export default OAuth2CallbackPage;
