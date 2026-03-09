import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getTemple, getSlotsByTemple } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

export default function TempleDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('slots');

  useEffect(() => {
    getTemple(id).then((res) => { setTemple(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (id) {
      setSlotsLoading(true);
      getSlotsByTemple(id, selectedDate)
        .then((res) => setSlots(res.data.data))
        .catch(() => {})
        .finally(() => setSlotsLoading(false));
    }
  }, [id, selectedDate]);

  const handleBookSlot = (slot) => {
    if (!user) { toast.info('Please login to book darshan'); navigate('/login'); return; }
    if (slot.bookedCount >= slot.totalCapacity) { toast.error('This slot is fully booked.'); return; }
    navigate(`/book/${slot._id}`, { state: { slot, temple } });
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', fontSize: '1.5rem', color: '#FF6B00' }}>ॐ Loading...</div>;
  if (!temple) return <div style={{ textAlign: 'center', padding: '5rem' }}>Temple not found</div>;

  const availableSlots = slots.filter(s => s.availableSeats > 0);
  const fullSlots = slots.filter(s => s.availableSeats === 0);

  return (
    <div>
      {/* Hero Banner */}
      <div style={{ height: '350px', background: 'linear-gradient(135deg, #1A0A00, #6B0F1A)', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {temple.images?.[0] && (
          <img src={temple.images[0]} alt={temple.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} onError={(e) => e.target.style.display = 'none'} />
        )}
        <div style={{ position: 'relative', textAlign: 'center', color: 'white', padding: '2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛕</div>
          <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: '#FFD700', marginBottom: '0.5rem' }}>{temple.name}</h1>
          <p style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", fontSize: '1.1rem', letterSpacing: '0.1em' }}>🙏 {temple.deity}</p>
          <p style={{ color: '#DDD', marginTop: '0.5rem' }}>📍 {temple.location.city}, {temple.location.state}</p>
        </div>
      </div>

      <div className="page-container">
        {/* Info Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          {[
            { label: 'Rating', value: `★ ${temple.rating}`, color: '#FFD700' },
            { label: 'Entry Fee', value: temple.entryFee === 0 ? 'Free' : `₹${temple.entryFee}`, color: '#2E7D32' },
            { label: 'Opening', value: temple.timings.opening, color: '#FF6B00' },
            { label: 'Closing', value: temple.timings.closing, color: '#8B0000' },
            { label: 'Total Bookings', value: temple.totalBookings, color: '#1565C0' },
          ].map((item) => (
            <div key={item.label} style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '10px', padding: '1.25rem', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: '1.4rem', fontWeight: '700', color: item.color }}>{item.value}</div>
              <div style={{ color: '#6B4C3B', fontSize: '0.8rem', marginTop: '0.25rem', fontFamily: "'Cinzel', serif", letterSpacing: '0.05em' }}>{item.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #E8D5B7', marginBottom: '2rem' }}>
          {['slots', 'about', 'poojas', 'facilities'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '0.75rem 1.5rem',
              border: 'none',
              background: 'none',
              fontFamily: "'Cinzel', serif",
              fontSize: '0.85rem',
              letterSpacing: '0.05em',
              cursor: 'pointer',
              color: activeTab === tab ? '#DC143C' : '#6B4C3B',
              borderBottom: activeTab === tab ? '3px solid #DC143C' : '3px solid transparent',
              marginBottom: '-2px',
              textTransform: 'capitalize',
              transition: 'all 0.2s',
            }}>
              {tab === 'slots' ? '📅 Book Darshan' : tab === 'about' ? 'ℹ️ About' : tab === 'poojas' ? '🪔 Poojas' : '🏛️ Facilities'}
            </button>
          ))}
        </div>

        {/* Slots Tab */}
        {activeTab === 'slots' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <label style={{ fontFamily: "'Cinzel', serif", fontWeight: '600', color: '#8B0000' }}>Select Date:</label>
              <input type="date" value={selectedDate} min={format(new Date(), 'yyyy-MM-dd')} onChange={(e) => setSelectedDate(e.target.value)}
                style={{ padding: '0.6rem 1rem', border: '2px solid #E8D5B7', borderRadius: '8px', fontFamily: "'Crimson Text', serif", fontSize: '1rem' }} />
              <span style={{ color: '#6B4C3B', fontSize: '0.9rem' }}>{slots.length} slots found • {availableSlots.length} available</span>
            </div>

            {slotsLoading ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#FF6B00' }}>Loading slots...</div>
            ) : slots.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#6B4C3B' }}>
                <div style={{ fontSize: '2rem' }}>📅</div>
                <p style={{ marginTop: '0.5rem' }}>No darshan slots available for this date.</p>
              </div>
            ) : (
              <div className="grid-3">
                {slots.map((slot) => {
                  const isFull = slot.bookedCount >= slot.totalCapacity;
                  const fillPercent = (slot.bookedCount / slot.totalCapacity) * 100;
                  return (
                    <div key={slot._id} style={{
                      background: isFull ? '#FFF5F5' : '#FFF8E7',
                      border: `2px solid ${isFull ? '#FFCDD2' : '#E8D5B7'}`,
                      borderRadius: '10px',
                      padding: '1.5rem',
                      opacity: isFull ? 0.7 : 1,
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span style={{ fontFamily: "'Cinzel', serif", fontSize: '1.1rem', color: '#8B0000', fontWeight: '700' }}>
                          {slot.startTime} – {slot.endTime}
                        </span>
                        {isFull ? (
                          <span style={{ background: '#FFCDD2', color: '#C62828', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontFamily: "'Cinzel', serif" }}>FULL</span>
                        ) : (
                          <span style={{ background: '#E8F5E9', color: '#2E7D32', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontFamily: "'Cinzel', serif" }}>
                            {slot.totalCapacity - slot.bookedCount} left
                          </span>
                        )}
                      </div>
                      <p style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", fontSize: '0.85rem', marginBottom: '0.5rem' }}>{slot.poojaType}</p>
                      <p style={{ color: '#6B4C3B', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                        {slot.ticketPrice === 0 ? '✅ Free Entry' : `₹${slot.ticketPrice} per person`}
                      </p>
                      {/* Fill bar */}
                      <div style={{ background: '#E8D5B7', borderRadius: '4px', height: '6px', marginBottom: '1rem' }}>
                        <div style={{ height: '100%', borderRadius: '4px', width: `${fillPercent}%`, background: fillPercent > 80 ? '#DC143C' : fillPercent > 50 ? '#FF6B00' : '#2E7D32', transition: 'width 0.3s' }} />
                      </div>
                      <button onClick={() => handleBookSlot(slot)} disabled={isFull} className="btn-primary"
                        style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', opacity: isFull ? 0.5 : 1, cursor: isFull ? 'not-allowed' : 'pointer' }}>
                        {isFull ? 'Fully Booked' : 'Book This Slot'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* About Tab */}
        {activeTab === 'about' && (
          <div style={{ maxWidth: '700px' }}>
            <p style={{ fontSize: '1.15rem', lineHeight: 1.8, color: '#2C1810', marginBottom: '1.5rem' }}>{temple.description}</p>
            <div style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '10px', padding: '1.5rem' }}>
              <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1rem' }}>Temple Address</h3>
              <p style={{ color: '#6B4C3B', lineHeight: 1.7 }}>{temple.location.address}<br />{temple.location.city}, {temple.location.state}</p>
            </div>
          </div>
        )}

        {/* Poojas Tab */}
        {activeTab === 'poojas' && (
          <div className="grid-2">
            {temple.specialPoojas?.map((pooja) => (
              <div key={pooja.name} style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '10px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1rem' }}>🪔 {pooja.name}</h3>
                  <span style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", fontWeight: '700' }}>
                    {pooja.price === 0 ? 'Free' : `₹${pooja.price}`}
                  </span>
                </div>
                <p style={{ color: '#6B4C3B', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{pooja.description}</p>
                <p style={{ color: '#999', fontSize: '0.85rem' }}>⏱️ {pooja.duration} minutes</p>
              </div>
            ))}
          </div>
        )}

        {/* Facilities Tab */}
        {activeTab === 'facilities' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {temple.facilities?.map((facility) => (
              <span key={facility} style={{ background: '#FFF8E7', border: '2px solid #E8D5B7', borderRadius: '8px', padding: '0.6rem 1.2rem', fontFamily: "'Cinzel', serif", fontSize: '0.85rem', color: '#8B0000' }}>
                ✓ {facility}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
