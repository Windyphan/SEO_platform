import puppeteer from 'puppeteer';

/**
 * Capture screenshots of a webpage on mobile and desktop
 * @param {string} url - The URL to capture
 * @returns {Object} Screenshot data (base64 or URLs)
 */
export async function captureScreenshots(url) {
  // Check if screenshot feature is enabled
  if (process.env.ENABLE_SCREENSHOTS !== 'true') {
    console.log('📸 Screenshots disabled (set ENABLE_SCREENSHOTS=true to enable)');
    return {
      desktop: null,
      mobile: null,
      message: 'Screenshot feature disabled. Install puppeteer and set ENABLE_SCREENSHOTS=true in .env'
    };
  }

  try {
    console.log('📸 Launching browser for screenshots...');

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const screenshots = {
      desktop: null,
      mobile: null
    };

    try {
      // Desktop screenshot
      console.log('🖥️ Capturing desktop screenshot...');
      const desktopPage = await browser.newPage();
      await desktopPage.setViewport({ width: 1920, height: 1080 });
      await desktopPage.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

      const desktopScreenshot = await desktopPage.screenshot({
        encoding: 'base64',
        fullPage: false,
        type: 'jpeg',
        quality: 80
      });

      screenshots.desktop = `data:image/jpeg;base64,${desktopScreenshot}`;
      await desktopPage.close();

      // Mobile screenshot
      console.log('📱 Capturing mobile screenshot...');
      const mobilePage = await browser.newPage();
      await mobilePage.setViewport({ width: 375, height: 667 }); // iPhone 8 size
      await mobilePage.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

      const mobileScreenshot = await mobilePage.screenshot({
        encoding: 'base64',
        fullPage: false,
        type: 'jpeg',
        quality: 80
      });

      screenshots.mobile = `data:image/jpeg;base64,${mobileScreenshot}`;
      await mobilePage.close();

      console.log('✅ Screenshots captured successfully');

    } finally {
      await browser.close();
    }

    return screenshots;

  } catch (error) {
    console.error('Screenshot error:', error.message);
    return {
      desktop: null,
      mobile: null,
      error: `Failed to capture screenshots: ${error.message}`
    };
  }
}

