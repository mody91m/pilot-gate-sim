'use strict';

// Returns the number of whitespace-separated words.
// null, undefined or a non-string returns 0.
function wordCount(str) {
  if (typeof str !== 'string') return 0;
  const trimmed = str.trim();
  if (trimmed === '') return 0;
  return trimmed.split(/\s+/).length;
}

module.exports = { wordCount };
