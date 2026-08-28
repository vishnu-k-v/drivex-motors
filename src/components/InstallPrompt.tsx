import React, { useState, useEffect } from 'react';
import { Download, Sparkles, X, Smartphone } from 'lucide-react';

export const InstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if already in standalone mode
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler as EventListener);

    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handler as EventListener);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert('To install this app on iOS/Safari, tap Share and select "Add to Home Screen". On Chrome, use the install icon in the address bar.');
      return;
    }

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <div className="badge badge-info" title="Running in standalone mode">
        <Smartphone size={13} />
        <span>Installed App</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleInstallClick}
        className="btn btn-primary"
        style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}
        title="Install app to your home screen or desktop"
      >
        <Download size={15} />
        <span>Install App</span>
      </button>

      {/* Slide-in toast install banner when prompt is available and not dismissed */}
      {deferredPrompt && !dismissed && (
        <div className="toast-prompt">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--accent-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff'
                }}
              >
                <Sparkles size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>Install Nexus PWA</h4>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Works 100% offline with zero latency</p>
              </div>
            </div>
            <button
              onClick={() => setDismissed(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '4px'
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
            <button onClick={handleInstallClick} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
              <Download size={16} /> Install Now
            </button>
            <button onClick={() => setDismissed(true)} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
              Later
            </button>
          </div>
        </div>
      )}
    </>
  );
};
