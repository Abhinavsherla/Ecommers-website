import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProfile, updateProfile, changePassword } from '../services/api';

const ProfilePage = () => {
  const { user, isAdmin } = useAuth();
  const [profile, setProfile]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [tab, setTab]           = useState('profile');
  const [toast, setToast]       = useState({ msg: '', type: '' });

  const [profileForm, setProfileForm] = useState({ username: '', email: '' });
  const [pwdForm, setPwdForm]         = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [profileErrors, setProfileErrors] = useState({});
  const [pwdErrors, setPwdErrors]         = useState({});
  const [saving, setSaving] = useState(false);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: '' }), 3000);
  };

  useEffect(() => {
    getProfile()
      .then(res => {
        setProfile(res.data);
        setProfileForm({ username: res.data.username, email: res.data.email });
      })
      .catch(() => showToast('Failed to load profile', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!profileForm.username.trim()) errs.username = 'Required';
    if (!profileForm.email || !/\S+@\S+\.\S+/.test(profileForm.email)) errs.email = 'Valid email required';
    if (Object.keys(errs).length) { setProfileErrors(errs); return; }

    setSaving(true);
    try {
      const res = await updateProfile(profileForm);
      setProfile(res.data);
      showToast('Profile updated successfully');
    } catch (err) {
      showToast(err.response?.data?.message || 'Update failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!pwdForm.currentPassword) errs.currentPassword = 'Required';
    if (!pwdForm.newPassword || pwdForm.newPassword.length < 6) errs.newPassword = 'Min 6 characters';
    if (pwdForm.newPassword !== pwdForm.confirm) errs.confirm = 'Passwords do not match';
    if (Object.keys(errs).length) { setPwdErrors(errs); return; }

    setSaving(true);
    try {
      await changePassword({ currentPassword: pwdForm.currentPassword, newPassword: pwdForm.newPassword });
      showToast('Password changed successfully');
      setPwdForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      showToast(err.response?.data?.message || 'Password change failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading-screen"><span className="spinner" /></div>;

  return (
    <div className="page-container">
      {toast.msg && <div className={`toast toast--${toast.type}`}>{toast.msg}</div>}

      <div className="profile-layout">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="profile-avatar">
            <span>{profile?.username?.[0]?.toUpperCase()}</span>
          </div>
          <h2 className="profile-username">{profile?.username}</h2>
          <p className="profile-email">{profile?.email}</p>
          <span className={`role-badge ${isAdmin() ? 'role-badge--admin' : 'role-badge--user'}`}>
            {isAdmin() ? '⚡ Administrator' : '◎ Customer'}
          </span>

          <nav className="profile-nav">
            <button className={tab === 'profile'  ? 'active' : ''} onClick={() => setTab('profile')}>
              Profile Info
            </button>
            <button className={tab === 'password' ? 'active' : ''} onClick={() => setTab('password')}>
              Change Password
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="profile-main">
          {tab === 'profile' && (
            <div className="profile-section">
              <h3>Profile Information</h3>
              <form onSubmit={handleProfileSave} className="auth-form">
                <div className={`form-field ${profileErrors.username ? 'has-error' : ''}`}>
                  <label>Username</label>
                  <input value={profileForm.username}
                    onChange={(e) => { setProfileForm({ ...profileForm, username: e.target.value }); setProfileErrors({}); }}
                    placeholder="Username" />
                  {profileErrors.username && <span className="field-error">{profileErrors.username}</span>}
                </div>
                <div className={`form-field ${profileErrors.email ? 'has-error' : ''}`}>
                  <label>Email Address</label>
                  <input type="email" value={profileForm.email}
                    onChange={(e) => { setProfileForm({ ...profileForm, email: e.target.value }); setProfileErrors({}); }}
                    placeholder="Email" />
                  {profileErrors.email && <span className="field-error">{profileErrors.email}</span>}
                </div>
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? <span className="spinner-sm" /> : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {tab === 'password' && (
            <div className="profile-section">
              <h3>Change Password</h3>
              <form onSubmit={handlePasswordSave} className="auth-form">
                {['currentPassword', 'newPassword', 'confirm'].map((field) => (
                  <div key={field} className={`form-field ${pwdErrors[field] ? 'has-error' : ''}`}>
                    <label>
                      {field === 'currentPassword' ? 'Current Password'
                       : field === 'newPassword' ? 'New Password'
                       : 'Confirm New Password'}
                    </label>
                    <input type="password" value={pwdForm[field]}
                      onChange={(e) => { setPwdForm({ ...pwdForm, [field]: e.target.value }); setPwdErrors({}); }}
                      placeholder={field === 'currentPassword' ? 'Your current password' : 'Min 6 characters'} />
                    {pwdErrors[field] && <span className="field-error">{pwdErrors[field]}</span>}
                  </div>
                ))}
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? <span className="spinner-sm" /> : 'Update Password'}
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
