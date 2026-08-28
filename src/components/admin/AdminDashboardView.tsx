import React from 'react';
import { 
  Car, 
  Clock, 
  CheckCircle2, 
  MessageCircle, 
  TrendingUp, 
  Eye, 
  Plus, 
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';
import { Vehicle } from '../../types/vehicle';

interface AdminDashboardViewProps {
  onNavigateTab: (tab: 'inventory' | 'add_car') => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ onNavigateTab }) => {
  const { vehicles } = useVehicles();

  const totalActive = vehicles.filter((v: Vehicle) => v.status === 'Available').length;
  const totalReserved = vehicles.filter((v: Vehicle) => v.status === 'Reserved').length;
  const totalSold = vehicles.filter((v: Vehicle) => v.status === 'Sold').length;
  const totalLeads = vehicles.reduce((sum: number, v: Vehicle) => sum + (v.leads || 0), 0);
  const totalViews = vehicles.reduce((sum: number, v: Vehicle) => sum + (v.views || 0), 0);

  // Top viewed / engaged vehicles
  const topVehicles = [...vehicles].sort((a: Vehicle, b: Vehicle) => (b.leads || 0) - (a.leads || 0)).slice(0, 3);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Top Banner with Quick Action */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem 1.5rem',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#60A5FA', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            <Zap size={13} />
            <span>Showroom Operations & Telemetry</span>
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2 }}>
            Dealership Performance
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem' }}>
            Real-time second-hand vehicle listings, customer lead funnel and conversion analytics.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('add_car')}
          className="btn-primary"
          style={{ padding: '0.65rem 1rem', fontSize: '0.85rem' }}
        >
          <Plus size={16} />
          <span>Add New Vehicle</span>
        </button>
      </div>

      {/* 2.1 Key Metrics Row (4 Summary Cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
        {/* Metric 1: Total Listed Active */}
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Listed Vehicles</span>
            <div style={{ padding: '0.45rem', borderRadius: '8px', background: 'var(--status-available-bg)', color: 'var(--status-available-text)' }}>
              <Car size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)' }}>{totalActive} Active</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Ready for immediate buyer test drives</span>
        </div>

        {/* Metric 2: Pending Approvals / Reserved */}
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Pending Approvals</span>
            <div style={{ padding: '0.45rem', borderRadius: '8px', background: 'var(--status-reserved-bg)', color: 'var(--status-reserved-text)' }}>
              <Clock size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)' }}>{totalReserved} Pending</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Deposit held or under review</span>
        </div>

        {/* Metric 3: Sold Vehicles */}
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Sold Vehicles</span>
            <div style={{ padding: '0.45rem', borderRadius: '8px', background: '#F1F5F9', color: '#64748B' }}>
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)' }}>{totalSold} Sold</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Closed deals this billing cycle</span>
        </div>

        {/* Metric 4: Total WhatsApp Leads */}
        <div className="card" style={{ padding: '1.1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>WhatsApp Leads Tapped</span>
            <div style={{ padding: '0.45rem', borderRadius: '8px', background: 'var(--primary-cobalt-light)', color: 'var(--primary-cobalt)' }}>
              <MessageCircle size={16} />
            </div>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--primary-cobalt)' }}>{totalLeads} Leads</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Across {totalViews} total vehicle views</span>
        </div>
      </div>

      {/* Conversion Insight & High Traffic Vehicles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {/* Top Lead Generating Cars */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <TrendingUp size={16} color="var(--primary-cobalt)" />
              <span>Highest Converting Inventory</span>
            </h3>
            <button
              onClick={() => onNavigateTab('inventory')}
              style={{ background: 'transparent', border: 'none', color: 'var(--primary-cobalt)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
            >
              <span>View All</span>
              <ArrowUpRight size={13} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {topVehicles.map((v: Vehicle) => (
              <div
                key={v.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.6rem',
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <img
                  src={v.images[0]}
                  alt={v.title}
                  style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {v.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    ${v.price.toLocaleString()} · #{v.stockId}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary-cobalt)' }}>
                    {v.leads || 0} leads
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem', justifyContent: 'flex-end' }}>
                    <Eye size={11} /> {v.views || 0}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Showroom Status Summary */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldCheck size={16} color="#16A34A" />
            <span>Inspection & Compliance</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.825rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Certified Checklist:</span>
              <span style={{ fontWeight: 700, color: '#16A34A' }}>100% Passed</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Offline Sync Queue:</span>
              <span style={{ fontWeight: 700, color: 'var(--primary-cobalt)' }}>IndexedDB Active</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
              <span style={{ color: 'var(--text-secondary)' }}>WhatsApp Lead Automation:</span>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Direct API Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
