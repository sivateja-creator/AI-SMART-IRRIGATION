import React from 'react';
import { useIrrigation } from '../../context/IrrigationContext';
import { Sun, Droplets, HeartPulse, Sparkles } from 'lucide-react';

export default function PlantVisualizer() {
  const { soilMoisture, temperature, pumpStatus, aiInference, selectedCrop } = useIrrigation();

  // Dynamic visual states based on moisture
  const isDry = soilMoisture < selectedCrop.threshold;
  const isSaturated = soilMoisture > 75;
  const isOptimal = !isDry && !isSaturated;

  // Plant health color mappings
  let leafColor = '#10b981'; // vibrant green
  let stemColor = '#22c55e';
  let soilColor = '#14532d'; // dark moist rich soil
  let statusText = 'Lush & Hydrated';
  let leafAngleLeft = 0;
  let leafAngleRight = 0;

  if (isDry) {
    if (soilMoisture < 20) {
      leafColor = '#eab308'; // severe yellow wilting
      stemColor = '#ca8a04';
      soilColor = '#78350f'; // parched dry dirt
      statusText = 'Severe Drought Stress (Wilting)';
      leafAngleLeft = 24;
      leafAngleRight = -24;
    } else {
      leafColor = '#84cc16'; // slight dry discoloration
      stemColor = '#65a30d';
      soilColor = '#92400e';
      statusText = 'Low Soil Moisture (Stress)';
      leafAngleLeft = 14;
      leafAngleRight = -14;
    }
  } else if (isSaturated) {
    leafColor = '#047857';
    stemColor = '#065f46';
    soilColor = '#0f3d2e';
    statusText = 'Saturated Root Zone';
  }

  return (
    <div className="glass-card" style={{
      padding: '1.5rem',
      borderRadius: 'var(--radius-xl)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: '380px',
      background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(9, 13, 22, 0.95) 100%)',
    }}>
      {/* Top Banner Status */}
      <div style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '0.8rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="led-indicator" style={{
            background: isDry ? '#ef4444' : isOptimal ? '#22c55e' : '#38bdf8',
            boxShadow: `0 0 10px ${isDry ? '#ef4444' : '#22c55e'}`
          }}></span>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>
            Live Botanical Bio-Twin
          </span>
        </div>
        <span style={{
          fontSize: '0.72rem',
          padding: '0.2rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          background: isDry ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
          color: isDry ? '#f87171' : 'var(--green-glow)',
          border: `1px solid ${isDry ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
          fontWeight: 600
        }}>
          {statusText}
        </span>
      </div>

      {/* High Temperature Heat Indicator */}
      {temperature > 33 && (
        <div style={{
          position: 'absolute',
          top: '3.8rem',
          right: '1.2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          background: 'rgba(245, 158, 11, 0.15)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.25rem 0.55rem',
          color: 'var(--amber-primary)',
          fontSize: '0.7rem',
          fontWeight: 600,
          animation: 'pulse-amber 2s infinite'
        }}>
          <Sun size={13} />
          <span>Thermal Load ({temperature}°C)</span>
        </div>
      )}

      {/* SVG Canvas Graphic */}
      <div style={{ position: 'relative', width: '100%', height: '230px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Animated Drip Emitter Pipe Line */}
        <div style={{
          position: 'absolute',
          top: '35px',
          left: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
        }}>
          <div style={{
            fontSize: '0.68rem',
            color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600
          }}>
            Drip Line ➔
          </div>
          <div style={{
            width: '60px',
            height: '4px',
            background: pumpStatus ? 'linear-gradient(90deg, #06b6d4 0%, #38bdf8 100%)' : '#334155',
            borderRadius: '2px',
            boxShadow: pumpStatus ? '0 0 8px #06b6d4' : 'none'
          }}></div>
        </div>

        {/* Dynamic Plant SVG */}
        <svg width="240" height="220" viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          
          {/* Pot Rim & Basin */}
          <path d="M70 150 L170 150 L158 200 L82 200 Z" fill="#1e293b" stroke="#334155" strokeWidth="2.5" />
          <rect x="65" y="142" width="110" height="9" rx="3" fill="#334155" />
          
          {/* Pot Soil Depth Area */}
          <ellipse cx="120" cy="148" rx="48" ry="7" fill={soilColor} style={{ transition: 'fill 0.8s ease' }} />

          {/* Capacitive Probe in Soil */}
          <rect x="150" y="132" width="6" height="32" rx="2" fill="#06b6d4" opacity="0.9" />
          <path d="M153 132 L153 115 L175 115" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="175" cy="115" r="2.5" fill="#06b6d4" />
          <text x="165" y="108" fill="#38bdf8" fontSize="8" fontFamily="monospace">ADC 3.3V</text>

          {/* Plant Central Stem */}
          <path 
            d="M120 146 Q118 95 120 48" 
            stroke={stemColor} 
            strokeWidth="5" 
            strokeLinecap="round"
            style={{ transition: 'stroke 0.8s ease' }}
          />

          {/* Left Lower Leaf (droops when dry) */}
          <path 
            d="M120 115 C88 100 75 125 82 138 C95 142 114 128 120 115 Z" 
            fill={leafColor} 
            opacity="0.92"
            style={{
              transformOrigin: '120px 115px',
              transform: `rotate(${leafAngleLeft}deg)`,
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />

          {/* Right Lower Leaf (droops when dry) */}
          <path 
            d="M120 95 C152 80 165 105 158 118 C145 122 126 108 120 95 Z" 
            fill={leafColor} 
            opacity="0.95"
            style={{
              transformOrigin: '120px 95px',
              transform: `rotate(${leafAngleRight}deg)`,
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />

          {/* Left Upper Sprout */}
          <path 
            d="M120 75 C95 55 90 75 98 88 C108 90 118 82 120 75 Z" 
            fill={leafColor} 
            style={{
              transformOrigin: '120px 75px',
              transform: `rotate(${leafAngleLeft * 0.7}deg)`,
              transition: 'all 0.8s ease'
            }}
          />

          {/* Right Upper Sprout */}
          <path 
            d="M120 65 C145 45 150 65 142 78 C132 80 122 72 120 65 Z" 
            fill={leafColor} 
            style={{
              transformOrigin: '120px 65px',
              transform: `rotate(${leafAngleRight * 0.7}deg)`,
              transition: 'all 0.8s ease'
            }}
          />

          {/* Top Apex Bud */}
          <path 
            d="M120 48 C108 28 132 28 120 48 Z" 
            fill={isDry ? '#eab308' : '#4ade80'} 
            style={{ transition: 'fill 0.8s ease' }}
          />

          {/* Dripping Water Droplets when Pump is ON */}
          {pumpStatus && (
            <g>
              {/* Droplet 1 */}
              <circle cx="95" cy="140" r="3.5" fill="#38bdf8">
                <animate attributeName="cy" values="90;146" dur="0.75s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.2" dur="0.75s" repeatCount="indefinite" />
              </circle>
              {/* Droplet 2 */}
              <circle cx="102" cy="140" r="2.8" fill="#06b6d4">
                <animate attributeName="cy" values="95;146" dur="0.85s" begin="0.25s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.2" dur="0.85s" begin="0.25s" repeatCount="indefinite" />
              </circle>
              {/* Droplet 3 */}
              <circle cx="88" cy="140" r="2.5" fill="#38bdf8">
                <animate attributeName="cy" values="92;146" dur="0.95s" begin="0.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.2" dur="0.95s" begin="0.5s" repeatCount="indefinite" />
              </circle>

              {/* Water Splash Ripples in Soil */}
              <ellipse cx="98" cy="148" rx="12" ry="3" fill="none" stroke="#38bdf8" strokeWidth="1.5">
                <animate attributeName="rx" values="4;18" dur="0.8s" repeatCount="indefinite" />
                <animate attributeName="ry" values="1;4" dur="0.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0" dur="0.8s" repeatCount="indefinite" />
              </ellipse>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Soil Moisture Bar */}
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.35rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Volumetric Water Content (VWC)</span>
          <span style={{ fontWeight: 700, color: '#fff' }}>{soilMoisture.toFixed(1)}%</span>
        </div>
        <div style={{
          width: '100%',
          height: '8px',
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          position: 'relative'
        }}>
          {/* Target threshold indicator tick */}
          <div style={{
            position: 'absolute',
            left: `${selectedCrop.threshold}%`,
            top: 0,
            bottom: 0,
            width: '2px',
            background: '#f59e0b',
            zIndex: 2,
          }} title={`AI Trigger Threshold: ${selectedCrop.threshold}%`}></div>

          <div style={{
            height: '100%',
            width: `${Math.min(100, Math.max(0, soilMoisture))}%`,
            background: isDry 
              ? 'linear-gradient(90deg, #ef4444 0%, #f59e0b 100%)' 
              : 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)',
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1), background 0.6s ease'
          }}></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
          <span>0% (Wilting)</span>
          <span style={{ color: 'var(--amber-primary)' }}>Threshold: {selectedCrop.threshold}%</span>
          <span>100% (Field Capacity)</span>
        </div>
      </div>

    </div>
  );
}
