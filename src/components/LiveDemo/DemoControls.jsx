import React, { useState } from 'react';
import { useIrrigation } from '../../context/IrrigationContext';
import { 
  Play, 
  Square, 
  Sliders, 
  Dice5, 
  Droplet, 
  Sun, 
  Sparkles, 
  CheckCircle,
  Activity,
  Layers
} from 'lucide-react';
import ManualSlidersModal from './ManualSlidersModal';

export default function DemoControls() {
  const {
    simulateDrySoil,
    simulateWetSoil,
    simulateNormalSoil,
    generateRandomTelemetry,
    startAutomatedDemoCycle,
    stopAutomatedDemoCycle,
    autoDemo
  } = useIrrigation();

  const [sliderModalOpen, setSliderModalOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. Quick Scenario Trigger Buttons Bar */}
      <div className="glass-card" style={{
        padding: '1.2rem 1.5rem',
        borderRadius: 'var(--radius-xl)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.8rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="led-indicator led-green"></span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>
            Interactive Simulation Controls:
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          {/* Simulate Dry Soil Button */}
          <button
            onClick={simulateDrySoil}
            disabled={autoDemo.isRunning}
            className="btn btn-sm btn-danger"
            style={{ fontWeight: 600 }}
            title="Sets moisture to ~23%, triggering AI to start irrigation"
          >
            <Sun size={15} />
            <span>Simulate Dry Soil</span>
          </button>

          {/* Simulate Normal Soil Button */}
          <button
            onClick={simulateNormalSoil}
            disabled={autoDemo.isRunning}
            className="btn btn-sm btn-primary"
            style={{ fontWeight: 600 }}
            title="Sets moisture to ~52%, optimal root hydration"
          >
            <CheckCircle size={15} />
            <span>Simulate Normal Soil</span>
          </button>

          {/* Simulate Wet Soil Button */}
          <button
            onClick={simulateWetSoil}
            disabled={autoDemo.isRunning}
            className="btn btn-sm btn-cyan"
            style={{ fontWeight: 600 }}
            title="Sets moisture to ~68%, AI stops irrigation immediately"
          >
            <Droplet size={15} />
            <span>Simulate Wet Soil</span>
          </button>

          {/* Random Sensor Data */}
          <button
            onClick={generateRandomTelemetry}
            disabled={autoDemo.isRunning}
            className="btn btn-sm btn-outline"
            style={{ fontWeight: 600 }}
            title="Generates realistic random environmental fluctuations"
          >
            <Dice5 size={15} />
            <span>Random Telemetry</span>
          </button>

          {/* Manual Sliders Modal Trigger */}
          <button
            onClick={() => setSliderModalOpen(true)}
            disabled={autoDemo.isRunning}
            className="btn btn-sm btn-outline"
            style={{ fontWeight: 600, borderColor: 'rgba(6, 182, 212, 0.3)', color: 'var(--cyan-glow)' }}
            title="Custom manual slider controls for all sensor parameters"
          >
            <Sliders size={15} />
            <span>Custom Sliders</span>
          </button>
        </div>
      </div>

      {/* 2. Flagship Automated 25-30s Demo Cycle Player */}
      <div className="glass-card" style={{
        padding: '1.8rem 2rem',
        borderRadius: 'var(--radius-xl)',
        border: `1px solid ${autoDemo.isRunning ? 'rgba(6, 182, 212, 0.5)' : 'rgba(16, 185, 129, 0.3)'}`,
        background: autoDemo.isRunning 
          ? 'linear-gradient(180deg, rgba(6, 182, 212, 0.12) 0%, rgba(15, 23, 42, 0.95) 100%)'
          : 'linear-gradient(180deg, rgba(16, 185, 129, 0.06) 0%, rgba(15, 23, 42, 0.85) 100%)',
        boxShadow: autoDemo.isRunning ? 'var(--glow-cyan)' : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}>
        
        {/* Header & Launch Button */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.2rem',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
              <Sparkles size={18} color="var(--cyan-glow)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                End-to-End Automated Project Demo Cycle
              </h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Runs a complete 25–30 second self-guided demonstration of soil depletion, ML classification, relay tripping, pump irrigation, and automatic shutoff.
            </p>
          </div>

          <div>
            {autoDemo.isRunning ? (
              <button
                onClick={stopAutomatedDemoCycle}
                className="btn btn-danger"
                style={{ fontWeight: 700 }}
              >
                <Square size={16} fill="currentColor" />
                <span>Stop Demo ({autoDemo.timeRemaining}s left)</span>
              </button>
            ) : (
              <button
                onClick={startAutomatedDemoCycle}
                className="btn btn-cyan"
                style={{ fontWeight: 700, padding: '0.85rem 1.6rem', fontSize: '1rem' }}
              >
                <Play size={18} fill="currentColor" />
                <span>Start 25s Demo Cycle</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Progress Bar when Running */}
        {autoDemo.isRunning && (
          <div style={{ marginBottom: '1.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.4rem' }}>
              <span style={{ color: 'var(--cyan-glow)', fontWeight: 700 }}>
                {autoDemo.stepTitle}
              </span>
              <span style={{ color: '#fff', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                {autoDemo.progress}% Complete
              </span>
            </div>
            <div style={{
              width: '100%',
              height: '8px',
              background: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden',
            }}>
              <div style={{
                height: '100%',
                width: `${autoDemo.progress}%`,
                background: 'linear-gradient(90deg, #06b6d4 0%, #10b981 100%)',
                borderRadius: 'var(--radius-full)',
                transition: 'width 0.3s linear',
              }}></div>
            </div>
          </div>
        )}

        {/* Step Narrative Box */}
        {autoDemo.isRunning && (
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            borderRadius: 'var(--radius-md)',
            padding: '0.9rem 1.2rem',
            border: '1px solid rgba(6, 182, 212, 0.25)',
            fontSize: '0.85rem',
            color: '#f8fafc',
            lineHeight: 1.5,
          }}>
            {autoDemo.stepDescription}
          </div>
        )}

        {/* 7-Step Timeline Pills Strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '0.5rem',
          marginTop: '1.2rem',
          paddingTop: '1.2rem',
          borderTop: '1px solid var(--border-subtle)',
        }}>
          {[
            '1. Healthy Soil',
            '2. Moisture Depletion',
            '3. ML Prediction',
            '4. Relay Trigger',
            '5. Pump Watering',
            '6. AI Auto Shutoff',
            '7. Water Conserved'
          ].map((title, idx) => {
            const isStepActive = autoDemo.isRunning && autoDemo.stepIndex === idx;
            const isStepPassed = autoDemo.isRunning && autoDemo.stepIndex > idx;

            return (
              <div
                key={idx}
                style={{
                  background: isStepActive 
                    ? 'rgba(6, 182, 212, 0.25)' 
                    : isStepPassed 
                      ? 'rgba(16, 185, 129, 0.15)' 
                      : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${isStepActive ? 'var(--cyan-glow)' : isStepPassed ? 'rgba(16, 185, 129, 0.3)' : 'var(--border-subtle)'}`,
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.45rem 0.6rem',
                  fontSize: '0.7rem',
                  fontWeight: isStepActive ? 700 : 500,
                  color: isStepActive ? 'var(--cyan-glow)' : isStepPassed ? 'var(--green-glow)' : 'var(--text-muted)',
                  textAlign: 'center',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {title}
              </div>
            );
          })}
        </div>

      </div>

      {/* Manual Sliders Modal */}
      <ManualSlidersModal
        isOpen={sliderModalOpen}
        onClose={() => setSliderModalOpen(false)}
      />

    </div>
  );
}
