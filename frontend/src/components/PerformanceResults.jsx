import React from 'react';
import IssueCard from './IssueCard';

const PerformanceResults = ({ data }) => {
  const getScoreBadge = (score) => {
    if (score >= 90) return 'score-excellent';
    if (score >= 50) return 'score-good';
    return 'score-poor';
  };

  const getRatingColor = (rating) => {
    if (rating === 'good') return '#2e7d32';
    if (rating === 'needs-improvement') return '#f57c00';
    return '#d32f2f';
  };

  const getRatingBadge = (rating) => {
    if (rating === 'good') return '✅ Good';
    if (rating === 'needs-improvement') return '⚠️ Needs Improvement';
    return '❌ Poor';
  };

  return (
    <div>
      {/* Overall Score Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Performance Score</h3>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '72px', fontWeight: 'bold' }}>{data.score}</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>/ 100</div>
        </div>
      </div>

      {/* Mobile vs Desktop Scores */}
      <div className="card" style={{ background: '#f5f5f5' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Speed Analysis</h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
          {/* Mobile Score */}
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>📱 Mobile</h4>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: data.mobile.score >= 90 ? '#2e7d32' : data.mobile.score >= 50 ? '#f57c00' : '#d32f2f' }}>
              {data.mobile.score}
            </div>
            <div style={{ fontSize: '14px', color: '#666', marginTop: '4px' }}>/ 100</div>
          </div>

          {/* Desktop Score */}
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>🖥️ Desktop</h4>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: data.desktop.score >= 90 ? '#2e7d32' : data.desktop.score >= 50 ? '#f57c00' : '#d32f2f' }}>
              {data.desktop.score}
            </div>
            <div style={{ fontSize: '14px', color: '#666', marginTop: '4px' }}>/ 100</div>
          </div>
        </div>

        {/* Core Web Vitals */}
        {data.coreWebVitals && (
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <h4 style={{ fontSize: '18px', marginBottom: '16px' }}>⚡ Core Web Vitals</h4>

            <div style={{ display: 'grid', gap: '12px' }}>
              {/* LCP */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '4px' }}>
                <div>
                  <strong>LCP - Largest Contentful Paint</strong>
                  <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {data.coreWebVitals.lcp.description}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: getRatingColor(data.coreWebVitals.lcp.rating) }}>
                    {data.coreWebVitals.lcp.value}s
                  </div>
                  <span style={{ fontSize: '12px', color: getRatingColor(data.coreWebVitals.lcp.rating) }}>
                    {getRatingBadge(data.coreWebVitals.lcp.rating)}
                  </span>
                </div>
              </div>

              {/* FID */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '4px' }}>
                <div>
                  <strong>FID - First Input Delay</strong>
                  <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {data.coreWebVitals.fid.description}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: getRatingColor(data.coreWebVitals.fid.rating) }}>
                    {data.coreWebVitals.fid.value}ms
                  </div>
                  <span style={{ fontSize: '12px', color: getRatingColor(data.coreWebVitals.fid.rating) }}>
                    {getRatingBadge(data.coreWebVitals.fid.rating)}
                  </span>
                </div>
              </div>

              {/* CLS */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '4px' }}>
                <div>
                  <strong>CLS - Cumulative Layout Shift</strong>
                  <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {data.coreWebVitals.cls.description}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: getRatingColor(data.coreWebVitals.cls.rating) }}>
                    {data.coreWebVitals.cls.value}
                  </div>
                  <span style={{ fontSize: '12px', color: getRatingColor(data.coreWebVitals.cls.rating) }}>
                    {getRatingBadge(data.coreWebVitals.cls.rating)}
                  </span>
                </div>
              </div>

              {/* FCP */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '4px' }}>
                <div>
                  <strong>FCP - First Contentful Paint</strong>
                  <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {data.coreWebVitals.fcp.description}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: getRatingColor(data.coreWebVitals.fcp.rating) }}>
                    {data.coreWebVitals.fcp.value}s
                  </div>
                  <span style={{ fontSize: '12px', color: getRatingColor(data.coreWebVitals.fcp.rating) }}>
                    {getRatingBadge(data.coreWebVitals.fcp.rating)}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '16px', padding: '12px', background: '#e3f2fd', borderRadius: '4px' }}>
              <p style={{ fontSize: '14px' }}>
                <strong>💡 Tip:</strong> Core Web Vitals are key metrics that Google uses to evaluate page experience.
                Green (Good) scores positively impact your SEO rankings.
              </p>
            </div>
          </div>
        )}

        {/* Mobile Friendliness */}
        {data.viewport && (
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ fontSize: '16px' }}>📱 Mobile Friendliness</h4>
              <span className={`score-badge ${getScoreBadge(data.viewport.score)}`}>
                {data.viewport.score}/100
              </span>
            </div>
            <p style={{ marginTop: '8px' }}>
              Viewport Meta Tag: <strong style={{ color: data.viewport.present ? '#2e7d32' : '#d32f2f' }}>
                {data.viewport.present ? '✅ Present' : '❌ Missing'}
              </strong>
            </p>
            {!data.viewport.present && (
              <div style={{ marginTop: '12px', padding: '12px', background: '#ffebee', borderRadius: '4px' }}>
                <p style={{ fontSize: '14px', color: '#d32f2f' }}>
                  <strong>⚠️ Action Required:</strong> Add viewport meta tag to make your site mobile-friendly.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Detailed Metrics */}
        {data.mobile.metrics && (
          <div style={{ background: 'white', padding: '16px', borderRadius: '8px' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>📊 Detailed Metrics</h4>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <strong>📱 Mobile</strong>
                <div style={{ marginTop: '8px', fontSize: '14px', lineHeight: '1.8' }}>
                  <div>LCP: {data.mobile.metrics.lcp}s</div>
                  <div>FCP: {data.mobile.metrics.fcp}s</div>
                  <div>TTI: {data.mobile.metrics.tti}s</div>
                  <div>Speed Index: {data.mobile.metrics.speedIndex}s</div>
                  <div>CLS: {data.mobile.metrics.cls}</div>
                </div>
              </div>

              {data.desktop.metrics && (
                <div>
                  <strong>🖥️ Desktop</strong>
                  <div style={{ marginTop: '8px', fontSize: '14px', lineHeight: '1.8' }}>
                    <div>LCP: {data.desktop.metrics.lcp}s</div>
                    <div>FCP: {data.desktop.metrics.fcp}s</div>
                    <div>TTI: {data.desktop.metrics.tti}s</div>
                    <div>Speed Index: {data.desktop.metrics.speedIndex}s</div>
                  </div>
                </div>
              )}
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

export default PerformanceResults;

