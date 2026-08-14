import React, { useState } from 'react';
import { 
  Sprout, 
  Cpu, 
  Activity, 
  Play, 
  Award, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  Layers, 
  Sliders,
  DollarSign,
  Users,
  Database
} from 'lucide-react';
import { useIrrigation, CROP_PROFILES } from '../context/IrrigationContext';

export default function Navbar() {
  const { 
    isMuted, 
    toggleSound, 
    setJudgesModeOpen, 
    startAutomatedDemoCycle, 
    autoDemo,
    selectedCrop,
    setSelectedCrop
  } = useIrrigation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Live AI Demo', href: '#live-demo' },
    { name: 'Telemetry Charts', href: '#telemetry-charts' },
    { name: 'Water Saving', href: '#water-conservation' },
    { name: 'AI Model & Data', href: '#ai-model' },
    { name: 'Hardware & BOM', href: '#hardware' },
    { name: 'Team', href: '#team' },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(8, 12, 20, 0.88)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '4.5rem',
      }}>
        {/* Brand & Lab Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--green-glow)',
            boxShadow: 'var(--glow-green)'
          }}>
            <Sprout size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '-0.01em', color: '#fff' }}>
                AGRI<span style={{ color: 'var(--green-primary)' }}>AI</span> IRRIGATOR
              </span>
              <span style={{
                fontSize: '0.68rem',
                padding: '0.15rem 0.45rem',
                background: 'rgba(6, 182, 212, 0.15)',
                color: 'var(--cyan-glow)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                textTransform: 'uppercase'
              }}>
                ESP32 IoT
              </span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="led-indicator led-green" style={{ width: '6px', height: '6px' }}></span>
              <span>B.Tech AI & DS • Tinkering Lab</span>
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.2rem' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.85rem',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color var(--transition-fast)',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={isMuted ? "Unmute sound effects (Relay click & alerts)" : "Mute sound effects"}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isMuted ? 'var(--text-muted)' : 'var(--green-glow)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>

          {/* Quick Auto Demo Button */}
          <button
            onClick={startAutomatedDemoCycle}
            disabled={autoDemo.isRunning}
            className="btn btn-sm btn-cyan"
            style={{
              display: 'inline-flex',
              padding: '0.45rem 0.85rem',
              fontSize: '0.82rem',
              fontWeight: 600,
            }}
          >
            <Play size={14} fill={autoDemo.isRunning ? "none" : "currentColor"} />
            <span>{autoDemo.isRunning ? `Demo (${autoDemo.timeRemaining}s)` : 'Run 25s Demo'}</span>
          </button>

          {/* Judges / Presentation Mode Button */}
          <button
            onClick={() => setJudgesModeOpen(true)}
            className="btn btn-sm btn-primary"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
              fontWeight: 700,
              fontSize: '0.82rem',
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
            }}
          >
            <Award size={15} />
            <span>Judges Mode</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="mobile-menu-toggle"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '0.4rem',
              display: 'none',
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-medium)',
          padding: '1.2rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                textDecoration: 'none',
                padding: '0.3rem 0',
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

      {/* Global CSS for desktop-nav display */}
      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
        }
        @media (max-width: 1023px) {
          .mobile-menu-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
