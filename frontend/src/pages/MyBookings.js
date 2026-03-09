import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUserBookings, cancelBooking } from '../utils/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    getUserBookings().then((res) => { setBookings(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await cancelBooking(id);
      setBookings(bookings.map(b => b._id === id ? { ...b, status: 'CANCELLED' } : b));
      toast.success('Booking cancelled successfully.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancellation failed.');
    }
  };

  const filtered = filter === 'ALL' ? bookings : bookings.filter(b => b.status === filter);

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: '#FF6B00' }}>ॐ Loading bookings...</div>;

  return (
    <div className="page-container">
      <div className="section-header">
        <h2>My Bookings</h2>
        <div className="divider" />
        <p>Track and manage your darshan reservations</p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {['ALL', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '0.5rem 1.25rem',
            border: '2px solid',
            borderColor: filter === f ? '#DC143C' : '#E8D5B7',
            background: filter === f ? '#DC143C' : 'white',
            color: filter === f ? 'white' : '#6B4C3B',
            borderRadius: '20px',
            fontFamily: "'Cinzel', serif",
            fontSize: '0.8rem',
            cursor: 'pointer',
            letterSpacing: '0.05em',
            transition: 'all 0.2s',
          }}>{f}</button>
        ))}
        <span style={{ color: '#6B4C3B', fontSize: '0.9rem', alignSelf: 'center', marginLeft: '0.5rem' }}>
          {filtered.length} booking{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#6B4C3B' }}>
          <div style={{ fontSize: '3rem' }}>🎟️</div>
          <h3 style={{ fontFamily: "'Cinzel', serif", marginTop: '1rem', color: '#8B0000' }}>No bookings found</h3>
          <p style={{ marginTop: '0.5rem' }}>
            {filter === 'ALL' ? "You haven't made any bookings yet." : `No ${filter.toLowerCase()} bookings.`}
          </p>
          <Link to="/temples" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block' }}>Explore Temples</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filtered.map((booking) => (
            <div key={booking._id} className="temple-card" style={{ display: 'flex', gap: '0', overflow: 'hidden', flexDirection: 'row' }}>
              {/* Left accent */}
              <div style={{ width: '6px', background: booking.status === 'CONFIRMED' ? '#2E7D32' : booking.status === 'CANCELLED' ? '#DC143C' : '#1565C0', flexShrink: 0 }} />

              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                      {booking.temple?.name || 'Temple'}
                    </h3>
                    <p style={{ color: '#6B4C3B', fontSize: '0.85rem', fontFamily: "'Cinzel', serif' " }}>
                      Booking ID: <strong style={{ color: '#FF6B00' }}>{booking.bookingId}</strong>
                    </p>
                  </div>
                  <span className={`badge badge-${booking.status.toLowerCase()}`}>{booking.status}</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginTop: '1rem' }}>
                  {[
                    ['📅 Visit Date', booking.visitDate ? format(new Date(booking.visitDate), 'dd MMM yyyy') : '—'],
                    ['⏰ Time', booking.slot ? `${booking.slot.startTime} – ${booking.slot.endTime}` : '—'],
                    ['🪔 Pooja', booking.poojaType],
                    ['👥 Pilgrims', `${booking.numberOfPilgrims} person${booking.numberOfPilgrims > 1 ? 's' : ''}`],
                    ['💰 Amount', booking.totalAmount === 0 ? 'Free' : `₹${booking.totalAmount}`],
                    ['📍 Location', booking.temple?.location ? `${booking.temple.location.city}` : '—'],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div style={{ color: '#FF6B00', fontSize: '0.78rem', fontFamily: "'Cinzel', serif", letterSpacing: '0.03em' }}>{label}</div>
                      <div style={{ color: '#2C1810', fontSize: '0.95rem', fontWeight: '600' }}>{value}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
                  <Link to={`/bookings/${booking._id}`} className="btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>View Details</Link>
                  {booking.status === 'CONFIRMED' && (
                    <button onClick={() => handleCancel(booking._id)} className="btn-danger" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
