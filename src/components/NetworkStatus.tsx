import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

export const NetworkStatus: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 4000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowToast(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      <div className={`badge ${isOnline ? 'badge-success' : 'badge-danger'}`} title={isOnline ? 'Connected to internet' : 'Working offline'}>
        {isOnline ? (
          <>
            <Wifi size={13} />
            <span>Online</span>
          </>
        ) : (
          <>
            <WifiOff size={13} />
            <span>Offline Ready</span>
          </>
        )}
      </div>

      {showToast && !isOnline && (
        <div
          style={{
            position: 'fixed',
            top: '4.5rem',
            right: '1.5rem',
            zIndex: 100,
            background: 'rgba(239, 68, 68, 0.95)',
            backdropFilter: 'blur(8px)',
            color: '#ffffff',
            padding: '0.75rem 1.25rem',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(239, 68, 68, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontWeight: 500,
            fontSize: '0.9rem',
            animation: 'fadeIn 0.2s ease'
          }}
        >
          <WifiOff size={18} />
          <div>
            <strong>You are offline</strong>
            <p style={{ fontSize: '0.8rem', opacity: 0.9, margin: 0 }}>All your changes are saved locally.</p>
          </div>
        </div>
      )}
    </>
  );
};
