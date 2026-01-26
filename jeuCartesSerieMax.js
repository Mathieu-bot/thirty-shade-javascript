// Shade 29 - Battle dev : Jeu de cartes (série max)
function jeuCartesSerieMax(tirages) {
  if (tirages.length === 0) {
    return 0;
  }
  let maxSerie = 1;
  let serieCourante = 1;
  for (let i = 1; i < tirages.length; i++) {
    if (tirages[i] === tirages[i - 1]) {
      serieCourante++;
    } else {
      if (serieCourante > maxSerie) {
        maxSerie = serieCourante;
      }
      serieCourante = 1;
    }
  }
  if (serieCourante > maxSerie) {
    maxSerie = serieCourante;
  }
  return maxSerie;
}

