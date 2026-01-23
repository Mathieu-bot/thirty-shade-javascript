// Shade 6 - Inversion de chaque mot d'une phrase
function inverserMots(phrase) {
  const mots = phrase.split(' ');
  for (let i = 0; i < mots.length; i++) {
    let inverse = '';
    for (let j = mots[i].length - 1; j >= 0; j--) {
      inverse += mots[i][j];
    }
    mots[i] = inverse;
  }
  return mots.join(' ');
}

