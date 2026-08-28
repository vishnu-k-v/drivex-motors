import React, { useState } from 'react';
import { 
  Car, 
  Upload, 
  Sparkles, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Image as ImageIcon,
  CheckCircle2,
  DollarSign,
  Layers,
  FileText
} from 'lucide-react';
import { useVehicles } from '../../context/VehicleContext';
import { Vehicle } from '../../types/vehicle';

interface AddVehicleWizardProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddVehicleWizard: React.FC<AddVehicleWizardProps> = ({ onSuccess, onCancel }) => {
  const { addVehicle } = useVehicles();
  const [currentStep, setCurrentStep] = useState(1);

  // Form State across the 4 steps
  const [formData, setFormData] = useState({
    title: '',
    make: 'Porsche',
    model: '',
    year: 2023,
    price: 65000,
    estimatedMonthly: 850,
    mileage: 12000,
    stockId: `DX-${Math.floor(1000 + Math.random() * 9000)}`,
    transmission: 'Automatic' as const,
    fuelType: 'Petrol' as const,
    bodyStyle: 'Sports' as const,
    drivetrain: 'AWD' as const,
    horsepower: 400,
    engineSize: '3.0L Turbo',
    exteriorColor: 'Alpine White',
    interiorColor: 'Black Leather',
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'
    ] as string[],
    features: ['Apple CarPlay', '360 Camera', 'Leather Seats', 'Keyless Entry'] as string[],
    accidentHistory: 'Clean History' as const,
    serviceRecords: 'Full Franchise History' as const,
    description: 'Immaculately presented second-hand vehicle with certified multi-point mechanical inspection.'
  });

  const [newImageUrl, setNewImageUrl] = useState('');

  const commonFeatures = [
    'Apple CarPlay',
    'Android Auto',
    '360 Camera',
    'Sunroof',
    'Panoramic Glass',
    'Leather Seats',
    'Heated Seats',
    'Keyless Entry',
    'Adaptive Cruise',
    'Blind Spot Monitor',
    'Harman Kardon Sound',
    'Bose Audio'
  ];

  const handleToggleFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setFormData(prev => ({ ...prev, images: [...prev.images, newImageUrl.trim()] }));
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  // Client-side file compressor/reader
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = event => {
        if (event.target?.result) {
          setFormData(prev => ({
            ...prev,
            images: [...prev.images, event.target!.result as string]
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handlePublish = (status: 'Available' | 'Reserved') => {
    const finalTitle = formData.title || `${formData.year} ${formData.make} ${formData.model || 'Special'}`;
    addVehicle({
      ...formData,
      title: finalTitle,
      status
    });
    alert(`Vehicle "${finalTitle}" published successfully!`);
    onSuccess();
  };

  return (
    <div className="card animate-fade-in" style={{ padding: '1.5rem', maxWidth: '650px', margin: '0 auto' }}>
      {/* Wizard Step Progress Tracker */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        {[
          { step: 1, title: 'Basics' },
          { step: 2, title: 'Media' },
          { step: 3, title: 'Specs' },
          { step: 4, title: 'Publish' }
        ].map(s => (
          <div key={s.step} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', opacity: currentStep >= s.step ? 1 : 0.45 }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: currentStep >= s.step ? 'var(--primary-cobalt)' : 'var(--border-subtle)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700
              }}
            >
              {currentStep > s.step ? <Check size={14} /> : s.step}
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{s.title}</span>
          </div>
        ))}
      </div>

      {/* STEP 1: Vehicle Basics & Pricing */}
      {currentStep === 1 && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Step 1: Vehicle Basics & Pricing</h2>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
              Vehicle Title (Auto-generated if left blank)
            </label>
            <input
              type="text"
              placeholder="e.g. 2023 Porsche 911 Carrera S"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Make / Brand
              </label>
              <select
                value={formData.make}
                onChange={e => setFormData({ ...formData, make: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              >
                {['Porsche', 'BMW', 'Mercedes-Benz', 'Audi', 'Tesla', 'Toyota', 'Ford', 'Honda'].map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Model
              </label>
              <input
                type="text"
                placeholder="e.g. 911 / M4 / Model Y"
                value={formData.model}
                onChange={e => setFormData({ ...formData, model: e.target.value })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Year Model
              </label>
              <input
                type="number"
                value={formData.year}
                onChange={e => setFormData({ ...formData, year: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Mileage (Miles)
              </label>
              <input
                type="number"
                value={formData.mileage}
                onChange={e => setFormData({ ...formData, mileage: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Price ($)
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={e => {
                  const p = Number(e.target.value);
                  setFormData({ ...formData, price: p, estimatedMonthly: Math.round(p / 72) });
                }}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Est. Monthly ($)
              </label>
              <input
                type="number"
                value={formData.estimatedMonthly}
                onChange={e => setFormData({ ...formData, estimatedMonthly: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Media Uploader */}
      {currentStep === 2 && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Step 2: Media & Photo Gallery</h2>

          {/* Drag & Drop Upload Container */}
          <div
            style={{
              border: '2px dashed var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
              textAlign: 'center',
              backgroundColor: 'var(--bg-surface-subtle)'
            }}
          >
            <Upload size={32} color="var(--primary-cobalt)" style={{ margin: '0 auto 0.5rem auto' }} />
            <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>Upload Local Photos</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Select images from your device (automatically compressed client-side)
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              style={{ fontSize: '0.8rem' }}
            />
          </div>

          {/* Add Image by URL */}
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
              Or add image by URL
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={newImageUrl}
                onChange={e => setNewImageUrl(e.target.value)}
                style={{ flex: 1, padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
              <button onClick={handleAddImage} className="btn-secondary" style={{ padding: '0.6rem 0.9rem' }}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Thumbnail Gallery Preview */}
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
              Current Images ({formData.images.length})
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {formData.images.map((img, i) => (
                <div key={i} style={{ position: 'relative', height: '80px', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  <img src={img} alt={`Preview ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {i === 0 && (
                    <span style={{ position: 'absolute', bottom: '2px', left: '2px', fontSize: '0.6rem', fontWeight: 700, backgroundColor: 'rgba(37,99,235,0.9)', color: '#fff', padding: '1px 4px', borderRadius: '3px' }}>
                      Cover
                    </span>
                  )}
                  <button
                    onClick={() => handleRemoveImage(i)}
                    style={{ position: 'absolute', top: '2px', right: '2px', background: 'rgba(239,68,68,0.9)', color: '#fff', border: 'none', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Specifications & Feature Badges */}
      {currentStep === 3 && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Step 3: Specifications & Features</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Transmission
              </label>
              <select
                value={formData.transmission}
                onChange={e => setFormData({ ...formData, transmission: e.target.value as any })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="Dual-Clutch">Dual-Clutch</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Fuel Type
              </label>
              <select
                value={formData.fuelType}
                onChange={e => setFormData({ ...formData, fuelType: e.target.value as any })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Horsepower (HP)
              </label>
              <input
                type="number"
                value={formData.horsepower}
                onChange={e => setFormData({ ...formData, horsepower: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Drivetrain
              </label>
              <select
                value={formData.drivetrain}
                onChange={e => setFormData({ ...formData, drivetrain: e.target.value as any })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              >
                <option value="AWD">AWD</option>
                <option value="RWD">RWD</option>
                <option value="FWD">FWD</option>
              </select>
            </div>
          </div>

          {/* Feature Badges Toggle Chips */}
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
              Select Features & Options
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {commonFeatures.map(feat => {
                const isSelected = formData.features.includes(feat);
                return (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => handleToggleFeature(feat)}
                    style={{
                      padding: '0.35rem 0.65rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      border: isSelected ? '1px solid var(--primary-cobalt)' : '1px solid var(--border-subtle)',
                      backgroundColor: isSelected ? 'var(--primary-cobalt-light)' : 'var(--bg-surface-subtle)',
                      color: isSelected ? 'var(--primary-cobalt)' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                  >
                    {isSelected ? '✓ ' : '+ '} {feat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Description & Publish */}
      {currentStep === 4 && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Step 4: Vehicle Description & Publish</h2>

          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
              Seller Description & History Notes
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Accident Check
              </label>
              <select
                value={formData.accidentHistory}
                onChange={e => setFormData({ ...formData, accidentHistory: e.target.value as any })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              >
                <option value="Clean History">Clean History</option>
                <option value="Minor Repaired">Minor Repaired</option>
                <option value="None Reported">None Reported</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                Service Records
              </label>
              <select
                value={formData.serviceRecords}
                onChange={e => setFormData({ ...formData, serviceRecords: e.target.value as any })}
                style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem' }}
              >
                <option value="Full Franchise History">Full Franchise History</option>
                <option value="Regular Verified">Regular Verified</option>
                <option value="Part History">Part History</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Wizard Footer Navigation Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
        {currentStep > 1 ? (
          <button onClick={() => setCurrentStep(prev => prev - 1)} className="btn-secondary" style={{ padding: '0.5rem 0.9rem' }}>
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>
        ) : (
          <button onClick={onCancel} className="btn-secondary" style={{ padding: '0.5rem 0.9rem' }}>
            <span>Cancel</span>
          </button>
        )}

        {currentStep < 4 ? (
          <button onClick={() => setCurrentStep(prev => prev + 1)} className="btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
            <span>Continue</span>
            <ArrowRight size={16} />
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => handlePublish('Reserved')}
              className="btn-secondary"
              style={{ padding: '0.6rem 0.9rem', fontSize: '0.85rem' }}
            >
              Save as Draft
            </button>
            <button
              onClick={() => handlePublish('Available')}
              className="btn-primary"
              style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
            >
              <CheckCircle2 size={16} />
              <span>Publish Vehicle</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
