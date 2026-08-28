import React, { useState, useEffect } from 'react';
import { 
  X, 
  Heart, 
  Share2, 
  MessageCircle, 
  Phone, 
  ShieldCheck, 
  FileCheck2, 
  Zap, 
  Gauge, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Info,
  Calendar,
  Compass
} from 'lucide-react';
import { Vehicle } from '../../types/vehicle';
import { useVehicles } from '../../context/VehicleContext';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({ vehicle, onClose }) => {
  const { isCarSaved, toggleSaveCar, incrementLeadCount, updateVehicle } = useVehicles();
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  // Increment view count when opening detail view
  useEffect(() => {
    if (vehicle) {
      updateVehicle(vehicle.id, { views: (vehicle.views || 0) + 1 });
      setSelectedImgIndex(0);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [vehicle?.id]);

  if (!vehicle) return null;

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
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 60,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        overflow: 'hidden'
      }}
      onClick={onClose}
    >
      <div
        className="animate-fade-in"
        style={{
          backgroundColor: '#FFFFFF',
          width: '100%',
          maxWidth: '520px',
          height: '92vh',
          borderTopLeftRadius: 'var(--radius-xl)',
          borderTopRightRadius: 'var(--radius-xl)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -10px 40px rgba(0,0,0,0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Floating Top Action Bar */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 30
          }}
        >
          <button
            onClick={onClose}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(6px)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
            }}
          >
            <X size={20} color="var(--text-primary)" />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={handleShare}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(6px)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
              }}
              title="Share Vehicle"
            >
              <Share2 size={18} color="var(--text-primary)" />
            </button>

            <button
              onClick={() => toggleSaveCar(vehicle.id)}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(6px)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
              }}
            >
              <Heart
                size={19}
                color={isSaved ? '#EF4444' : '#64748B'}
                fill={isSaved ? '#EF4444' : 'none'}
              />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '90px' }}>
          {/* Main High-Res Image Gallery */}
          <div style={{ position: 'relative', width: '100%', height: '280px', backgroundColor: '#0B0F19' }}>
            <img
              src={vehicle.images[selectedImgIndex] || vehicle.images[0]}
              alt={vehicle.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Image Navigation Arrows */}
            {totalImages > 1 && (
              <>
                <button
                  onClick={() => setSelectedImgIndex(prev => (prev - 1 + totalImages) % totalImages)}
                  style={{
                    position: 'absolute',
                    left: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    color: '#fff',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setSelectedImgIndex(prev => (prev + 1) % totalImages)}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    color: '#fff',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {/* Image counter indicator */}
            <div
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '12px',
                backgroundColor: 'rgba(15, 23, 42, 0.75)',
                color: '#fff',
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.7rem',
                fontWeight: 700,
                backdropFilter: 'blur(4px)'
              }}
            >
              {selectedImgIndex + 1}/{totalImages} Photos
            </div>
          </div>

          {/* Thumbnail Strip */}
          {totalImages > 1 && (
            <div
              className="hide-scrollbar"
              style={{
                display: 'flex',
                gap: '0.5rem',
                padding: '0.65rem 1rem',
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
                    width: '64px',
                    height: '48px',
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

          {/* Details Content Container */}
          <div style={{ padding: '1.25rem' }}>
            {/* Header Title & Pricing */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <span className={`badge badge-${vehicle.status.toLowerCase()}`}>{vehicle.status}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>Stock #{vehicle.stockId}</span>
              </div>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '0.4rem' }}>
                {vehicle.title}
              </h1>

              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)' }}>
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

            {/* Certification & History Badges */}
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

            {/* 1.3 Interactive Spec Sheet 2x4 Grid */}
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
        </div>

        {/* 1.3 Sticky Thumb-Zone Lead Footer */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#FFFFFF',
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
    </div>
  );
};
