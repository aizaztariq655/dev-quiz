/**
 * Filter questions by category. Returns all questions when category is 'All' or empty.
 */
export function filterQuestionsByCategory(questions, category) {
  if (!category || category === 'All') {
    return questions;
  }
  return questions.filter((q) => q.category === category);
}

/**
 * Calculate percentage score (0-100) rounded to nearest integer.
 */
export function calculateAccuracy(correctCount, totalCount) {
  if (!totalCount || totalCount <= 0) {
    return 0;
  }
  return Math.round((correctCount / totalCount) * 100);
}

/**
 * Return a short feedback label for a given accuracy percentage.
 */
export function getResultBadge(accuracy) {
  if (accuracy >= 90) return 'Staff Engineer';
  if (accuracy >= 75) return 'Senior Dev';
  if (accuracy >= 50) return 'Solid Builder';
  return 'Keep Shipping';
}
