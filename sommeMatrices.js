// Shade 16 - Somme de deux matrices de même taille
function sommeMatrices(mat1, mat2) {
  const result = [];
  for (let i = 0; i < mat1.length; i++) {
    const ligne1 = mat1[i];
    const ligne2 = mat2[i];
    const ligneResult = [];
    for (let j = 0; j < ligne1.length; j++) {
      ligneResult.push(ligne1[j] + ligne2[j]);
    }
    result.push(ligneResult);
  }
  return result;
}

