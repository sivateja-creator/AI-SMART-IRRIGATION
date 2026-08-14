import React from 'react';
import { useIrrigation } from '../../context/IrrigationContext';
import { 
  BrainCircuit, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  GitBranch, 
  Clock, 
  Scale,
  Zap
} from 'lucide-react';

export default function AiDecisionCard() {
  const { 
    soilMoisture, 
    temperature, 
    humidity, 
    aiInference, 
    selectedCrop 
  } = useIrrigation();

  const isRequired = aiInference.irrigationRequired;

  return (
    <div className="glass-card" style={{
      padding: '1.8rem',
      borderRadius: 'var(--radius-xl)',
      border: `1px solid ${isRequired ? 'rgba(239, 68, 68, 0.45)' : 'rgba(16, 185, 129, 0.45)'}`,
      background: isRequired 
        ? 'linear-gradient(180deg, rgba(239, 68, 68, 0.08) 0%, rgba(15, 23, 42, 0.9) 100%)'
        : 'linear-gradient(180deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 23, 42, 0.9) 100%)',
      boxShadow: isRequired ? 'var(--glow-red)' : 'var(--glow-green)',
    }}>
      
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '1rem',
        marginBottom: '1.2rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            background: isRequired ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isRequired ? '#ef4444' : 'var(--green-glow)',
          }}>
            <BrainCircuit size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', letterSpacing: '0.02em' }}>
              AI DECISION ENGINE
            </h3>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Trained Decision Tree & Random Forest Classifier
            </span>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--cyan-glow)',
          background: 'rgba(6, 182, 212, 0.1)',
          padding: '0.2rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid rgba(6, 182, 212, 0.25)'
        }}>
          <Clock size={12} />
          <span>Latency: {aiInference.inferenceTimeMs}ms</span>
        </div>
      </div>

      {/* Inputs Snapshot Strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.6rem',
        background: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 'var(--radius-md)',
        padding: '0.6rem 0.8rem',
        marginBottom: '1.2rem',
        border: '1px solid var(--border-subtle)',
        textAlign: 'center',
      }}>
        <div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Soil Moisture</div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{soilMoisture.toFixed(1)}%</div>
        </div>
        <div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Temperature</div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{temperature.toFixed(1)}°C</div>
        </div>
        <div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Humidity</div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{humidity.toFixed(1)}%</div>
        </div>
      </div>

      {/* Main Prediction Banner */}
      <div style={{
        padding: '1.2rem',
        borderRadius: 'var(--radius-lg)',
        background: isRequired ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
        border: `1px solid ${isRequired ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)'}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        marginBottom: '1.2rem',
      }}>
        <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, color: 'var(--text-secondary)' }}>
          ML Classification Result
        </span>
        <div style={{
          fontSize: '1.65rem',
          fontWeight: 900,
          letterSpacing: '0.03em',
          color: isRequired ? '#f87171' : '#4ade80',
          margin: '0.3rem 0',
          textShadow: `0 0 20px ${isRequired ? 'rgba(239,68,68,0.5)' : 'rgba(34,197,94,0.5)'}`,
        }}>
          {aiInference.predictionText}
        </div>
        
        {/* Confidence pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.8rem',
          fontWeight: 700,
          color: '#fff',
          background: 'rgba(0, 0, 0, 0.4)',
          padding: '0.25rem 0.8rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid rgba(255, 255, 255, 0.12)'
        }}>
          <Sparkles size={13} color="var(--amber-primary)" />
          <span>Prediction Confidence: {aiInference.confidence}%</span>
        </div>
      </div>

      {/* Explainable AI (XAI) Reason */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 'var(--radius-md)',
        padding: '0.9rem 1.1rem',
        border: '1px solid var(--border-subtle)',
        marginBottom: '1.2rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <Scale size={14} color="var(--cyan-glow)" />
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--cyan-glow)', textTransform: 'uppercase' }}>
            Explainable AI (XAI) Diagnosis:
          </span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
          {aiInference.primaryReason}
        </p>
      </div>

      {/* Decision Tree Logic Trace Path */}
      <div style={{
        fontSize: '0.74rem',
        fontFamily: 'var(--font-mono)',
        color: 'var(--text-muted)',
        background: 'rgba(0, 0, 0, 0.35)',
        padding: '0.7rem 0.9rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', fontWeight: 600 }}>
          <GitBranch size={13} />
          <span>Tree Logic Trace:</span>
        </div>
        {aiInference.decisionPath.map((step, idx) => (
          <div key={idx} style={{ color: idx === aiInference.decisionPath.length - 1 ? (isRequired ? '#fca5a5' : '#86efac') : 'var(--text-muted)' }}>
            {step}
          </div>
        ))}
      </div>

    </div>
  );
}
