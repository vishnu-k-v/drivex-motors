import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { FilterState } from '../../types/vehicle';

interface AdvancedFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
  resultCount: number;
}

export const AdvancedFilterDrawer: React.FC<AdvancedFilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onReset,
  resultCount
}) => {
  if (!isOpen) return null;

  const fuelOptions = ['Petrol', 'Diesel', 'Hybrid', 'Electric'];
  const transmissionOptions = ['Automatic', 'Manual'];

  const toggleFuel = (fuel: string) => {
    const next = filters.fuelTypes.includes(fuel)
      ? filters.fuelTypes.filter(f => f !== fuel)
      : [...filters.fuelTypes, fuel];
    onFilterChange({ ...filters, fuelTypes: next });
  };

  const toggleTransmission = (trans: string) => {
    const next = filters.transmissions.includes(trans)
      ? filters.transmissions.filter(t => t !== trans)
      : [...filters.transmissions, trans];
    onFilterChange({ ...filters, transmissions: next });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end'
      }}
      onClick={onClose}
    >
      <div
        className="animate-fade-in"
        style={{
          backgroundColor: '#FFFFFF',
          width: '100%',
          maxWidth: '520px',
          maxHeight: '85vh',
          borderTopLeftRadius: 'var(--radius-xl)',
          borderTopRightRadius: 'var(--radius-xl)',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -10px 40px rgba(0,0,0,0.15)',
          overflowY: 'auto'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Advanced Filters</h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({resultCount} matches)</span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--bg-surface-subtle)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-secondary)'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Filter Sliders & Checkboxes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1 }}>
          {/* Max Price Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Max Price</span>
              <span style={{ fontWeight: 700, color: 'var(--primary-cobalt)' }}>
                ${filters.priceRange[1].toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={10000}
              max={200000}
              step={5000}
              value={filters.priceRange[1]}
              onChange={e =>
                onFilterChange({
                  ...filters,
                  priceRange: [filters.priceRange[0], Number(e.target.value)]
                })
              }
              style={{ width: '100%', accentColor: 'var(--primary-cobalt)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              <span>$10,000</span>
              <span>$200,000+</span>
            </div>
          </div>

          {/* Max Mileage Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Max Mileage</span>
              <span style={{ fontWeight: 700, color: 'var(--primary-cobalt)' }}>
                {filters.mileageRange[1].toLocaleString()} mi
              </span>
            </div>
            <input
              type="range"
              min={1000}
              max={100000}
              step={2000}
              value={filters.mileageRange[1]}
              onChange={e =>
                onFilterChange({
                  ...filters,
                  mileageRange: [filters.mileageRange[0], Number(e.target.value)]
                })
              }
              style={{ width: '100%', accentColor: 'var(--primary-cobalt)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              <span>0 mi</span>
              <span>100,000+ mi</span>
            </div>
          </div>

          {/* Min Year Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Min Year Model</span>
              <span style={{ fontWeight: 700, color: 'var(--primary-cobalt)' }}>{filters.yearRange[0]}</span>
            </div>
            <input
              type="range"
              min={2015}
              max={2026}
              step={1}
              value={filters.yearRange[0]}
              onChange={e =>
                onFilterChange({
                  ...filters,
                  yearRange: [Number(e.target.value), filters.yearRange[1]]
                })
              }
              style={{ width: '100%', accentColor: 'var(--primary-cobalt)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              <span>2015</span>
              <span>2026</span>
            </div>
          </div>

          {/* Fuel Types */}
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
              Fuel Type
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {fuelOptions.map(fuel => {
                const selected = filters.fuelTypes.includes(fuel);
                return (
                  <button
                    key={fuel}
                    type="button"
                    onClick={() => toggleFuel(fuel)}
                    style={{
                      padding: '0.4rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      border: selected ? '1px solid var(--primary-cobalt)' : '1px solid var(--border-subtle)',
                      backgroundColor: selected ? 'var(--primary-cobalt-light)' : 'var(--bg-surface-subtle)',
                      color: selected ? 'var(--primary-cobalt)' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                  >
                    {fuel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transmission */}
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
              Transmission
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {transmissionOptions.map(trans => {
                const selected = filters.transmissions.includes(trans);
                return (
                  <button
                    key={trans}
                    type="button"
                    onClick={() => toggleTransmission(trans)}
                    style={{
                      padding: '0.4rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      border: selected ? '1px solid var(--primary-cobalt)' : '1px solid var(--border-subtle)',
                      backgroundColor: selected ? 'var(--primary-cobalt-light)' : 'var(--bg-surface-subtle)',
                      color: selected ? 'var(--primary-cobalt)' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                  >
                    {trans}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actions Footer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <button
            onClick={onReset}
            className="btn-secondary"
            style={{ flex: 1, padding: '0.65rem' }}
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
          <button
            onClick={onClose}
            className="btn-primary"
            style={{ flex: 2, padding: '0.65rem' }}
          >
            <span>Show {resultCount} Vehicles</span>
          </button>
        </div>
      </div>
    </div>
  );
};
