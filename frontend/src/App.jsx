import React, { useState } from 'react';
import AuditForm from './components/AuditForm';
import OnPageResults from './components/OnPageResults';
import TechnicalResults from './components/TechnicalResults';
import PerformanceResults from './components/PerformanceResults';
import AuthorityResults from './components/AuthorityResults';
import Screenshots from './components/Screenshots';
import PDFExport from './components/PDFExport';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const handleAuditComplete = (auditResults) => {
    setResults(auditResults);
    setLoading(false);
  };

  const handleAuditStart = () => {
    setLoading(true);
    setError(null);
    setResults(null);
  };

  const handleAuditError = (errorMessage) => {
    setError(errorMessage);
    setLoading(false);
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
    setActiveTab('overview');
  };

  return (
    <div className="container">
      <header style={{ textAlign: 'center', padding: '40px 0' }}>
        <h1 style={{ color: 'white', fontSize: '48px', marginBottom: '12px' }}>
          🔍 SEO Audit Tool
        </h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '20px' }}>
          Analyze your website's SEO instantly
        </p>
      </header>

      <AuditForm
        onAuditComplete={handleAuditComplete}
        onAuditStart={handleAuditStart}
        onAuditError={handleAuditError}
        loading={loading}
      />

      {error && (
        <div className="card" style={{ backgroundColor: '#ffebee', borderLeft: '4px solid #d32f2f' }}>
          <p style={{ color: '#d32f2f', fontWeight: 'bold' }}>❌ Error: {error}</p>
        </div>
      )}

      {results && (
        <>
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>SEO Audit Results</h2>
              <p style={{ color: '#666' }}>Analyzed: {results.metadata?.analyzedUrl}</p>
              <p style={{ color: '#666', fontSize: '14px' }}>
                Overall Score: <strong style={{ fontSize: '18px', color: results.score.color }}>{results.score.overall}/100</strong> ({results.score.grade})
              </p>
            </div>
            <button onClick={handleReset} className="btn" style={{ background: '#f5f5f5', color: '#333' }}>
              🔄 New Audit
            </button>
          </div>

          {/* Tabs */}
          <div className="card">
            <div style={{ display: 'flex', gap: '8px', borderBottom: '2px solid #e0e0e0', marginBottom: '20px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveTab('overview')}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  background: 'none',
                  borderBottom: activeTab === 'overview' ? '3px solid #667eea' : '3px solid transparent',
                  color: activeTab === 'overview' ? '#667eea' : '#666',
                  fontWeight: activeTab === 'overview' ? 'bold' : 'normal',
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                📊 Overview
              </button>
              <button
                onClick={() => setActiveTab('onpage')}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  background: 'none',
                  borderBottom: activeTab === 'onpage' ? '3px solid #667eea' : '3px solid transparent',
                  color: activeTab === 'onpage' ? '#667eea' : '#666',
                  fontWeight: activeTab === 'onpage' ? 'bold' : 'normal',
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                📝 On-Page
              </button>
              <button
                onClick={() => setActiveTab('technical')}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  background: 'none',
                  borderBottom: activeTab === 'technical' ? '3px solid #667eea' : '3px solid transparent',
                  color: activeTab === 'technical' ? '#667eea' : '#666',
                  fontWeight: activeTab === 'technical' ? 'bold' : 'normal',
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                🔧 Technical
              </button>
              <button
                onClick={() => setActiveTab('performance')}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  background: 'none',
                  borderBottom: activeTab === 'performance' ? '3px solid #667eea' : '3px solid transparent',
                  color: activeTab === 'performance' ? '#667eea' : '#666',
                  fontWeight: activeTab === 'performance' ? 'bold' : 'normal',
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                ⚡ Performance
              </button>
              <button
                onClick={() => setActiveTab('authority')}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  background: 'none',
                  borderBottom: activeTab === 'authority' ? '3px solid #667eea' : '3px solid transparent',
                  color: activeTab === 'authority' ? '#667eea' : '#666',
                  fontWeight: activeTab === 'authority' ? 'bold' : 'normal',
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                👑 Authority
              </button>
            </div>

            {activeTab === 'overview' && (
              <>
                <Screenshots data={results.screenshots} />
                <PDFExport url={results.metadata?.analyzedUrl} results={results} />
              </>
            )}
            {activeTab === 'onpage' && <OnPageResults data={results.onPage} />}
            {activeTab === 'technical' && <TechnicalResults data={results.technical} />}
            {activeTab === 'performance' && <PerformanceResults data={results.performance} />}
            {activeTab === 'authority' && <AuthorityResults data={results.authority} />}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
