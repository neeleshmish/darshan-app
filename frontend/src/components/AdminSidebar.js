import React from 'react';
import { NavLink } from 'react-router-dom';

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div style={{ padding: '1rem 1.5rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,215,0,0.2)' }}>
        <div style={{ fontFamily: "'Cinzel', serif", color: '#FFD700', fontSize: '1rem', fontWeight: '700' }}>Admin Panel</div>
        <div style={{ color: '#999', fontSize: '0.75rem', marginTop: '0.2rem' }}>DarshanEase Management</div>
      </div>
      {[
        { to: '/admin', label: '📊 Dashboard' },
        { to: '/admin/temples', label: '🛕 Temples' },
        { to: '/admin/slots', label: '📅 Darshan Slots' },
        { to: '/admin/bookings', label: '🎟️ Bookings' },
        { to: '/admin/users', label: '👥 Users' },
      ].map(({ to, label }) => (
        <NavLink key={to} to={to} end={to === '/admin'} className={({ isActive }) => isActive ? 'active' : ''}>
          {label}
        </NavLink>
      ))}
    </aside>
  );
}
