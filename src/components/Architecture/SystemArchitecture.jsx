import React, { useState } from 'react';
import { 
  Sprout, 
  Cpu, 
  Layers, 
  Activity, 
  Binary, 
  BrainCircuit, 
  ToggleRight, 
  Droplet, 
  LayoutDashboard, 
  Check, 
  ArrowDown, 
  ArrowRight,
  Info,
  ChevronRight
} from 'lucide-react';

export default function SystemArchitecture() {
  const [selectedNode, setSelectedNode] = useState(3); // Default ML Model node

  const architectureNodes = [
    {
      id: 0,
      title: 'Plant Pot Environment',
      subtitle: 'Living Bio-Substrate',
      icon: Sprout,
      color: '#10b981',
      badge: 'Physical Zone',
      tech: 'Soil Root Microbiome',
      details: 'The botanical root zone requires precise soil water potential between -30 kPa to -50 kPa. Changes in soil moisture and ambient transpiration alter plant vigor and metabolic health.'
    },
    {
      id: 1,
      title: 'Sensors (Soil + DHT11)',
      subtitle: 'Analog & Digital Probes',
      icon: Activity,
      color: '#06b6d4',
      badge: 'Data Acquisition',
      tech: 'Capacitive ADC & 1-Wire',
      details: 'Capacitive Soil Sensor produces 1.2V-3.0V analog output proportional to dielectric constant. DHT11 digital thermistor & capacitive polymer capture temp (°C) and humidity (%RH).'
    },
    {
      id: 2,
      title: 'ESP32 Microcontroller',
      subtitle: 'IoT Edge Gateway',
      icon: Cpu,
      color: '#38bdf8',
      badge: 'Edge Compute',
      tech: 'Dual Core @ 240MHz',
      details: 'ESP32 ADC1 samples analog voltage at 12-bit resolution (0-4095), normalizes values, computes moving average filters, and serializes packets for local inference and dashboard telemetry.'
    },
    {
      id: 3,
      title: 'Data Preprocessing',
      subtitle: 'Feature Extraction Engine',
      icon: Binary,
      color: '#8b5cf6',
      badge: 'Data Engineering',
      tech: 'Vapor Deficit & Delta Math',
      details: 'Calculates dynamic Vapor Pressure Deficit (VPD), rate-of-moisture decay (ΔM = Prev - Current), and temperature-adjusted evapotranspiration stress coefficient.'
    },
    {
      id: 4,
      title: 'Machine Learning Model',
      subtitle: 'Decision Tree / RF Classifier',
      icon: BrainCircuit,
      color: '#ec4899',
      badge: 'AI Inference',
      tech: 'CART Algorithm (Scikit-Learn)',
      details: 'Evaluates feature vector [Moisture, Temp, Humidity, Prev_Moisture]. Traverses trained threshold nodes with 92.4% test accuracy in <10ms to classify irrigation requirement.'
    },
    {
      id: 5,
      title: 'Irrigation Prediction & Health',
      subtitle: 'Command Output & Risk Score',
      icon: Check,
      color: '#10b981',
      badge: 'Decision Engine',
      tech: 'Confidence & Plant Health Score',
      details: 'Yields discrete decision (IRRIGATION REQUIRED / NOT REQUIRED), assigns statistical confidence (e.g. 94%), and estimates plant stress risk score (0-100%).'
    },
    {
      id: 6,
      title: 'Optocoupled 5V Relay',
      subtitle: 'High-Current Power Switch',
      icon: ToggleRight,
      color: '#f59e0b',
      badge: 'Power Actuation',
      tech: 'Active-LOW Galvanic Isolation',
      details: 'ESP32 GPIO26 asserts LOW logic to trigger optocoupler LED, energizing electromagnetic coil and closing Normally Open (NO) contacts without inductive feedback to MCU.'
    },
    {
      id: 7,
      title: 'Mini DC Water Pump',
      subtitle: 'Hydraulic Drip Delivery',
      icon: Droplet,
      color: '#06b6d4',
      badge: 'Physical Output',
      tech: 'Submersible 3-6V (100 L/H)',
      details: 'Pumps water from reservoir through silicone micro-tubing to drip emitters positioned directly at plant root base, delivering metered hydration until AI threshold is reached.'
    }
  ];

  return (
    <section id="architecture" className="section-wrapper">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag badge-cyan">
            <Layers size={13} />
            <span>End-to-End Pipeline</span>
          </div>
          <h2 className="section-title">System Architecture & Data Flow</h2>
          <p className="section-desc">
            Complete closed-loop engineering architecture detailing data acquisition, edge microcontroller processing, machine learning classification, and automated hydraulic actuation.
          </p>
        </div>

        {/* Animated Architecture Pipeline Diagram */}
        <div className="glass-card" style={{
          padding: '2.5rem 2rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(9, 13, 22, 0.95) 100%)',
          marginBottom: '2.5rem',
        }}>
          
          {/* Top Info Banner */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
            paddingBottom: '1.2rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="led-indicator led-cyan"></span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                Interactive Closed-Loop Dataflow Pipeline
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Click any architecture node below to inspect hardware specs and protocol details
            </div>
          </div>

          {/* Pipeline Nodes Flow (Horizontal on desktop, vertical on mobile) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            position: 'relative',
          }}>
            {architectureNodes.map((node, index) => {
              const Icon = node.icon;
              const isSelected = selectedNode === node.id;

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  style={{
                    background: isSelected ? 'rgba(30, 41, 59, 0.9)' : 'rgba(15, 23, 42, 0.6)',
                    border: `1px solid ${isSelected ? node.color : 'rgba(255, 255, 255, 0.08)'}`,
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.2rem 1rem',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    boxShadow: isSelected ? `0 0 20px ${node.color}33` : 'none',
                    position: 'relative',
                  }}
                >
                  {/* Step index badge */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.8rem',
                  }}>
                    <span style={{
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      color: node.color,
                      background: `${node.color}15`,
                      padding: '0.15rem 0.5rem',
                      borderRadius: 'var(--radius-full)',
                      border: `1px solid ${node.color}33`
                    }}>
                      Step 0{index + 1}
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{node.badge}</span>
                  </div>

                  {/* Icon & Title */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.5rem' }}>
                    <div style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: 'var(--radius-md)',
                      background: `${node.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: node.color,
                      flexShrink: 0
                    }}>
                      <Icon size={18} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff', lineHeight: 1.2 }}>
                      {node.title}
                    </div>
                  </div>

                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {node.tech}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Telemetry Stream Fork: Sensors -> ESP32 -> Web Dashboard */}
          <div style={{
            marginTop: '2rem',
            padding: '1rem 1.4rem',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(6, 182, 212, 0.08)',
            border: '1px dashed rgba(6, 182, 212, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ color: 'var(--cyan-glow)' }}>
                <LayoutDashboard size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
                  Telemetry Stream: ESP32 ➔ Cloud / React Web Dashboard
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  Asynchronous REST / WebSocket pipeline transmitting 1-second telemetry buffers for live charts and remote plant diagnosis.
                </div>
              </div>
            </div>
            <span className="badge-tag badge-cyan" style={{ margin: 0 }}>
              Live Telemetry Stream
            </span>
          </div>

        </div>

        {/* Selected Node Inspector Details Box */}
        {selectedNode !== null && (
          <div className="glass-card" style={{
            padding: '1.8rem 2rem',
            border: `1px solid ${architectureNodes[selectedNode].color}55`,
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(13, 21, 39, 0.95) 100%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.8rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--radius-sm)',
                  background: `${architectureNodes[selectedNode].color}25`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: architectureNodes[selectedNode].color
                }}>
                  <Info size={18} />
                </div>
                <h4 style={{ fontSize: '1.1rem', color: '#fff' }}>
                  Architecture Deep-Dive: {architectureNodes[selectedNode].title}
                </h4>
              </div>
              <span style={{
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: architectureNodes[selectedNode].color,
                background: `${architectureNodes[selectedNode].color}15`,
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-sm)'
              }}>
                Module Protocol: {architectureNodes[selectedNode].tech}
              </span>
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {architectureNodes[selectedNode].details}
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
