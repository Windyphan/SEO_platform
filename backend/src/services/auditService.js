import { analyzeOnPage } from '../analyzers/onPageAnalyzer.js';
import { analyzeTechnical } from '../analyzers/technicalAnalyzer.js';
import { analyzePerformance } from '../analyzers/performanceAnalyzer.js';
import { analyzeAuthority } from '../analyzers/authorityAnalyzer.js';
import { calculateScore } from '../utils/scorer.js';
import { fetchPageContent } from '../utils/fetcher.js';
import { captureScreenshots } from '../utils/screenshotGenerator.js';

/**
 * Main function to analyze a website (All SEO categories)
 * @param {string} url - The URL to audit
 * @returns {Object} Complete audit results
 */
export async function analyzeWebsite(url) {
  try {
    console.log('📊 Fetching page content...');
    const { html, finalUrl } = await fetchPageContent(url);

    // Run all analyses in parallel (except screenshots)
    console.log('🔍 Running SEO analyses...');
    const [onPage, technical, performance, authority] = await Promise.all([
      analyzeOnPage(html, finalUrl),
      analyzeTechnical(html, finalUrl),
      analyzePerformance(finalUrl, html),
      analyzeAuthority(finalUrl)
    ]);

    console.log('📈 Calculating overall score...');
    const score = calculateScore({
      onPage,
      technical,
      performance,
      authority
    });

    // Capture screenshots (optional, runs separately to not block main analysis)
    console.log('📸 Capturing screenshots...');
    const screenshots = await captureScreenshots(finalUrl);

    return {
      score,
      onPage,
      technical,
      performance,
      authority,
      screenshots,
      metadata: {
        analyzedUrl: finalUrl,
        timestamp: new Date().toISOString()
      }
    };

  } catch (error) {
    console.error('Error in analyzeWebsite:', error);
    throw new Error(`Failed to analyze website: ${error.message}`);
  }
}
