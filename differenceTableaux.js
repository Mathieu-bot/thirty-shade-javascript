// Shade 17 - Différence entre deux tableaux
function differenceTableaux(arr1, arr2) {
  const result = [];
  for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr2[j] === arr1[i]) {
        found = true;
        break;
      }
    }
    if (!found) {
      result.push(arr1[i]);
    }
  }
  return result;
}

console.log(differenceTableaux([1, 2, 3], [1, 3]));