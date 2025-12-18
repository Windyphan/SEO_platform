import { analyzeTechnical } from './src/analyzers/technicalAnalyzer.js';

console.log('🧪 Testing Technical SEO Analyzer...\n');

const testHTML = `
<!DOCTYPE html>
<html>
<head>
    <title>Test Page</title>
    <link rel="canonical" href="https://example.com/test">
    <meta name="robots" content="index, follow">
</head>
<body>
    <h1>Test Page</h1>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <a href="https://external.com">External Link</a>
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "WebPage"
    }
    </script>
</body>
</html>
`;

analyzeTechnical(testHTML, 'https://example.com/test').then(result => {
    console.log('✅ SUCCESS!\n');
    console.log('Overall Score:', result.score + '/100');

    console.log('\n📋 Technical SEO Checks:');
    console.log('  SSL:', result.ssl.enabled ? '✅ HTTPS' : '❌ HTTP');
    console.log('  Robots.txt:', result.robots.exists ? '✅ Found' : '⚠️ Not Found');
    console.log('  Sitemap:', result.sitemap.exists ? '✅ Found' : '⚠️ Not Found');
    console.log('  Canonical:', result.canonical.exists ? '✅ Present' : '⚠️ Missing');
    console.log('  Links: Total=' + result.links.total + ', Broken=' + result.links.broken);
    console.log('  Structured Data:', result.structuredData.count + ' block(s)');

    console.log('\n📊 Scores:');
    console.log('  SSL:', result.ssl.score + '/100');
    console.log('  Robots:', result.robots.score + '/100');
    console.log('  Sitemap:', result.sitemap.score + '/100');
    console.log('  Canonical:', result.canonical.score + '/100');
    console.log('  Links:', result.links.score + '/100');

    console.log('\n📈 Summary:');
    console.log('  Issues:', result.issues.length);
    console.log('  Warnings:', result.warnings.length);
    console.log('  Passed:', result.passed.length);

    if (result.issues.length > 0) {
        console.log('\n❌ Issues:');
        result.issues.forEach(issue => {
            console.log('  -', issue.message);
        });
    }

    if (result.warnings.length > 0) {
        console.log('\n⚠️ Warnings:');
        result.warnings.forEach(warning => {
            console.log('  -', warning.message);
        });
    }

    console.log('\n✅ Technical SEO analyzer is WORKING!');

}).catch(error => {
    console.error('❌ Test failed:', error.message);
    console.error(error.stack);
});

