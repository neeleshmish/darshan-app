import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getAllBookings } from '../../utils/api';
import { format } from 'date-fns';

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    getAllBookings().then(res => { setBookings(res.data.data); setLoading(false); });
  }, []);

  const filtered = filter ? bookings.filter(b => b.status === filter) : bookings;

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.6rem' }}>All Bookings</h1>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['', 'CONFIRMED', 'CANCELLED', 'COMPLETED'].map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: '0.4rem 0.9rem',
                border: '2px solid',
                borderColor: filter === s ? '#DC143C' : '#E8D5B7',
                background: filter === s ? '#DC143C' : 'white',
                color: filter === s ? 'white' : '#6B4C3B',
                borderRadius: '20px',
                cursor: 'pointer',
                fontFamily: "'Cinzel', serif",
                fontSize: '0.75rem',
              }}>{s || 'ALL'}</button>
            ))}
          </div>
        </div>

        {loading ? <div style={{ color: '#FF6B00', padding: '2rem' }}>Loading bookings...</div> : (
          <>
            <div style={{ marginBottom: '0.75rem', color: '#6B4C3B', fontSize: '0.9rem' }}>{filtered.length} bookings</div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Devotee</th>
                  <th>Temple</th>
                  <th>Visit Date</th>
                  <th>Pilgrims</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Booked On</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b._id}>
                    <td style={{ fontFamily: "'Cinzel', serif", fontSize: '0.78rem', color: '#FF6B00' }}>{b.bookingId}</td>
                    <td>
                      <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{b.user?.name}</div>
                      <div style={{ color: '#6B4C3B', fontSize: '0.78rem' }}>{b.user?.email}</div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{b.temple?.name}</td>
                    <td style={{ fontSize: '0.85rem' }}>{b.visitDate ? format(new Date(b.visitDate), 'dd MMM yyyy') : '—'}</td>
                    <td style={{ textAlign: 'center' }}>{b.numberOfPilgrims}</td>
                    <td>{b.totalAmount === 0 ? 'Free' : `₹${b.totalAmount}`}</td>
                    <td><span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td style={{ fontSize: '0.8rem', color: '#6B4C3B' }}>{format(new Date(b.createdAt), 'dd MMM yyyy')}</td>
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
