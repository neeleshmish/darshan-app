import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTemples } from '../utils/api';

export default function Temples() {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');

  const fetchTemples = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (city) params.city = city;
      const res = await getTemples(params);
      setTemples(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTemples(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTemples();
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="section-header">
        <h2>Sacred Temples of India</h2>
        <div className="divider" />
        <p>Explore and book darshan at revered temples across the country</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Search temples..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: '200px', padding: '0.75rem 1rem', border: '2px solid #E8D5B7', borderRadius: '8px', fontFamily: "'Crimson Text', serif", fontSize: '1rem' }}
        />
        <input
          type="text"
          placeholder="📍 Filter by city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ flex: 1, minWidth: '180px', padding: '0.75rem 1rem', border: '2px solid #E8D5B7', borderRadius: '8px', fontFamily: "'Crimson Text', serif", fontSize: '1rem' }}
        />
        <button type="submit" className="btn-primary">Search</button>
        {(search || city) && (
          <button type="button" className="btn-secondary" onClick={() => { setSearch(''); setCity(''); setTimeout(fetchTemples, 0); }}>Clear</button>
        )}
      </form>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', fontSize: '1.5rem', color: '#FF6B00' }}>ॐ Loading temples...</div>
      ) : temples.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#6B4C3B' }}>
          <div style={{ fontSize: '3rem' }}>🛕</div>
          <p style={{ marginTop: '1rem', fontSize: '1.1rem' }}>No temples found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid-3">
          {temples.map((temple) => (
            <TempleCard key={temple._id} temple={temple} />
          ))}
        </div>
      )}
    </div>
  );
}

function TempleCard({ temple }) {
  return (
    <div className="temple-card">
      <div style={{ height: '200px', background: 'linear-gradient(135deg, #3D0C02, #6B0F1A)', position: 'relative', overflow: 'hidden' }}>
        {temple.images?.[0] ? (
          <img src={temple.images[0]} alt={temple.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} onError={(e) => { e.target.style.display = 'none'; }} />
        ) : null}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '4rem', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))' }}>🛕</span>
        </div>
        <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: 'rgba(0,0,0,0.6)', borderRadius: '20px', padding: '0.3rem 0.7rem', color: '#FFD700', fontSize: '0.85rem', fontFamily: "'Cinzel', serif" }}>
          ★ {temple.rating}
        </div>
        {temple.entryFee === 0 && (
          <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', background: 'rgba(46,125,50,0.8)', borderRadius: '20px', padding: '0.3rem 0.7rem', color: 'white', fontSize: '0.75rem', fontFamily: "'Cinzel', serif" }}>
            FREE
          </div>
        )}
      </div>

      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: "'Cinzel', serif", color: '#8B0000', fontSize: '1.1rem', marginBottom: '0.25rem' }}>{temple.name}</h3>
        <p style={{ color: '#FF6B00', fontSize: '0.9rem', marginBottom: '0.75rem', fontFamily: "'Cinzel', serif" }}>🙏 {temple.deity}</p>
        <p style={{ color: '#6B4C3B', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          📍 {temple.location.city}, {temple.location.state}
        </p>
        <p style={{ color: '#6B4C3B', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {temple.description}
        </p>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {temple.specialPoojas?.slice(0, 2).map((p) => (
            <span key={p.name} style={{ background: '#FFF0E0', color: '#FF6B00', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontFamily: "'Cinzel', serif" }}>
              {p.name}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#6B4C3B', fontSize: '0.85rem' }}>
            ⏰ {temple.timings.opening} – {temple.timings.closing}
          </span>
          <Link to={`/temples/${temple._id}`} className="btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
            Book Darshan
          </Link>
        </div>
      </div>
    </div>
  );
}
