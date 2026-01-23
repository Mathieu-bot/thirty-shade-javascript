// Shade 23 - Traitement de # comme suppression du caractère précédent
function traiterBackspace(str) {
  const pile = [];
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === '#') {
      if (pile.length > 0) {
        pile.pop();
      }
    } else {
      pile.push(c);
    }
  }
  return pile.join('');
}

