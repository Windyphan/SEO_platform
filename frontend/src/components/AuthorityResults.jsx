import React from 'react';
import IssueCard from './IssueCard';

const AuthorityResults = ({ data }) => {
  const getScoreBadge = (score) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 50) return 'score-good';
    return 'score-poor';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div>
      {/* Overall Score Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Authority Score</h3>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '72px', fontWeight: 'bold' }}>{data.score}</div>
          <div style={{ fontSize: '24px', marginTop: '8px' }}>/ 100</div>
        </div>
      </div>

      {/* Authority Metrics */}
      <div className="card" style={{ background: '#f5f5f5' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Domain Authority Metrics</h3>

        {/* Domain Age */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>📅 Domain Age</h4>

          {data.domainAge ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: data.domainAge.years >= 5 ? '#2e7d32' : data.domainAge.years >= 2 ? '#689f38' : '#f57c00' }}>
                    {data.domainAge.years} years
                  </div>
                  <div style={{ fontSize: '14px', color: '#666', marginTop: '4px' }}>
                    ({data.domainAge.days.toLocaleString()} days)
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', color: '#666' }}>Created</div>
                  <div style={{ fontWeight: 'bold' }}>{formatDate(data.domainAge.creationDate)}</div>
                </div>
              </div>

              <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ flex: 1, background: '#e0e0e0', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${Math.min(data.domainAge.years / 10 * 100, 100)}%`,
                      height: '100%',
                      background: data.domainAge.years >= 5 ? '#2e7d32' : data.domainAge.years >= 2 ? '#689f38' : '#f57c00',
                      transition: 'width 0.3s ease'
                    }}></div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: '#666' }}>
                  {data.domainAge.years >= 5 ? '✅ Excellent - Established domain' :
                   data.domainAge.years >= 2 ? '✅ Good - Mature domain' :
                   data.domainAge.years >= 1 ? '⚠️ Moderate - Building trust' :
                   '⚠️ New domain - Needs time to build authority'}
                </p>
              </div>
            </div>
          ) : (
            <div style={{ padding: '20px', textAlign: 'center', background: '#f9f9f9', borderRadius: '4px' }}>
              <p style={{ color: '#666' }}>⚠️ Domain age information unavailable</p>
              <p style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                WHOIS data may be private or lookup failed
              </p>
            </div>
          )}
        </div>

        {/* Backlink Profile */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>🔗 Backlink Profile</h4>

          {data.backlinks && data.backlinks.backlinksCount > 0 ? (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                {/* Total Backlinks */}
                <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Total Backlinks</div>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>
                    {data.backlinks.backlinksCount.toLocaleString()}
                  </div>
                </div>

                {/* Referring Domains */}
                <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Referring Domains</div>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>
                    {data.backlinks.referringDomains?.toLocaleString() || 'N/A'}
                  </div>
                </div>
              </div>

              {data.backlinks.referringMainDomains > 0 && (
                <div style={{ background: '#e3f2fd', padding: '12px', borderRadius: '4px', marginBottom: '12px' }}>
                  <p style={{ fontSize: '14px' }}>
                    <strong>Unique Root Domains:</strong> {data.backlinks.referringMainDomains.toLocaleString()}
                  </p>
                </div>
              )}

              {data.backlinks.rank > 0 && (
                <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
                  <p style={{ fontSize: '14px' }}>
                    <strong>Domain Rank:</strong> {data.backlinks.rank}
                  </p>
                </div>
              )}

              <div style={{ marginTop: '16px', padding: '12px', background: '#e8f5e9', borderRadius: '4px' }}>
                <p style={{ fontSize: '14px' }}>
                  <strong>💡 Interpretation:</strong> {
                    data.backlinks.backlinksCount > 10000 ? 'Excellent backlink profile! Strong domain authority.' :
                    data.backlinks.backlinksCount > 1000 ? 'Good backlink profile. Solid domain authority.' :
                    data.backlinks.backlinksCount > 100 ? 'Moderate backlink profile. Room for growth.' :
                    'Low backlink count. Focus on building quality backlinks.'
                  }
                </p>
              </div>
            </div>
          ) : (
            <div style={{ padding: '20px', textAlign: 'center', background: '#f9f9f9', borderRadius: '4px' }}>
              <p style={{ color: '#666' }}>⚠️ Backlink data unavailable</p>
              <p style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                Configure DataForSEO API credentials in .env for backlink analysis
              </p>
              <div style={{ marginTop: '12px', padding: '12px', background: '#fff3e0', borderRadius: '4px' }}>
                <p style={{ fontSize: '12px' }}>
                  <strong>Note:</strong> Backlink analysis requires a paid API (DataForSEO, Ahrefs, Moz, or Semrush)
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Authority Scoring Breakdown */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '8px' }}>
          <h4 style={{ fontSize: '16px', marginBottom: '12px' }}>📊 Scoring Breakdown</h4>

          <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Domain Age (40% weight)</span>
              <span style={{ fontWeight: 'bold' }}>
                {data.domainAge ?
                  (data.domainAge.years >= 5 ? '100/100 ✅' :
                   data.domainAge.years >= 2 ? '80/100 ✅' :
                   data.domainAge.years >= 1 ? '60/100 ⚠️' : '30/100 ⚠️') :
                  '50/100 ⚠️'}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Backlink Profile (60% weight)</span>
              <span style={{ fontWeight: 'bold' }}>
                {data.backlinks && data.backlinks.backlinksCount > 0 ?
                  (data.backlinks.backlinksCount > 10000 ? '100/100 ✅' :
                   data.backlinks.backlinksCount > 1000 ? '80/100 ✅' :
                   data.backlinks.backlinksCount > 100 ? '60/100 ⚠️' : '30/100 ⚠️') :
                  '50/100 ⚠️'}
              </span>
            </div>
          </div>

          <div style={{ marginTop: '16px', padding: '12px', background: '#e3f2fd', borderRadius: '4px' }}>
            <p style={{ fontSize: '12px' }}>
              <strong>💡 How to Improve Authority:</strong><br/>
              1. Build high-quality backlinks from reputable sites<br/>
              2. Create valuable, shareable content<br/>
              3. Guest post on authoritative websites<br/>
              4. Engage in digital PR and outreach<br/>
              5. Be patient - authority grows over time
            </p>
          </div>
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

export default AuthorityResults;

