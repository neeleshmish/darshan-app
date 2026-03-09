import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getAllSlots, createSlot, updateSlot, deleteSlot, getTemples } from '../../utils/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const emptyForm = {
  temple: '', date: '', startTime: '06:00', endTime: '07:00',
  totalCapacity: 100, poojaType: 'General Darshan', ticketPrice: 0,
};

const poojaTypes = ['General Darshan', 'Special Darshan', 'Abhishek', 'Aarti', 'Prasad Seva'];

export default function AdminSlots() {
  const [slots, setSlots] = useState([]);
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    Promise.all([getAllSlots(), getTemples({ limit: 100 })]).then(([s, t]) => {
      setSlots(s.data.data);
      setTemples(t.data.data);
      setLoading(false);
    });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (s) => {
    setEditing(s);
    setForm({ temple: s.temple?._id || s.temple, date: format(new Date(s.date), 'yyyy-MM-dd'), startTime: s.startTime, endTime: s.endTime, totalCapacity: s.totalCapacity, poojaType: s.poojaType, ticketPrice: s.ticketPrice });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateSlot(editing._id, form);
        toast.success('Slot updated!');
      } else {
        await createSlot(form);
        toast.success('Slot created!');
      }
      setShowModal(false);
      const res = await getAllSlots();
      setSlots(res.data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Deactivate this slot?')) return;
    await deleteSlot(id);
    toast.success('Slot deactivated.');
    setSlots(slots.filter(s => s._id !== id));
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.6rem' }}>Darshan Slots</h1>
          <button onClick={openAdd} className="btn-primary">+ Add Slot</button>
        </div>

        {loading ? <div style={{ color: '#FF6B00', padding: '2rem' }}>Loading slots...</div> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Temple</th>
                <th>Date</th>
                <th>Time</th>
                <th>Pooja Type</th>
                <th>Capacity</th>
                <th>Booked</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {slots.map(s => (
                <tr key={s._id}>
                  <td style={{ fontSize: '0.85rem', fontWeight: '600' }}>{s.temple?.name || '—'}</td>
                  <td style={{ fontSize: '0.85rem' }}>{format(new Date(s.date), 'dd MMM yyyy')}</td>
                  <td style={{ fontFamily: "'Cinzel', serif", fontSize: '0.85rem', color: '#8B0000' }}>{s.startTime}–{s.endTime}</td>
                  <td style={{ fontSize: '0.8rem', color: '#FF6B00' }}>{s.poojaType}</td>
                  <td style={{ textAlign: 'center' }}>{s.totalCapacity}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ color: s.bookedCount >= s.totalCapacity ? '#DC143C' : '#2E7D32', fontWeight: '600' }}>{s.bookedCount}</span>
                  </td>
                  <td>{s.ticketPrice === 0 ? 'Free' : `₹${s.ticketPrice}`}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => openEdit(s)} style={{ background: '#E3F2FD', color: '#1565C0', border: 'none', padding: '0.3rem 0.7rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Edit</button>
                      <button onClick={() => handleDelete(s._id)} style={{ background: '#FFEBEE', color: '#C62828', border: 'none', padding: '0.3rem 0.7rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {showModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
            <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', width: '100%', maxWidth: '500px' }}>
              <h2 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1.5rem' }}>{editing ? 'Edit Slot' : 'Add New Slot'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Temple *</label>
                  <select name="temple" value={form.temple} onChange={handleChange} required>
                    <option value="">Select Temple</option>
                    {temples.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Date *</label>
                  <input type="date" name="date" value={form.date} onChange={handleChange} required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Start Time</label>
                    <input type="time" name="startTime" value={form.startTime} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>End Time</label>
                    <input type="time" name="endTime" value={form.endTime} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Pooja Type</label>
                  <select name="poojaType" value={form.poojaType} onChange={handleChange}>
                    {poojaTypes.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Capacity</label>
                    <input type="number" name="totalCapacity" value={form.totalCapacity} onChange={handleChange} min="1" />
                  </div>
                  <div className="form-group">
                    <label>Ticket Price (₹)</label>
                    <input type="number" name="ticketPrice" value={form.ticketPrice} onChange={handleChange} min="0" />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">{editing ? 'Update Slot' : 'Create Slot'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
