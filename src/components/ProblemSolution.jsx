import React from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Droplet, 
  Cpu, 
  Clock, 
  Activity, 
  TrendingDown, 
  Leaf, 
  XCircle, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ProblemSolution() {
  const problems = [
    { title: 'Rigid Timer Schedules', desc: 'Waters on static clocks regardless of whether soil is already saturated by rain or depleted by heatwaves.' },
    { title: 'Severe Water Wastage', desc: 'Up to 50% of applied water is lost through surface runoff, evaporation, or deep soil percolation.' },
    { title: 'Zero Health Monitoring', desc: 'Root hypoxia and water stress remain undetectable until irreversible leaf yellowing and necrosis appear.' },
    { title: 'High Manual Labor', desc: 'Requires continuous physical inspection and arbitrary manual pump switching by garden staff.' }
  ];

  const solutions = [
    { title: 'Real-Time Sensor Telemetry', desc: 'Capacitive dielectric soil probe and DHT11 capture continuous moisture, temperature, and relative humidity.' },
    { title: 'Machine Learning Classification', desc: 'Decision Tree AI calculates precise evapotranspiration demand and predicts exact irrigation necessity.' },
    { title: 'Automated ESP32 Closed-Loop', desc: 'Microcontroller autonomously toggles the optocoupled relay and submersible pump with zero human latency.' },
    { title: 'Water Conservation & Health Scoring', desc: 'Delivers estimated 35% water savings while monitoring root stress scores to ensure maximum plant vigor.' }
  ];

  return (
    <section id="overview" className="section-wrapper" style={{ background: 'rgba(13, 21, 39, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <Activity size={13} />
            <span>Problem vs Solution</span>
          </div>
          <h2 className="section-title">Reinventing Irrigation Through Intelligence</h2>
          <p className="section-desc">
            Traditional timer-based irrigation methods waste vast volumes of water and fail to respond to environmental shifts. Our system pairs edge IoT telemetry with Machine Learning to ensure plants receive water only when truly needed.
          </p>
        </div>

        {/* Comparison Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '3.5rem',
        }}>
          
          {/* Traditional Card */}
          <div className="glass-card" style={{
            padding: '2.2rem',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            background: 'linear-gradient(180deg, rgba(239, 68, 68, 0.05) 0%, rgba(15, 23, 42, 0.8) 100%)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(239, 68, 68, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ef4444'
              }}>
                <XCircle size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: '#fca5a5' }}>Traditional Irrigation</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Conventional Timer / Manual Approach</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {problems.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.9rem' }}>
                  <div style={{ color: '#ef4444', flexShrink: 0, marginTop: '2px' }}>
                    <AlertTriangle size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#f1f5f9', marginBottom: '0.2rem' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '2rem',
              padding: '0.9rem 1.1rem',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontSize: '0.82rem', color: '#fca5a5', fontWeight: 600 }}>Daily Water Waste Profile:</span>
              <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ef4444' }}>~4.8 Liters / Pot / Day</span>
            </div>
          </div>

          {/* AI Solution Card */}
          <div className="glass-card" style={{
            padding: '2.2rem',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 23, 42, 0.8) 100%)',
            boxShadow: 'var(--glow-green)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(16, 185, 129, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--green-glow)'
              }}>
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: '#86efac' }}>Our AI-Powered System</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--green-glow)' }}>ESP32 + ML Classification + Health Analytics</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {solutions.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.9rem' }}>
                  <div style={{ color: 'var(--green-glow)', flexShrink: 0, marginTop: '2px' }}>
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#fff', marginBottom: '0.2rem' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '2rem',
              padding: '0.9rem 1.1rem',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontSize: '0.82rem', color: '#86efac', fontWeight: 600 }}>Optimized Smart Profile:</span>
              <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--green-glow)' }}>~3.1 L/Day (35% Conserved)</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
