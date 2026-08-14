import React from 'react';
import { useIrrigation } from '../../context/IrrigationContext';
import { 
  Zap, 
  RotateCw, 
  Sliders, 
  Power, 
  Gauge, 
  ShieldAlert, 
  Check, 
  Droplets,
  Radio
} from 'lucide-react';

export default function ActuatorCard() {
  const { 
    pumpStatus, 
    relayActive, 
    manualOverride, 
    togglePumpManual, 
    resetManualOverride,
    waterStats
  } = useIrrigation();

  return (
    <div className="glass-card" style={{
      padding: '1.8rem',
      borderRadius: 'var(--radius-xl)',
      border: `1px solid ${pumpStatus ? 'rgba(6, 182, 212, 0.45)' : 'rgba(255, 255, 255, 0.1)'}`,
      background: pumpStatus 
        ? 'linear-gradient(180deg, rgba(6, 182, 212, 0.1) 0%, rgba(15, 23, 42, 0.9) 100%)'
        : 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(9, 13, 22, 0.95) 100%)',
      boxShadow: pumpStatus ? 'var(--glow-cyan)' : 'var(--card-shadow)',
      position: 'relative',
    }}>
      
      {/* Card Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1rem',
        marginBottom: '1.2rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            background: pumpStatus ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)'
          }}>
            <Power size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>Hydraulic Actuator Unit</h3>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Optocoupled Relay & DC Submersible Pump</span>
          </div>
        </div>

        {/* Relay LED status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className={`led-indicator ${relayActive ? 'led-cyan' : 'led-amber'}`}></span>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: relayActive ? 'var(--cyan-glow)' : 'var(--text-muted)' }}>
            Relay: {relayActive ? 'ENERGIZED' : 'OPEN'}
          </span>
        </div>
      </div>

      {/* Main Pump Status Display */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1.2rem',
        alignItems: 'center',
        marginBottom: '1.5rem',
      }}>
        
        {/* Left: Big Status & Flow Animation */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.35)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.2rem',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
        }}>
          {/* Animated Impeller */}
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: pumpStatus ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255, 255, 255, 0.05)',
            border: `2px dashed ${pumpStatus ? '#06b6d4' : '#475569'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)',
            marginBottom: '0.6rem',
          }} className={pumpStatus ? 'animate-spin-slow' : ''}>
            <RotateCw size={26} />
          </div>

          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            PUMP STATUS
          </div>
          <div style={{
            fontSize: '1.4rem',
            fontWeight: 800,
            color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)',
            marginTop: '0.2rem'
          }}>
            {pumpStatus ? 'ON (ACTIVE)' : 'OFF (STANDBY)'}
          </div>
          <div style={{ fontSize: '0.72rem', color: pumpStatus ? '#38bdf8' : 'var(--text-muted)', marginTop: '0.2rem' }}>
            {pumpStatus ? 'Fluid flowing @ ~100 L/H' : 'Zero pressure in drip lines'}
          </div>
        </div>

        {/* Right: Technical Telemetry */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md)',
            padding: '0.65rem 0.9rem',
            border: '1px solid var(--border-subtle)',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Relay Coil Control Pin</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-mono)' }}>
              ESP32 GPIO 26 (Active LOW)
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md)',
            padding: '0.65rem 0.9rem',
            border: '1px solid var(--border-subtle)',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Reservoir Available Volume</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--green-glow)' }}>
              {waterStats.reservoirLevel.toFixed(1)}% Tank Remaining
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md)',
            padding: '0.65rem 0.9rem',
            border: '1px solid var(--border-subtle)',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Pump Operating Voltage</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
              5.0V DC • 180mA Load
            </div>
          </div>

        </div>

      </div>

      {/* Manual Override & Reset Button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.6rem',
        paddingTop: '0.8rem',
        borderTop: '1px solid var(--border-subtle)',
      }}>
        <button
          onClick={togglePumpManual}
          className={`btn btn-sm ${pumpStatus ? 'btn-danger' : 'btn-cyan'}`}
          style={{ fontWeight: 600, fontSize: '0.8rem' }}
        >
          <Power size={14} />
          <span>{pumpStatus ? 'Force Pump OFF (Manual)' : 'Force Pump ON (Manual)'}</span>
        </button>

        {manualOverride && (
          <button
            onClick={resetManualOverride}
            className="btn btn-sm btn-outline"
            style={{ fontSize: '0.78rem', color: 'var(--green-glow)', borderColor: 'rgba(16, 185, 129, 0.4)' }}
          >
            <Check size={14} />
            <span>Resume AI Automation</span>
          </button>
        )}
      </div>

    </div>
  );
}
