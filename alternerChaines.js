// Shade 7 - Alternance des lettres de deux chaînes
function alternerChaines(str1, str2) {
  const len = Math.min(str1.length, str2.length);
  let result = '';
  for (let i = 0; i < len; i++) {
    result += str1[i];
    result += str2[i];
  }
  if (str1.length > len) {
    result += str1.slice(len);
  } else if (str2.length > len) {
    result += str2.slice(len);
  }
  return result;
}

console.log(alternerChaines('abc', 'defg'));
