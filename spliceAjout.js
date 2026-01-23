// Shade 9 - Reproduction de splice() pour l'ajout
function spliceAjout(array, start, ...elements) {
  const len = array.length;
  let index = start;

  if (index < 0) {
    index = len + index;
  }
  if (index < 0) {
    index = 0;
  }
  if (index > len) {
    index = len;
  }

  const result = [];

  for (let i = 0; i < index; i++) {
    result.push(array[i]);
  }

  for (let i = 0; i < elements.length; i++) {
    result.push(elements[i]);
  }

  for (let i = index; i < len; i++) {
    result.push(array[i]);
  }

  return result;
}

