// Shade 5 - Reproduction de slice()
function sliceCustom(array, begin, end) {
  const result = [];
  const len = array.length;

  let start = begin == null ? 0 : begin;
  let stop = end == null ? len : end;

  if (start < 0) {
    start = len + start;
  }
  if (stop < 0) {
    stop = len + stop;
  }

  if (start < 0) {
    start = 0;
  }
  if (start > len) {
    start = len;
  }
  if (stop < 0) {
    stop = 0;
  }
  if (stop > len) {
    stop = len;
  }

  for (let i = start; i < stop; i++) {
    result.push(array[i]);
  }

  return result;
}

