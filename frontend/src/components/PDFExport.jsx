import React, { useState } from 'react';
import axios from 'axios';

const PDFExport = ({ url, results }) => {
  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [error, setError] = useState(null);

  const handleGeneratePDF = async () => {
    setLoading(true);
    setError(null);
    setPdfUrl(null);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || '/api';
      const response = await axios.post(`${apiUrl}/audit/pdf`, {
        url,
        results
      });

      if (response.data.success) {
        const fullPdfUrl = `http://localhost:3000${response.data.pdfUrl}`;
        setPdfUrl(fullPdfUrl);

        // Auto-download the PDF
        window.open(fullPdfUrl, '_blank');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate PDF report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>📄 PDF Export</h3>

      <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
        <p style={{ marginBottom: '16px', color: '#666' }}>
          Download a comprehensive PDF report of this SEO audit to share with your team or clients.
        </p>

        <button
          onClick={handleGeneratePDF}
          disabled={loading}
          className="btn btn-primary"
          style={{ width: '100%', marginBottom: '12px' }}
        >
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <span>Generating PDF...</span>
            </div>
          ) : (
            '📥 Download PDF Report'
          )}
        </button>

        {pdfUrl && (
          <div style={{ padding: '12px', background: '#e8f5e9', borderRadius: '4px', marginTop: '12px' }}>
            <p style={{ fontSize: '14px', color: '#2e7d32', marginBottom: '8px' }}>
              ✅ PDF report generated successfully!
            </p>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#1976d2',
                textDecoration: 'underline',
                fontSize: '14px'
              }}
            >
              Click here if download didn't start automatically
            </a>
          </div>
        )}

        {error && (
          <div style={{ padding: '12px', background: '#ffebee', borderRadius: '4px', marginTop: '12px' }}>
            <p style={{ fontSize: '14px', color: '#d32f2f' }}>
              ❌ {error}
            </p>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '16px', background: '#e3f2fd', borderRadius: '8px' }}>
        <p style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
          📋 PDF Report Includes:
        </p>
        <ul style={{ fontSize: '14px', lineHeight: '1.8', paddingLeft: '20px' }}>
          <li>Overall SEO score and grade</li>
          <li>Detailed breakdown of all 4 categories</li>
          <li>Complete issue list with recommendations</li>
          <li>Actionable improvement suggestions</li>
          <li>Professional formatting for presentations</li>
        </ul>
      </div>
    </div>
  );
};

export default PDFExport;

