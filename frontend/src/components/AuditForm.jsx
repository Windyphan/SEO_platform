import React, { useState } from 'react';
import axios from 'axios';

const AuditForm = ({ onAuditComplete, onAuditStart, onAuditError, loading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url.trim()) {
      onAuditError('Please enter a URL');
      return;
    }

    onAuditStart();

    try {
      const apiUrl = import.meta.env.VITE_API_URL || '/api';
      const response = await axios.post(`${apiUrl}/audit`, { url });

      onAuditComplete(response.data.results);
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message || 'Failed to analyze website';
      onAuditError(errorMessage);
    }
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '16px' }}>
            Enter Website URL
          </label>
          <input
            type="text"
            className="input"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{ width: '100%' }}
        >
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <span>Analyzing On-Page SEO...</span>
            </div>
          ) : (
            '🚀 Analyze Website'
          )}
        </button>
      </form>

      {loading && (
        <div style={{ marginTop: '20px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
          <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>Checking On-Page SEO...</p>
          <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>✅ Title tag</li>
            <li>✅ Meta description</li>
            <li>✅ Header tags (H1-H6)</li>
            <li>✅ Image alt text</li>
            <li>✅ Keyword consistency</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default AuditForm;

