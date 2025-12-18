import React from 'react';
import IssueCard from './IssueCard';

const TechnicalResults = ({ data }) => {
  const getScoreBadge = (score) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    return 'score-poor';
  };

  return (
    <div>
      {/* Overall Score Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Technical SEO Score</h3>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '72px', fontWeight: 'bold' }}>{data.score}</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>/ 100</div>
        </div>
      </div>

      {/* Details Card */}
      <div className="card" style={{ background: '#f5f5f5' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Detailed Analysis</h3>

        {/* SSL Certificate */}
        <div style={{ marginBottom: '16px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '16px' }}>🔒 SSL Certificate</h4>
            <span className={`score-badge ${getScoreBadge(data.ssl.score)}`}>
              {data.ssl.score}/100
            </span>
          </div>
          <p style={{ marginTop: '8px' }}>
            Status: <strong style={{ color: data.ssl.enabled ? '#2e7d32' : '#d32f2f' }}>
              {data.ssl.enabled ? '✅ HTTPS Enabled' : '❌ HTTPS Not Enabled'}
            </strong>
          </p>
        </div>

        {/* Robots.txt */}
        <div style={{ marginBottom: '16px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '16px' }}>🤖 Robots.txt</h4>
            <span className={`score-badge ${getScoreBadge(data.robots.score)}`}>
              {data.robots.score}/100
            </span>
          </div>
          <p style={{ marginTop: '8px' }}>
            Status: <strong style={{ color: data.robots.exists ? '#2e7d32' : '#f57c00' }}>
              {data.robots.exists ? '✅ Found' : '⚠️ Not Found'}
            </strong>
          </p>
          {data.robots.content && (
            <pre style={{
              marginTop: '12px',
              padding: '12px',
              background: '#f5f5f5',
              borderRadius: '4px',
              fontSize: '12px',
              overflow: 'auto',
              maxHeight: '200px'
            }}>
              {data.robots.content}
            </pre>
          )}
        </div>

        {/* Sitemap */}
        <div style={{ marginBottom: '16px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '16px' }}>🗺️ XML Sitemap</h4>
            <span className={`score-badge ${getScoreBadge(data.sitemap.score)}`}>
              {data.sitemap.score}/100
            </span>
          </div>
          <p style={{ marginTop: '8px' }}>
            Status: <strong style={{ color: data.sitemap.exists ? '#2e7d32' : '#f57c00' }}>
              {data.sitemap.exists ? '✅ Found' : '⚠️ Not Found'}
            </strong>
          </p>
          {data.sitemap.url && (
            <p style={{ fontSize: '14px', marginTop: '4px', color: '#666' }}>
              URL: <a href={data.sitemap.url} target="_blank" rel="noopener noreferrer" style={{ color: '#667eea' }}>
                {data.sitemap.url}
              </a>
            </p>
          )}
        </div>

        {/* Canonical Tag */}
        <div style={{ marginBottom: '16px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '16px' }}>🔗 Canonical Tag</h4>
            <span className={`score-badge ${getScoreBadge(data.canonical.score)}`}>
              {data.canonical.score}/100
            </span>
          </div>
          <p style={{ marginTop: '8px' }}>
            Status: <strong style={{ color: data.canonical.exists ? '#2e7d32' : '#f57c00' }}>
              {data.canonical.exists ? '✅ Present' : '⚠️ Missing'}
            </strong>
          </p>
          {data.canonical.value && (
            <p style={{ fontSize: '14px', marginTop: '4px', color: '#666', wordBreak: 'break-all' }}>
              URL: {data.canonical.value}
            </p>
          )}
        </div>

        {/* Links Analysis */}
        <div style={{ marginBottom: '16px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '16px' }}>🔗 Links Analysis</h4>
            <span className={`score-badge ${getScoreBadge(data.links.score)}`}>
              {data.links.score}/100
            </span>
          </div>
          <div style={{ marginTop: '12px', background: '#f9f9f9', padding: '12px', borderRadius: '4px' }}>
            <p><strong>Total Links:</strong> {data.links.total}</p>
            <p><strong>Internal Links:</strong> {data.links.internal}</p>
            <p><strong>External Links:</strong> {data.links.external}</p>
            <p style={{ color: data.links.broken > 0 ? '#d32f2f' : '#2e7d32' }}>
              <strong>Broken Links:</strong> {data.links.broken}
            </p>
          </div>
          {data.links.brokenList && data.links.brokenList.length > 0 && (
            <div style={{ marginTop: '12px', padding: '12px', background: '#ffebee', borderRadius: '4px' }}>
              <p style={{ fontWeight: 'bold', marginBottom: '8px', color: '#d32f2f' }}>⚠️ Broken Links Found:</p>
              {data.links.brokenList.map((link, idx) => (
                <p key={idx} style={{ fontSize: '12px', marginBottom: '4px' }}>
                  • {link.url} <span style={{ color: '#d32f2f' }}>(Status: {link.status})</span>
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Structured Data */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '16px' }}>📊 Structured Data</h4>
            <span className={`score-badge ${getScoreBadge(data.structuredData.score)}`}>
              {data.structuredData.score}/100
            </span>
          </div>
          <p style={{ marginTop: '8px' }}>
            <strong>Schema.org Markup:</strong> {data.structuredData.count > 0 ?
              `✅ ${data.structuredData.count} block(s) found` :
              '⚠️ Not found'
            }
          </p>
        </div>
      </div>

      {/* Issues */}
      {data.issues && data.issues.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: '12px', color: '#d32f2f', fontSize: '20px' }}>❌ Issues ({data.issues.length})</h3>
          {data.issues.map((issue, idx) => (
            <IssueCard key={idx} issue={issue} severity="error" />
          ))}
        </div>
      )}

      {/* Warnings */}
      {data.warnings && data.warnings.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: '12px', color: '#f57c00', fontSize: '20px' }}>⚠️ Warnings ({data.warnings.length})</h3>
          {data.warnings.map((warning, idx) => (
            <IssueCard key={idx} issue={warning} severity="warning" />
          ))}
        </div>
      )}

      {/* Passed */}
      {data.passed && data.passed.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: '12px', color: '#2e7d32', fontSize: '20px' }}>✅ Passed Checks ({data.passed.length})</h3>
          {data.passed.map((pass, idx) => (
            <IssueCard key={idx} issue={pass} severity="success" />
          ))}
        </div>
      )}
    </div>
  );
};

export default TechnicalResults;

