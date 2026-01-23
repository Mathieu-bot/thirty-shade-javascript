// Shade 4 - Somme des chiffres et concaténation des lettres
function sommeEtConcat(arr) {
  let somme = 0;
  const mots = [];
  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    if (typeof val === 'number') {
      somme += val;
    } else if (typeof val === 'string') {
      mots.push(val);
    }
  }
  return [somme, mots.join(' ')];
}

