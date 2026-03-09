import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: '🛕', title: 'Browse Temples', desc: 'Explore hundreds of sacred temples across India with detailed information.' },
  { icon: '📅', title: 'Book Darshan Slots', desc: 'Reserve your preferred time slot for a peaceful darshan experience.' },
  { icon: '🎟️', title: 'Instant Confirmation', desc: 'Receive immediate booking confirmation with a unique booking ID.' },
  { icon: '🙏', title: 'Multiple Poojas', desc: 'Choose from General Darshan, Abhishek, Aarti, and more special poojas.' },
  { icon: '💝', title: 'Make Donations', desc: 'Contribute to temple causes and festivals from the comfort of your home.' },
  { icon: '📱', title: 'Manage Bookings', desc: 'View, track, and cancel bookings easily from your dashboard.' },
];

const testimonials = [
  { name: 'Priya Sharma', city: 'Delhi', text: 'DarshanEase made my Tirupati trip so smooth! No queues, just pure devotion.', rating: 5 },
  { name: 'Ramesh Patel', city: 'Ahmedabad', text: 'Booked Vaishno Devi darshan in minutes. The slot system is excellent!', rating: 5 },
  { name: 'Sunita Rao', city: 'Bangalore', text: 'Finally a platform that understands a devotee\'s needs. Highly recommended!', rating: 5 },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #1A0A00 0%, #3D0C02 40%, #6B0F1A 70%, #1A0A00 100%)',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative elements */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,107,0,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,215,0,0.08) 0%, transparent 40%)' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', padding: '2rem' }}>
          <div style={{ fontSize: '5rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(255,215,0,0.5))' }}>🕌</div>
          <div style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", letterSpacing: '0.3em', fontSize: '0.9rem', marginBottom: '1rem' }}>
            ✦ WELCOME TO ✦
          </div>
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '900',
            color: '#FFD700',
            marginBottom: '0.5rem',
            lineHeight: 1.1,
            textShadow: '0 2px 20px rgba(255,215,0,0.3)',
          }}>
            DarshanEase
          </h1>
          <p style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", letterSpacing: '0.2em', fontSize: '1rem', marginBottom: '1.5rem' }}>
            SACRED JOURNEYS SIMPLIFIED
          </p>
          <p style={{ color: '#DDD', fontSize: '1.25rem', fontFamily: "'Crimson Text', serif", lineHeight: 1.7, maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Book darshan tickets for India's most revered temples with ease. Reserve your sacred time slot, choose your pooja, and experience divine blessings without the wait.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/temples" style={{
              background: 'linear-gradient(135deg, #FF6B00, #DC143C)',
              color: 'white',
              textDecoration: 'none',
              padding: '1rem 2.5rem',
              borderRadius: '8px',
              fontFamily: "'Cinzel', serif",
              fontWeight: '700',
              fontSize: '1rem',
              letterSpacing: '0.1em',
              boxShadow: '0 4px 20px rgba(255,107,0,0.4)',
              transition: 'all 0.2s',
            }}>
              🛕 Explore Temples
            </Link>
            {!user && (
              <Link to="/register" style={{
                background: 'transparent',
                color: '#FFD700',
                textDecoration: 'none',
                padding: '1rem 2.5rem',
                borderRadius: '8px',
                fontFamily: "'Cinzel', serif",
                fontWeight: '600',
                fontSize: '1rem',
                letterSpacing: '0.1em',
                border: '2px solid #FFD700',
              }}>
                Get Started Free
              </Link>
            )}
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', marginTop: '4rem', flexWrap: 'wrap' }}>
            {[['6+', 'Temples'], ['50K+', 'Devotees'], ['100K+', 'Bookings'], ['99%', 'Satisfaction']].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: '2rem', fontWeight: '700', color: '#FFD700' }}>{num}</div>
                <div style={{ color: '#999', fontSize: '0.85rem', letterSpacing: '0.1em', fontFamily: "'Cinzel', serif" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '5rem 1.5rem', background: '#FFF8E7' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="section-header">
            <h2>Why Choose DarshanEase?</h2>
            <div className="divider" />
            <p>Everything you need for a seamless divine experience</p>
          </div>
          <div className="grid-3">
            {features.map((f) => (
              <div key={f.title} className="temple-card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{f.icon}</div>
                <h3 style={{ color: '#8B0000', marginBottom: '0.75rem', fontFamily: "'Cinzel', serif", fontSize: '1.1rem' }}>{f.title}</h3>
                <p style={{ color: '#6B4C3B', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '5rem 1.5rem', background: 'linear-gradient(135deg, #3D0C02, #1A0A00)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="section-header">
            <h2 style={{ color: '#FFD700' }}>Devotees Speak</h2>
            <div className="divider" />
            <p style={{ color: '#DDD' }}>Hear from pilgrims who've experienced the ease of DarshanEase</p>
          </div>
          <div className="grid-3">
            {testimonials.map((t) => (
              <div key={t.name} style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,215,0,0.2)',
                borderRadius: '12px',
                padding: '2rem',
              }}>
                <div style={{ color: '#FFD700', fontSize: '1.5rem', marginBottom: '1rem' }}>{'★'.repeat(t.rating)}</div>
                <p style={{ color: '#DDD', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1.25rem', fontFamily: "'Crimson Text', serif", fontSize: '1.1rem' }}>
                  "{t.text}"
                </p>
                <div style={{ color: '#FF6B00', fontFamily: "'Cinzel', serif", fontSize: '0.9rem' }}>{t.name}</div>
                <div style={{ color: '#999', fontSize: '0.85rem' }}>{t.city}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 1.5rem', background: 'linear-gradient(135deg, #FF6B00, #DC143C)', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontFamily: "'Cinzel', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
          Begin Your Sacred Journey
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem', marginBottom: '2rem', fontFamily: "'Crimson Text', serif" }}>
          Join thousands of devotees who trust DarshanEase for their temple visits
        </p>
        <Link to="/temples" style={{
          background: 'white',
          color: '#DC143C',
          textDecoration: 'none',
          padding: '1rem 3rem',
          borderRadius: '8px',
          fontFamily: "'Cinzel', serif",
          fontWeight: '700',
          fontSize: '1.1rem',
          letterSpacing: '0.05em',
          display: 'inline-block',
        }}>
          Book Darshan Now 🙏
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1A0A00', color: '#999', textAlign: 'center', padding: '2rem', borderTop: '1px solid #3D0C02' }}>
        <p style={{ fontFamily: "'Cinzel', serif", color: '#FFD700', fontSize: '1.1rem', marginBottom: '0.5rem' }}>DarshanEase</p>
        <p style={{ fontSize: '0.85rem' }}>© 2024 DarshanEase. Making sacred journeys accessible for all devotees.</p>
      </footer>
    </div>
  );
}
