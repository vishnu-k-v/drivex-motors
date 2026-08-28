import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { VehicleProvider } from './context/VehicleContext';
import { MainLayout } from './components/layout/MainLayout';
import { MarketplaceHomePage } from './pages/MarketplaceHomePage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { SavedVehiclesPage } from './pages/SavedVehiclesPage';
import { DealershipInfoPage } from './pages/DealershipInfoPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export const App: React.FC = () => {
  return (
    <VehicleProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<MarketplaceHomePage />} />
          <Route path="/vehicle/:id" element={<VehicleDetailPage />} />
          <Route path="/saved" element={<SavedVehiclesPage />} />
          <Route path="/dealership" element={<DealershipInfoPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </VehicleProvider>
  );
};

export default App;
