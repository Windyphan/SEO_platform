import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Generate a PDF report for SEO audit results
 * @param {string} url - The audited URL
 * @param {Object} results - The complete audit results
 * @returns {Promise<string>} Path to the generated PDF
 */
export async function generatePDFReport(url, results) {
  return new Promise((resolve, reject) => {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `seo-audit-${timestamp}.pdf`;
      const reportsDir = path.join(__dirname, '../../reports');

      // Create reports directory if it doesn't exist
      if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
      }

      const filePath = path.join(reportsDir, fileName);
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      // Header
      doc.fontSize(24).fillColor('#667eea').text('SEO Audit Report', { align: 'center' });
      doc.moveDown(0.5);
      doc.fontSize(12).fillColor('#666').text(url, { align: 'center' });
      doc.fontSize(10).fillColor('#999').text(new Date().toLocaleDateString(), { align: 'center' });

      doc.moveDown(2);

      // Overall Score Section
      addSection(doc, 'Overall Score');
      const score = results.score;
      doc.fontSize(48).fillColor(score.color).text(score.overall.toString(), { align: 'center' });
      doc.fontSize(24).fillColor('#666').text(`/ 100`, { align: 'center' });
      doc.fontSize(16).fillColor(score.color).text(`Grade: ${score.grade} (${score.rating})`, { align: 'center' });
      doc.moveDown(2);

      // Score Breakdown
      addSection(doc, 'Score Breakdown');
      addScoreItem(doc, 'On-Page SEO', results.onPage.score, score.breakdown.onPage.weight);
      addScoreItem(doc, 'Technical SEO', results.technical.score, score.breakdown.technical.weight);
      addScoreItem(doc, 'Performance', results.performance.score, score.breakdown.performance.weight);
      addScoreItem(doc, 'Authority', results.authority.score, score.breakdown.authority.weight);
      doc.moveDown(2);

      // Summary
      addSection(doc, 'Summary');
      doc.fontSize(10).fillColor('#333');
      doc.text(`Total Issues: ${score.summary.totalIssues}`, { continued: true });
      doc.fillColor('#d32f2f').text(` (${score.summary.criticalIssues} critical)`, { continued: false });
      doc.fillColor('#333').text(`Total Warnings: ${score.summary.totalWarnings}`);
      doc.text(`Passed Checks: ${score.summary.totalPassed}`);
      doc.moveDown(2);

      // On-Page SEO Details
      if (results.onPage) {
        addCategoryDetails(doc, 'On-Page SEO', results.onPage);
      }

      // Technical SEO Details
      if (results.technical && doc.y < 650) {
        addCategoryDetails(doc, 'Technical SEO', results.technical);
      }

      // Performance Details
      if (results.performance && doc.y < 650) {
        doc.addPage();
        addCategoryDetails(doc, 'Performance', results.performance);
      }

      // Authority Details
      if (results.authority && doc.y < 650) {
        if (doc.y > 500) doc.addPage();
        addCategoryDetails(doc, 'Authority', results.authority);
      }

      // Recommendations Section
      doc.addPage();
      addSection(doc, 'Top Recommendations');
      doc.fontSize(10).fillColor('#333');

      const allIssues = [
        ...(results.onPage.issues || []),
        ...(results.technical.issues || []),
        ...(results.performance.issues || []),
        ...(results.authority.issues || [])
      ];

      const allWarnings = [
        ...(results.onPage.warnings || []),
        ...(results.technical.warnings || []),
        ...(results.performance.warnings || []),
        ...(results.authority.warnings || [])
      ];

      if (allIssues.length > 0) {
        doc.fillColor('#d32f2f').fontSize(12).text('Critical Issues:', { underline: true });
        doc.moveDown(0.5);
        allIssues.slice(0, 5).forEach((issue, idx) => {
          doc.fillColor('#333').fontSize(10);
          doc.text(`${idx + 1}. ${issue.message}`);
          if (issue.recommendation) {
            doc.fillColor('#666').fontSize(9).text(`   → ${issue.recommendation}`);
          }
          doc.moveDown(0.5);
        });
        doc.moveDown();
      }

      if (allWarnings.length > 0) {
        doc.fillColor('#f57c00').fontSize(12).text('Warnings:', { underline: true });
        doc.moveDown(0.5);
        allWarnings.slice(0, 5).forEach((warning, idx) => {
          doc.fillColor('#333').fontSize(10);
          doc.text(`${idx + 1}. ${warning.message}`);
          if (warning.recommendation) {
            doc.fillColor('#666').fontSize(9).text(`   → ${warning.recommendation}`);
          }
          doc.moveDown(0.5);
        });
      }

      // Footer
      const pageCount = doc.bufferedPageRange().count;
      for (let i = 0; i < pageCount; i++) {
        doc.switchToPage(i);
        doc.fontSize(8).fillColor('#999');
        doc.text(
          `Generated by SEO Audit Tool - Page ${i + 1} of ${pageCount}`,
          50,
          doc.page.height - 50,
          { align: 'center' }
        );
      }

      doc.end();

      stream.on('finish', () => {
        console.log('✅ PDF report generated:', fileName);
        resolve(`/reports/${fileName}`);
      });

      stream.on('error', reject);

    } catch (error) {
      reject(error);
    }
  });
}

function addSection(doc, title) {
  if (doc.y > 700) {
    doc.addPage();
  }
  doc.fontSize(16).fillColor('#667eea').text(title, { underline: true });
  doc.moveDown(1);
}

function addScoreItem(doc, label, score, weight) {
  const color = score >= 80 ? '#2e7d32' : score >= 60 ? '#f57c00' : '#d32f2f';
  doc.fontSize(12).fillColor('#333').text(label, { continued: true });
  doc.fillColor(color).text(` ${score}/100`, { continued: true });
  doc.fillColor('#999').fontSize(10).text(` (${weight}% weight)`);
  doc.moveDown(0.5);
}

function addCategoryDetails(doc, categoryName, data) {
  if (doc.y > 650) {
    doc.addPage();
  }

  addSection(doc, categoryName);

  doc.fontSize(10).fillColor('#333');
  doc.text(`Score: ${data.score}/100`);
  doc.moveDown(0.5);

  if (data.issues && data.issues.length > 0) {
    doc.fillColor('#d32f2f').text(`Issues: ${data.issues.length}`);
    doc.moveDown(0.3);
  }

  if (data.warnings && data.warnings.length > 0) {
    doc.fillColor('#f57c00').text(`Warnings: ${data.warnings.length}`);
    doc.moveDown(0.3);
  }

  if (data.passed && data.passed.length > 0) {
    doc.fillColor('#2e7d32').text(`Passed: ${data.passed.length}`);
    doc.moveDown(0.3);
  }

  doc.moveDown(1);
}

