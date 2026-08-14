import React from 'react';
import { futureScopeItems } from '../data/futureScopeData';
import { 
  Compass, 
  CloudRain, 
  Sprout, 
  Sun, 
  Radio, 
  Camera, 
  Smartphone, 
  FlaskConical, 
  Cpu,
  ArrowUpRight
} from 'lucide-react';

const iconMap = {
  CloudRain,
  Sprout,
  Sun,
  Radio,
  Camera,
  Smartphone,
  FlaskConical,
  Cpu
};

export default function FutureScope() {
  return (
    <section id="future-scope" className="section-wrapper">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <Compass size={13} />
            <span>Engineering Roadmap</span>
          </div>
          <h2 className="section-title">Future Scope &amp; Industrial Scalability</h2>
          <p className="section-desc">
            Strategic expansion milestones to scale this Tinkering Lab prototype into commercial precision agriculture, multi-crop smart farms, and off-grid solar deployments.
          </p>
        </div>

        {/* 8 Future Scope Grid Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.4rem',
        }}>
          {futureScopeItems.map((item) => {
            const Icon = iconMap[item.iconName] || Cpu;

            return (
              <div
                key={item.id}
                className="glass-card"
                style={{
                  padding: '1.6rem',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                  }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(16, 185, 129, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--green-glow)',
                    }}>
                      <Icon size={20} />
                    </div>

                    <span style={{
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '0.2rem 0.55rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--cyan-glow)',
                      border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}>
                      {item.readiness}
                    </span>
                  </div>

                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                    {item.category}
                  </span>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', margin: '0.2rem 0 0.5rem 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.76rem',
                  color: 'var(--green-glow)',
                  fontWeight: 600,
                  paddingTop: '0.8rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}>
                  <span>Architecture Planned</span>
                  <ArrowUpRight size={13} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
