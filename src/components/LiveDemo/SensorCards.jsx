import React from 'react';
import { useIrrigation } from '../../context/IrrigationContext';
import { 
  Droplet, 
  Thermometer, 
  CloudRain, 
  HeartPulse, 
  TrendingDown, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Activity
} from 'lucide-react';

export default function SensorCards() {
  const { 
    soilMoisture, 
    temperature, 
    humidity, 
    aiInference, 
    selectedCrop 
  } = useIrrigation();

  const isMoistureLow = soilMoisture < selectedCrop.threshold;
  const isMoistureHigh = soilMoisture > 75;

  let moistureStatus = 'Optimal';
  let moistureColor = 'var(--green-glow)';
  let moistureBg = 'rgba(16, 185, 129, 0.12)';

  if (isMoistureLow) {
    moistureStatus = 'Dry (Deficit)';
    moistureColor = '#ef4444';
    moistureBg = 'rgba(239, 68, 68, 0.15)';
  } else if (isMoistureHigh) {
    moistureStatus = 'Saturated';
    moistureColor = '#06b6d4';
    moistureBg = 'rgba(6, 182, 212, 0.15)';
  }

  // Health risk classification
  let healthColor = 'var(--green-glow)';
  let healthBg = 'rgba(16, 185, 129, 0.12)';
  if (aiInference.riskScore > 70) {
    healthColor = '#ef4444';
    healthBg = 'rgba(239, 68, 68, 0.15)';
  } else if (aiInference.riskScore > 35) {
    healthColor = '#f59e0b';
    healthBg = 'rgba(245, 158, 11, 0.15)';
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '1.2rem',
    }}>
      
      {/* 1. Soil Moisture Card */}
      <div className="glass-card" style={{
        padding: '1.5rem',
        border: `1px solid ${isMoistureLow ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.3)'}`,
        background: `linear-gradient(180deg, ${moistureBg} 0%, rgba(15, 23, 42, 0.85) 100%)`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: moistureBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: moistureColor,
          }}>
            <Droplet size={20} />
          </div>
          <span style={{
            fontSize: '0.72rem',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full)',
            background: moistureBg,
            color: moistureColor,
            fontWeight: 700,
            border: `1px solid ${moistureColor}40`
          }}>
            Status: {moistureStatus}
          </span>
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
          Soil Moisture (VWC)
        </div>
        <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0 0.5rem 0', lineHeight: 1 }}>
          {soilMoisture.toFixed(1)}%
        </div>

        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <span style={{ color: isMoistureLow ? '#ef4444' : 'var(--green-glow)' }}>
            {isMoistureLow ? '▼ Depleted below threshold' : '▲ Sufficient root hydration'}
          </span>
        </div>
      </div>

      {/* 2. Temperature Card */}
      <div className="glass-card" style={{
        padding: '1.5rem',
        border: '1px solid rgba(245, 158, 11, 0.25)',
        background: 'linear-gradient(180deg, rgba(245, 158, 11, 0.08) 0%, rgba(15, 23, 42, 0.85) 100%)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(245, 158, 11, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f59e0b',
          }}>
            <Thermometer size={20} />
          </div>
          <span style={{
            fontSize: '0.72rem',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(245, 158, 11, 0.15)',
            color: '#f59e0b',
            fontWeight: 700,
            border: '1px solid rgba(245, 158, 11, 0.3)'
          }}>
            DHT11 Sensor
          </span>
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
          Ambient Temperature
        </div>
        <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0 0.5rem 0', lineHeight: 1 }}>
          {temperature.toFixed(1)}°C
        </div>

        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {temperature > 32 ? 'High thermal evaporation load' : 'Normal ambient temperature'}
        </div>
      </div>

      {/* 3. Humidity Card */}
      <div className="glass-card" style={{
        padding: '1.5rem',
        border: '1px solid rgba(6, 182, 212, 0.25)',
        background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(15, 23, 42, 0.85) 100%)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(6, 182, 212, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#06b6d4',
          }}>
            <CloudRain size={20} />
          </div>
          <span style={{
            fontSize: '0.72rem',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(6, 182, 212, 0.15)',
            color: '#38bdf8',
            fontWeight: 700,
            border: '1px solid rgba(6, 182, 212, 0.3)'
          }}>
            Atmospheric RH
          </span>
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
          Relative Humidity
        </div>
        <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0 0.5rem 0', lineHeight: 1 }}>
          {humidity.toFixed(1)}%
        </div>

        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {humidity < 40 ? 'Dry air accelerates moisture loss' : 'Normal vapor pressure'}
        </div>
      </div>

      {/* 4. Plant Health & Stress Prediction Card */}
      <div className="glass-card" style={{
        padding: '1.5rem',
        border: `1px solid ${healthColor}55`,
        background: `linear-gradient(180deg, ${healthBg} 0%, rgba(15, 23, 42, 0.85) 100%)`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: healthBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: healthColor,
          }}>
            <HeartPulse size={20} />
          </div>
          <span style={{
            fontSize: '0.72rem',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full)',
            background: healthBg,
            color: healthColor,
            fontWeight: 700,
            border: `1px solid ${healthColor}40`
          }}>
            Risk Score: {aiInference.riskScore}%
          </span>
        </div>

        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
          Plant Health Status
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', margin: '0.4rem 0 0.5rem 0', lineHeight: 1.1 }}>
          {aiInference.healthStatus}
        </div>

        {/* Risk meter bar */}
        <div style={{
          width: '100%',
          height: '6px',
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          marginTop: '0.4rem'
        }}>
          <div style={{
            height: '100%',
            width: `${aiInference.riskScore}%`,
            background: aiInference.riskScore > 70 
              ? 'linear-gradient(90deg, #f59e0b, #ef4444)' 
              : aiInference.riskScore > 35 
                ? 'linear-gradient(90deg, #10b981, #f59e0b)'
                : '#10b981',
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.5s ease'
          }}></div>
        </div>
      </div>

    </div>
  );
}
