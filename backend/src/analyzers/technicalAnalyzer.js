import * as cheerio from 'cheerio';
import axios from 'axios';

/**
 * Analyze technical SEO factors
 * @param {string} html - The HTML content
 * @param {string} url - The page URL
 * @returns {Object} Technical analysis results
 */
export async function analyzeTechnical(html, url) {
  const $ = cheerio.load(html);
  const issues = [];
  const warnings = [];
  const passed = [];

  // Parse URL
  const urlObj = new URL(url);
  const domain = urlObj.origin;

  // 1. SSL Certificate Check
  let sslScore = 0;
  if (url.startsWith('https://')) {
    passed.push({
      type: 'ssl',
      message: 'Site uses HTTPS (SSL certificate installed)'
    });
    sslScore = 100;
  } else {
    issues.push({
      type: 'ssl',
      severity: 'error',
      message: 'Site is not using HTTPS',
      recommendation: 'Install an SSL certificate. HTTPS is a ranking factor and builds user trust.',
      howToFix: 'Contact your hosting provider to install a free SSL certificate (Let\'s Encrypt) or purchase one.'
    });
  }

  // 2. Robots.txt Check
  let robotsScore = 0;
  let robotsExists = false;
  let robotsContent = null;

  try {
    const robotsUrl = `${domain}/robots.txt`;
    const robotsResponse = await axios.get(robotsUrl, { timeout: 5000 });
    if (robotsResponse.status === 200 && robotsResponse.data) {
      robotsExists = true;
      robotsContent = robotsResponse.data.substring(0, 500); // First 500 chars
      passed.push({
        type: 'robots',
        message: 'robots.txt file found',
        url: robotsUrl
      });
      robotsScore = 100;
    }
  } catch (error) {
    warnings.push({
      type: 'robots',
      severity: 'warning',
      message: 'robots.txt file not found',
      recommendation: 'Create a robots.txt file to guide search engine crawlers.',
      howToFix: `Create a file at ${domain}/robots.txt with content like:\n\nUser-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml`
    });
    robotsScore = 50;
  }

  // 3. Sitemap Check
  let sitemapScore = 0;
  let sitemapExists = false;
  let sitemapUrl = null;

  // Check common sitemap locations
  const sitemapLocations = [
    `${domain}/sitemap.xml`,
    `${domain}/sitemap_index.xml`,
    `${domain}/sitemap1.xml`
  ];

  for (const location of sitemapLocations) {
    try {
      const response = await axios.head(location, { timeout: 5000 });
      if (response.status === 200) {
        sitemapExists = true;
        sitemapUrl = location;
        break;
      }
    } catch (error) {
      // Continue to next location
    }
  }

  if (sitemapExists) {
    passed.push({
      type: 'sitemap',
      message: 'XML sitemap found',
      url: sitemapUrl
    });
    sitemapScore = 100;
  } else {
    warnings.push({
      type: 'sitemap',
      severity: 'warning',
      message: 'XML sitemap not found',
      recommendation: 'Create an XML sitemap to help search engines discover all your pages.',
      howToFix: 'Use a sitemap generator tool or plugin to create sitemap.xml and submit it to Google Search Console.'
    });
    sitemapScore = 50;
  }

  // 4. Canonical Tag Check
  const canonicalTag = $('link[rel="canonical"]').attr('href');
  let canonicalScore = 0;

  if (canonicalTag) {
    passed.push({
      type: 'canonical',
      message: 'Canonical tag found',
      value: canonicalTag
    });
    canonicalScore = 100;

    // Check if canonical points to itself (best practice)
    if (canonicalTag !== url && !canonicalTag.includes(urlObj.pathname)) {
      warnings.push({
        type: 'canonical',
        severity: 'info',
        message: 'Canonical tag points to different URL',
        recommendation: 'Ensure this is intentional. Canonical tags should typically point to the page itself unless consolidating duplicate content.',
        value: canonicalTag
      });
    }
  } else {
    warnings.push({
      type: 'canonical',
      severity: 'warning',
      message: 'No canonical tag found',
      recommendation: 'Add a canonical tag to prevent duplicate content issues.',
      howToFix: `<link rel="canonical" href="${url}" />`
    });
    canonicalScore = 50;
  }

  // 5. Broken Links Check (sample internal links)
  const links = $('a[href]');
  const internalLinks = [];
  const externalLinks = [];

  links.each((i, link) => {
    const href = $(link).attr('href');
    if (href) {
      if (href.startsWith('/') || href.startsWith(domain)) {
        internalLinks.push(href.startsWith('/') ? `${domain}${href}` : href);
      } else if (href.startsWith('http')) {
        externalLinks.push(href);
      }
    }
  });

  // Check first 10 internal links for 404s
  const brokenLinks = [];
  const linksToCheck = internalLinks.slice(0, 10);

  for (const link of linksToCheck) {
    try {
      const response = await axios.head(link, {
        timeout: 5000,
        maxRedirects: 5
      });
      // Links with 404 or 500 series errors
      if (response.status >= 400) {
        brokenLinks.push({ url: link, status: response.status });
      }
    } catch (error) {
      if (error.response && error.response.status >= 400) {
        brokenLinks.push({ url: link, status: error.response.status });
      }
    }
  }

  let linksScore = 100;
  if (brokenLinks.length > 0) {
    issues.push({
      type: 'broken-links',
      severity: 'error',
      message: `Found ${brokenLinks.length} broken link(s) (checked ${linksToCheck.length} links)`,
      recommendation: 'Fix or remove broken links. They hurt user experience and SEO.',
      brokenLinks: brokenLinks.slice(0, 5),
      howToFix: 'Update or remove the broken links. Use 301 redirects if pages have moved.'
    });
    linksScore = Math.max(0, 100 - (brokenLinks.length * 20));
  } else if (linksToCheck.length > 0) {
    passed.push({
      type: 'broken-links',
      message: `No broken links detected (checked ${linksToCheck.length} links)`
    });
  }

  // 6. Meta Robots Check
  const metaRobots = $('meta[name="robots"]').attr('content');
  let metaRobotsScore = 100;

  if (metaRobots) {
    if (metaRobots.includes('noindex') || metaRobots.includes('nofollow')) {
      warnings.push({
        type: 'meta-robots',
        severity: 'warning',
        message: `Meta robots tag restricts indexing: "${metaRobots}"`,
        recommendation: 'Ensure this is intentional. Pages with noindex won\'t appear in search results.',
        value: metaRobots
      });
      metaRobotsScore = 50;
    } else {
      passed.push({
        type: 'meta-robots',
        message: 'Meta robots tag allows indexing',
        value: metaRobots
      });
    }
  }

  // 7. Structured Data Check
  const jsonLdScripts = $('script[type="application/ld+json"]');
  let structuredDataScore = 0;

  if (jsonLdScripts.length > 0) {
    passed.push({
      type: 'structured-data',
      message: `Found ${jsonLdScripts.length} structured data block(s)`,
      count: jsonLdScripts.length
    });
    structuredDataScore = 100;
  } else {
    warnings.push({
      type: 'structured-data',
      severity: 'info',
      message: 'No structured data (Schema.org) found',
      recommendation: 'Add structured data to help search engines understand your content better.',
      howToFix: 'Use Schema.org markup (JSON-LD format) for articles, products, reviews, etc.'
    });
    structuredDataScore = 50;
  }

  // Calculate overall technical score
  const overallScore = Math.round(
    (sslScore * 0.25 +
     robotsScore * 0.15 +
     sitemapScore * 0.15 +
     canonicalScore * 0.15 +
     linksScore * 0.2 +
     metaRobotsScore * 0.05 +
     structuredDataScore * 0.05)
  );

  return {
    score: overallScore,
    ssl: {
      enabled: url.startsWith('https://'),
      score: sslScore
    },
    robots: {
      exists: robotsExists,
      content: robotsContent,
      score: robotsScore
    },
    sitemap: {
      exists: sitemapExists,
      url: sitemapUrl,
      score: sitemapScore
    },
    canonical: {
      exists: !!canonicalTag,
      value: canonicalTag,
      score: canonicalScore
    },
    links: {
      total: links.length,
      internal: internalLinks.length,
      external: externalLinks.length,
      broken: brokenLinks.length,
      brokenList: brokenLinks.slice(0, 5),
      score: linksScore
    },
    metaRobots: {
      value: metaRobots,
      score: metaRobotsScore
    },
    structuredData: {
      count: jsonLdScripts.length,
      score: structuredDataScore
    },
    issues,
    warnings,
    passed
  };
}

