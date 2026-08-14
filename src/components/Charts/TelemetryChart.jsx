import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useIrrigation } from '../../context/IrrigationContext';
import { Activity, Play, Pause, RefreshCw, BarChart2, ShieldAlert } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TelemetryChart() {
  const { telemetryHistory, selectedCrop, pumpStatus } = useIrrigation();
  const [isPaused, setIsPaused] = useState(false);
  const [activeMetric, setActiveMetric] = useState('all'); // 'all' | 'moisture' | 'temperature' | 'humidity'

  const labels = telemetryHistory.map(d => d.time);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Soil Moisture (%)',
        data: telemetryHistory.map(d => d.moisture),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.12)',
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointRadius: 2.5,
        pointHoverRadius: 5,
        yAxisID: 'yPercent',
        hidden: activeMetric !== 'all' && activeMetric !== 'moisture',
      },
      {
        label: 'Ambient Temp (°C)',
        data: telemetryHistory.map(d => d.temperature),
        borderColor: '#f59e0b',
        backgroundColor: 'transparent',
        borderWidth: 2,
        tension: 0.35,
        pointRadius: 2,
        yAxisID: 'yTemp',
        hidden: activeMetric !== 'all' && activeMetric !== 'temperature',
      },
      {
        label: 'Rel Humidity (%)',
        data: telemetryHistory.map(d => d.humidity),
        borderColor: '#06b6d4',
        backgroundColor: 'transparent',
        borderWidth: 1.8,
        borderDash: [4, 4],
        tension: 0.35,
        pointRadius: 1.5,
        yAxisID: 'yPercent',
        hidden: activeMetric !== 'all' && activeMetric !== 'humidity',
      },
      {
        label: 'AI Trigger Threshold (35%)',
        data: telemetryHistory.map(() => selectedCrop.threshold),
        borderColor: '#ef4444',
        borderWidth: 1.5,
        borderDash: [6, 6],
        pointRadius: 0,
        yAxisID: 'yPercent',
        fill: false,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: isPaused ? 0 : 400,
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 12 },
          usePointStyle: true,
          boxWidth: 8,
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1,
        padding: 10,
        displayColors: true,
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
        ticks: { color: '#64748b', font: { size: 10, family: 'JetBrains Mono' }, maxRotation: 0 }
      },
      yPercent: {
        type: 'linear',
        position: 'left',
        min: 0,
        max: 100,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: {
          color: '#94a3b8',
          callback: (value) => `${value}%`
        },
        title: {
          display: true,
          text: 'Moisture & Humidity (%)',
          color: '#94a3b8',
          font: { size: 11 }
        }
      },
      yTemp: {
        type: 'linear',
        position: 'right',
        min: 10,
        max: 50,
        grid: { drawOnChartArea: false },
        ticks: {
          color: '#f59e0b',
          callback: (value) => `${value}°C`
        },
        title: {
          display: true,
          text: 'Temperature (°C)',
          color: '#f59e0b',
          font: { size: 11 }
        }
      }
    }
  };

  return (
    <section id="telemetry-charts" className="section-wrapper">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag badge-cyan">
            <BarChart2 size={13} />
            <span>Time-Series Analytics</span>
          </div>
          <h2 className="section-title">Live Sensor Telemetry Stream</h2>
          <p className="section-desc">
            Continuous multi-channel time-series graph visualizing real-time Soil Moisture (VWC %), Ambient Temperature (°C), Relative Humidity (% RH), and AI irrigation threshold trigger events.
          </p>
        </div>

        {/* Chart Container Card */}
        <div className="glass-card" style={{
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(9, 13, 22, 0.95) 100%)',
          borderRadius: 'var(--radius-xl)',
        }}>
          
          {/* Chart Controls Bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}>
            {/* Live Indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className={`led-indicator ${isPaused ? 'led-amber' : 'led-green'}`}></span>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>
                {isPaused ? 'Stream Paused' : 'Live Influx Stream (3s Interval)'}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                ({telemetryHistory.length} Samples in Window)
              </span>
            </div>

            {/* Metric Filter Tabs & Pause/Resume */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <div style={{
                display: 'flex',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 'var(--radius-md)',
                padding: '0.2rem',
                border: '1px solid var(--border-subtle)',
              }}>
                {[
                  { id: 'all', label: 'All Channels' },
                  { id: 'moisture', label: 'Moisture' },
                  { id: 'temperature', label: 'Temp' },
                  { id: 'humidity', label: 'Humidity' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveMetric(tab.id)}
                    style={{
                      background: activeMetric === tab.id ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
                      color: activeMetric === tab.id ? 'var(--green-glow)' : 'var(--text-secondary)',
                      border: 'none',
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.75rem',
                      fontWeight: activeMetric === tab.id ? 700 : 500,
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Pause/Resume button */}
              <button
                onClick={() => setIsPaused(prev => !prev)}
                className="btn btn-sm btn-outline"
                style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}
              >
                {isPaused ? <Play size={13} /> : <Pause size={13} />}
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>
            </div>
          </div>

          {/* Chart Canvas Area */}
          <div style={{ height: '360px', width: '100%', position: 'relative' }}>
            <Line data={chartData} options={chartOptions} />
          </div>

          {/* Bottom Diagnostics Footer */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginTop: '1.5rem',
            paddingTop: '1.2rem',
            borderTop: '1px solid var(--border-subtle)',
          }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--green-glow)', fontWeight: 700 }}>● Green Line:</span> Soil Moisture VWC (%)
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: '#f59e0b', fontWeight: 700 }}>● Amber Line:</span> Temperature (°C)
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--cyan-glow)', fontWeight: 700 }}>-- Cyan Dash:</span> Relative Humidity (%)
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: '#ef4444', fontWeight: 700 }}>-- Red Dash:</span> Irrigation Trigger Threshold ({selectedCrop.threshold}%)
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
