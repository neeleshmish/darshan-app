import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { createBooking, getSlot } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

export default function BookingForm() {
  const { slotId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [slot, setSlot] = useState(location.state?.slot || null);
  const [temple, setTemple] = useState(location.state?.temple || null);
  const [loading, setLoading] = useState(false);
  const [numPilgrims, setNumPilgrims] = useState(1);
  const [pilgrims, setPilgrims] = useState([{ name: user?.name || '', age: '', idType: 'Aadhar', idNumber: '' }]);
  const [specialRequests, setSpecialRequests] = useState('');

  useEffect(() => {
    if (!slot) {
      getSlot(slotId).then((res) => {
        setSlot(res.data.data);
        setTemple(res.data.data.temple);
      });
    }
  }, [slotId]);

  const updatePilgrimCount = (count) => {
    const n = Math.max(1, Math.min(10, count));
    setNumPilgrims(n);
    setPilgrims(Array.from({ length: n }, (_, i) => pilgrims[i] || { name: '', age: '', idType: 'Aadhar', idNumber: '' }));
  };

  const updatePilgrim = (index, field, value) => {
    const updated = [...pilgrims];
    updated[index] = { ...updated[index], [field]: value };
    setPilgrims(updated);
  };

  const totalAmount = slot ? slot.ticketPrice * numPilgrims : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pilgrims.some(p => !p.name || !p.age)) {
      toast.error('Please fill in all pilgrim details.');
      return;
    }
    setLoading(true);
    try {
      const res = await createBooking({
        slotId,
        templeId: temple?._id || slot?.temple?._id || slot?.temple,
        numberOfPilgrims: numPilgrims,
        poojaType: slot?.poojaType,
        totalAmount,
        pilgrims,
        specialRequests,
        visitDate: slot?.date,
      });
      toast.success(`Booking confirmed! ID: ${res.data.data.bookingId} 🙏`);
      navigate(`/bookings/${res.data.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!slot) return <div style={{ textAlign: 'center', padding: '5rem', color: '#FF6B00' }}>ॐ Loading...</div>;

  return (
    <div className="page-container" style={{ maxWidth: '800px' }}>
      <h1 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '0.5rem' }}>Book Darshan</h1>
      <p style={{ color: '#6B4C3B', marginBottom: '2rem' }}>Complete your booking details below</p>

      {/* Booking Summary */}
      <div style={{ background: 'linear-gradient(135deg, #3D0C02, #1A0A00)', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem', color: 'white' }}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: '#FFD700', marginBottom: '1rem', fontSize: '1.2rem' }}>Booking Summary</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          {[
            ['🛕 Temple', temple?.name || 'Loading...'],
            ['📅 Date', slot.date ? format(new Date(slot.date), 'dd MMM yyyy') : '—'],
            ['⏰ Time', `${slot.startTime} – ${slot.endTime}`],
            ['🪔 Pooja', slot.poojaType],
            ['💰 Price/Person', slot.ticketPrice === 0 ? 'Free' : `₹${slot.ticketPrice}`],
            ['🪑 Available', `${slot.totalCapacity - slot.bookedCount} seats`],
          ].map(([label, value]) => (
            <div key={label}>
              <span style={{ color: '#FF6B00', fontSize: '0.8rem', fontFamily: "'Cinzel', serif" }}>{label}</span>
              <div style={{ color: 'white', fontWeight: '600' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Number of pilgrims */}
        <div className="form-group">
          <label>Number of Pilgrims (max 10)</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button type="button" onClick={() => updatePilgrimCount(numPilgrims - 1)}
              style={{ width: '40px', height: '40px', border: '2px solid #E8D5B7', borderRadius: '8px', background: 'white', cursor: 'pointer', fontSize: '1.2rem', color: '#8B0000' }}>−</button>
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', fontWeight: '700', color: '#8B0000', minWidth: '30px', textAlign: 'center' }}>{numPilgrims}</span>
            <button type="button" onClick={() => updatePilgrimCount(numPilgrims + 1)}
              style={{ width: '40px', height: '40px', border: '2px solid #E8D5B7', borderRadius: '8px', background: 'white', cursor: 'pointer', fontSize: '1.2rem', color: '#8B0000' }}>+</button>
          </div>
        </div>

        {/* Pilgrim details */}
        <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1rem', fontSize: '1.1rem' }}>Pilgrim Details</h3>
        {pilgrims.map((pilgrim, i) => (
          <div key={i} style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '10px', padding: '1.25rem', marginBottom: '1rem' }}>
            <h4 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '0.95rem', marginBottom: '0.75rem' }}>Pilgrim {i + 1}</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Full Name *</label>
                <input value={pilgrim.name} onChange={(e) => updatePilgrim(i, 'name', e.target.value)} placeholder="Enter name" required />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>Age *</label>
                <input type="number" value={pilgrim.age} onChange={(e) => updatePilgrim(i, 'age', e.target.value)} placeholder="Age" min="1" max="120" required />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>ID Type</label>
                <select value={pilgrim.idType} onChange={(e) => updatePilgrim(i, 'idType', e.target.value)}>
                  {['Aadhar', 'PAN', 'Passport', 'Voter ID'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label>ID Number</label>
                <input value={pilgrim.idNumber} onChange={(e) => updatePilgrim(i, 'idNumber', e.target.value)} placeholder="Optional" />
              </div>
            </div>
          </div>
        ))}

        <div className="form-group">
          <label>Special Requests (optional)</label>
          <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder="Any special requirements..." rows="3" />
        </div>

        {/* Total Amount */}
        <div style={{ background: '#FFF0E0', border: '2px solid #FFD700', borderRadius: '10px', padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.1rem' }}>Total Amount</span>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: '1.8rem', fontWeight: '700', color: '#FF6B00' }}>
            {totalAmount === 0 ? 'FREE' : `₹${totalAmount}`}
          </span>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} disabled={loading}>
          {loading ? 'Confirming Booking...' : `🙏 Confirm Booking (${numPilgrims} pilgrim${numPilgrims > 1 ? 's' : ''})`}
        </button>
      </form>
    </div>
  );
}
