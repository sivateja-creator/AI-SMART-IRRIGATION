import React, { useState } from 'react';
import { 
  Play, 
  Video, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Cpu, 
  Droplet, 
  BrainCircuit, 
  ToggleRight, 
  Radio,
  Maximize2
} from 'lucide-react';
import { useIrrigation } from '../context/IrrigationContext';

export default function DemoVideo() {
  const { startAutomatedDemoCycle, autoDemo } = useIrrigation();
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const demoSteps = [
    { step: 1, title: 'Sensor Detects Dry Soil', desc: 'Capacitive probe outputs higher analog voltage as soil dielectric permittivity falls below calibrated threshold.', icon: Droplet, color: '#ef4444' },
    { step: 2, title: 'ESP32 Collects Data', desc: 'ADC1 channel samples voltage; DHT11 registers current ambient temperature and relative humidity.', icon: Cpu, color: '#06b6d4' },
    { step: 3, title: 'AI Analyzes Sensor Values', desc: 'Edge ML Decision Tree model processes multi-factor telemetry vector in under 10 milliseconds.', icon: BrainCircuit, color: '#8b5cf6' },
    { step: 4, title: 'AI Predicts Irrigation Need', desc: 'Classifier outputs discrete class: "IRRIGATION REQUIRED" with high statistical confidence.', icon: Sparkles, color: '#f59e0b' },
    { step: 5, title: 'Relay Activates', desc: 'ESP32 drives GPIO26 LOW, closing optocoupled relay contacts with galvanic isolation.', icon: ToggleRight, color: '#38bdf8' },
    { step: 6, title: 'Pump Supplies Water', desc: 'Submersible 5V DC pump draws fluid from reservoir and discharges via drip irrigation tubing.', icon: Droplet, color: '#06b6d4' },
    { step: 7, title: 'Moisture Increases', desc: 'Soil hydration steadily rises back to optimal range (45%–65% VWC), quenching root zone.', icon: CheckCircle2, color: '#10b981' },
    { step: 8, title: 'AI Stops Irrigation', desc: 'Model detects threshold satisfied, predicts "IRRIGATION NOT REQUIRED", and cuts pump power.', icon: CheckCircle2, color: '#22c55e' }
  ];

  return (
    <section id="demo-video" className="section-wrapper" style={{ background: 'rgba(13, 21, 39, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag badge-cyan">
            <Video size={13} />
            <span>Hardware Execution</span>
          </div>
          <h2 className="section-title">Project Demonstration &amp; Lifecycle</h2>
          <p className="section-desc">
            Visual walkthrough of the complete physical hardware demonstration sequence and the 8-step closed-loop automation lifecycle.
          </p>
        </div>

        {/* Video Player Showcase Placeholder */}
        <div className="glass-card" style={{
          padding: '2.5rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(9, 13, 22, 0.95) 100%)',
          marginBottom: '3.5rem',
        }}>
          
          <div style={{
            position: 'relative',
            width: '100%',
            height: '420px',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            background: '#040711',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {/* Background Graphic Overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at center, rgba(6, 182, 212, 0.15) 0%, rgba(16, 185, 129, 0.08) 40%, #040711 90%)',
              opacity: 0.8,
            }}></div>

            {/* Video Placeholder Content */}
            <div style={{
              position: 'relative',
              zIndex: 2,
              textAlign: 'center',
              maxWidth: '520px',
              padding: '2rem',
            }}>
              <button
                onClick={() => {
                  setIsPlayingVideo(true);
                  startAutomatedDemoCycle();
                }}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                  border: 'none',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)',
                  marginBottom: '1.2rem',
                  transition: 'transform var(--transition-fast)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <Play size={34} fill="currentColor" style={{ marginLeft: '4px' }} />
              </button>

              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
                Watch Live Hardware Demonstration
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
                Click to launch the animated end-to-end hardware simulation or embed your physical lab video recording here.
              </p>

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.75rem',
                color: 'var(--cyan-glow)',
                background: 'rgba(6, 182, 212, 0.12)',
                padding: '0.3rem 0.8rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(6, 182, 212, 0.25)'
              }}>
                <span>Ready for Lab Recorded MP4 / YouTube Embed</span>
              </div>
            </div>

            {/* Video Player Bottom Controls Bar Simulation */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '0.8rem 1.2rem',
              background: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.8) 100%)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.75rem',
              color: 'var(--text-muted)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span className="led-indicator led-green" style={{ width: '6px', height: '6px' }}></span>
                <span>Tinkering Lab Prototype Rig • 1080p 60fps</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)' }}>00:28 / 00:28</div>
            </div>
          </div>

        </div>

        {/* 8-Step Chronological Execution Timeline */}
        <div>
          <h3 style={{
            fontSize: '1.3rem',
            fontWeight: 800,
            color: '#fff',
            marginBottom: '1.5rem',
            textAlign: 'center',
          }}>
            8-Step Automated Closed-Loop Timeline
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.2rem',
          }}>
            {demoSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="glass-card"
                  style={{
                    padding: '1.4rem',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.8rem',
                    }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: 'var(--radius-sm)',
                        background: `${step.color}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: step.color,
                      }}>
                        <Icon size={16} />
                      </div>
                      <span style={{
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        color: 'var(--text-muted)'
                      }}>
                        Step {step.step}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '0.4rem' }}>
                      {step.title}
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
