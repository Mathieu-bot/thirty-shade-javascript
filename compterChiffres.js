// Shade 1 - Compter les chiffres dans une chaîne
function compterChiffresV1(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char >= '0' && char <= '9') {
      count++;
    }
  }
  return count;
}

function compterChiffresV2(str) {
  let numbers = "1234567890";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (numbers.includes(str[i])) {
      count++;
    }
  }
  return count;
}

