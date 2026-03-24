import React, { useState, useEffect } from 'react';
import { getAllUsers, deleteUser } from '../services/api';

const AdminPage = () => {
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast]   = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch {
      showToast('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await deleteUser(id);
      showToast('User deleted');
      fetchUsers();
    } catch {
      showToast('Failed to delete user');
    }
  };

  return (
    <div className="page-container">
      {toast && <div className="toast">{toast}</div>}

      <div className="page-header">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">{users.length} registered users</p>
        </div>
      </div>

      {loading ? (
        <div className="loading-screen"><span className="spinner" /></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Provider</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td><span className="user-id">#{u.id}</span></td>
                  <td><strong>{u.username}</strong></td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`role-pill ${u.role === 'ROLE_ADMIN' ? 'role-pill--admin' : 'role-pill--user'}`}>
                      {u.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td>{u.provider || 'Local'}</td>
                  <td>
                    <button className="btn-delete-sm" onClick={() => handleDelete(u.id)}
                            disabled={u.role === 'ROLE_ADMIN'} title={u.role === 'ROLE_ADMIN' ? 'Cannot delete admin' : 'Delete'}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
