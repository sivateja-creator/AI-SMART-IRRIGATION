import React, { useState } from 'react';
import { useIrrigation } from '../../context/IrrigationContext';
import { 
  Award, 
  X, 
  Play, 
  CheckCircle2, 
  Droplet, 
  Activity, 
  BrainCircuit, 
  Cpu, 
  DollarSign, 
  TrendingDown, 
  HelpCircle,
  Maximize2,
  Minimize2,
  RotateCcw
} from 'lucide-react';
import { budgetData } from '../../data/budgetData';

export default function JudgesModeModal() {
  const { 
    judgesModeOpen, 
    setJudgesModeOpen, 
    soilMoisture, 
    temperature, 
    humidity, 
    aiInference, 
    pumpStatus, 
    waterStats,
    startAutomatedDemoCycle,
    autoDemo,
    simulateDrySoil,
    simulateWetSoil
  } = useIrrigation();

  const [activeTab, setActiveTab] = useState('executive'); // 'executive' | 'viva_qa'

  if (!judgesModeOpen) return null;

  const vivaQuestions = [
    {
      q: 'Why use a Capacitive Soil Moisture Sensor instead of a Resistive one?',
      a: 'Resistive probes pass DC electrical current directly through soil, causing rapid electrolytic metal oxidation and degradation within weeks. Capacitive sensors measure dielectric permittivity with insulated copper traces, resisting corrosion for long-term agricultural reliability.'
    },
    {
      q: 'Why Decision Tree / Random Forest instead of a simple IF-ELSE threshold?',
      a: 'Simple fixed thresholds only check moisture. The ML model dynamically combines ambient temperature, relative humidity, and rate-of-moisture depletion to account for evaporative stress. This prevents premature watering on cool humid days and increases responsiveness during heatwaves.'
    },
    {
      q: 'How does the system ensure electrical isolation between ESP32 and Water Pump?',
      a: 'The relay module incorporates an optical isolator (optocoupler). The ESP32 switches an internal infrared LED, optically triggering a phototransistor that energizes the 5V relay coil without electrical connection, protecting the 3.3V microcontroller from inductive kickback.'
    },
    {
      q: 'How is the 35% water savings calculated?',
      a: 'Compared against standard agricultural fixed timer regimens (e.g. 10 mins twice daily = 4.8L/day). Our closed-loop sensor actuation only waters when soil water potential crosses deficit thresholds, averaging 3.1L/day for identical crop vigor.'
    }
  ];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 300,
      background: 'rgba(4, 7, 17, 0.96)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      overflowY: 'auto',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
      }}>
        
        {/* Top Header Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingBottom: '1.2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          marginBottom: '1.8rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: 'var(--glow-green)'
            }}>
              <Award size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--green-glow)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                B.Tech AI &amp; DS Tinkering Lab Evaluation Mode
              </div>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#fff' }}>
                AI-Powered Smart Irrigation &amp; Plant Health System
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            {/* View Switcher */}
            <div style={{
              display: 'flex',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-md)',
              padding: '0.2rem',
              border: '1px solid var(--border-subtle)',
            }}>
              <button
                onClick={() => setActiveTab('executive')}
                style={{
                  background: activeTab === 'executive' ? 'rgba(16, 185, 129, 0.3)' : 'transparent',
                  color: activeTab === 'executive' ? '#fff' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.4rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Executive Evaluation
              </button>
              <button
                onClick={() => setActiveTab('viva_qa')}
                style={{
                  background: activeTab === 'viva_qa' ? 'rgba(6, 182, 212, 0.3)' : 'transparent',
                  color: activeTab === 'viva_qa' ? '#fff' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.4rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Viva Q&amp;A Cheat Sheet
              </button>
            </div>

            {/* Quick Demo Trigger inside Judges mode */}
            <button
              onClick={startAutomatedDemoCycle}
              disabled={autoDemo.isRunning}
              className="btn btn-sm btn-cyan"
              style={{ fontWeight: 700 }}
            >
              <Play size={14} />
              <span>{autoDemo.isRunning ? `Demo (${autoDemo.timeRemaining}s)` : 'Run 25s Demo Cycle'}</span>
            </button>

            {/* Close / Exit Presentation Mode */}
            <button
              onClick={() => setJudgesModeOpen(false)}
              className="btn btn-sm btn-outline"
              style={{ color: '#fff' }}
            >
              <X size={16} />
              <span>Exit Judges Mode</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Executive Presentation View */}
        {activeTab === 'executive' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Row 1: Problem & Solution Split Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
              
              {/* Problem */}
              <div className="glass-card" style={{ padding: '1.4rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f87171', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  The Problem
                </div>
                <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.4rem' }}>
                  Inefficient Fixed-Interval Irrigation &amp; Water Wastage
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Traditional irrigation runs on fixed timer schedules regardless of actual root moisture or rain, resulting in up to 50% water loss, high plant stress, and unmonitored crop failure.
                </p>
              </div>

              {/* Solution */}
              <div className="glass-card" style={{ padding: '1.4rem', border: '1px solid rgba(16, 185, 129, 0.4)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--green-glow)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Our AI &amp; IoT Solution
                </div>
                <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.4rem' }}>
                  Closed-Loop Machine Learning Sensor Control
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  ESP32 samples soil moisture, temperature, and humidity. Decision Tree ML evaluates real-time evapotranspiration and automatically controls a 5V relay pump with 35% water savings.
                </p>
              </div>

            </div>

            {/* Row 2: Live Synchronized Telemetry & AI Decision HUD */}
            <div className="glass-card" style={{
              padding: '1.8rem',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(6, 182, 212, 0.35)',
              background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.08) 0%, rgba(15, 23, 42, 0.95) 100%)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className="led-indicator led-cyan"></span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                    Live Synchronized System Telemetry
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={simulateDrySoil} className="btn btn-sm btn-danger" style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}>
                    Trigger Dry (Test AI)
                  </button>
                  <button onClick={simulateWetSoil} className="btn btn-sm btn-cyan" style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}>
                    Trigger Wet (Test Cutoff)
                  </button>
                </div>
              </div>

              {/* 5 Live Telemetry Tiles */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
              }}>
                {/* Soil Moisture */}
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Soil Moisture (VWC)</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: soilMoisture < 35 ? '#f87171' : 'var(--green-glow)' }}>
                    {soilMoisture.toFixed(1)}%
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    {soilMoisture < 35 ? '⚠️ Below 35% Threshold' : '✓ Sufficient Hydration'}
                  </div>
                </div>

                {/* Temperature */}
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Temperature</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                    {temperature.toFixed(1)}°C
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    DHT11 Ambient Probe
                  </div>
                </div>

                {/* Humidity */}
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Relative Humidity</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--cyan-glow)' }}>
                    {humidity.toFixed(1)}%
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    Vapor Deficit Weight
                  </div>
                </div>

                {/* AI Prediction */}
                <div style={{
                  background: aiInference.irrigationRequired ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${aiInference.irrigationRequired ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)'}`,
                }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>AI Prediction</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: aiInference.irrigationRequired ? '#f87171' : 'var(--green-glow)' }}>
                    {aiInference.predictionText}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#fff' }}>
                    Conf: {aiInference.confidence}% • Latency: {aiInference.inferenceTimeMs}ms
                  </div>
                </div>

                {/* Pump Status */}
                <div style={{
                  background: pumpStatus ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${pumpStatus ? 'var(--cyan-glow)' : 'var(--border-subtle)'}`,
                }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pump &amp; Relay</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)' }}>
                    {pumpStatus ? '⚡ RUNNING (ON)' : 'IDLE (OFF)'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: pumpStatus ? '#38bdf8' : 'var(--text-muted)' }}>
                    {pumpStatus ? '100 L/H Active Delivery' : '0 L/H Flow'}
                  </div>
                </div>

              </div>
            </div>

            {/* Row 3: Water Saving & Budget Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
              
              {/* Water Saving */}
              <div className="glass-card" style={{ padding: '1.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--green-glow)', textTransform: 'uppercase' }}>
                    Resource Conservation
                  </span>
                  <TrendingDown size={18} color="var(--green-glow)" />
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--green-glow)' }}>
                  {waterStats.waterSavedPercent.toFixed(1)}% Water Saved
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                  Traditional: 4.8 L/day vs AI Smart: {waterStats.waterUsedToday.toFixed(2)} L/day
                </div>
              </div>

              {/* Budget */}
              <div className="glass-card" style={{ padding: '1.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--cyan-glow)', textTransform: 'uppercase' }}>
                    Hardware Budget Goal
                  </span>
                  <DollarSign size={18} color="var(--cyan-glow)" />
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                  ₹{budgetData.estimatedTotalINR} <span style={{ fontSize: '0.9rem', color: 'var(--green-glow)' }}>(&lt; ₹1,500 Target)</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                  ESP32 (₹350) + Sensor (₹250) + Relay (₹70) + Pump (₹150) + BOM
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Tab 2: Viva Q&A Cheat Sheet */}
        {activeTab === 'viva_qa' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.2rem',
          }}>
            {vivaQuestions.map((item, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.6rem',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                  background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.05) 0%, rgba(15, 23, 42, 0.9) 100%)',
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  color: 'var(--cyan-glow)',
                  marginBottom: '0.6rem',
                }}>
                  <HelpCircle size={16} />
                  <span>Q{idx + 1}: {item.q}</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
