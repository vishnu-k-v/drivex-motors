import React from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw, CheckCircle, X } from 'lucide-react';

export const ReloadPrompt: React.FC = () => {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ', r);
    },
    onRegisterError(error) {
      console.error('SW registration error', error);
    },
  });

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  if (!offlineReady && !needRefresh) return null;

  return (
    <div className="toast-prompt" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {offlineReady ? (
            <div style={{ color: 'var(--success)' }}>
              <CheckCircle size={24} />
            </div>
          ) : (
            <div style={{ color: 'var(--accent-primary)' }}>
              <RefreshCw size={24} className="animate-spin" />
            </div>
          )}
          <div>
            <h4 style={{ margin: 0, fontSize: '0.95rem' }}>
              {offlineReady ? 'Ready for offline use' : 'New version available'}
            </h4>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {offlineReady
                ? 'App content has been cached for offline access.'
                : 'Click reload to update to the latest version.'}
            </p>
          </div>
        </div>

        <button
          onClick={close}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        {needRefresh && (
          <button onClick={() => updateServiceWorker(true)} className="btn btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}>
            <RefreshCw size={14} /> Reload & Update
          </button>
        )}
        <button onClick={close} className="btn btn-secondary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}>
          Dismiss
        </button>
      </div>
    </div>
  );
};
