import React, { useState } from 'react';
import { useIrrigation, CROP_PROFILES } from '../../context/IrrigationContext';
import { X, Sliders, Check, RotateCcw, Sprout } from 'lucide-react';

export default function ManualSlidersModal({ isOpen, onClose }) {
  const { 
    soilMoisture, 
    temperature, 
    humidity, 
    previousMoisture, 
    setCustomSensorValues,
    selectedCrop,
    setSelectedCrop 
  } = useIrrigation();

  const [localMoisture, setLocalMoisture] = useState(soilMoisture);
  const [localTemp, setLocalTemp] = useState(temperature);
  const [localHum, setLocalHum] = useState(humidity);
  const [localPrevMoist, setLocalPrevMoist] = useState(previousMoisture);

  if (!isOpen) return null;

  const handleApply = () => {
    setCustomSensorValues({
      moisture: localMoisture,
      temp: localTemp,
      hum: localHum,
      prevMoist: localPrevMoist,
    });
    onClose();
  };

  const handleReset = () => {
    setLocalMoisture(48.0);
    setLocalTemp(27.0);
    setLocalHum(55.0);
    setLocalPrevMoist(50.0);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
    }}>
      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '560px',
        padding: '2rem',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        background: 'linear-gradient(180deg, #0f172a 0%, #090d16 100%)',
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9)',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '1rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(6, 182, 212, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--cyan-glow)'
            }}>
              <Sliders size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>Sensor Fine-Tuner</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Test custom environmental stress scenarios</p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Crop Profile Selector */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
            Select Plant / Crop Agronomy Profile:
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            {Object.values(CROP_PROFILES).map((crop) => (
              <button
                key={crop.id}
                onClick={() => setSelectedCrop(crop.id)}
                style={{
                  padding: '0.6rem 0.8rem',
                  borderRadius: 'var(--radius-md)',
                  background: selectedCrop.id === crop.id ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                  border: `1px solid ${selectedCrop.id === crop.id ? 'var(--green-glow)' : 'var(--border-subtle)'}`,
                  color: selectedCrop.id === crop.id ? '#fff' : 'var(--text-secondary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  fontWeight: selectedCrop.id === crop.id ? 700 : 500,
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: selectedCrop.id === crop.id ? 'var(--green-glow)' : 'inherit' }}>
                  <Sprout size={13} />
                  <span>{crop.name}</span>
                </div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Threshold: {crop.threshold}% VWC
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sliders Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '1.8rem' }}>
          
          {/* Slider 1: Moisture */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ color: '#fff', fontWeight: 600 }}>Soil Moisture:</span>
              <span style={{ color: localMoisture < selectedCrop.threshold ? '#ef4444' : 'var(--green-glow)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {localMoisture.toFixed(1)}% {localMoisture < selectedCrop.threshold ? '(Dry - Triggers AI)' : '(Optimal)'}
              </span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="95" 
              step="0.5"
              value={localMoisture} 
              onChange={(e) => setLocalMoisture(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--green-primary)', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 2: Temperature */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ color: '#fff', fontWeight: 600 }}>Ambient Temperature:</span>
              <span style={{ color: localTemp > 33 ? '#f59e0b' : '#fff', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {localTemp.toFixed(1)}°C {localTemp > 33 ? '(High Heat)' : ''}
              </span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="50" 
              step="0.5"
              value={localTemp} 
              onChange={(e) => setLocalTemp(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 3: Humidity */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ color: '#fff', fontWeight: 600 }}>Relative Humidity:</span>
              <span style={{ color: 'var(--cyan-glow)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {localHum.toFixed(1)}%
              </span>
            </div>
            <input 
              type="range" 
              min="15" 
              max="95" 
              step="0.5"
              value={localHum} 
              onChange={(e) => setLocalHum(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--cyan-primary)', cursor: 'pointer' }}
            />
          </div>

          {/* Slider 4: Previous Moisture */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <span style={{ color: '#fff', fontWeight: 600 }}>Previous Moisture (Rate of Loss):</span>
              <span style={{ color: '#fff', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                {localPrevMoist.toFixed(1)}%
              </span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="95" 
              step="0.5"
              value={localPrevMoist} 
              onChange={(e) => setLocalPrevMoist(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#8b5cf6', cursor: 'pointer' }}
            />
          </div>

        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={handleReset}
            className="btn btn-sm btn-outline"
            style={{ fontSize: '0.82rem' }}
          >
            <RotateCcw size={14} />
            <span>Reset Defaults</span>
          </button>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button
              onClick={onClose}
              className="btn btn-sm btn-outline"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="btn btn-sm btn-primary"
            >
              <Check size={16} />
              <span>Apply & Run AI</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
