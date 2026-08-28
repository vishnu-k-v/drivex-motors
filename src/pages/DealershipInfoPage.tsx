import React from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Award, 
  CheckCircle2, 
  Lock,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const DealershipInfoPage: React.FC = () => {
  const handleContactWhatsApp = () => {
    const msg = encodeURIComponent("Hi DriveX Motors, I would like to inquire about your dealership services and certified inventory.");
    window.open(`https://wa.me/1234567890?text=${msg}`, '_blank');
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          color: '#FFFFFF',
          marginBottom: '1.25rem',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'rgba(37, 99, 235, 0.25)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, color: '#93C5FD', marginBottom: '0.6rem' }}>
          <Award size={14} />
          <span>Premier Certified Dealer</span>
        </div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2, marginBottom: '0.4rem' }}>
          DriveX Motors Showroom
        </h1>
        <p style={{ color: '#94A3B8', fontSize: '0.825rem' }}>
          Certified pre-owned sports, luxury & reliable daily drivers inspected rigorously across 150+ mechanical checkpoints.
        </p>
      </div>

      {/* Showroom Benefits Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div className="card" style={{ padding: '1rem' }}>
          <ShieldCheck size={22} color="var(--primary-cobalt)" style={{ marginBottom: '0.4rem' }} />
          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.2rem' }}>150+ Inspection</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Full mechanical, electrical and structural verification.</p>
        </div>

        <div className="card" style={{ padding: '1rem' }}>
          <Clock size={22} color="var(--secondary-cyan)" style={{ marginBottom: '0.4rem' }} />
          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.2rem' }}>Instant WhatsApp</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Zero-friction sales booking and live test drive slots.</p>
        </div>
      </div>

      {/* Showroom Location & Timings */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <MapPin size={18} color="var(--primary-cobalt)" />
          <span>Showroom & Contact</span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Main Flagship:</span>
            <span style={{ fontWeight: 600 }}>1000 Van Ness Ave, San Francisco, CA</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Hours:</span>
            <span style={{ fontWeight: 600 }}>Mon – Sat: 9:00 AM – 8:00 PM</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Direct Sales:</span>
            <span style={{ fontWeight: 600 }}>+1 (234) 567-890</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
          <button onClick={handleContactWhatsApp} className="btn-primary" style={{ flex: 1, padding: '0.65rem', fontSize: '0.85rem' }}>
            <MessageCircle size={16} />
            <span>Chat with Sales</span>
          </button>
          <a href="tel:+1234567890" className="btn-secondary" style={{ padding: '0.65rem 1rem', fontSize: '0.85rem' }}>
            <Phone size={16} />
          </a>
        </div>
      </div>

      {/* Discrete Portal Access for Staff/Admins */}
      <div style={{ textAlign: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
        <Link
          to="/admin"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textDecoration: 'none',
            padding: '0.4rem 0.8rem',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-surface-subtle)'
          }}
        >
          <Lock size={12} />
          <span>Staff & Dealership Portal</span>
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
};
