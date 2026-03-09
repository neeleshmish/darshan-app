import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #1A0A00 0%, #3D0C02 50%, #1A0A00 100%)',
    borderBottom: '2px solid #B8860B',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 20px rgba(0,0,0,0.4)',
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '70px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
  },
  logoIcon: {
    fontSize: '2rem',
    filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.6))',
  },
  logoText: {
    fontFamily: "'Cinzel', serif",
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#FFD700',
    letterSpacing: '0.1em',
  },
  logoSub: {
    fontSize: '0.65rem',
    color: '#FF6B00',
    letterSpacing: '0.2em',
    display: 'block',
    fontFamily: "'Cinzel', serif",
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/');
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? '#FFD700' : '#DDD',
    textDecoration: 'none',
    padding: '0.5rem 0.85rem',
    borderRadius: '6px',
    fontFamily: "'Cinzel', serif",
    fontSize: '0.8rem',
    letterSpacing: '0.05em',
    transition: 'all 0.2s',
    background: location.pathname === path ? 'rgba(255,215,0,0.1)' : 'transparent',
    fontWeight: location.pathname === path ? '700' : '400',
  });

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🕌</span>
          <div>
            <span style={styles.logoText}>DarshanEase</span>
            <span style={styles.logoSub}>Sacred Journeys Simplified</span>
          </div>
        </Link>

        <div style={styles.links}>
          <Link to="/" style={linkStyle('/')}>Home</Link>
          <Link to="/temples" style={linkStyle('/temples')}>Temples</Link>
          {user && (
            <>
              <Link to="/my-bookings" style={linkStyle('/my-bookings')}>My Bookings</Link>
              <Link to="/donate" style={linkStyle('/donate')}>Donate</Link>
            </>
          )}
          {user?.role === 'ADMIN' && (
            <Link to="/admin" style={{
              ...linkStyle('/admin'),
              background: 'rgba(255,107,0,0.2)',
              color: '#FF6B00',
              border: '1px solid rgba(255,107,0,0.3)',
            }}>Admin</Link>
          )}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '0.5rem' }}>
              <Link to="/profile" style={{
                ...linkStyle('/profile'),
                background: 'rgba(255,215,0,0.1)',
                border: '1px solid rgba(255,215,0,0.3)',
                color: '#FFD700',
              }}>
                👤 {user.name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} style={{
                background: 'rgba(220,20,60,0.2)',
                border: '1px solid rgba(220,20,60,0.4)',
                color: '#FF6B6B',
                padding: '0.5rem 0.85rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontFamily: "'Cinzel', serif",
                fontSize: '0.8rem',
                letterSpacing: '0.05em',
                transition: 'all 0.2s',
              }}>
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '0.5rem' }}>
              <Link to="/login" style={linkStyle('/login')}>Login</Link>
              <Link to="/register" style={{
                background: 'linear-gradient(135deg, #FF6B00, #DC143C)',
                color: 'white',
                textDecoration: 'none',
                padding: '0.5rem 1.2rem',
                borderRadius: '6px',
                fontFamily: "'Cinzel', serif",
                fontSize: '0.8rem',
                letterSpacing: '0.05em',
                fontWeight: '600',
              }}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
