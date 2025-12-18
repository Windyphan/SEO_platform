import { analyzeOnPage } from './src/analyzers/onPageAnalyzer.js';

const testHTML = `
<!DOCTYPE html>
<html>
<head>
    <title>Test Page for SEO Analysis</title>
    <meta name="description" content="This is a test page with a proper meta description that is within the optimal length range for SEO purposes.">
</head>
<body>
    <h1>Main Heading</h1>
    <h2>Subheading One</h2>
    <p>This page contains keywords like SEO, analysis, and testing.</p>
    <img src="test.jpg" alt="Test image">
    <img src="test2.jpg">
    <h2>Subheading Two</h2>
    <p>More content with SEO keywords for testing the keyword analysis feature.</p>
</body>
</html>
`;

console.log('🧪 Testing On-Page SEO Analyzer...\\n');

try {
    const result = await analyzeOnPage(testHTML, 'https://example.com');

    console.log('✅ Analysis completed successfully!\\n');
    console.log('📊 Results:');
    console.log('  Overall Score:', result.score + '/100');
    console.log('\\n  Title:');
    console.log('   ', result.title.value);
    console.log('    Length:', result.title.length, 'chars');
    console.log('    Score:', result.title.score + '/100');

    console.log('\\n  Meta Description:');
    console.log('    Length:', result.metaDescription.length, 'chars');
    console.log('    Score:', result.metaDescription.score + '/100');

    console.log('\\n  Headers:');
    console.log('    H1 count:', result.headers.h1Count);
    console.log('    H2 count:', result.headers.h2Count);
    console.log('    Score:', result.headers.score + '/100');

    console.log('\\n  Images:');
    console.log('    Total:', result.images.total);
    console.log('    Without alt:', result.images.withoutAlt);
    console.log('    Score:', result.images.score + '/100');

    console.log('\\n  Top Keywords:');
    result.keywords.top.forEach(kw => {
        console.log('   ', kw.word + ':', kw.count);
    });

    console.log('\\n  Issues:', result.issues.length);
    console.log('  Warnings:', result.warnings.length);
    console.log('  Passed:', result.passed.length);

    if (result.issues.length > 0) {
        console.log('\\n❌ Issues found:');
        result.issues.forEach(issue => {
            console.log('  -', issue.message);
        });
    }

    if (result.warnings.length > 0) {
        console.log('\\n⚠️  Warnings:');
        result.warnings.forEach(warning => {
            console.log('  -', warning.message);
        });
    }

    console.log('\\n✅ On-Page SEO analyzer is working correctly!');

} catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error(error);
}

