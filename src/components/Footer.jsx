import React from 'react';
import { Sprout, GraduationCap, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'rgba(4, 7, 14, 0.95)',
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '4rem',
      paddingBottom: '2.5rem',
    }}>
      <div className="container">
        
        {/* Top Footer Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          
          {/* Col 1: Project Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(16, 185, 129, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--green-glow)'
              }}>
                <Sprout size={20} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#fff' }}>
                AGRI<span style={{ color: 'var(--green-primary)' }}>AI</span> IRRIGATOR
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.2rem' }}>
              An innovative B.Tech AI &amp; DS Tinkering Lab project demonstrating closed-loop precision irrigation using machine learning inference and ESP32 IoT hardware.
            </p>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Project ID: <strong>TL-AIDS-2026-042</strong>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
              Project Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.84rem' }}>
              <a href="#overview" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Problem vs Solution</a>
              <a href="#architecture" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>System Architecture</a>
              <a href="#live-demo" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Live AI Simulation</a>
              <a href="#telemetry-charts" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Telemetry Charts</a>
              <a href="#ai-model" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Decision Tree &amp; Dataset</a>
              <a href="#hardware" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Hardware &amp; Budget BOM</a>
            </div>
          </div>

          {/* Col 3: Academic Department */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
              Academic Department
            </h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.8rem' }}>
              Department of Artificial Intelligence &amp; Data Science<br />
              Tinkering &amp; Innovation Laboratory
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.75rem',
              color: 'var(--green-glow)',
              background: 'rgba(16, 185, 129, 0.12)',
              padding: '0.3rem 0.7rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(16, 185, 129, 0.3)'
            }}>
              <GraduationCap size={14} />
              <span>B.Tech Engineering Practicum</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
        }}>
          <div>
            © 2026 AI-Powered Smart Irrigation &amp; Plant Health Prediction System. Built for Tinkering Lab.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.4rem 0.8rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.75rem',
            }}
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </button>
        </div>

      </div>
    </footer>
  );
}
