import React, { useState } from 'react';
import { MapPin, Bell, ChevronDown } from 'lucide-react';

interface BuyerHeaderProps {
  currentLocation: string;
  onLocationChange: (city: string) => void;
}

export const BuyerHeader: React.FC<BuyerHeaderProps> = ({
  currentLocation,
  onLocationChange
}) => {
  const [showLocationMenu, setShowLocationMenu] = useState(false);
  const [notifActive, setNotifActive] = useState(false);

  const locations = [
    'San Francisco, CA',
    'Los Angeles, CA',
    'Austin, TX',
    'Miami, FL',
    'New York, NY',
    'All Dealerships'
  ];

  return (
    <div style={{ marginBottom: '1rem' }}>
      {/* Location Dropdown & Notification Bell */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowLocationMenu(!showLocationMenu)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '0.2rem 0'
            }}
          >
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: 'var(--primary-cobalt-light)',
                color: 'var(--primary-cobalt)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <MapPin size={13} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', lineHeight: 1, textTransform: 'uppercase', fontWeight: 600 }}>
                Showroom Location
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                <span>{currentLocation}</span>
                <ChevronDown size={14} color="var(--text-secondary)" />
              </div>
            </div>
          </button>

          {/* Location Selector Menu */}
          {showLocationMenu && (
            <div
              className="card animate-fade-in"
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                marginTop: '0.5rem',
                width: '200px',
                zIndex: 50,
                padding: '0.4rem',
                boxShadow: 'var(--shadow-lg)',
                borderRadius: 'var(--radius-md)'
              }}
            >
              {locations.map(loc => (
                <button
                  key={loc}
                  onClick={() => {
                    onLocationChange(loc);
                    setShowLocationMenu(false);
                  }}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.825rem',
                    fontWeight: loc === currentLocation ? 700 : 500,
                    color: loc === currentLocation ? 'var(--primary-cobalt)' : 'var(--text-primary)',
                    backgroundColor: loc === currentLocation ? 'var(--primary-cobalt-light)' : 'transparent',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search / Price Drop Notification Alert Button */}
        <button
          onClick={() => setNotifActive(!notifActive)}
          className="btn-icon"
          style={{
            width: '36px',
            height: '36px',
            position: 'relative',
            backgroundColor: notifActive ? 'var(--primary-cobalt-light)' : 'var(--bg-surface)'
          }}
          title="Price drop & new stock alerts"
        >
          <Bell size={17} color={notifActive ? 'var(--primary-cobalt)' : 'var(--text-secondary)'} />
          {notifActive && (
            <span
              style={{
                position: 'absolute',
                top: '6px',
                right: '7px',
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#16A34A'
              }}
            />
          )}
        </button>
      </div>
    </div>
  );
};
