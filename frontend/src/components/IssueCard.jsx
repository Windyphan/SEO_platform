import React, { useState } from 'react';

const IssueCard = ({ issue, severity }) => {
  const [expanded, setExpanded] = useState(false);

  const getSeverityClass = () => {
    switch (severity) {
      case 'error': return 'issue-error';
      case 'warning': return 'issue-warning';
      case 'info': return 'issue-info';
      case 'success': return 'issue-success';
      default: return 'issue-info';
    }
  };

  const getSeverityIcon = () => {
    switch (severity) {
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      case 'success': return '✅';
      default: return 'ℹ️';
    }
  };

  return (
    <div
      className={`issue-card ${getSeverityClass()}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
        <span style={{ fontSize: '20px' }}>{getSeverityIcon()}</span>
        <div style={{ flex: 1 }}>
          <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>
            {issue.message}
          </p>
          {(issue.recommendation || issue.howToFix) && (
            <span style={{ fontSize: '12px', color: '#666' }}>
              {expanded ? '▼ Click to collapse' : '▶ Click for details'}
            </span>
          )}
        </div>
      </div>

      {expanded && (issue.recommendation || issue.howToFix) && (
        <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #ddd' }}>
          {issue.recommendation && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>💡 Why This Matters:</p>
              <p style={{ fontSize: '14px' }}>{issue.recommendation}</p>
            </div>
          )}

          {issue.howToFix && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>🔧 How to Fix:</p>
              <pre style={{
                fontSize: '13px',
                background: '#f5f5f5',
                padding: '12px',
                borderRadius: '4px',
                overflow: 'auto',
                whiteSpace: 'pre-wrap'
              }}>
                {issue.howToFix}
              </pre>
            </div>
          )}

          {issue.topKeywords && issue.topKeywords.length > 0 && (
            <div>
              <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Top Keywords:</p>
              <div>
                {issue.topKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-block',
                      background: '#e3f2fd',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      margin: '4px',
                      fontSize: '12px'
                    }}
                  >
                    {kw.word} ({kw.count})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default IssueCard;

