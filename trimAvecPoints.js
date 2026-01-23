// Shade 10 - Tronquer une chaîne et ajouter ...
function trimAvecPoints(str, maxLength) {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength) + '...';
}

