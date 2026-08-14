import React from 'react';
import { 
  Lightbulb, 
  Wrench, 
  Users, 
  BrainCircuit, 
  Radio, 
  Globe, 
  GraduationCap, 
  Award,
  Sparkles
} from 'lucide-react';
import { projectMentors } from '../data/teamData';

export default function TinkeringLab() {
  const pillars = [
    {
      title: 'Innovation & Design Thinking',
      desc: 'Formulating end-to-end solutions that replace antiquated timer routines with dynamic machine intelligence.',
      icon: Lightbulb,
      color: '#f59e0b',
    },
    {
      title: 'Hands-on Hardware Prototyping',
      desc: 'Wiring physical ESP32 microcontrollers, dielectric capacitive probes, and isolated high-current relay circuits.',
      icon: Wrench,
      color: '#06b6d4',
    },
    {
      title: 'Teamwork & Collaboration',
      desc: 'Synchronizing embedded firmware, ML data science, frontend dashboard UI, and lab documentation across 4 engineers.',
      icon: Users,
      color: '#8b5cf6',
    },
    {
      title: 'Applied AI & Data Science',
      desc: 'Synthesizing agronomy training datasets, training Decision Tree classifiers, and deploying low-latency edge inference.',
      icon: BrainCircuit,
      color: '#10b981',
    },
    {
      title: 'IoT & Telemetry Networking',
      desc: 'ADC sampling, 1-wire digital sensor acquisition, moving-average signal filtering, and REST/WebSocket telemetry.',
      icon: Radio,
      color: '#38bdf8',
    },
    {
      title: 'Real-World Sustainability',
      desc: 'Targeting UN Sustainable Development Goal #6 (Clean Water) with ~35% verifiable agricultural water savings.',
      icon: Globe,
      color: '#22c55e',
    },
  ];

  return (
    <section className="section-wrapper" style={{ background: 'rgba(8, 12, 20, 0.7)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <GraduationCap size={13} />
            <span>Academic Excellence</span>
          </div>
          <h2 className="section-title">B.Tech AI &amp; DS Tinkering Lab</h2>
          <p className="section-desc">
            Bridging theoretical artificial intelligence algorithms with hands-on IoT hardware engineering to solve critical real-world environmental and agricultural challenges.
          </p>
        </div>

        {/* 6 Core Pillars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}>
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.8rem',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem',
                }}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: 'var(--radius-md)',
                  background: `${pillar.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: pillar.color,
                }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mentor & Institutional Recognition Banner */}
        <div className="glass-card" style={{
          padding: '1.8rem 2.2rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 23, 42, 0.9) 100%)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--green-glow)'
            }}>
              <Award size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--green-glow)', fontWeight: 700, textTransform: 'uppercase' }}>
                Academic Project Mentorship
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>
                {projectMentors[0].name}
              </h4>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {projectMentors[0].designation} • {projectMentors[0].department}
              </div>
            </div>
          </div>

          <div style={{
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '0.6rem 1.2rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)'
          }}>
            Course: <strong>AI &amp; DS Tinkering Lab Practicum</strong>
          </div>
        </div>

      </div>
    </section>
  );
}
