// Shade 3 - Vérification d'une chaîne numérique (compte des chiffres en utilisant isNaN)
function compterChiffresIsNaN(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (!isNaN(str[i])) {
      count++;
    }
  }
  return count;
}

