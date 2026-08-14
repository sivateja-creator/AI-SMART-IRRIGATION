import React, { useState } from 'react';
import { hardwareComponents } from '../../data/hardwareComponents';
import { Cpu, Zap, Activity, Info, ChevronRight, Check, AlertCircle, Wrench } from 'lucide-react';
import BudgetSection from './BudgetSection';

export default function HardwareSection() {
  const [activeComponentId, setActiveComponentId] = useState('esp32');

  const selectedComp = hardwareComponents.find(c => c.id === activeComponentId) || hardwareComponents[0];

  return (
    <section id="hardware" className="section-wrapper" style={{ background: 'rgba(13, 21, 39, 0.45)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag badge-cyan">
            <Cpu size={13} />
            <span>Hardware Schematics & BOM</span>
          </div>
          <h2 className="section-title">IoT Hardware & Circuit Interconnects</h2>
          <p className="section-desc">
            Low-cost, robust embedded engineering prototype combining the ESP32 microcontroller, capacitive soil dielectric sensor, optocoupled relay, and hydraulic pump circuit.
          </p>
        </div>

        {/* Interactive Hardware Selector & Deep Inspector */}
        <div className="glass-card" style={{
          padding: '2.2rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(9, 13, 22, 0.95) 100%)',
          marginBottom: '3rem',
        }}>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.8rem',
            paddingBottom: '1.2rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="led-indicator led-cyan"></span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                Interactive Hardware Component Explorer
              </h3>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Click any module to inspect pinouts, operating voltage, purpose, and cost
            </div>
          </div>

          {/* Component Selection Chips */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.8rem',
            marginBottom: '2rem',
          }}>
            {hardwareComponents.map((comp) => {
              const isSelected = activeComponentId === comp.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => setActiveComponentId(comp.id)}
                  style={{
                    background: isSelected ? 'rgba(6, 182, 212, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${isSelected ? comp.color : 'var(--border-subtle)'}`,
                    borderRadius: 'var(--radius-md)',
                    padding: '0.8rem 1rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    boxShadow: isSelected ? `0 0 15px ${comp.color}25` : 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <span style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: comp.color,
                      textTransform: 'uppercase',
                    }}>
                      {comp.badge}
                    </span>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                      ₹{comp.approxCostINR}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: isSelected ? '#fff' : 'var(--text-secondary)', lineHeight: 1.25 }}>
                    {comp.name.split(' ')[0]} {comp.name.split(' ')[1]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Component Technical Card */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.8rem',
            border: `1px solid ${selectedComp.color}40`,
          }}>
            {/* Top row */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.2rem',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
                  <span style={{
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-full)',
                    background: `${selectedComp.color}20`,
                    color: selectedComp.color,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    border: `1px solid ${selectedComp.color}40`
                  }}>
                    {selectedComp.badge}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Operating Voltage: <strong style={{ color: '#fff' }}>{selectedComp.voltage}</strong>
                  </span>
                </div>
                <h4 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
                  {selectedComp.name}
                </h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--cyan-glow)', fontWeight: 600 }}>
                  Role: {selectedComp.role}
                </div>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 1rem',
                border: '1px solid var(--border-subtle)',
                textAlign: 'right',
              }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Estimated Component Price</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--green-glow)', fontFamily: 'var(--font-mono)' }}>
                  ₹{selectedComp.approxCostINR}
                </div>
              </div>
            </div>

            {/* Specs & Pinout Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.2rem',
              marginBottom: '1.2rem',
            }}>
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.3rem' }}>
                  Hardware Specifications:
                </div>
                <p style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  {selectedComp.specs}
                </p>
              </div>

              <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.3rem' }}>
                  Circuit Pinout / Wiring Role:
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--cyan-glow)', fontFamily: 'var(--font-mono)', lineHeight: 1.5 }}>
                  {selectedComp.pinout}
                </p>
              </div>
            </div>

            {/* Purpose & Troubleshooting Note */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <strong style={{ color: '#fff' }}>Purpose in System: </strong>
                {selectedComp.purpose}
              </div>

              <div style={{
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.8rem',
                color: '#fde68a'
              }}>
                <Wrench size={16} color="var(--amber-primary)" style={{ flexShrink: 0 }} />
                <span><strong>Tinkering Lab Tip: </strong> {selectedComp.troubleshooting}</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bill of Materials & Budget Table */}
        <BudgetSection />

      </div>
    </section>
  );
}
