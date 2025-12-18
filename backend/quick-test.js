// Simple test without server
import { analyzeOnPage } from './src/analyzers/onPageAnalyzer.js';

console.log('Testing On-Page SEO Analyzer...\n');

const testHTML = `
<!DOCTYPE html>
<html>
<head>
    <title>Test SEO Page</title>
    <meta name="description" content="This is a test meta description that should be within the optimal length of 150-160 characters for SEO best practices.">
</head>
<body>
    <h1>Main Page Heading</h1>
    <h2>First Subheading</h2>
    <p>Content with SEO keywords like optimization, analysis, and testing.</p>
    <img src="test1.jpg" alt="Test image 1">
    <img src="test2.jpg">
    <h2>Second Subheading</h2>
</body>
</html>
`;

analyzeOnPage(testHTML, 'https://example.com').then(result => {
    console.log('✅ SUCCESS!\n');
    console.log('Overall Score:', result.score + '/100');
    console.log('\nTitle:', result.title.value, `(${result.title.length} chars, score: ${result.title.score})`);
    console.log('Meta Desc:', `${result.metaDescription.length} chars, score: ${result.metaDescription.score}`);
    console.log('Headers: H1=' + result.headers.h1Count + ', H2=' + result.headers.h2Count);
    console.log('Images:', result.images.total, 'total,', result.images.withoutAlt, 'missing alt');
    console.log('\nIssues:', result.issues.length);
    console.log('Warnings:', result.warnings.length);
    console.log('Passed:', result.passed.length);
    console.log('\n✅ On-Page SEO is WORKING!');
}).catch(error => {
    console.error('❌ ERROR:', error.message);
    console.error(error.stack);
});

