import axios from 'axios';
import * as cheerio from 'cheerio';

/**
 * Analyze performance and speed using Google PageSpeed Insights API
 * @param {string} url - The page URL
 * @param {string} html - The HTML content (for mobile-friendliness check)
 * @returns {Object} Performance analysis results
 */
export async function analyzePerformance(url, html = '') {
  const issues = [];
  const warnings = [];
  const passed = [];

  let mobileScore = 0;
  let desktopScore = 0;
  let coreWebVitals = null;
  let mobileMetrics = null;
  let desktopMetrics = null;

  // Check for viewport meta tag (mobile-friendliness)
  let viewportScore = 0;
  let hasViewport = false;
  if (html) {
    const $ = cheerio.load(html);
    const viewportTag = $('meta[name="viewport"]').attr('content');

    if (viewportTag) {
      hasViewport = true;
      viewportScore = 100;
      passed.push({
        type: 'viewport',
        message: 'Viewport meta tag is present (mobile-friendly)'
      });
    } else {
      viewportScore = 0;
      issues.push({
        type: 'viewport',
        severity: 'error',
        message: 'Viewport meta tag is missing',
        recommendation: 'Add a viewport meta tag to make your site mobile-friendly.',
        howToFix: '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
      });
    }
  }

  // Google PageSpeed Insights API
  const apiKey = process.env.GOOGLE_PAGESPEED_API_KEY;

  if (!apiKey) {
    warnings.push({
      type: 'performance',
      severity: 'warning',
      message: 'Google PageSpeed API key not configured',
      recommendation: 'Add GOOGLE_PAGESPEED_API_KEY to your .env file to enable performance analysis.'
    });

    return {
      score: viewportScore,
      mobile: { score: 0 },
      desktop: { score: 0 },
      coreWebVitals: null,
      viewport: {
        present: hasViewport,
        score: viewportScore
      },
      issues,
      warnings,
      passed
    };
  }

  try {
    console.log('🚀 Fetching PageSpeed data for mobile...');

    // Fetch mobile data
    const mobileUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&key=${apiKey}`;
    const mobileResponse = await axios.get(mobileUrl, { timeout: 30000 });
    const mobileData = mobileResponse.data;

    // Extract mobile metrics
    const mobileLighthouse = mobileData.lighthouseResult;
    mobileScore = Math.round(mobileLighthouse.categories.performance.score * 100);

    // Core Web Vitals from mobile
    const metrics = mobileLighthouse.audits;
    coreWebVitals = {
      lcp: {
        value: parseFloat((metrics['largest-contentful-paint']?.numericValue / 1000).toFixed(2)),
        rating: metrics['largest-contentful-paint']?.score >= 0.9 ? 'good' :
                metrics['largest-contentful-paint']?.score >= 0.5 ? 'needs-improvement' : 'poor',
        description: 'Largest Contentful Paint measures loading performance'
      },
      fid: {
        value: parseFloat((metrics['max-potential-fid']?.numericValue || 0).toFixed(0)),
        rating: metrics['max-potential-fid']?.score >= 0.9 ? 'good' :
                metrics['max-potential-fid']?.score >= 0.5 ? 'needs-improvement' : 'poor',
        description: 'First Input Delay measures interactivity'
      },
      cls: {
        value: parseFloat((metrics['cumulative-layout-shift']?.numericValue || 0).toFixed(3)),
        rating: metrics['cumulative-layout-shift']?.score >= 0.9 ? 'good' :
                metrics['cumulative-layout-shift']?.score >= 0.5 ? 'needs-improvement' : 'poor',
        description: 'Cumulative Layout Shift measures visual stability'
      },
      fcp: {
        value: parseFloat((metrics['first-contentful-paint']?.numericValue / 1000).toFixed(2)),
        rating: metrics['first-contentful-paint']?.score >= 0.9 ? 'good' :
                metrics['first-contentful-paint']?.score >= 0.5 ? 'needs-improvement' : 'poor',
        description: 'First Contentful Paint measures perceived load speed'
      }
    };

    mobileMetrics = {
      lcp: coreWebVitals.lcp.value,
      fcp: coreWebVitals.fcp.value,
      tti: parseFloat((metrics['interactive']?.numericValue / 1000).toFixed(2)),
      speedIndex: parseFloat((metrics['speed-index']?.numericValue / 1000).toFixed(2)),
      cls: coreWebVitals.cls.value
    };

    console.log('🖥️ Fetching PageSpeed data for desktop...');

    // Fetch desktop data
    const desktopUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=desktop&key=${apiKey}`;
    const desktopResponse = await axios.get(desktopUrl, { timeout: 30000 });
    const desktopData = desktopResponse.data;

    const desktopLighthouse = desktopData.lighthouseResult;
    desktopScore = Math.round(desktopLighthouse.categories.performance.score * 100);

    const desktopMetricsData = desktopLighthouse.audits;
    desktopMetrics = {
      lcp: parseFloat((desktopMetricsData['largest-contentful-paint']?.numericValue / 1000).toFixed(2)),
      fcp: parseFloat((desktopMetricsData['first-contentful-paint']?.numericValue / 1000).toFixed(2)),
      tti: parseFloat((desktopMetricsData['interactive']?.numericValue / 1000).toFixed(2)),
      speedIndex: parseFloat((desktopMetricsData['speed-index']?.numericValue / 1000).toFixed(2))
    };

    // Evaluate scores and add recommendations
    if (mobileScore >= 90) {
      passed.push({
        type: 'mobile-performance',
        message: `Excellent mobile performance score: ${mobileScore}/100`
      });
    } else if (mobileScore >= 50) {
      warnings.push({
        type: 'mobile-performance',
        severity: 'warning',
        message: `Mobile performance needs improvement: ${mobileScore}/100`,
        recommendation: 'Optimize images, reduce JavaScript, and minimize CSS to improve mobile performance.'
      });
    } else {
      issues.push({
        type: 'mobile-performance',
        severity: 'error',
        message: `Poor mobile performance: ${mobileScore}/100`,
        recommendation: 'Critical performance issues detected. Optimize images, enable compression, and reduce page size.'
      });
    }

    // Check Core Web Vitals
    if (coreWebVitals.lcp.rating === 'poor') {
      warnings.push({
        type: 'lcp',
        severity: 'warning',
        message: `LCP is ${coreWebVitals.lcp.value}s (target: < 2.5s)`,
        recommendation: 'Optimize server response time, preload important resources, and optimize images.'
      });
    } else if (coreWebVitals.lcp.rating === 'good') {
      passed.push({
        type: 'lcp',
        message: `Good LCP: ${coreWebVitals.lcp.value}s`
      });
    }

    if (coreWebVitals.cls.rating === 'poor') {
      warnings.push({
        type: 'cls',
        severity: 'warning',
        message: `CLS is ${coreWebVitals.cls.value} (target: < 0.1)`,
        recommendation: 'Specify dimensions for images and videos, avoid inserting content above existing content.'
      });
    } else if (coreWebVitals.cls.rating === 'good') {
      passed.push({
        type: 'cls',
        message: `Good CLS: ${coreWebVitals.cls.value}`
      });
    }

    // Calculate overall performance score
    const overallScore = Math.round(
      (mobileScore * 0.6 + desktopScore * 0.3 + viewportScore * 0.1)
    );

    return {
      score: overallScore,
      mobile: {
        score: mobileScore,
        metrics: mobileMetrics
      },
      desktop: {
        score: desktopScore,
        metrics: desktopMetrics
      },
      coreWebVitals,
      viewport: {
        present: hasViewport,
        score: viewportScore
      },
      issues,
      warnings,
      passed
    };

  } catch (error) {
    console.error('PageSpeed API error:', error.message);

    warnings.push({
      type: 'performance',
      severity: 'warning',
      message: 'Failed to fetch performance data from Google PageSpeed',
      recommendation: 'This might be due to API limits or network issues. Try again later.'
    });

    return {
      score: viewportScore,
      mobile: { score: 0 },
      desktop: { score: 0 },
      coreWebVitals: null,
      viewport: {
        present: hasViewport,
        score: viewportScore
      },
      error: error.message,
      issues,
      warnings,
      passed
    };
  }
}
