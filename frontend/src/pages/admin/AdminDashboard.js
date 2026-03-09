import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { getDashboardStats } from '../../utils/api';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then(res => { setStats(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Users', value: stats.stats.users, icon: '👥', color: '#1565C0' },
    { label: 'Active Temples', value: stats.stats.temples, icon: '🛕', color: '#8B0000' },
    { label: 'Total Bookings', value: stats.stats.bookings, icon: '🎟️', color: '#FF6B00' },
    { label: 'Active Slots', value: stats.stats.slots, icon: '📅', color: '#2E7D32' },
    { label: 'Confirmed', value: stats.stats.confirmedBookings, icon: '✅', color: '#2E7D32' },
    { label: 'Cancelled', value: stats.stats.cancelledBookings, icon: '❌', color: '#DC143C' },
    { label: 'Total Donations', value: `₹${stats.stats.totalRevenue.toLocaleString()}`, icon: '💝', color: '#B8860B' },
  ] : [];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h1 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '0.5rem', fontSize: '1.6rem' }}>Dashboard Overview</h1>
        <p style={{ color: '#6B4C3B', marginBottom: '2rem' }}>Welcome to DarshanEase Admin Panel</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#FF6B00' }}>Loading dashboard...</div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
              {statCards.map((card) => (
                <div key={card.label} style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', borderLeft: `4px solid ${card.color}` }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{card.icon}</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: '1.6rem', fontWeight: '700', color: card.color }}>{card.value}</div>
                  <div style={{ color: '#6B4C3B', fontSize: '0.8rem', fontFamily: "'Cinzel', serif", marginTop: '0.2rem' }}>{card.label}</div>
                </div>
              ))}
            </div>

            <h2 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1rem', fontSize: '1.2rem' }}>Recent Bookings</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Devotee</th>
                  <th>Temple</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentBookings?.map((b) => (
                  <tr key={b._id}>
                    <td style={{ fontFamily: "'Cinzel', serif", fontSize: '0.8rem', color: '#FF6B00' }}>{b.bookingId}</td>
                    <td>{b.user?.name}</td>
                    <td>{b.temple?.name}</td>
                    <td>{b.totalAmount === 0 ? 'Free' : `₹${b.totalAmount}`}</td>
                    <td><span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td style={{ fontSize: '0.85rem', color: '#6B4C3B' }}>{format(new Date(b.createdAt), 'dd MMM yyyy')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
