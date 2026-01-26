// Shade 28 - Battle dev : Pré carré (longueur totale de haie)
function preCarreHaies(largeurs) {
  let total = 0;
  for (let i = 0; i < largeurs.length; i++) {
    total += 4 * largeurs[i];
  }
  let partage = 0;
  for (let i = 0; i < largeurs.length - 1; i++) {
    const a = largeurs[i];
    const b = largeurs[i + 1];
    partage += (a < b ? a : b);
  }
  return total - partage;
}

module.exports = preCarreHaies;
