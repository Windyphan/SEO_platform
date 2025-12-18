import axios from 'axios';

/**
 * Fetch page content with user agent and JavaScript disabled
 * @param {string} url - The URL to fetch
 * @returns {Object} HTML content and final URL
 */
export async function fetchPageContent(url) {
  try {
    // Ensure URL has protocol
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SEO-Audit-Bot/1.0; +https://seo-audit.com/bot)'
      },
      timeout: 15000,
      maxRedirects: 5,
      validateStatus: (status) => status < 500 // Accept 4xx responses
    });

    return {
      html: response.data,
      finalUrl: response.request.res.responseUrl || url,
      statusCode: response.status
    };

  } catch (error) {
    if (error.response) {
      // Server responded with error
      throw new Error(`Failed to fetch page: HTTP ${error.response.status}`);
    } else if (error.request) {
      // No response received
      throw new Error('Failed to fetch page: No response from server');
    } else {
      throw new Error(`Failed to fetch page: ${error.message}`);
    }
  }
}

