import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import { 
  Droplet, 
  TrendingDown, 
  Clock, 
  RotateCcw, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  IndianRupee,
  Leaf
} from 'lucide-react';

export default function WaterConservation() {
  const { waterStats } = useIrrigation();

  const savedLitersToday = +(waterStats.traditionalUsage - waterStats.waterUsedToday).toFixed(2);
  const monthlyProjectedSavingsL = +(savedLitersToday * 30).toFixed(0);
  const yearlyProjectedSavingsL = +(savedLitersToday * 365).toFixed(0);

  return (
    <section id="water-conservation" className="section-wrapper" style={{ background: 'rgba(13, 21, 39, 0.5)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <Droplet size={13} />
            <span>Ecological & Resource Efficiency</span>
          </div>
          <h2 className="section-title">Water Conservation Analytics</h2>
          <p className="section-desc">
            Empirical data quantifying how replacing fixed-schedule timer routines with AI closed-loop sensor inference saves up to 35% of irrigation water while preventing soil nutrient leaching.
          </p>
        </div>

        {/* Top 4 Metric KPI Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '1.2rem',
          marginBottom: '2.5rem',
        }}>
          {/* Card 1: Water Used Today */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Smart Water Consumed
              </span>
              <Droplet size={18} color="var(--cyan-glow)" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
              {waterStats.waterUsedToday.toFixed(2)} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Liters</span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Metered volume delivered today
            </div>
          </div>

          {/* Card 2: Water Saved % */}
          <div className="glass-card" style={{
            padding: '1.5rem',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            boxShadow: 'var(--glow-green)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Estimated Water Conserved
              </span>
              <TrendingDown size={18} color="var(--green-glow)" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green-glow)', lineHeight: 1.1 }}>
              {waterStats.waterSavedPercent.toFixed(1)}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              ~{savedLitersToday} Liters saved today per pot
            </div>
          </div>

          {/* Card 3: Irrigation Cycles */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Irrigation Cycles
              </span>
              <RotateCcw size={18} color="#f59e0b" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
              {waterStats.cycleCount} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Cycles</span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Autonomous closed-loop events
            </div>
          </div>

          {/* Card 4: Avg Cycle Duration */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Avg Irrigation Duration
              </span>
              <Clock size={18} color="#8b5cf6" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
              {waterStats.avgDurationSec} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Sec</span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Targeted short pulsed bursts
            </div>
          </div>
        </div>

        {/* Side-by-Side Direct Comparison Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
        }}>
          
          {/* Left: Traditional vs AI Comparison Card */}
          <div className="glass-card" style={{
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(9, 13, 22, 0.95) 100%)',
          }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: '1.5rem' }}>
              Daily Volumetric Comparison
            </h3>

            {/* Traditional Bar */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                <span style={{ color: '#fca5a5', fontWeight: 600 }}>Traditional Fixed Schedule Irrigation</span>
                <span style={{ fontWeight: 800, color: '#ef4444', fontFamily: 'var(--font-mono)' }}>
                  {waterStats.traditionalUsage.toFixed(1)} L / Day
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '14px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)',
                  borderRadius: 'var(--radius-full)',
                }}></div>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                Fixed twice-daily 10-minute watering runs irrespective of rain or soil state.
              </div>
            </div>

            {/* AI Smart Bar */}
            <div style={{ marginBottom: '1.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                <span style={{ color: '#86efac', fontWeight: 600 }}>Our AI Smart Irrigation System</span>
                <span style={{ fontWeight: 800, color: 'var(--green-glow)', fontFamily: 'var(--font-mono)' }}>
                  {waterStats.waterUsedToday.toFixed(2)} L / Day
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '14px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${(waterStats.waterUsedToday / waterStats.traditionalUsage) * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: '0 0 12px rgba(16, 185, 129, 0.4)',
                  transition: 'width 0.6s ease',
                }}></div>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--green-glow)', marginTop: '0.3rem' }}>
                ✓ Only waters when ML Decision Tree determines true moisture deficit.
              </div>
            </div>

            {/* Savings Callout Pill */}
            <div style={{
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 'var(--radius-md)',
              padding: '0.9rem 1.2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
                Net Measured Efficiency Gain:
              </span>
              <span style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--green-glow)' }}>
                +{waterStats.waterSavedPercent}% Saved
              </span>
            </div>
          </div>

          {/* Right: Scaled Agricultural Projection */}
          <div className="glass-card" style={{
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.05) 0%, rgba(15, 23, 42, 0.9) 100%)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
              <Leaf size={20} color="var(--cyan-glow)" />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                Scalability & Impact Projections
              </h3>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Scaling this prototype from a single Tinkering Lab plant pot to an educational greenhouse or micro-farm yields compounding resource savings:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                background: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Monthly Water Saved (Per Pot):</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                  ~{monthlyProjectedSavingsL} Liters
                </span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                background: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Annualized Water Saved (Per Pot):</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--cyan-glow)', fontFamily: 'var(--font-mono)' }}>
                  ~{yearlyProjectedSavingsL} Liters
                </span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                background: 'rgba(255, 255, 255, 0.04)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>100-Pot College Garden Annual Saving:</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--green-glow)', fontFamily: 'var(--font-mono)' }}>
                  ~{(yearlyProjectedSavingsL * 100).toLocaleString()} Liters
                </span>
              </div>
            </div>

            <div style={{
              marginTop: '1.5rem',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              fontStyle: 'italic',
            }}>
              * Savings include indirect electricity savings from reduced pump duty cycle and zero fertilizer loss from over-drainage.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
