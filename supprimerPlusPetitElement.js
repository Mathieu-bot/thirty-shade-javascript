// Shade 15 - Suppression du plus petit élément d'un tableau
function supprimerPlusPetitElement(tab) {
  if (tab.length === 0) {
    return [];
  }
  let minIndex = 0;
  let minValue = tab[0];
  for (let i = 1; i < tab.length; i++) {
    if (tab[i] < minValue) {
      minValue = tab[i];
      minIndex = i;
    }
  }
  const result = [];
  for (let i = 0; i < tab.length; i++) {
    if (i !== minIndex) {
      result.push(tab[i]);
    }
  }
  return result;
}

