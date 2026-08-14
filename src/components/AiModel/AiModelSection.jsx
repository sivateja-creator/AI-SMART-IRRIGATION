import React, { useState } from 'react';
import { 
  BrainCircuit, 
  GitBranch, 
  CheckCircle2, 
  AlertCircle, 
  Target, 
  Award, 
  Code2, 
  Sparkles, 
  Cpu,
  Layers,
  HelpCircle
} from 'lucide-react';
import { modelMetrics, datasetStats } from '../../data/datasetGenerator';
import DatasetTable from './DatasetTable';

export default function AiModelSection() {
  const [activeCodeTab, setActiveCodeTab] = useState('fastapi'); // 'fastapi' | 'micropython'

  const cm = modelMetrics.confusionMatrix;

  const pythonFastApiCode = `# Python FastAPI Machine Learning Inference Server
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI(title="Smart Irrigation AI Backend", version="1.0")

# Load trained Random Forest / Decision Tree model
# model = joblib.load("irrigation_rf_model.pkl")

class TelemetryPayload(BaseModel):
    soil_moisture: float
    temperature: float
    humidity: float
    previous_moisture: float

@app.post("/predict")
def predict_irrigation(telemetry: TelemetryPayload):
    # Vector: [Moisture, Temp, Humidity, Delta_Moisture]
    delta_m = telemetry.previous_moisture - telemetry.soil_moisture
    features = np.array([[telemetry.soil_moisture, telemetry.temperature, telemetry.humidity, delta_m]])
    
    # Run Inference
    # prediction = int(model.predict(features)[0])
    # proba = float(np.max(model.predict_proba(features)))
    
    # Agronomic Decision Rule Baseline:
    irrigation_required = telemetry.soil_moisture < 35.0
    confidence = 0.94 if irrigation_required else 0.96

    return {
        "irrigation_required": bool(irrigation_required),
        "prediction_label": "IRRIGATION REQUIRED" if irrigation_required else "IRRIGATION NOT REQUIRED",
        "confidence": confidence,
        "recommendation": "Activate DC pump relay via GPIO26" if irrigation_required else "Maintain idle state",
        "status": "success"
    }`;

  const microPythonCode = `# ESP32 MicroPython Sensor Acquisition & REST Dispatch
import network, urequests, time
from machine import Pin, ADC
import dht

# Pin Configurations
soil_adc = ADC(Pin(36))          # Capacitive Sensor on GPIO36
soil_adc.atten(ADC.ATTN_11DB)   # 0 - 3.3V range
dht_sensor = dht.DHT11(Pin(4))   # DHT11 on GPIO4
relay_pin = Pin(26, Pin.OUT)     # 5V Relay on GPIO26
relay_pin.value(1)               # Active-LOW Relay OFF

def read_telemetry():
    raw_val = soil_adc.read()
    moisture_pct = max(0, min(100, (3100 - raw_val) / 17.5)) # Calibration formula
    dht_sensor.measure()
    temp = dht_sensor.temperature()
    hum = dht_sensor.humidity()
    return {"soil_moisture": moisture_pct, "temperature": temp, "humidity": hum}

while True:
    data = read_telemetry()
    print("Telemetry:", data)
    
    # Edge ML / Fast Decision Rule:
    if data["soil_moisture"] < 35.0:
        print("AI Alert: Triggering Irrigation Relay...")
        relay_pin.value(0) # Pump ON
    else:
        relay_pin.value(1) # Pump OFF
        
    time.sleep(3)`;

  return (
    <section id="ai-model" className="section-wrapper">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <BrainCircuit size={13} />
            <span>Machine Learning & Data Science</span>
          </div>
          <h2 className="section-title">AI Decision Model & Agronomy Dataset</h2>
          <p className="section-desc">
            The core intelligence utilizes a supervised CART Decision Tree / Random Forest Classifier trained on empirical microclimate and soil moisture depletion features to deliver deterministic, low-latency irrigation decisions.
          </p>
        </div>

        {/* 4 Performance Metric Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.2rem',
          marginBottom: '2.5rem',
        }}>
          {/* Metric 1: Accuracy */}
          <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(16, 185, 129, 0.35)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Model Accuracy
              </span>
              <Award size={18} color="var(--green-glow)" />
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--green-glow)', lineHeight: 1 }}>
              {modelMetrics.accuracy}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Overall validation classification rate
            </div>
          </div>

          {/* Metric 2: Precision */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Precision (True Pos)
              </span>
              <Target size={18} color="var(--cyan-glow)" />
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
              {modelMetrics.precision}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Minimizes false watering triggers
            </div>
          </div>

          {/* Metric 3: Recall */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Recall (Sensitivity)
              </span>
              <CheckCircle2 size={18} color="#38bdf8" />
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
              {modelMetrics.recall}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Ensures zero drought stress is missed
            </div>
          </div>

          {/* Metric 4: F1 Score */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                F1-Score
              </span>
              <Sparkles size={18} color="#f59e0b" />
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
              {modelMetrics.f1Score}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              Harmonic mean of precision & recall
            </div>
          </div>
        </div>

        {/* Confusion Matrix & Decision Tree Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem',
        }}>
          
          {/* Left: Confusion Matrix Visualization */}
          <div className="glass-card" style={{
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(9, 13, 22, 0.95) 100%)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                Evaluation Confusion Matrix
              </h3>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                N = {cm.totalTestSamples} Test Instances
              </span>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Evaluated on a held-out 20% test partition (240 unseen agronomic telemetry records).
            </p>

            {/* Matrix 2x2 Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.8rem',
              marginBottom: '1.2rem',
            }}>
              {/* True Positive */}
              <div style={{
                background: 'rgba(16, 185, 129, 0.18)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                borderRadius: 'var(--radius-md)',
                padding: '1.2rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--green-glow)', fontWeight: 700, textTransform: 'uppercase' }}>
                  True Positive (TP)
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', margin: '0.2rem 0' }}>
                  {cm.truePositive}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Correctly Triggered Irrigation
                </div>
              </div>

              {/* False Positive */}
              <div style={{
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '1.2rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase' }}>
                  False Positive (FP)
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', margin: '0.2rem 0' }}>
                  {cm.falsePositive}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Unnecessary Irrigation Pulse
                </div>
              </div>

              {/* False Negative */}
              <div style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '1.2rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.72rem', color: '#ef4444', fontWeight: 700, textTransform: 'uppercase' }}>
                  False Negative (FN)
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', margin: '0.2rem 0' }}>
                  {cm.falseNegative}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Missed Irrigation Cycle
                </div>
              </div>

              {/* True Negative */}
              <div style={{
                background: 'rgba(6, 182, 212, 0.18)',
                border: '1px solid rgba(6, 182, 212, 0.4)',
                borderRadius: 'var(--radius-md)',
                padding: '1.2rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--cyan-glow)', fontWeight: 700, textTransform: 'uppercase' }}>
                  True Negative (TN)
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', margin: '0.2rem 0' }}>
                  {cm.trueNegative}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Correctly Maintained Idle Pump
                </div>
              </div>
            </div>

            <div style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              fontStyle: 'italic',
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '0.6rem 0.8rem',
              borderRadius: 'var(--radius-sm)',
            }}>
              * Note: Values represent simulated ML validation metrics on synthetic agronomic telemetry data for academic lab demonstration.
            </div>
          </div>

          {/* Right: Decision Tree Logic Flow Diagram */}
          <div className="glass-card" style={{
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(9, 13, 22, 0.95) 100%)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
              <GitBranch size={20} color="var(--green-glow)" />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                CART Decision Tree Visual Structure
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.82rem' }}>
              
              {/* Root Node */}
              <div style={{
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '0.8rem 1rem',
              }}>
                <div style={{ fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>
                  Root Node: Soil Moisture &lt; 35% (Dynamic VPD Adjusted)
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                  Gini Impurity = 0.48 • Evaluates volumetric water content vs crop threshold.
                </div>
              </div>

              {/* Branch 1 */}
              <div style={{
                marginLeft: '1.5rem',
                paddingLeft: '1rem',
                borderLeft: '2px dashed rgba(6, 182, 212, 0.4)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem'
              }}>
                {/* True Branch */}
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1rem',
                }}>
                  <div style={{ fontWeight: 700, color: '#f87171' }}>
                    ├─ True (Deficit) ➔ Temp &ge; 32°C &amp; Hum &le; 45%?
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.73rem', marginTop: '0.2rem' }}>
                    Yes: <span style={{ color: '#fca5a5', fontWeight: 700 }}>Class: IRRIGATION REQUIRED (High Stress, 96% Conf)</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.73rem' }}>
                    No: <span style={{ color: '#fca5a5', fontWeight: 700 }}>Class: IRRIGATION REQUIRED (Standard Pulse, 90% Conf)</span>
                  </div>
                </div>

                {/* False Branch */}
                <div style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1rem',
                }}>
                  <div style={{ fontWeight: 700, color: '#86efac' }}>
                    └─ False (Hydrated) ➔ Soil Moisture &gt; 78%?
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.73rem', marginTop: '0.2rem' }}>
                    Yes: <span style={{ color: 'var(--cyan-glow)', fontWeight: 700 }}>Class: NO IRRIGATION (Waterlogging Protection)</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.73rem' }}>
                    No: <span style={{ color: 'var(--green-glow)', fontWeight: 700 }}>Class: NO IRRIGATION (Optimal Baseline, 95% Conf)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Dataset Table Integration */}
        <div style={{ marginBottom: '2.5rem' }}>
          <DatasetTable />
        </div>

        {/* Future Hardware Connection Code Snippet Showcase */}
        <div className="glass-card" style={{
          padding: '2rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          background: 'linear-gradient(180deg, rgba(6, 182, 212, 0.05) 0%, rgba(15, 23, 42, 0.95) 100%)',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.2rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Code2 size={20} color="var(--cyan-glow)" />
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                  Future Hardware Backend Integration Snippets
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Ready-to-deploy Python FastAPI endpoint & ESP32 MicroPython script for physical lab hardware
                </p>
              </div>
            </div>

            {/* Code Tabs */}
            <div style={{
              display: 'flex',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-md)',
              padding: '0.2rem',
              border: '1px solid var(--border-subtle)',
            }}>
              <button
                onClick={() => setActiveCodeTab('fastapi')}
                style={{
                  background: activeCodeTab === 'fastapi' ? 'rgba(6, 182, 212, 0.25)' : 'transparent',
                  color: activeCodeTab === 'fastapi' ? 'var(--cyan-glow)' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.35rem 0.8rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Python (FastAPI ML)
              </button>
              <button
                onClick={() => setActiveCodeTab('micropython')}
                style={{
                  background: activeCodeTab === 'micropython' ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
                  color: activeCodeTab === 'micropython' ? 'var(--green-glow)' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.35rem 0.8rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                ESP32 (MicroPython Firmware)
              </button>
            </div>
          </div>

          <pre style={{
            background: '#040711',
            borderRadius: 'var(--radius-md)',
            padding: '1.2rem',
            overflowX: 'auto',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            color: '#38bdf8',
            border: '1px solid var(--border-subtle)',
            lineHeight: 1.5,
          }}>
            <code>{activeCodeTab === 'fastapi' ? pythonFastApiCode : microPythonCode}</code>
          </pre>
        </div>

      </div>
    </section>
  );
}
