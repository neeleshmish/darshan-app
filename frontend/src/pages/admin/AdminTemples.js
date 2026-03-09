import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getTemples, createTemple, updateTemple, deleteTemple } from '../../utils/api';
import { toast } from 'react-toastify';

const emptyForm = {
  name: '', deity: '', description: '',
  'location.city': '', 'location.state': '', 'location.address': '',
  'timings.opening': '06:00', 'timings.closing': '20:00',
  entryFee: 0, rating: 4.5,
};

export default function AdminTemples() {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchTemples();
  }, []);

  const fetchTemples = () => {
    getTemples({ limit: 100 }).then(res => { setTemples(res.data.data); setLoading(false); });
  };

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (t) => {
    setEditing(t);
    setForm({
      name: t.name, deity: t.deity, description: t.description,
      'location.city': t.location.city, 'location.state': t.location.state, 'location.address': t.location.address,
      'timings.opening': t.timings.opening, 'timings.closing': t.timings.closing,
      entryFee: t.entryFee, rating: t.rating,
    });
    setShowModal(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name, deity: form.deity, description: form.description,
      location: { city: form['location.city'], state: form['location.state'], address: form['location.address'] },
      timings: { opening: form['timings.opening'], closing: form['timings.closing'] },
      entryFee: Number(form.entryFee), rating: Number(form.rating),
    };
    try {
      if (editing) {
        await updateTemple(editing._id, payload);
        toast.success('Temple updated!');
      } else {
        await createTemple(payload);
        toast.success('Temple created!');
      }
      setShowModal(false);
      fetchTemples();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Deactivate this temple?')) return;
    try {
      await deleteTemple(id);
      toast.success('Temple deactivated.');
      fetchTemples();
    } catch (err) {
      toast.error('Failed to deactivate.');
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.6rem' }}>Temples Management</h1>
          <button onClick={openAdd} className="btn-primary">+ Add Temple</button>
        </div>

        {loading ? <div style={{ color: '#FF6B00', padding: '2rem' }}>Loading...</div> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Temple Name</th>
                <th>Deity</th>
                <th>Location</th>
                <th>Entry Fee</th>
                <th>Rating</th>
                <th>Bookings</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {temples.map(t => (
                <tr key={t._id}>
                  <td style={{ fontWeight: '600', color: '#8B0000' }}>{t.name}</td>
                  <td style={{ color: '#FF6B00', fontSize: '0.85rem' }}>{t.deity}</td>
                  <td style={{ fontSize: '0.85rem' }}>{t.location.city}, {t.location.state}</td>
                  <td>{t.entryFee === 0 ? 'Free' : `₹${t.entryFee}`}</td>
                  <td>★ {t.rating}</td>
                  <td>{t.totalBookings}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => openEdit(t)} style={{ background: '#E3F2FD', color: '#1565C0', border: 'none', padding: '0.3rem 0.7rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Edit</button>
                      <button onClick={() => handleDelete(t._id)} style={{ background: '#FFEBEE', color: '#C62828', border: 'none', padding: '0.3rem 0.7rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Modal */}
        {showModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
            <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}>
              <h2 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', marginBottom: '1.5rem' }}>{editing ? 'Edit Temple' : 'Add New Temple'}</h2>
              <form onSubmit={handleSubmit}>
                {[
                  { name: 'name', label: 'Temple Name', required: true },
                  { name: 'deity', label: 'Deity', required: true },
                  { name: 'description', label: 'Description', required: true },
                  { name: 'location.city', label: 'City', required: true },
                  { name: 'location.state', label: 'State', required: true },
                  { name: 'location.address', label: 'Full Address', required: true },
                  { name: 'timings.opening', label: 'Opening Time', type: 'time' },
                  { name: 'timings.closing', label: 'Closing Time', type: 'time' },
                  { name: 'entryFee', label: 'Entry Fee (₹)', type: 'number' },
                  { name: 'rating', label: 'Rating (0-5)', type: 'number', step: '0.1', min: '0', max: '5' },
                ].map(f => (
                  <div className="form-group" key={f.name}>
                    <label>{f.label}</label>
                    {f.name === 'description' ? (
                      <textarea name={f.name} value={form[f.name]} onChange={handleChange} rows="3" required={f.required} />
                    ) : (
                      <input name={f.name} type={f.type || 'text'} value={form[f.name]} onChange={handleChange} required={f.required} step={f.step} min={f.min} max={f.max} />
                    )}
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">{editing ? 'Update Temple' : 'Create Temple'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
