// Shade 14 - Transformation en Pascal Case
function transformerEnPascalCase(phrase) {
  const mots = phrase.split(' ');
  let result = '';
  for (let i = 0; i < mots.length; i++) {
    const mot = mots[i];
    if (mot.length === 0) {
      continue;
    }
    const lower = mot.toLowerCase();
    const transformed = lower[0].toUpperCase() + lower.slice(1);
    result += transformed;
  }
  return result;
}

