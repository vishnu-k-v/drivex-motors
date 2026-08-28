import React, { useState } from 'react';
import { useVehicles } from '../context/VehicleContext';
import { Heart, Car } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VehicleCard } from '../components/marketplace/VehicleCard';
import { VehicleDetailModal } from '../components/marketplace/VehicleDetailModal';
import { Vehicle } from '../types/vehicle';

export const SavedVehiclesPage: React.FC = () => {
  const { vehicles, savedCarIds } = useVehicles();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const savedCars = vehicles.filter(v => savedCarIds.includes(v.id));

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'var(--primary-cobalt-light)',
            color: 'var(--primary-cobalt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Heart size={20} fill="currentColor" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Saved Vehicles</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            {savedCars.length} {savedCars.length === 1 ? 'vehicle' : 'vehicles'} available offline
          </p>
        </div>
      </div>

      {savedCars.length === 0 ? (
        <div className="card" style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
          <div
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'var(--bg-surface-subtle)',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}
          >
            <Car size={30} />
          </div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 700 }}>No saved cars yet</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '360px', margin: '0 auto 1.5rem auto' }}>
            Tap the heart icon on any vehicle card to save it here for instant offline comparison and quick contact.
          </p>
          <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>
            Browse Showroom
          </Link>
        </div>
      ) : (
        <div>
          {savedCars.map(car => (
            <VehicleCard
              key={car.id}
              vehicle={car}
              onSelectVehicle={setSelectedVehicle}
            />
          ))}
        </div>
      )}

      {/* Vehicle Detail Modal in Saved View */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />
    </div>
  );
};
