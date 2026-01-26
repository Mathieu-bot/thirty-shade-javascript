// Shade 21 - Vérification de réarrangement possible (scramble)
function scramble(str1, str2) {
  const freq = {};
  for (let i = 0; i < str1.length; i++) {
    if (freq[str1[i]] == null) {
      freq[str1[i]] = 1;
    } else {
      freq[str1[i]]++;
    }
  }
  for (let i = 0; i < str2.length; i++) {
    if (!freq[str2[i]]) {
      return false;
    }
    freq[str2[i]]--;
  }
  return true;
}

