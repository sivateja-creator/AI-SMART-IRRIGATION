import React, { useState } from 'react';
import { initialTeamData } from '../data/teamData';
import { Users, Edit3, Check, Sparkles, Award } from 'lucide-react';

export default function TeamSection() {
  const [team, setTeam] = useState(initialTeamData);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState(initialTeamData);

  const handleSave = () => {
    setTeam(editFormData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditFormData(team);
    setIsEditing(false);
  };

  const handleNameChange = (id, newName) => {
    setEditFormData(prev => prev.map(m => m.id === id ? { ...m, name: newName } : m));
  };

  return (
    <section id="team" className="section-wrapper" style={{ background: 'rgba(13, 21, 39, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <Users size={13} />
            <span>Project Team</span>
          </div>
          <h2 className="section-title">Engineering Project Group</h2>
          <p className="section-desc">
            B.Tech Department of Artificial Intelligence &amp; Data Science Tinkering Lab Project Team.
          </p>
        </div>

        {/* Edit Team Members Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
          {isEditing ? (
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button onClick={handleCancel} className="btn btn-sm btn-outline">
                Cancel
              </button>
              <button onClick={handleSave} className="btn btn-sm btn-primary">
                <Check size={14} />
                <span>Save Team Names</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-sm btn-outline"
              style={{ fontSize: '0.78rem', borderColor: 'rgba(6, 182, 212, 0.3)', color: 'var(--cyan-glow)' }}
            >
              <Edit3 size={13} />
              <span>Edit Team Member Names</span>
            </button>
          )}
        </div>

        {/* 4 Team Member Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {team.map((member) => (
            <div
              key={member.id}
              className="glass-card"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(9, 13, 22, 0.95) 100%)',
              }}
            >
              {/* Avatar Circle */}
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: member.id === 1 
                  ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                  : member.id === 2 
                    ? 'linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)'
                    : member.id === 3 
                      ? 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)'
                      : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '1.25rem',
                fontWeight: 800,
                boxShadow: '0 8px 20px -6px rgba(0, 0, 0, 0.5)',
                marginBottom: '1rem',
              }}>
                {member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>

              {/* Editable Name Field or Display */}
              {isEditing ? (
                <input
                  type="text"
                  value={editFormData.find(m => m.id === member.id)?.name || ''}
                  onChange={(e) => handleNameChange(member.id, e.target.value)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid var(--green-glow)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.35rem 0.6rem',
                    color: '#fff',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    marginBottom: '0.3rem',
                    width: '100%'
                  }}
                />
              ) : (
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', marginBottom: '0.2rem' }}>
                  {member.name}
                </h3>
              )}

              {/* Role Badge */}
              <div style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--green-glow)',
                background: 'rgba(16, 185, 129, 0.12)',
                padding: '0.2rem 0.65rem',
                borderRadius: 'var(--radius-full)',
                marginBottom: '0.8rem',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}>
                {member.role}
              </div>

              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                {member.branch}
              </div>

              {/* Responsibilities */}
              <p style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                marginBottom: '1.2rem',
                flexGrow: 1,
              }}>
                {member.contributions}
              </p>

              {/* Footer ID */}
              <div style={{
                display: 'flex',
                gap: '0.8rem',
                paddingTop: '0.8rem',
                borderTop: '1px solid var(--border-subtle)',
                width: '100%',
                justifyContent: 'center',
              }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Team Member 0{member.id}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
