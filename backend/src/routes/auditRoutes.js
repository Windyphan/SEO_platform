import express from 'express';
import validator from 'validator';
import { analyzeWebsite } from '../services/auditService.js';
import { generatePDFReport } from '../utils/pdfGenerator.js';

const router = express.Router();

/**
 * POST /api/audit
 * Analyze a website for SEO issues
 */
router.post('/', async (req, res, next) => {
  try {
    const { url } = req.body;

    // Validate URL
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!validator.isURL(url, { require_protocol: false })) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    console.log('🔍 Starting audit for: ' + url);

    // Run the audit
    const results = await analyzeWebsite(url);

    res.json({
      success: true,
      url: url,
      timestamp: new Date().toISOString(),
      results
    });

  } catch (error) {
    console.error('Audit error:', error);
    next(error);
  }
});

/**
 * POST /api/audit/pdf
 * Generate PDF report from audit results
 */
router.post('/pdf', async (req, res, next) => {
  try {
    const { url, results } = req.body;

    if (!url || !results) {
      return res.status(400).json({ error: 'URL and results are required' });
    }

    console.log('📄 Generating PDF report for:', url);

    const pdfPath = await generatePDFReport(url, results);

    res.json({
      success: true,
      pdfUrl: pdfPath,
      message: 'PDF report generated successfully'
    });

  } catch (error) {
    console.error('PDF generation error:', error);
    next(error);
  }
});

export default router;
