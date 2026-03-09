import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getAllUsers, updateUserRole, toggleUserStatus } from '../../utils/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAllUsers().then(res => { setUsers(res.data.data); setLoading(false); });
  }, []);

  const handleRoleChange = async (id, role) => {
    try {
      const res = await updateUserRole(id, role);
      setUsers(users.map(u => u._id === id ? res.data.data : u));
      toast.success('Role updated!');
    } catch (err) {
      toast.error('Failed to update role.');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const res = await toggleUserStatus(id);
      setUsers(users.map(u => u._id === id ? res.data.data : u));
      toast.success(res.data.message);
    } catch (err) {
      toast.error('Failed to toggle status.');
    }
  };

  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.6rem' }}>Users Management</h1>
          <input placeholder="🔍 Search users..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ padding: '0.6rem 1rem', border: '2px solid #E8D5B7', borderRadius: '8px', fontFamily: "'Crimson Text', serif", fontSize: '0.95rem', width: '250px' }} />
        </div>

        {loading ? <div style={{ color: '#FF6B00', padding: '2rem' }}>Loading users...</div> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u._id}>
                  <td style={{ fontWeight: '600' }}>{u.name}</td>
                  <td style={{ fontSize: '0.85rem', color: '#6B4C3B' }}>{u.email}</td>
                  <td style={{ fontSize: '0.85rem' }}>{u.phone || '—'}</td>
                  <td>
                    <select value={u.role} onChange={e => handleRoleChange(u._id, e.target.value)}
                      style={{ border: '1px solid #E8D5B7', borderRadius: '4px', padding: '0.2rem 0.4rem', fontSize: '0.8rem', fontFamily: "'Cinzel', serif", background: 'white', cursor: 'pointer' }}>
                      {['USER', 'ORGANIZER', 'ADMIN'].map(r => <option key={r}>{r}</option>)}
                    </select>
                  </td>
                  <td>
                    <span style={{ background: u.isActive ? '#E8F5E9' : '#FFEBEE', color: u.isActive ? '#2E7D32' : '#C62828', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontFamily: "'Cinzel', serif" }}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.85rem', color: '#6B4C3B' }}>{format(new Date(u.createdAt), 'dd MMM yyyy')}</td>
                  <td>
                    <button onClick={() => handleToggleStatus(u._id)} style={{
                      background: u.isActive ? '#FFEBEE' : '#E8F5E9',
                      color: u.isActive ? '#C62828' : '#2E7D32',
                      border: 'none', padding: '0.3rem 0.7rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem'
                    }}>
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div style={{ marginTop: '1rem', color: '#6B4C3B', fontSize: '0.9rem' }}>{filtered.length} of {users.length} users</div>
      </div>
    </div>
  );
}
