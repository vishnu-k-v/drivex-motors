import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Trash2, 
  CheckCircle, 
  Clock, 
  ExternalLink, 
  SlidersHorizontal,
  ChevronUp,
  ChevronDown,
  Eye,
  MessageCircle,
  Car
} from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';
import { Vehicle } from '../../types/vehicle';

export const AdminInventoryView: React.FC = () => {
  const { vehicles, updateVehicle, deleteVehicle } = useVehicles();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Available' | 'Reserved' | 'Sold'>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sortField, setSortField] = useState<'price' | 'year' | 'leads' | 'views'>('price');
  const [sortAsc, setSortAsc] = useState(false);

  // Filter and Sort in client-side memory
  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter(v => {
        if (statusFilter !== 'All' && v.status !== statusFilter) return false;
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const match =
            v.title.toLowerCase().includes(q) ||
            v.stockId.toLowerCase().includes(q) ||
            v.make.toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const valA = a[sortField] || 0;
        const valB = b[sortField] || 0;
        return sortAsc ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
      });
  }, [vehicles, statusFilter, searchTerm, sortField, sortAsc]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(filteredVehicles.map(v => v.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleBatchStatus = (status: 'Available' | 'Reserved' | 'Sold') => {
    selectedIds.forEach(id => updateVehicle(id, { status }));
    setSelectedIds([]);
  };

  const handleBatchDelete = () => {
    if (confirm(`Delete ${selectedIds.length} selected vehicle(s)?`)) {
      selectedIds.forEach(id => deleteVehicle(id));
      setSelectedIds([]);
    }
  };

  const toggleSort = (field: 'price' | 'year' | 'leads' | 'views') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Controls & Search Row */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        {/* Search */}
        <div
          style={{
            flex: 1,
            minWidth: '200px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.5rem 0.75rem'
          }}
        >
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search stock by name, make, ID..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: '0.825rem', fontFamily: 'inherit' }}
          />
        </div>

        {/* Status Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.3rem', backgroundColor: 'var(--bg-surface-subtle)', padding: '0.2rem', borderRadius: 'var(--radius-md)' }}>
          {(['All', 'Available', 'Reserved', 'Sold'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              style={{
                padding: '0.35rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: statusFilter === tab ? 'var(--bg-surface)' : 'transparent',
                color: statusFilter === tab ? 'var(--primary-cobalt)' : 'var(--text-secondary)',
                boxShadow: statusFilter === tab ? 'var(--shadow-sm)' : 'none'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Batch Action Bar */}
      {selectedIds.length > 0 && (
        <div
          className="animate-fade-in"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.6rem 1rem',
            backgroundColor: 'var(--primary-cobalt-light)',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.825rem'
          }}
        >
          <span style={{ fontWeight: 700, color: 'var(--primary-cobalt)' }}>
            {selectedIds.length} vehicle(s) selected
          </span>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              onClick={() => handleBatchStatus('Available')}
              className="btn-secondary"
              style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
            >
              Mark Available
            </button>
            <button
              onClick={() => handleBatchStatus('Sold')}
              className="btn-secondary"
              style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
            >
              Mark Sold
            </button>
            <button
              onClick={handleBatchDelete}
              style={{
                padding: '0.3rem 0.6rem',
                fontSize: '0.75rem',
                backgroundColor: '#FEE2E2',
                color: '#DC2626',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}
            >
              <Trash2 size={13} />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}

      {/* Inventory Table Container */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.825rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-surface-subtle)', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem', width: '36px' }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filteredVehicles.length && filteredVehicles.length > 0}
                    onChange={e => handleSelectAll(e.target.checked)}
                    style={{ cursor: 'pointer' }}
                  />
                </th>
                <th style={{ padding: '0.75rem' }}>Vehicle</th>
                <th
                  style={{ padding: '0.75rem', cursor: 'pointer' }}
                  onClick={() => toggleSort('price')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <span>Price</span>
                    {sortField === 'price' && (sortAsc ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                  </div>
                </th>
                <th style={{ padding: '0.75rem' }}>Year / Specs</th>
                <th style={{ padding: '0.75rem' }}>Status</th>
                <th
                  style={{ padding: '0.75rem', cursor: 'pointer' }}
                  onClick={() => toggleSort('leads')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <span>Leads / Views</span>
                    {sortField === 'leads' && (sortAsc ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                  </div>
                </th>
                <th style={{ padding: '0.75rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No matching vehicles found in inventory.
                  </td>
                </tr>
              ) : (
                filteredVehicles.map(vehicle => {
                  const isChecked = selectedIds.includes(vehicle.id);
                  return (
                    <tr
                      key={vehicle.id}
                      style={{
                        borderBottom: '1px solid var(--border-subtle)',
                        backgroundColor: isChecked ? 'var(--primary-cobalt-light)' : 'transparent'
                      }}
                    >
                      {/* Checkbox */}
                      <td style={{ padding: '0.75rem' }}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleSelect(vehicle.id)}
                          style={{ cursor: 'pointer' }}
                        />
                      </td>

                      {/* Thumbnail & Title */}
                      <td style={{ padding: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <img
                            src={vehicle.images[0]}
                            alt={vehicle.title}
                            style={{ width: '44px', height: '36px', objectFit: 'cover', borderRadius: '4px' }}
                          />
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{vehicle.title}</div>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>#{vehicle.stockId}</span>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td style={{ padding: '0.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        ${vehicle.price.toLocaleString()}
                      </td>

                      {/* Year & Spec */}
                      <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                        <div>{vehicle.year} · {vehicle.transmission}</div>
                        <span style={{ fontSize: '0.7rem' }}>{vehicle.mileage.toLocaleString()} mi · {vehicle.fuelType}</span>
                      </td>

                      {/* Status Dropdown */}
                      <td style={{ padding: '0.75rem' }}>
                        <select
                          value={vehicle.status}
                          onChange={e => updateVehicle(vehicle.id, { status: e.target.value as any })}
                          style={{
                            padding: '0.25rem 0.5rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            border: 'none',
                            cursor: 'pointer',
                            backgroundColor:
                              vehicle.status === 'Available'
                                ? 'var(--status-available-bg)'
                                : vehicle.status === 'Reserved'
                                ? 'var(--status-reserved-bg)'
                                : '#F1F5F9',
                            color:
                              vehicle.status === 'Available'
                                ? 'var(--status-available-text)'
                                : vehicle.status === 'Reserved'
                                ? 'var(--status-reserved-text)'
                                : '#64748B'
                          }}
                        >
                          <option value="Available">Available</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </td>

                      {/* Views / Leads */}
                      <td style={{ padding: '0.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem' }}>
                          <span style={{ color: 'var(--primary-cobalt)', fontWeight: 700 }}>
                            {vehicle.leads || 0} leads
                          </span>
                          <span style={{ color: 'var(--text-muted)' }}>
                            ({vehicle.views || 0} views)
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${vehicle.title}"?`)) {
                              deleteVehicle(vehicle.id);
                            }
                          }}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#EF4444',
                            cursor: 'pointer',
                            padding: '0.3rem'
                          }}
                          title="Delete Car"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
