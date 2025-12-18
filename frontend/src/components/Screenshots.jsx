import React from 'react';

const Screenshots = ({ data }) => {
  if (!data || (!data.desktop && !data.mobile)) {
    return (
      <div className="card">
        <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>📸 Screenshots</h3>
        <div style={{ padding: '40px', textAlign: 'center', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ color: '#666', marginBottom: '8px' }}>
            {data?.message || '⚠️ Screenshots are not available'}
          </p>
          {data?.message && (
            <p style={{ fontSize: '12px', color: '#999' }}>
              Enable screenshots by installing Puppeteer and setting ENABLE_SCREENSHOTS=true
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>📸 Website Screenshots</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Desktop Screenshot */}
        {data.desktop && (
          <div>
            <h4 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'center' }}>
              🖥️ Desktop View (1920x1080)
            </h4>
            <div style={{ border: '2px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src={data.desktop}
                alt="Desktop screenshot"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        )}

        {/* Mobile Screenshot */}
        {data.mobile && (
          <div>
            <h4 style={{ fontSize: '16px', marginBottom: '12px', textAlign: 'center' }}>
              📱 Mobile View (375x667)
            </h4>
            <div style={{
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              overflow: 'hidden',
              maxWidth: '375px',
              margin: '0 auto'
            }}>
              <img
                src={data.mobile}
                alt="Mobile screenshot"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        )}
      </div>

      {data.error && (
        <div style={{ marginTop: '16px', padding: '12px', background: '#ffebee', borderRadius: '4px' }}>
          <p style={{ fontSize: '14px', color: '#d32f2f' }}>
            ⚠️ {data.error}
          </p>
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '16px', background: '#e3f2fd', borderRadius: '8px' }}>
        <p style={{ fontSize: '14px' }}>
          <strong>💡 Why screenshots matter:</strong> Visual comparison helps identify layout issues,
          mobile responsiveness problems, and ensures your site looks good on all devices.
        </p>
      </div>
    </div>
  );
};

export default Screenshots;

