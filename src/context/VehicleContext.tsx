import React, { createContext, useContext, useState, useEffect } from 'react';
import { Vehicle } from '../types/vehicle';
import { INITIAL_VEHICLES } from '../data/mockVehicles';

interface VehicleContextType {
  vehicles: Vehicle[];
  savedCarIds: string[];
  toggleSaveCar: (id: string) => void;
  isCarSaved: (id: string) => boolean;
  addVehicle: (vehicle: Omit<Vehicle, 'id' | 'views' | 'leads' | 'createdAt'>) => void;
  updateVehicle: (id: string, updated: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
  incrementLeadCount: (id: string) => void;
}

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

export const VehicleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const local = localStorage.getItem('drivex_vehicles');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error('Failed to parse vehicles from localStorage', e);
      }
    }
    return INITIAL_VEHICLES;
  });

  const [savedCarIds, setSavedCarIds] = useState<string[]>(() => {
    const local = localStorage.getItem('drivex_saved_cars');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error('Failed to parse saved cars from localStorage', e);
      }
    }
    return [];
  });

  // Sync vehicles to localStorage
  useEffect(() => {
    localStorage.setItem('drivex_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  // Sync saved cars to localStorage
  useEffect(() => {
    localStorage.setItem('drivex_saved_cars', JSON.stringify(savedCarIds));
  }, [savedCarIds]);

  const toggleSaveCar = (id: string) => {
    setSavedCarIds(prev =>
      prev.includes(id) ? prev.filter(carId => carId !== id) : [...prev, id]
    );
  };

  const isCarSaved = (id: string) => savedCarIds.includes(id);

  const addVehicle = (newVehicle: Omit<Vehicle, 'id' | 'views' | 'leads' | 'createdAt'>) => {
    const id = `dx-${Math.floor(1000 + Math.random() * 9000)}`;
    const created: Vehicle = {
      ...newVehicle,
      id,
      views: 0,
      leads: 0,
      createdAt: new Date().toISOString()
    };
    setVehicles(prev => [created, ...prev]);
  };

  const updateVehicle = (id: string, updated: Partial<Vehicle>) => {
    setVehicles(prev =>
      prev.map(v => (v.id === id ? { ...v, ...updated } : v))
    );
  };

  const deleteVehicle = (id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  const incrementLeadCount = (id: string) => {
    setVehicles(prev =>
      prev.map(v => (v.id === id ? { ...v, leads: v.leads + 1 } : v))
    );
  };

  return (
    <VehicleContext.Provider
      value={{
        vehicles,
        savedCarIds,
        toggleSaveCar,
        isCarSaved,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        incrementLeadCount
      }}
    >
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicles = () => {
  const context = useContext(VehicleContext);
  if (!context) {
    throw new Error('useVehicles must be used within a VehicleProvider');
  }
  return context;
};
