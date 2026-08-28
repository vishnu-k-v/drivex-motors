import React, { useState, useMemo } from 'react';
import { useVehicles } from '../context/VehicleContext';
import { BuyerHeader } from '../components/marketplace/BuyerHeader';
import { SearchBar } from '../components/marketplace/SearchBar';
import { FilterPills } from '../components/marketplace/FilterPills';
import { AdvancedFilterDrawer } from '../components/marketplace/AdvancedFilterDrawer';
import { VehicleCard } from '../components/marketplace/VehicleCard';
import { VehicleDetailModal } from '../components/marketplace/VehicleDetailModal';
import { FilterCategory, FilterState, Vehicle } from '../types/vehicle';
import { Sparkles } from 'lucide-react';

const INITIAL_FILTER_STATE: FilterState = {
  keyword: '',
  category: 'All',
  priceRange: [0, 200000],
  mileageRange: [0, 100000],
  yearRange: [2015, 2026],
  fuelTypes: [],
  transmissions: [],
  sortBy: 'featured'
};

export const MarketplaceHomePage: React.FC = () => {
  const { vehicles } = useVehicles();
  const [location, setLocation] = useState('San Francisco, CA');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTER_STATE);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Category quick filter handler
  const handleCategorySelect = (category: FilterCategory) => {
    setFilters(prev => ({ ...prev, category }));
  };

  // Keyword search handler
  const handleKeywordChange = (keyword: string) => {
    setFilters(prev => ({ ...prev, keyword }));
  };

  // Calculate active filter count badge
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.priceRange[1] < 200000) count++;
    if (filters.mileageRange[1] < 100000) count++;
    if (filters.yearRange[0] > 2015) count++;
    if (filters.fuelTypes.length > 0) count += filters.fuelTypes.length;
    if (filters.transmissions.length > 0) count += filters.transmissions.length;
    return count;
  }, [filters]);

  // Filtered vehicles computation
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(vehicle => {
      // 1. Keyword search
      if (filters.keyword.trim()) {
        const q = filters.keyword.toLowerCase();
        const match =
          vehicle.title.toLowerCase().includes(q) ||
          vehicle.make.toLowerCase().includes(q) ||
          vehicle.model.toLowerCase().includes(q) ||
          vehicle.stockId.toLowerCase().includes(q) ||
          vehicle.bodyStyle.toLowerCase().includes(q);
        if (!match) return false;
      }

      // 2. Category Quick Pills
      if (filters.category !== 'All') {
        if (filters.category === 'SUVs' && vehicle.bodyStyle !== 'SUV') return false;
        if (filters.category === 'Under $20k' && vehicle.price >= 20000) return false;
        if (filters.category === 'Electric/Hybrid' && !['Electric', 'Hybrid'].includes(vehicle.fuelType)) return false;
        if (filters.category === 'Sedans' && vehicle.bodyStyle !== 'Sedan') return false;
        if (filters.category === 'Sports' && !['Sports', 'Coupe'].includes(vehicle.bodyStyle)) return false;
      }

      // 3. Advanced Sliders
      if (vehicle.price > filters.priceRange[1]) return false;
      if (vehicle.mileage > filters.mileageRange[1]) return false;
      if (vehicle.year < filters.yearRange[0]) return false;

      // 4. Fuel Types
      if (filters.fuelTypes.length > 0 && !filters.fuelTypes.includes(vehicle.fuelType)) {
        return false;
      }

      // 5. Transmissions
      if (filters.transmissions.length > 0 && !filters.transmissions.includes(vehicle.transmission)) {
        return false;
      }

      return true;
    });
  }, [vehicles, filters]);

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTER_STATE);
    setIsFilterDrawerOpen(false);
  };

  return (
    <div className="animate-fade-in">
      {/* 1.1 Header Component with Location & Alert Bell */}
      <BuyerHeader
        currentLocation={location}
        onLocationChange={setLocation}
      />

      {/* 1.1 Instant Search Field & Advanced Filter Button */}
      <SearchBar
        keyword={filters.keyword}
        onKeywordChange={handleKeywordChange}
        onOpenFilterDrawer={() => setIsFilterDrawerOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* 1.1 Horizontally Scrollable Category Filter Pills */}
      <FilterPills
        selectedCategory={filters.category}
        onSelectCategory={handleCategorySelect}
      />

      {/* Results Header Meta Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', padding: '0 0.25rem' }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          {filteredVehicles.length} {filteredVehicles.length === 1 ? 'Vehicle Available' : 'Vehicles Available'}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <Sparkles size={13} color="var(--primary-cobalt)" />
          <span>Verified Certified Stock</span>
        </div>
      </div>

      {/* 1.2 Vehicle Card Feed List */}
      {filteredVehicles.length === 0 ? (
        <div className="card" style={{ padding: '2.5rem 1rem', textAlign: 'center', margin: '1rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.4rem' }}>No matching vehicles found</p>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Try expanding your price range or clearing selected filter pills.
          </p>
          <button onClick={handleResetFilters} className="btn-secondary" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
            Clear All Filters
          </button>
        </div>
      ) : (
        <div>
          {filteredVehicles.map(vehicle => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelectVehicle={setSelectedVehicle}
            />
          ))}
        </div>
      )}

      {/* 1.1 Advanced Filter Drawer / Modal */}
      <AdvancedFilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onFilterChange={setFilters}
        onReset={handleResetFilters}
        resultCount={filteredVehicles.length}
      />

      {/* 1.3 Detailed Vehicle Page (Full-screen Sheet/Modal) */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />
    </div>
  );
};
