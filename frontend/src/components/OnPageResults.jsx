import React from 'react';
import IssueCard from './IssueCard';

const OnPageResults = ({ data }) => {
  const getScoreBadge = (score) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    return 'score-poor';
  };

  return (
    <div>
      {/* Overall Score Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>On-Page SEO Score</h3>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '72px', fontWeight: 'bold' }}>{data.score}</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>/ 100</div>
        </div>
      </div>

      {/* Details Card */}
      <div className="card" style={{ background: '#f5f5f5' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Detailed Analysis</h3>

        {/* Title Tag */}
        <div style={{ marginBottom: '24px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px' }}>📌 Title Tag</h4>
            <span className={`score-badge ${getScoreBadge(data.title.score)}`}>
              {data.title.score}/100
            </span>
          </div>
          <div style={{ background: '#f9f9f9', padding: '12px', borderRadius: '4px', marginBottom: '8px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>{data.title.value || 'No title found'}</p>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Length: {data.title.length} characters (optimal: 50-60)
            </p>
          </div>
        </div>

        {/* Meta Description */}
        <div style={{ marginBottom: '24px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px' }}>📄 Meta Description</h4>
            <span className={`score-badge ${getScoreBadge(data.metaDescription.score)}`}>
              {data.metaDescription.score}/100
            </span>
          </div>
          <div style={{ background: '#f9f9f9', padding: '12px', borderRadius: '4px', marginBottom: '8px' }}>
            <p style={{ marginBottom: '4px' }}>{data.metaDescription.value || 'No meta description found'}</p>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Length: {data.metaDescription.length} characters (optimal: 150-160)
            </p>
          </div>
        </div>

        {/* Headers */}
        <div style={{ marginBottom: '24px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px' }}>📑 Header Tags</h4>
            <span className={`score-badge ${getScoreBadge(data.headers.score)}`}>
              {data.headers.score}/100
            </span>
          </div>
          <div style={{ background: '#f9f9f9', padding: '12px', borderRadius: '4px' }}>
            <p><strong>H1:</strong> {data.headers.h1Count} {data.headers.h1Text && `(${data.headers.h1Text})`}</p>
            <p><strong>H2:</strong> {data.headers.h2Count}</p>
            <p><strong>H3:</strong> {data.headers.h3Count}</p>
          </div>
        </div>

        {/* Images */}
        <div style={{ marginBottom: '24px', background: 'white', padding: '16px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px' }}>🖼️ Images</h4>
            <span className={`score-badge ${getScoreBadge(data.images.score)}`}>
              {data.images.score}/100
            </span>
          </div>
          <div style={{ background: '#f9f9f9', padding: '12px', borderRadius: '4px' }}>
            <p><strong>Total Images:</strong> {data.images.total}</p>
            <p><strong>Without Alt Text:</strong> {data.images.withoutAlt}</p>
            <p><strong>Alt Text Coverage:</strong> {data.images.percentage}%</p>
          </div>
        </div>

        {/* Keywords */}
        {data.keywords.top && data.keywords.top.length > 0 && (
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h4 style={{ fontSize: '16px' }}>🔑 Top Keywords</h4>
              <span className={`score-badge ${getScoreBadge(data.keywords.score)}`}>
                {data.keywords.score}/100
              </span>
            </div>
            <div style={{ background: '#f9f9f9', padding: '12px', borderRadius: '4px' }}>
              {data.keywords.top.map((kw, idx) => (
                <span
                  key={idx}
                  style={{
                    display: 'inline-block',
                    background: '#e3f2fd',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    margin: '4px',
                    fontSize: '14px'
                  }}
                >
                  {kw.word} ({kw.count})
                </span>
              ))}
            </div>
          </div>
        )}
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

export default OnPageResults;

