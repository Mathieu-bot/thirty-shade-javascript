// Shade 8 - Reproduction de splice() pour la suppression
function spliceSuppression(array, start, deleteCount) {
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

  let count = deleteCount == null ? len - index : deleteCount;
  if (count < 0) {
    count = 0;
  }
  if (count > len - index) {
    count = len - index;
  }

  const result = [];

  for (let i = 0; i < index; i++) {
    result.push(array[i]);
  }

  for (let i = index + count; i < len; i++) {
    result.push(array[i]);
  }

  return result;
}

