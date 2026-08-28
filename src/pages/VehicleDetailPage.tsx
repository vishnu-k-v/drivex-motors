import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  MessageCircle, 
  Phone, 
  ShieldCheck, 
  FileCheck2, 
  Gauge, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Info,
  Car
} from 'lucide-react';
import { useVehicles } from '../context/VehicleContext';

export const VehicleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { vehicles, isCarSaved, toggleSaveCar, incrementLeadCount, updateVehicle } = useVehicles();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  const vehicle = vehicles.find(v => v.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (vehicle) {
      updateVehicle(vehicle.id, { views: (vehicle.views || 0) + 1 });
    }
  }, [id]);

  if (!vehicle) {
    return (
      <div className="animate-fade-in" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
        <Car size={40} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Vehicle Not Found</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          This vehicle may have been sold or removed from the showroom.
        </p>
        <Link to="/" className="btn-primary">
          Back to Showroom
        </Link>
      </div>
    );
  }

  const isSaved = isCarSaved(vehicle.id);
  const totalImages = vehicle.images.length;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${vehicle.title} — DriveX Motors`,
          text: `Check out this certified ${vehicle.title} ($${vehicle.price.toLocaleString()}) on DriveX Motors.`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share canceled', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Vehicle link copied to clipboard!');
    }
  };

  const handleWhatsApp = () => {
    incrementLeadCount(vehicle.id);
    const message = encodeURIComponent(
      `Hi DriveX Motors, I am interested in the ${vehicle.title} (ID: #${vehicle.stockId}). Is it available for a test drive?`
    );
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  const handleCall = () => {
    incrementLeadCount(vehicle.id);
    window.location.href = 'tel:+1234567890';
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '90px', margin: '-1rem', backgroundColor: 'var(--bg-base)' }}>
      {/* Top Floating Navigation Bar */}
      <div
        style={{
          position: 'sticky',
          top: '56px',
          zIndex: 30,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0.6rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'transparent',
            border: 'none',
            fontSize: '0.85rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            cursor: 'pointer'
          }}
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={handleShare}
            className="btn-icon"
            style={{ width: '36px', height: '36px' }}
            title="Share Vehicle"
          >
            <Share2 size={16} />
          </button>
          <button
            onClick={() => toggleSaveCar(vehicle.id)}
            className="btn-icon"
            style={{ width: '36px', height: '36px' }}
            title={isSaved ? 'Remove from Saved' : 'Save for Offline'}
          >
            <Heart
              size={18}
              color={isSaved ? '#EF4444' : 'var(--text-secondary)'}
              fill={isSaved ? '#EF4444' : 'none'}
            />
          </button>
        </div>
      </div>

      {/* Main High-Res Image Gallery */}
      <div style={{ position: 'relative', width: '100%', height: '300px', backgroundColor: '#0B0F19' }}>
        <img
          src={vehicle.images[selectedImgIndex] || vehicle.images[0]}
          alt={vehicle.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Gallery Previous / Next Navigation */}
        {totalImages > 1 && (
          <>
            <button
              onClick={() => setSelectedImgIndex(prev => (prev - 1 + totalImages) % totalImages)}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.45)',
                color: '#fff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => setSelectedImgIndex(prev => (prev + 1) % totalImages)}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.45)',
                color: '#fff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {/* Photo Counter Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            color: '#fff',
            padding: '0.25rem 0.65rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.72rem',
            fontWeight: 700,
            backdropFilter: 'blur(4px)'
          }}
        >
          {selectedImgIndex + 1}/{totalImages} Photos
        </div>
      </div>

      {/* Thumbnail Bar */}
      {totalImages > 1 && (
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            gap: '0.5rem',
            padding: '0.75rem 1rem',
            backgroundColor: 'var(--bg-surface)',
            borderBottom: '1px solid var(--border-subtle)',
            overflowX: 'auto'
          }}
        >
          {vehicle.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImgIndex(idx)}
              style={{
                width: '68px',
                height: '50px',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                border: selectedImgIndex === idx ? '2px solid var(--primary-cobalt)' : '1px solid var(--border-subtle)',
                padding: 0,
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              <img src={img} alt={`Thumb ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}

      {/* Vehicle Info Content */}
      <div style={{ padding: '1.25rem' }}>
        {/* Header Title & Pricing */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            <span className={`badge badge-${vehicle.status.toLowerCase()}`}>{vehicle.status}</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>Stock #{vehicle.stockId}</span>
          </div>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '0.5rem' }}>
            {vehicle.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '0.5rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              ${vehicle.price.toLocaleString()}
            </div>
            <div
              style={{
                backgroundColor: 'var(--secondary-cyan-light)',
                color: 'var(--secondary-cyan)',
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.825rem',
                fontWeight: 700
              }}
            >
              Est. ${vehicle.estimatedMonthly.toLocaleString()}/mo
            </div>
          </div>
        </div>

        {/* History & Inspection Checkpoint Badges */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.6rem',
            backgroundColor: 'var(--bg-surface-subtle)',
            padding: '0.85rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={18} color="#16A34A" />
            <div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>Accident Check</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{vehicle.accidentHistory}</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <FileCheck2 size={18} color="#2563EB" />
            <div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>Service Records</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{vehicle.serviceRecords}</span>
            </div>
          </div>
        </div>

        {/* Interactive Spec Sheet 2x4 Grid */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Gauge size={18} color="var(--primary-cobalt)" />
            <span>Technical Specifications</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.6rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Engine</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{vehicle.engineSize}</strong>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Horsepower</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{vehicle.horsepower} HP</strong>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Mileage</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{vehicle.mileage.toLocaleString()} mi</strong>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Drivetrain</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{vehicle.drivetrain} ({vehicle.transmission})</strong>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Exterior Color</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{vehicle.exteriorColor}</strong>
            </div>

            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Interior Color</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{vehicle.interiorColor}</strong>
            </div>
          </div>
        </div>

        {/* Features Checklist */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={18} color="var(--primary-cobalt)" />
            <span>Key Features & Options</span>
          </h3>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {vehicle.features.map(feat => (
              <div
                key={feat}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.45rem 0.75rem',
                  backgroundColor: 'var(--primary-cobalt-light)',
                  color: 'var(--primary-cobalt)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 600
                }}
              >
                <CheckCircle2 size={14} />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Description */}
        <div style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Info size={18} color="var(--primary-cobalt)" />
            <span>Seller & Condition Notes</span>
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {vehicle.description}
          </p>
        </div>
      </div>

      {/* Sticky Bottom Lead Footer */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          maxWidth: '520px',
          margin: '0 auto',
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(16px)',
          borderTop: '1px solid var(--border-subtle)',
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          zIndex: 40,
          boxShadow: '0 -4px 16px rgba(0,0,0,0.06)'
        }}
      >
        <div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', lineHeight: 1 }}>Final Price</span>
          <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            ${vehicle.price.toLocaleString()}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flex: 1, justifyContent: 'flex-end' }}>
          <button
            onClick={handleCall}
            className="btn-secondary"
            style={{ padding: '0.75rem', width: '46px', justifyContent: 'center' }}
            title="Call Showroom"
          >
            <Phone size={18} />
          </button>
          <button
            onClick={handleWhatsApp}
            className="btn-primary"
            style={{ padding: '0.75rem 1.1rem', fontSize: '0.9rem', fontWeight: 700 }}
          >
            <MessageCircle size={18} />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
