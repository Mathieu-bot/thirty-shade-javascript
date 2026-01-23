// Shade 18 - Tri mixte (nombres puis chaînes)
function triMixteNombresChaines(arr) {
  const nombres = [];
  const chaines = [];
  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    if (typeof val === 'number') {
      nombres.push(val);
    } else if (typeof val === 'string') {
      chaines.push(val);
    }
  }
  return nombres.concat(chaines);
}

