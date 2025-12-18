/**
 * Calculate overall SEO score based on all analysis categories
 * @param {Object} results - Results from all analyzers
 * @returns {Object} Overall score and breakdown
 */
export function calculateScore(results) {
  const { onPage, technical, performance, authority } = results;

  // Get weights from environment or use defaults
  const weights = {
    onPage: parseInt(process.env.SCORE_WEIGHT_ONPAGE) || 30,
    technical: parseInt(process.env.SCORE_WEIGHT_TECHNICAL) || 25,
    performance: parseInt(process.env.SCORE_WEIGHT_PERFORMANCE) || 25,
    authority: parseInt(process.env.SCORE_WEIGHT_AUTHORITY) || 20
  };

  // Calculate weighted score
  const weightedScore =
    (onPage.score * weights.onPage / 100) +
    (technical.score * weights.technical / 100) +
    (performance.score * weights.performance / 100) +
    (authority.score * weights.authority / 100);

  const overallScore = Math.round(weightedScore);

  // Determine grade
  let grade = 'F';
  let rating = 'Poor';
  let color = '#d32f2f';

  if (overallScore >= 90) {
    grade = 'A+';
    rating = 'Excellent';
    color = '#2e7d32';
  } else if (overallScore >= 80) {
    grade = 'A';
    rating = 'Very Good';
    color = '#388e3c';
  } else if (overallScore >= 70) {
    grade = 'B';
    rating = 'Good';
    color = '#689f38';
  } else if (overallScore >= 60) {
    grade = 'C';
    rating = 'Fair';
    color = '#fbc02d';
  } else if (overallScore >= 50) {
    grade = 'D';
    rating = 'Needs Improvement';
    color = '#f57c00';
  } else {
    grade = 'F';
    rating = 'Poor';
    color = '#d32f2f';
  }

  // Count total issues and warnings
  const allIssues = [
    ...(onPage.issues || []),
    ...(technical.issues || []),
    ...(performance.issues || []),
    ...(authority.issues || [])
  ];

  const allWarnings = [
    ...(onPage.warnings || []),
    ...(technical.warnings || []),
    ...(performance.warnings || []),
    ...(authority.warnings || [])
  ];

  const allPassed = [
    ...(onPage.passed || []),
    ...(technical.passed || []),
    ...(performance.passed || []),
    ...(authority.passed || [])
  ];

  return {
    overall: overallScore,
    grade,
    rating,
    color,
    breakdown: {
      onPage: {
        score: onPage.score,
        weight: weights.onPage,
        contribution: Math.round(onPage.score * weights.onPage / 100)
      },
      technical: {
        score: technical.score,
        weight: weights.technical,
        contribution: Math.round(technical.score * weights.technical / 100)
      },
      performance: {
        score: performance.score,
        weight: weights.performance,
        contribution: Math.round(performance.score * weights.performance / 100)
      },
      authority: {
        score: authority.score,
        weight: weights.authority,
        contribution: Math.round(authority.score * weights.authority / 100)
      }
    },
    summary: {
      totalIssues: allIssues.length,
      totalWarnings: allWarnings.length,
      totalPassed: allPassed.length,
      criticalIssues: allIssues.filter(i => i.severity === 'error').length
    }
  };
}

