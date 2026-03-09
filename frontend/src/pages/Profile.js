import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, changePassword } from '../utils/api';
import { toast } from 'react-toastify';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile(profileForm);
      setUser(res.data.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) return toast.error('New passwords do not match.');
    if (pwForm.newPassword.length < 6) return toast.error('New password must be at least 6 characters.');
    setChangingPw(true);
    try {
      await changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed successfully!');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password change failed.');
    } finally {
      setChangingPw(false);
    }
  };

  const roleColors = { USER: '#1565C0', ADMIN: '#DC143C', ORGANIZER: '#FF6B00' };

  return (
    <div className="page-container" style={{ maxWidth: '700px' }}>
      <div className="section-header">
        <h2>My Profile</h2>
        <div className="divider" />
      </div>

      {/* Profile Banner */}
      <div style={{ background: 'linear-gradient(135deg, #3D0C02, #1A0A00)', borderRadius: '12px', padding: '2rem', textAlign: 'center', marginBottom: '2rem', color: 'white' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B00, #DC143C)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem' }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: '#FFD700', fontSize: '1.5rem' }}>{user?.name}</h2>
        <p style={{ color: '#DDD', marginTop: '0.25rem' }}>{user?.email}</p>
        <span style={{ background: roleColors[user?.role] || '#888', color: 'white', padding: '0.3rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', marginTop: '0.75rem', display: 'inline-block' }}>
          {user?.role}
        </span>
      </div>

      {/* Edit Profile */}
      <div style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '12px', padding: '2rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1.5rem' }}>Edit Profile</h3>
        <form onSubmit={handleProfileSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input value={user?.email} disabled style={{ background: '#F5F5F5', color: '#999' }} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input value={profileForm.phone} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} placeholder="10-digit mobile" />
          </div>
          <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
        </form>
      </div>

      {/* Change Password */}
      <div style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '12px', padding: '2rem' }}>
        <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1.5rem' }}>Change Password</h3>
        <form onSubmit={handlePasswordSubmit}>
          <div className="form-group">
            <label>Current Password</label>
            <input type="password" value={pwForm.currentPassword} onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input type="password" value={pwForm.newPassword} onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} placeholder="Minimum 6 characters" required />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input type="password" value={pwForm.confirmPassword} onChange={e => setPwForm({ ...pwForm, confirmPassword: e.target.value })} required />
          </div>
          <button type="submit" className="btn-secondary" disabled={changingPw}>{changingPw ? 'Changing...' : 'Change Password'}</button>
        </form>
      </div>
    </div>
  );
}
