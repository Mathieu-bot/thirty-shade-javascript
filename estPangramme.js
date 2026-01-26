// Shade 22 - Vérification de pangramme
function estPangramme(str) {
  const present = {};
  const lower = str.toLowerCase();
  for (let i = 0; i < lower.length; i++) {
    if (lower[i] >= 'a' && lower[i] <= 'z') {
      present[lower[i]] = true;
    }
  }
  let count = 0;
  for (let code = 97; code <= 122; code++) {
    const ch = String.fromCharCode(code);
    if (present[ch]) {
      count++;
    }
  }
  return count === 26;
}

