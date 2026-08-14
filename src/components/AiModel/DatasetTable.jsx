import React, { useState, useMemo } from 'react';
import { sampleDataset, datasetStats, exportDatasetToCsv } from '../../data/datasetGenerator';
import { Database, Download, Search, Filter, ChevronLeft, ChevronRight, FileSpreadsheet } from 'lucide-react';

export default function DatasetTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('ALL'); // 'ALL' | 'YES' | 'NO'
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  // Filtered dataset memo
  const filteredData = useMemo(() => {
    return sampleDataset.filter(item => {
      const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.soilMoisture.toString().includes(searchTerm) ||
        item.temperature.toString().includes(searchTerm);
      
      const matchesClass = filterClass === 'ALL' || item.irrigationRequired === filterClass;

      return matchesSearch && matchesClass;
    });
  }, [searchTerm, filterClass]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  const paginatedData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <div className="glass-card" style={{
      padding: '2rem',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(9, 13, 22, 0.95) 100%)',
    }}>
      {/* Table Header & CSV Export */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem',
        paddingBottom: '1.2rem',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(139, 92, 246, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#a78bfa'
          }}>
            <Database size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>Agronomy Training Dataset</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {datasetStats.totalRows} Samples Synthetic Crop Telemetry • {datasetStats.splitRatio}
            </span>
          </div>
        </div>

        <button
          onClick={exportDatasetToCsv}
          className="btn btn-sm btn-cyan"
          style={{ fontWeight: 600 }}
        >
          <Download size={14} />
          <span>Export CSV Dataset</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.8rem',
        marginBottom: '1.2rem',
      }}>
        {/* Search input */}
        <div style={{
          position: 'relative',
          flex: '1 1 240px',
          maxWidth: '320px',
        }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search by ID, moisture, temp..."
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.45rem 0.8rem 0.45rem 2rem',
              color: '#fff',
              fontSize: '0.82rem',
              outline: 'none',
            }}
          />
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.3rem' }}>Target:</span>
          {['ALL', 'YES', 'NO'].map((status) => (
            <button
              key={status}
              onClick={() => { setFilterClass(status); setCurrentPage(1); }}
              style={{
                background: filterClass === status ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${filterClass === status ? 'var(--green-glow)' : 'var(--border-subtle)'}`,
                color: filterClass === status ? '#fff' : 'var(--text-secondary)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.3rem 0.65rem',
                fontSize: '0.74rem',
                fontWeight: filterClass === status ? 700 : 500,
                cursor: 'pointer',
              }}
            >
              {status === 'ALL' ? 'All Classes' : status === 'YES' ? 'Irrigation: YES' : 'Irrigation: NO'}
            </button>
          ))}
        </div>
      </div>

      {/* Dataset Table */}
      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.82rem',
          textAlign: 'left',
        }}>
          <thead>
            <tr style={{
              background: 'rgba(255, 255, 255, 0.04)',
              borderBottom: '1px solid var(--border-medium)',
              color: 'var(--text-secondary)',
            }}>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Sample ID</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Soil Moisture (%)</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Temperature (°C)</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Humidity (%)</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Prev Moisture (%)</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Light (Lux)</th>
              <th style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Irrigation Target</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row) => (
              <tr 
                key={row.id}
                style={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                  transition: 'background var(--transition-fast)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '0.7rem 1rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan-glow)', fontWeight: 600 }}>
                  {row.id}
                </td>
                <td style={{ padding: '0.7rem 1rem', fontWeight: 700, color: row.soilMoisture < 35 ? '#f87171' : '#fff' }}>
                  {row.soilMoisture}%
                </td>
                <td style={{ padding: '0.7rem 1rem', color: '#cbd5e1' }}>
                  {row.temperature}°C
                </td>
                <td style={{ padding: '0.7rem 1rem', color: '#cbd5e1' }}>
                  {row.humidity}%
                </td>
                <td style={{ padding: '0.7rem 1rem', color: 'var(--text-muted)' }}>
                  {row.previousMoisture}%
                </td>
                <td style={{ padding: '0.7rem 1rem', color: 'var(--text-muted)' }}>
                  {row.lightLux}
                </td>
                <td style={{ padding: '0.7rem 1rem' }}>
                  <span style={{
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    background: row.irrigationRequired === 'YES' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                    color: row.irrigationRequired === 'YES' ? '#f87171' : 'var(--green-glow)',
                    border: `1px solid ${row.irrigationRequired === 'YES' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                  }}>
                    {row.irrigationRequired} (Class {row.label})
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        paddingTop: '0.8rem',
        borderTop: '1px solid var(--border-subtle)',
      }}>
        <div>
          Showing {(currentPage - 1) * rowsPerPage + 1} to {Math.min(currentPage * rowsPerPage, filteredData.length)} of {filteredData.length} records
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.3rem 0.6rem',
              color: currentPage === 1 ? 'var(--text-muted)' : '#fff',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            <ChevronLeft size={14} />
          </button>
          <span style={{ fontWeight: 600, color: '#fff', padding: '0 0.3rem' }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.3rem 0.6rem',
              color: currentPage === totalPages ? 'var(--text-muted)' : '#fff',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
            }}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

    </div>
  );
}
