import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBooking } from '../utils/api';
import { format } from 'date-fns';

export default function BookingDetail() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooking(id).then((res) => { setBooking(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: '#FF6B00' }}>ॐ Loading...</div>;
  if (!booking) return <div style={{ textAlign: 'center', padding: '5rem' }}>Booking not found</div>;

  return (
    <div className="page-container" style={{ maxWidth: '700px' }}>
      {/* Ticket header */}
      <div style={{ background: 'linear-gradient(135deg, #1A0A00, #6B0F1A)', borderRadius: '16px 16px 0 0', padding: '2rem', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎟️</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", color: '#FFD700', fontSize: '1.5rem', marginBottom: '0.25rem' }}>Darshan Ticket</h1>
        <p style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", letterSpacing: '0.2em', fontSize: '0.85rem' }}>
          {booking.bookingId}
        </p>
        <span className={`badge badge-${booking.status.toLowerCase()}`} style={{ marginTop: '0.75rem', display: 'inline-block' }}>{booking.status}</span>
      </div>

      {/* Dashed border effect */}
      <div style={{ border: '2px dashed #E8D5B7', borderTop: 'none', borderBottom: 'none', background: '#FFF8E7' }}>
        <div style={{ padding: '2rem', borderBottom: '2px dashed #E8D5B7' }}>
          <h2 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.3rem', marginBottom: '1.25rem' }}>
            {booking.temple?.name}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            {[
              ['📅 Visit Date', booking.visitDate ? format(new Date(booking.visitDate), 'EEEE, dd MMMM yyyy') : '—'],
              ['⏰ Slot Time', booking.slot ? `${booking.slot.startTime} – ${booking.slot.endTime}` : '—'],
              ['🪔 Pooja Type', booking.poojaType],
              ['📍 Location', booking.temple?.location ? `${booking.temple.location.city}, ${booking.temple.location.state}` : '—'],
              ['👥 Pilgrims', `${booking.numberOfPilgrims} person${booking.numberOfPilgrims > 1 ? 's' : ''}`],
              ['💰 Total Paid', booking.totalAmount === 0 ? 'Free Entry' : `₹${booking.totalAmount}`],
            ].map(([label, value]) => (
              <div key={label}>
                <div style={{ color: '#FF6B00', fontSize: '0.8rem', fontFamily: "'Cinzel', serif", marginBottom: '0.2rem' }}>{label}</div>
                <div style={{ color: '#2C1810', fontWeight: '600', fontSize: '0.95rem' }}>{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Pilgrim list */}
        <div style={{ padding: '1.5rem 2rem', borderBottom: '2px dashed #E8D5B7' }}>
          <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1rem', fontSize: '1rem' }}>Pilgrim Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {booking.pilgrims?.map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #F0E8D8', fontSize: '0.95rem' }}>
                <span style={{ color: '#2C1810' }}>
                  <span style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", marginRight: '0.5rem' }}>{i + 1}.</span>
                  {p.name} (Age: {p.age})
                </span>
                <span style={{ color: '#6B4C3B', fontSize: '0.85rem' }}>{p.idType}: {p.idNumber || 'N/A'}</span>
              </div>
            ))}
          </div>
        </div>

        {booking.specialRequests && (
          <div style={{ padding: '1rem 2rem', borderBottom: '2px dashed #E8D5B7' }}>
            <div style={{ color: '#FF6B00', fontSize: '0.8rem', fontFamily: "'Cinzel', serif", marginBottom: '0.25rem' }}>Special Requests</div>
            <p style={{ color: '#2C1810' }}>{booking.specialRequests}</p>
          </div>
        )}

        <div style={{ padding: '1.5rem 2rem', fontSize: '0.8rem', color: '#6B4C3B', textAlign: 'center' }}>
          Booked on {format(new Date(booking.createdAt), 'dd MMM yyyy, HH:mm')}
        </div>
      </div>

      <div style={{ background: '#FFF8E7', border: '2px dashed #E8D5B7', borderTop: 'none', borderRadius: '0 0 16px 16px', padding: '1.5rem', textAlign: 'center' }}>
        <Link to="/my-bookings" className="btn-secondary" style={{ marginRight: '1rem' }}>← My Bookings</Link>
        {booking.status === 'CONFIRMED' && (
          <button onClick={() => window.print()} className="btn-primary">🖨️ Print Ticket</button>
        )}
      </div>
    </div>
  );
}
