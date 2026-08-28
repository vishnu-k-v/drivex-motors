import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Car, Heart, Share2, Compass, Building2, Lock } from 'lucide-react';
import { ReloadPrompt } from '../ReloadPrompt';
import { InstallPrompt } from '../InstallPrompt';
import { NetworkStatus } from '../NetworkStatus';
import { useVehicles } from '../../context/VehicleContext';

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const { savedCarIds } = useVehicles();
  const isAdmin = location.pathname.startsWith('/admin');

  const handleShareApp = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DriveX Motors — Second-Hand Car Marketplace',
          text: 'Browse certified premium pre-owned cars at DriveX Motors.',
          url: window.location.origin
        });
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.origin);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className={`mobile-app-wrapper ${isAdmin ? 'admin-expanded' : ''}`}>
      {/* Service Worker Auto-Update & Offline Ready prompt */}
      <ReloadPrompt />

      {/* App Native Header */}
      <header className="drivex-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Brand Logo & Name */}
          <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #2563EB 0%, #0284C7 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                boxShadow: '0 4px 10px rgba(37, 99, 235, 0.25)'
              }}
            >
              <Car size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', lineHeight: 1.1 }}>
                <span className="font-display" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Drive<span style={{ color: 'var(--primary-cobalt)' }}>X</span>
                </span>
                <span style={{ fontSize: '1.15rem', fontWeight: 400, color: 'var(--text-secondary)' }}>Motors</span>
              </div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 700 }}>
                {isAdmin ? 'Staff Control Center' : 'Certified Pre-Owned'}
              </span>
            </div>
          </NavLink>

          {/* Action Utilities */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            {isAdmin ? (
              <NavLink
                to="/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  padding: '0.35rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--primary-cobalt-light)',
                  color: 'var(--primary-cobalt)',
                  textDecoration: 'none'
                }}
              >
                <Compass size={13} />
                <span>Buyer View</span>
              </NavLink>
            ) : (
              <button
                onClick={handleShareApp}
                className="btn-icon"
                title="Share App"
                style={{ width: '34px', height: '34px' }}
              >
                <Share2 size={15} />
              </button>
            )}
            <NetworkStatus />
            <InstallPrompt />
          </div>
        </div>
      </header>

      {/* Screen Body */}
      <main style={{ flex: 1, padding: '1rem', paddingBottom: isAdmin ? '1rem' : '80px', width: '100%' }}>
        <Outlet />
      </main>

      {/* Public Mobile Bottom Tab Navigation (Only visible for public buyer view) */}
      {!isAdmin && (
        <nav className="bottom-tab-bar">
          <NavLink
            to="/"
            className={({ isActive }) => `bottom-tab-item ${isActive ? 'active' : ''}`}
          >
            <Compass size={20} />
            <span>Showroom</span>
          </NavLink>

          <NavLink
            to="/saved"
            className={({ isActive }) => `bottom-tab-item ${isActive ? 'active' : ''}`}
            style={{ position: 'relative' }}
          >
            <Heart size={20} />
            <span>Saved</span>
            {savedCarIds.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '18px',
                  backgroundColor: 'var(--primary-cobalt)',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {savedCarIds.length}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/dealership"
            className={({ isActive }) => `bottom-tab-item ${isActive ? 'active' : ''}`}
          >
            <Building2 size={20} />
            <span>Dealership</span>
          </NavLink>
        </nav>
      )}
    </div>
  );
};
