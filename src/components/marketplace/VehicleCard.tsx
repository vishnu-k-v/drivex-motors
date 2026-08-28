import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, MessageCircle, Phone, Calendar, Gauge, Settings2, Fuel } from 'lucide-react';
import { Vehicle } from '../../types/vehicle';
import { useVehicles } from '../../context/VehicleContext';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelectVehicle?: (vehicle: Vehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onSelectVehicle }) => {
  const { isCarSaved, toggleSaveCar, incrementLeadCount } = useVehicles();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const isSaved = isCarSaved(vehicle.id);
  const totalImages = vehicle.images.length;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(prev => (prev + 1) % totalImages);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(prev => (prev - 1 + totalImages) % totalImages);
  };

  // Touch Swipe Handlers for mobile gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 45) {
      // Swiped Left -> Next
      setCurrentImageIndex(prev => (prev + 1) % totalImages);
    } else if (diff < -45) {
      // Swiped Right -> Prev
      setCurrentImageIndex(prev => (prev - 1 + totalImages) % totalImages);
    }
    setTouchStartX(null);
  };

  // WhatsApp Deep Link with pre-filled lead message
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    incrementLeadCount(vehicle.id);
    const message = encodeURIComponent(
      `Hi DriveX Motors, I am interested in the ${vehicle.title} (ID: #${vehicle.stockId}). Is it available for a test drive?`
    );
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  const handlePhoneClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    incrementLeadCount(vehicle.id);
    window.location.href = 'tel:+1234567890';
  };

  const handleCardClick = () => {
    if (onSelectVehicle) {
      onSelectVehicle(vehicle);
    }
  };

  return (
    <div
      className="card animate-fade-in"
      style={{
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        marginBottom: '1.25rem',
        border: '1px solid var(--border-subtle)'
      }}
      onClick={handleCardClick}
    >
      {/* 4:5 Aspect Ratio Swipeable Image Carousel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '4 / 3.8',
          backgroundColor: '#0F172A',
          overflow: 'hidden'
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={vehicle.images[currentImageIndex] || vehicle.images[0]}
          alt={vehicle.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
          loading="lazy"
        />

        {/* Top Status & Stock ID Badge */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            zIndex: 10
          }}
        >
          <span className={`badge badge-${vehicle.status.toLowerCase()}`}>
            {vehicle.status}
          </span>
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              color: '#FFFFFF',
              padding: '0.25rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              backdropFilter: 'blur(4px)'
            }}
          >
            #{vehicle.stockId}
          </span>
        </div>

        {/* Floating Heart / Offline Bookmark Toggle */}
        <button
          onClick={e => {
            e.stopPropagation();
            toggleSaveCar(vehicle.id);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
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
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            zIndex: 10,
            transition: 'transform 0.2s ease'
          }}
          title={isSaved ? 'Remove from Saved' : 'Save for Offline'}
        >
          <Heart
            size={19}
            color={isSaved ? '#EF4444' : '#64748B'}
            fill={isSaved ? '#EF4444' : 'none'}
          />
        </button>

        {/* Carousel Arrow Buttons (Desktop & Tap) */}
        {totalImages > 1 && (
          <>
            <button
              onClick={prevImage}
              style={{
                position: 'absolute',
                left: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                border: 'none',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextImage}
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                border: 'none',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Photo Indicator Badge (e.g. 1/4) & Dots */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '12px',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            color: '#FFFFFF',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.7rem',
            fontWeight: 700,
            backdropFilter: 'blur(4px)',
            zIndex: 10
          }}
        >
          {currentImageIndex + 1}/{totalImages}
        </div>
      </div>

      {/* Vehicle Info & Details */}
      <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Title & Brand */}
        <div>
          <h3
            style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.25,
              marginBottom: '0.25rem'
            }}
          >
            {vehicle.title}
          </h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {vehicle.exteriorColor} · {vehicle.accidentHistory}
          </span>
        </div>

        {/* Price & Monthly Calculation Badge */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
            <span style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              ${vehicle.price.toLocaleString()}
            </span>
          </div>

          <div
            style={{
              backgroundColor: 'var(--secondary-cyan-light)',
              color: 'var(--secondary-cyan)',
              padding: '0.25rem 0.6rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.78rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            <span>Est. ${vehicle.estimatedMonthly.toLocaleString()}/mo</span>
          </div>
        </div>

        <div style={{ fontSize: '0.72rem', color: 'var(--primary-cobalt)', fontWeight: 600, marginTop: '-0.25rem' }}>
          Tap card for full specs & high-res gallery →
        </div>

        {/* Micro-Spec Badges Grid (#F1F5F9 clean chips) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0.45rem',
            marginTop: '0.25rem'
          }}
        >
          <div className="chip-spec">
            <Calendar size={14} color="var(--primary-cobalt)" />
            <span>{vehicle.year} Model</span>
          </div>
          <div className="chip-spec">
            <Gauge size={14} color="var(--primary-cobalt)" />
            <span>{vehicle.mileage.toLocaleString()} mi</span>
          </div>
          <div className="chip-spec">
            <Settings2 size={14} color="var(--primary-cobalt)" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="chip-spec">
            <Fuel size={14} color="var(--primary-cobalt)" />
            <span>{vehicle.fuelType}</span>
          </div>
        </div>

        {/* Zero-Friction Lead Contact Buttons */}
        <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem' }}>
          <button
            onClick={handleWhatsAppClick}
            className="btn-primary"
            style={{
              flex: 1,
              padding: '0.7rem 0.9rem',
              fontSize: '0.85rem',
              fontWeight: 700,
              backgroundColor: 'var(--primary-cobalt)'
            }}
          >
            <MessageCircle size={17} />
            <span>WhatsApp Direct</span>
          </button>

          <button
            onClick={handlePhoneClick}
            className="btn-secondary"
            style={{
              padding: '0.7rem',
              width: '46px',
              flexShrink: 0,
              justifyContent: 'center'
            }}
            title="Call Dealership"
          >
            <Phone size={17} color="var(--text-primary)" />
          </button>
        </div>
      </div>
    </div>
  );
};
