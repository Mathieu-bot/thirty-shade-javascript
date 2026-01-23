// Shade 19 - Somme des diagonales d'une matrice carrée
function sommeDiagonalesMatrice(mat) {
  const n = mat.length;
  let somme = 0;
  for (let i = 0; i < n; i++) {
    somme += mat[i][i];
    somme += mat[i][n - 1 - i];
  }
  return somme;
}

