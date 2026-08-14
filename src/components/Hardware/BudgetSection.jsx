import React from 'react';
import { budgetData } from '../../data/budgetData';
import { DollarSign, CheckCircle2, ShieldCheck, AlertCircle, TrendingDown, PieChart } from 'lucide-react';

export default function BudgetSection() {
  const budgetUtilizationPct = Math.round((budgetData.estimatedTotalINR / budgetData.targetBudgetINR) * 100);
  const remainingBufferINR = budgetData.targetBudgetINR - budgetData.estimatedTotalINR;

  return (
    <div className="glass-card" style={{
      padding: '2.2rem',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.05) 0%, rgba(15, 23, 42, 0.95) 100%)',
    }}>
      {/* Header */}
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
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
            <span className="badge-tag" style={{ margin: 0 }}>
              BOM Costing
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--green-glow)', fontWeight: 700 }}>
              TARGET BUDGET: UNDER ₹1,500
            </span>
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
            Project Bill of Materials (BOM)
          </h3>
        </div>

        {/* Budget KPI pill */}
        <div style={{
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
          borderRadius: 'var(--radius-lg)',
          padding: '0.6rem 1.2rem',
          textAlign: 'right',
        }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Total Prototype Cost:</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--green-glow)', fontFamily: 'var(--font-mono)' }}>
            ₹{budgetData.estimatedTotalINR} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ ₹{budgetData.targetBudgetINR}</span>
          </div>
        </div>
      </div>

      {/* Budget Progress Bar */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            Budget Allocation Utilization: <strong>{budgetUtilizationPct}%</strong>
          </span>
          <span style={{ color: 'var(--green-glow)', fontWeight: 700 }}>
            Buffer Remaining: ₹{remainingBufferINR} (Within Financial Target)
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '10px',
          background: 'rgba(255, 255, 255, 0.06)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${budgetUtilizationPct}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)',
            borderRadius: 'var(--radius-full)',
            boxShadow: '0 0 10px rgba(16, 185, 129, 0.4)'
          }}></div>
        </div>
      </div>

      {/* BOM Table */}
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.84rem',
          textAlign: 'left',
        }}>
          <thead>
            <tr style={{
              background: 'rgba(255, 255, 255, 0.04)',
              borderBottom: '1px solid var(--border-medium)',
              color: 'var(--text-secondary)',
            }}>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Component / Material</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Category</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600, textAlign: 'center' }}>Qty</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600, textAlign: 'right' }}>Est. Cost (₹)</th>
            </tr>
          </thead>
          <tbody>
            {budgetData.items.map((item, idx) => (
              <tr
                key={idx}
                style={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                }}
              >
                <td style={{ padding: '0.7rem 1rem', fontWeight: 600, color: '#fff' }}>
                  {item.component}
                </td>
                <td style={{ padding: '0.7rem 1rem', color: 'var(--text-secondary)' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                  }}>
                    {item.category}
                  </span>
                </td>
                <td style={{ padding: '0.7rem 1rem', textAlign: 'center', fontFamily: 'var(--font-mono)', color: '#cbd5e1' }}>
                  {item.qty}
                </td>
                <td style={{ padding: '0.7rem 1rem', textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--cyan-glow)' }}>
                  ₹{item.totalPriceINR}
                </td>
              </tr>
            ))}
            
            {/* Total Row */}
            <tr style={{
              background: 'rgba(16, 185, 129, 0.1)',
              borderTop: '2px solid rgba(16, 185, 129, 0.4)',
              fontWeight: 800,
            }}>
              <td colSpan={3} style={{ padding: '0.85rem 1rem', color: '#fff', fontSize: '0.95rem' }}>
                Total Estimated Prototype Hardware Budget:
              </td>
              <td style={{ padding: '0.85rem 1rem', textAlign: 'right', color: 'var(--green-glow)', fontSize: '1.15rem', fontFamily: 'var(--font-mono)' }}>
                ₹{budgetData.estimatedTotalINR}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Educational Disclaimer */}
      <div style={{
        fontSize: '0.76rem',
        color: 'var(--text-muted)',
        fontStyle: 'italic',
        background: 'rgba(0, 0, 0, 0.3)',
        padding: '0.8rem 1.2rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
      }}>
        {budgetData.disclaimer}
      </div>
    </div>
  );
}
