// Shade 25 - Jeu du pendu
function jeuPendu(mot, lettres, maxErreurs) {
  const limite = maxErreurs == null ? 6 : maxErreurs;
  let masque = '';
  for (let i = 0; i < mot.length; i++) {
    masque += '_';
  }
  let erreurs = 0;
  const dejaProposees = {};
  for (let i = 0; i < lettres.length; i++) {
    const lettre = lettres[i];
    if (dejaProposees[lettre]) {
      continue;
    }
    dejaProposees[lettre] = true;
    let trouve = false;
    let nouveauMasque = '';
    for (let j = 0; j < mot.length; j++) {
      if (mot[j] === lettre) {
        nouveauMasque += lettre;
        trouve = true;
      } else {
        nouveauMasque += masque[j];
      }
    }
    masque = nouveauMasque;
    if (!trouve) {
      erreurs++;
      if (erreurs >= limite) {
        break;
      }
    }
    if (masque === mot) {
      break;
    }
  }
  const gagne = masque === mot && erreurs <= limite;
  const perdu = erreurs >= limite && masque !== mot;
  return {
    mot: mot,
    masque: masque,
    erreurs: erreurs,
    gagne: gagne,
    perdu: perdu
  };
}

module.exports = jeuPendu;
