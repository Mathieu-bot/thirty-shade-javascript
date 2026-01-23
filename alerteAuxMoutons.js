// Shade 26 - Alerte aux moutons (identifier le loup)
function alerteAuxMoutons(queue) {
  const indexWolf = queue.indexOf('wolf');
  if (indexWolf === -1) {
    return '';
  }
  const positionFromFront = queue.length - indexWolf - 1;
  if (positionFromFront === 0) {
    return 'Pls go away and stop eating my sheep';
  }
  return 'Oi! Sheep number ' + positionFromFront + '! You are about to be eaten by a wolf!';
}

