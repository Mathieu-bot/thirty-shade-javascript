// Shade 24 - Duplicate encoder
function duplicateEncoder(str) {
  const lower = str.toLowerCase();
  const freq = {};
  for (let i = 0; i < lower.length; i++) {
    if (freq[lower[i]] == null) {
      freq[lower[i]] = 1;
    } else {
      freq[lower[i]]++;
    }
  }
  let result = '';
  for (let i = 0; i < lower.length; i++) {
    if (freq[lower[i]] === 1) {
      result += '(';
    } else {
      result += ')';
    }
  }
  return result;
}

