import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Car, 
  PlusCircle, 
  MessageSquare, 
  Settings, 
  ArrowLeft 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminDashboardView } from '../components/admin/AdminDashboardView';
import { AdminInventoryView } from '../components/admin/AdminInventoryView';
import { AddVehicleWizard } from '../components/admin/AddVehicleWizard';

type AdminTab = 'dashboard' | 'inventory' | 'add_car' | 'leads' | 'settings';

export const AdminDashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* 2.1 Admin Header & Tab Navigation Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              textDecoration: 'none'
            }}
            title="Back to Public Showroom"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Admin Management Panel</h1>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>DriveX Motors Dealership Operations</span>
          </div>
        </div>
      </div>

      {/* Admin Horizontal Scrollable Tabs */}
      <div
        className="hide-scrollbar"
        style={{
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto',
          paddingBottom: '0.5rem',
          marginBottom: '1.25rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <button
          onClick={() => setActiveTab('dashboard')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.5rem 0.9rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            backgroundColor: activeTab === 'dashboard' ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
            color: activeTab === 'dashboard' ? '#FFFFFF' : 'var(--text-secondary)',
            boxShadow: activeTab === 'dashboard' ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)'
          }}
        >
          <LayoutDashboard size={15} />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.5rem 0.9rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            backgroundColor: activeTab === 'inventory' ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
            color: activeTab === 'inventory' ? '#FFFFFF' : 'var(--text-secondary)',
            boxShadow: activeTab === 'inventory' ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)'
          }}
        >
          <Car size={15} />
          <span>Vehicle Inventory</span>
        </button>

        <button
          onClick={() => setActiveTab('add_car')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.5rem 0.9rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            backgroundColor: activeTab === 'add_car' ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
            color: activeTab === 'add_car' ? '#FFFFFF' : 'var(--text-secondary)',
            boxShadow: activeTab === 'add_car' ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)'
          }}
        >
          <PlusCircle size={15} />
          <span>Add New Car</span>
        </button>

        <button
          onClick={() => setActiveTab('leads')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.5rem 0.9rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            backgroundColor: activeTab === 'leads' ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
            color: activeTab === 'leads' ? '#FFFFFF' : 'var(--text-secondary)',
            boxShadow: activeTab === 'leads' ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)'
          }}
        >
          <MessageSquare size={15} />
          <span>Leads & Inquiries</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.5rem 0.9rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            backgroundColor: activeTab === 'settings' ? 'var(--primary-cobalt)' : 'var(--bg-surface)',
            color: activeTab === 'settings' ? '#FFFFFF' : 'var(--text-secondary)',
            boxShadow: activeTab === 'settings' ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)'
          }}
        >
          <Settings size={15} />
          <span>Settings</span>
        </button>
      </div>

      {/* Tab View Routing */}
      {activeTab === 'dashboard' && (
        <AdminDashboardView onNavigateTab={tab => setActiveTab(tab)} />
      )}

      {activeTab === 'inventory' && (
        <AdminInventoryView />
      )}

      {activeTab === 'add_car' && (
        <AddVehicleWizard
          onSuccess={() => setActiveTab('inventory')}
          onCancel={() => setActiveTab('dashboard')}
        />
      )}

      {activeTab === 'leads' && (
        <div className="card animate-fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
          <MessageSquare size={36} color="var(--secondary-cyan)" style={{ margin: '0 auto 0.75rem auto' }} />
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.35rem' }}>Leads & Inquiry Telemetry</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            WhatsApp direct lead logs and phone call click timestamps across active inventory.
          </p>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="card animate-fade-in" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1rem' }}>Dealership Configuration</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span>Dealership WhatsApp Number:</span>
              <strong>+1 (234) 567-890</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span>Direct Sales Phone:</span>
              <strong>+1 (234) 567-890</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
              <span>PWA Offline Cache:</span>
              <strong style={{ color: '#16A34A' }}>Enabled (Service Worker active)</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
