import React from 'react';
import { 
  Play, 
  Layers, 
  Droplets, 
  CheckCircle2, 
  Cpu, 
  Activity, 
  TrendingDown, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useIrrigation } from '../context/IrrigationContext';

export default function Hero() {
  const { 
    soilMoisture, 
    temperature, 
    humidity, 
    aiInference, 
    pumpStatus, 
    startAutomatedDemoCycle, 
    autoDemo,
    setJudgesModeOpen 
  } = useIrrigation();

  return (
    <section style={{
      position: 'relative',
      paddingTop: '4rem',
      paddingBottom: '5rem',
      overflow: 'hidden',
    }}>
      {/* Background glow halos */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.08) 50%, transparent 80%)',
        filter: 'blur(70px)',
        pointerEvents: 'none',
        zIndex: 0,
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3.5rem',
          alignItems: 'center',
        }} className="hero-grid">
          
          {/* Hero Left Content */}
          <div style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.2rem' }}>
              <div className="badge-tag">
                <Sparkles size={13} />
                <span>B.Tech AI & DS Tinkering Lab Prototype</span>
              </div>
              <div className="badge-tag badge-cyan">
                <Cpu size={13} />
                <span>ESP32 + Random Forest ML</span>
              </div>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
              lineHeight: 1.15,
              marginBottom: '1.2rem',
              fontWeight: 800,
            }}>
              AI-Powered <span style={{
                background: 'linear-gradient(135deg, #10b981 0%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>Smart Irrigation</span> & Plant Health System
            </h1>

            <p style={{
              fontSize: '1.15rem',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              marginBottom: '2.2rem',
            }}>
              Intelligent irrigation using Machine Learning, IoT sensors and real-time plant health monitoring. Eliminates water wastage through dynamic soil moisture inference and automated closed-loop ESP32 pump control.
            </p>

            {/* CTA Action Buttons */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '3rem',
            }}>
              <a href="#live-demo" className="btn btn-lg btn-primary">
                <Activity size={18} />
                <span>Launch Live Demo</span>
              </a>

              <button 
                onClick={startAutomatedDemoCycle}
                disabled={autoDemo.isRunning}
                className="btn btn-lg btn-cyan"
              >
                <Play size={18} fill={autoDemo.isRunning ? "none" : "currentColor"} />
                <span>{autoDemo.isRunning ? `Simulating (${autoDemo.timeRemaining}s)` : 'Run 25s Demo Cycle'}</span>
              </button>

              <a href="#architecture" className="btn btn-lg btn-outline">
                <Layers size={18} />
                <span>System Architecture</span>
              </a>
            </div>

            {/* Quick Live Telemetry Pill Bar */}
            <div className="glass-card" style={{
              padding: '1rem 1.4rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              background: 'rgba(15, 23, 42, 0.65)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span className="led-indicator led-green"></span>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Moisture</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>{soilMoisture.toFixed(1)}%</div>
                </div>
              </div>

              <div style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }}></div>

              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Soil Temp</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>{temperature.toFixed(1)}°C</div>
              </div>

              <div style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }}></div>

              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>AI Decision</div>
                <div style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: 700, 
                  color: aiInference.irrigationRequired ? '#f87171' : '#4ade80',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}>
                  {aiInference.irrigationRequired ? 'WATER REQUIRED' : 'OPTIMAL'}
                </div>
              </div>

              <div style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }}></div>

              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Pump Status</div>
                <div style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: 800, 
                  color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)',
                }}>
                  {pumpStatus ? '⚡ RUNNING' : 'IDLE (OFF)'}
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Visual: Dynamic Interactive Showcase Card */}
          <div style={{ position: 'relative' }}>
            <div className="glass-card" style={{
              padding: '2rem',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(9, 13, 22, 0.95) 100%)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75)',
            }}>
              {/* Card Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '1.2rem',
                borderBottom: '1px solid var(--border-subtle)',
                marginBottom: '1.5rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--green-glow)'
                  }}>
                    <Zap size={16} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Telemetry Hub & Edge ML</h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ESP32-WROOM-32 Node • Realtime Influx</p>
                  </div>
                </div>
                <span className="badge-tag" style={{ margin: 0, fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>
                  <span className="led-indicator led-green" style={{ width: '6px', height: '6px' }}></span>
                  <span>92% ML Confidence</span>
                </span>
              </div>

              {/* Graphic Stage */}
              <div style={{
                height: '240px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.08) 0%, rgba(15, 23, 42, 0) 70%)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                marginBottom: '1.5rem',
                overflow: 'hidden',
              }}>
                {/* SVG Visual: Dynamic Plant Graphic */}
                <svg width="220" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Pot Base */}
                  <path d="M60 145 L140 145 L130 185 L70 185 Z" fill="#1e293b" stroke="#334155" strokeWidth="2.5" />
                  <path d="M55 140 L145 140 L145 145 L55 145 Z" fill="#334155" />
                  
                  {/* Soil Line */}
                  <ellipse cx="100" cy="144" rx="38" ry="6" fill={soilMoisture < 35 ? "#78350f" : "#14532d"} opacity="0.9" />

                  {/* Stem */}
                  <path 
                    d="M100 142 Q98 100 100 65" 
                    stroke={soilMoisture < 25 ? "#ca8a04" : "#22c55e"} 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                  />

                  {/* Left Leaf */}
                  <path 
                    d="M100 105 C75 95 65 115 70 125 C80 128 95 118 100 105 Z" 
                    fill={soilMoisture < 25 ? "#eab308" : "#10b981"} 
                    opacity="0.9"
                    style={{
                      transformOrigin: '100px 105px',
                      transform: soilMoisture < 25 ? 'rotate(18deg)' : 'rotate(0deg)',
                      transition: 'all 0.6s ease'
                    }}
                  />

                  {/* Right Leaf */}
                  <path 
                    d="M100 85 C125 75 135 95 130 105 C120 108 105 98 100 85 Z" 
                    fill={soilMoisture < 25 ? "#ca8a04" : "#22c55e"} 
                    opacity="0.95"
                    style={{
                      transformOrigin: '100px 85px',
                      transform: soilMoisture < 25 ? 'rotate(-18deg)' : 'rotate(0deg)',
                      transition: 'all 0.6s ease'
                    }}
                  />

                  {/* Top Sprout Leaf */}
                  <path 
                    d="M100 65 C88 45 112 45 100 65 Z" 
                    fill={soilMoisture < 25 ? "#eab308" : "#4ade80"} 
                  />

                  {/* Animated Water Droplets when pump is active */}
                  {pumpStatus && (
                    <g>
                      <circle cx="100" cy="120" r="3.5" fill="#38bdf8" opacity="0.9">
                        <animate attributeName="cy" values="70;140" dur="0.9s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.9;0" dur="0.9s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="92" cy="110" r="2.5" fill="#06b6d4" opacity="0.8">
                        <animate attributeName="cy" values="75;140" dur="1.1s" begin="0.3s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.8;0" dur="1.1s" begin="0.3s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="108" cy="115" r="3" fill="#38bdf8" opacity="0.85">
                        <animate attributeName="cy" values="72;140" dur="1.0s" begin="0.6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.85;0" dur="1.0s" begin="0.6s" repeatCount="indefinite" />
                      </circle>
                    </g>
                  )}
                </svg>

                {/* Floating Telemetry Badges */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.72rem',
                }}>
                  <div style={{ color: 'var(--text-muted)' }}>Root Hydration</div>
                  <div style={{ fontWeight: 700, color: soilMoisture < 35 ? '#f87171' : 'var(--green-glow)' }}>
                    {soilMoisture.toFixed(0)}% • {soilMoisture < 35 ? 'Drought Alert' : 'Optimal'}
                  </div>
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.72rem',
                }}>
                  <div style={{ color: 'var(--text-muted)' }}>DC Pump Relay</div>
                  <div style={{ fontWeight: 700, color: pumpStatus ? 'var(--cyan-glow)' : 'var(--text-muted)' }}>
                    {pumpStatus ? '💧 Pumping Fluid (100 L/H)' : '⏸ Closed / Rest State'}
                  </div>
                </div>
              </div>

              {/* Real-Time Inference Strip */}
              <div style={{
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem 1rem',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.8rem',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Model Evaluation:</span>
                  <span style={{ fontWeight: 700, color: '#fff' }}>Decision Tree Node #2</span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontStyle: 'italic' }}>
                  "{aiInference.primaryReason.slice(0, 110)}..."
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Key Statistics Cards Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.2rem',
          marginTop: '4rem',
        }}>
          {/* Stat 1 */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(16, 185, 129, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--green-glow)',
              flexShrink: 0,
            }}>
              <TrendingDown size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>35%</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Estimated Water Saving</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>vs conventional fixed timers</div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(6, 182, 212, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--cyan-glow)',
              flexShrink: 0,
            }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>92%</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>AI Prediction Accuracy</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trained on agronomy datasets</div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(56, 189, 248, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8',
              flexShrink: 0,
            }}>
              <Activity size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>Real-Time</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>IoT Sensor Telemetry</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Soil moisture, temp & humidity</div>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--amber-primary)',
              flexShrink: 0,
            }}>
              <Zap size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>Automated</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Closed-Loop Irrigation</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Zero manual intervention needed</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
