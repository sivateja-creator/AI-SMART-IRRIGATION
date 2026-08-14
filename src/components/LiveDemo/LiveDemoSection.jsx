import React from 'react';
import { Activity, Sparkles, Sliders } from 'lucide-react';
import SensorCards from './SensorCards';
import PlantVisualizer from './PlantVisualizer';
import AiDecisionCard from './AiDecisionCard';
import ActuatorCard from './ActuatorCard';
import DemoControls from './DemoControls';

export default function LiveDemoSection() {
  return (
    <section id="live-demo" className="section-wrapper" style={{ background: 'rgba(8, 12, 20, 0.6)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <Activity size={13} />
            <span>Interactive Lab Station</span>
          </div>
          <h2 className="section-title">Live AI Smart Irrigation Demonstration</h2>
          <p className="section-desc">
            Directly interact with the virtual ESP32 sensor cluster and Decision Tree machine learning model. Simulate dry, optimal, and saturated soil conditions to observe automated closed-loop pump control in real time.
          </p>
        </div>

        {/* 1. Large Real-Time Sensor Cards */}
        <div style={{ marginBottom: '1.8rem' }}>
          <SensorCards />
        </div>

        {/* 2. Interactive Plant Visualizer, AI Decision, and Actuator Controls */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '1.8rem',
          marginBottom: '1.8rem',
        }} className="demo-center-grid">
          {/* Plant Dynamic Visualizer */}
          <PlantVisualizer />

          {/* AI Decision Card */}
          <AiDecisionCard />

          {/* Actuator & Relay Card */}
          <ActuatorCard />
        </div>

        {/* 3. Demo Controls & 25-30s Automated Demo Cycle */}
        <div>
          <DemoControls />
        </div>

      </div>

      <style>{`
        @media (min-width: 1100px) {
          .demo-center-grid {
            grid-template-columns: 1fr 1.15fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
