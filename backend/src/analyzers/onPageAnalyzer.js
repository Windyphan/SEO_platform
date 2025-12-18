import * as cheerio from 'cheerio';

/**
 * Analyze on-page SEO factors
 * @param {string} html - The HTML content
 * @param {string} url - The page URL
 * @returns {Object} On-page analysis results
 */
export async function analyzeOnPage(html, url) {
  const $ = cheerio.load(html);
  const issues = [];
  const warnings = [];
  const passed = [];

  // 1. Title Tag Analysis
  const titleTag = $('title').first().text().trim();
  const titleLength = titleTag.length;

  let titleScore = 0;
  if (!titleTag) {
    issues.push({
      type: 'title',
      severity: 'error',
      message: 'Missing title tag',
      recommendation: 'Add a <title> tag to your page. It should be 50-60 characters and describe the page content.',
      howToFix: '<title>Your Page Title Here - Brand Name</title>'
    });
  } else if (titleLength < 30) {
    warnings.push({
      type: 'title',
      severity: 'warning',
      message: `Title tag is too short (${titleLength} characters)`,
      recommendation: 'Title tags should be 50-60 characters for optimal display in search results.',
      howToFix: 'Expand your title to better describe the page content.'
    });
    titleScore = 50;
  } else if (titleLength > 60) {
    warnings.push({
      type: 'title',
      severity: 'warning',
      message: `Title tag is too long (${titleLength} characters)`,
      recommendation: 'Title tags over 60 characters may be truncated in search results.',
      howToFix: 'Shorten your title to 50-60 characters while keeping the most important keywords at the beginning.'
    });
    titleScore = 70;
  } else {
    passed.push({
      type: 'title',
      message: `Title tag length is optimal (${titleLength} characters)`
    });
    titleScore = 100;
  }

  // 2. Meta Description Analysis
  const metaDescription = $('meta[name="description"]').attr('content') || '';
  const descLength = metaDescription.length;

  let metaScore = 0;
  if (!metaDescription) {
    issues.push({
      type: 'meta-description',
      severity: 'error',
      message: 'Missing meta description',
      recommendation: 'Add a meta description (150-160 characters) to improve click-through rates from search results.',
      howToFix: '<meta name="description" content="Your compelling page description here that encourages users to click.">'
    });
  } else if (descLength < 120) {
    warnings.push({
      type: 'meta-description',
      severity: 'warning',
      message: `Meta description is too short (${descLength} characters)`,
      recommendation: 'Meta descriptions should be 150-160 characters for optimal display.',
      howToFix: 'Expand your meta description to provide more context about the page.'
    });
    metaScore = 50;
  } else if (descLength > 160) {
    warnings.push({
      type: 'meta-description',
      severity: 'warning',
      message: `Meta description is too long (${descLength} characters)`,
      recommendation: 'Meta descriptions over 160 characters may be truncated in search results.',
      howToFix: 'Shorten your meta description to 150-160 characters.'
    });
    metaScore = 70;
  } else {
    passed.push({
      type: 'meta-description',
      message: `Meta description length is optimal (${descLength} characters)`
    });
    metaScore = 100;
  }

  // 3. Header Tags Analysis
  const h1Tags = $('h1');
  const h1Count = h1Tags.length;
  const h2Count = $('h2').length;
  const h3Count = $('h3').length;

  let headerScore = 0;
  if (h1Count === 0) {
    issues.push({
      type: 'headers',
      severity: 'error',
      message: 'Missing H1 tag',
      recommendation: 'Every page should have exactly one H1 tag that describes the main topic.',
      howToFix: '<h1>Your Main Page Heading</h1>'
    });
  } else if (h1Count > 1) {
    warnings.push({
      type: 'headers',
      severity: 'warning',
      message: `Multiple H1 tags found (${h1Count})`,
      recommendation: 'Best practice is to have only one H1 tag per page.',
      howToFix: 'Use only one H1 for the main heading, and use H2-H6 for subheadings.'
    });
    headerScore = 60;
  } else {
    passed.push({
      type: 'headers',
      message: 'Correct number of H1 tags (1)'
    });
    headerScore = 100;
  }

  if (h2Count === 0) {
    warnings.push({
      type: 'headers',
      severity: 'warning',
      message: 'No H2 tags found',
      recommendation: 'Use H2 tags to structure your content and improve readability.',
      howToFix: '<h2>Section Heading</h2>'
    });
  }

  // 4. Image Alt Text Analysis
  const images = $('img');
  const totalImages = images.length;
  let imagesWithoutAlt = 0;
  const imagesWithoutAltList = [];

  images.each((i, img) => {
    const alt = $(img).attr('alt');
    const src = $(img).attr('src');
    if (!alt || alt.trim() === '') {
      imagesWithoutAlt++;
      if (imagesWithoutAltList.length < 5) {
        imagesWithoutAltList.push(src || 'unknown');
      }
    }
  });

  let imageScore = 100;
  if (totalImages > 0) {
    const altPercentage = ((totalImages - imagesWithoutAlt) / totalImages) * 100;
    imageScore = altPercentage;

    if (imagesWithoutAlt > 0) {
      warnings.push({
        type: 'images',
        severity: 'warning',
        message: `${imagesWithoutAlt} out of ${totalImages} images missing alt text`,
        recommendation: 'All images should have descriptive alt text for accessibility and SEO.',
        howToFix: '<img src="image.jpg" alt="Descriptive text about the image">',
        examples: imagesWithoutAltList.slice(0, 3)
      });
    } else {
      passed.push({
        type: 'images',
        message: `All ${totalImages} images have alt text`
      });
    }
  }

  // 5. Keyword Consistency Analysis
  const bodyText = $('body').text();
  const words = bodyText
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3); // Only words longer than 3 characters

  const wordFrequency = {};
  words.forEach(word => {
    wordFrequency[word] = (wordFrequency[word] || 0) + 1;
  });

  // Get top 10 keywords
  const topKeywords = Object.entries(wordFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }));

  // Check if top keywords appear in title
  const titleWords = titleTag.toLowerCase().split(/\s+/);
  const keywordInTitle = topKeywords.some(kw => titleWords.includes(kw.word));

  let keywordScore = keywordInTitle ? 100 : 50;
  if (!keywordInTitle && topKeywords.length > 0) {
    warnings.push({
      type: 'keywords',
      severity: 'info',
      message: 'Top keywords not found in title tag',
      recommendation: `Consider including important keywords like "${topKeywords[0].word}" in your title tag.`,
      topKeywords: topKeywords.slice(0, 5)
    });
  }

  // Calculate overall on-page score
  const overallScore = Math.round(
    (titleScore * 0.3 + metaScore * 0.25 + headerScore * 0.2 + imageScore * 0.15 + keywordScore * 0.1)
  );

  return {
    score: overallScore,
    title: {
      value: titleTag,
      length: titleLength,
      score: titleScore
    },
    metaDescription: {
      value: metaDescription,
      length: descLength,
      score: metaScore
    },
    headers: {
      h1Count,
      h2Count,
      h3Count,
      h1Text: h1Tags.first().text() || null,
      score: headerScore
    },
    images: {
      total: totalImages,
      withoutAlt: imagesWithoutAlt,
      percentage: totalImages > 0 ? Math.round((totalImages - imagesWithoutAlt) / totalImages * 100) : 100,
      score: Math.round(imageScore)
    },
    keywords: {
      top: topKeywords.slice(0, 5),
      inTitle: keywordInTitle,
      score: keywordScore
    },
    issues,
    warnings,
    passed
  };
}

