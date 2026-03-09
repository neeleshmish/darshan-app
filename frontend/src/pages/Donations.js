import React, { useState, useEffect } from 'react';
import { createDonation, getUserDonations, getTemples } from '../utils/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const purposes = ['General Donation', 'Temple Renovation', 'Prasad Distribution', 'Festival Celebration', 'Annadanam'];
const amounts = [51, 101, 251, 501, 1001, 2001];

export default function Donations() {
  const [temples, setTemples] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ templeId: '', amount: '', purpose: 'General Donation', message: '' });

  useEffect(() => {
    getTemples().then(res => setTemples(res.data.data));
    getUserDonations().then(res => setDonations(res.data.data));
  }, []);

  const totalDonated = donations.reduce((sum, d) => sum + d.amount, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.templeId) return toast.error('Please select a temple.');
    if (!form.amount || form.amount < 1) return toast.error('Please enter a valid amount.');
    setLoading(true);
    try {
      const res = await createDonation(form);
      toast.success(`Donation of ₹${form.amount} confirmed! ${res.data.data.donationId} 🙏`);
      setDonations([res.data.data, ...donations]);
      setForm({ templeId: '', amount: '', purpose: 'General Donation', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Donation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="section-header">
        <h2>Make a Donation</h2>
        <div className="divider" />
        <p>Support temples and spread divine blessings</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        {/* Donation Form */}
        <div style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '12px', padding: '2rem' }}>
          <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1.5rem' }}>💝 Donate to Temple</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Select Temple *</label>
              <select value={form.templeId} onChange={e => setForm({ ...form, templeId: e.target.value })} required>
                <option value="">-- Choose a Temple --</option>
                {temples.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Donation Purpose</label>
              <select value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })}>
                {purposes.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Amount (₹) *</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                {amounts.map(a => (
                  <button key={a} type="button" onClick={() => setForm({ ...form, amount: a })} style={{
                    padding: '0.4rem 0.9rem',
                    border: '2px solid',
                    borderColor: form.amount === a ? '#FF6B00' : '#E8D5B7',
                    background: form.amount === a ? '#FFF0E0' : 'white',
                    color: form.amount === a ? '#FF6B00' : '#6B4C3B',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontFamily: "'Cinzel', serif",
                    fontSize: '0.85rem',
                  }}>₹{a}</button>
                ))}
              </div>
              <input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="Or enter custom amount" min="1" />
            </div>

            <div className="form-group">
              <label>Message (optional)</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="A message or prayer..." rows="3" />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.9rem' }} disabled={loading}>
              {loading ? 'Processing...' : `🙏 Donate ${form.amount ? `₹${form.amount}` : ''}`}
            </button>
          </form>
        </div>

        {/* Donation History */}
        <div>
          {/* Stats */}
          <div style={{ background: 'linear-gradient(135deg, #3D0C02, #1A0A00)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem', color: 'white', textAlign: 'center' }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', fontWeight: '700', color: '#FFD700' }}>₹{totalDonated.toLocaleString()}</div>
            <div style={{ color: '#DDD', marginTop: '0.25rem', fontFamily: "'Cinzel', serif", fontSize: '0.85rem', letterSpacing: '0.1em' }}>TOTAL DONATED</div>
            <div style={{ color: '#FF6B00', marginTop: '0.25rem', fontSize: '0.9rem' }}>{donations.length} donations</div>
          </div>

          <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1rem' }}>Donation History</h3>
          {donations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#6B4C3B' }}>
              <div style={{ fontSize: '2rem' }}>💝</div>
              <p style={{ marginTop: '0.5rem' }}>No donations yet. Start contributing today!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {donations.map((d) => (
                <div key={d._id} style={{ background: '#FFF8E7', border: '1px solid #E8D5B7', borderRadius: '10px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '0.9rem' }}>{d.temple?.name}</div>
                    <div style={{ color: '#6B4C3B', fontSize: '0.8rem' }}>{d.purpose}</div>
                    <div style={{ color: '#999', fontSize: '0.75rem' }}>{format(new Date(d.createdAt), 'dd MMM yyyy')}</div>
                  </div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontWeight: '700', color: '#FF6B00', fontSize: '1.2rem' }}>₹{d.amount}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
