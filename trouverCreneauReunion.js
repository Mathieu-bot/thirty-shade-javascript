// Shade 30 - Battle dev : 25 heures sur 25 (créneau de réunion)
function trouverCreneauReunion(creneauxImpossible) {
  const travailParJour = {};
  const dureeJourTravail = 10 * 60;
  for (let i = 0; i < creneauxImpossible.length; i++) {
    const ligne = creneauxImpossible[i];
    const parties = ligne.split(' ');
    if (parties.length !== 2) {
      continue;
    }
    const jour = parseInt(parties[0], 10);
    const times = parties[1].split('-');
    const debutStr = times[0];
    const finStr = times[1];
    const debutParts = debutStr.split(':');
    const finParts = finStr.split(':');
    const debutHeure = parseInt(debutParts[0], 10);
    const debutMinute = parseInt(debutParts[1], 10);
    const finHeure = parseInt(finParts[0], 10);
    const finMinute = parseInt(finParts[1], 10);
    const debutTotal = debutHeure * 60 + debutMinute;
    const finTotal = finHeure * 60 + finMinute;
    const debutIndex = debutTotal - 8 * 60;
    const finIndex = finTotal - 8 * 60;
    if (!travailParJour[jour]) {
      travailParJour[jour] = new Array(dureeJourTravail);
      for (let k = 0; k < dureeJourTravail; k++) {
        travailParJour[jour][k] = false;
      }
    }
    const occupe = travailParJour[jour];
    let start = debutIndex;
    if (start < 0) {
      start = 0;
    }
    let end = finIndex;
    if (end >= dureeJourTravail) {
      end = dureeJourTravail - 1;
    }
    for (let m = start; m <= end; m++) {
      occupe[m] = true;
    }
  }
  for (let jour = 1; jour <= 5; jour++) {
    let occupe = travailParJour[jour];
    if (!occupe) {
      occupe = new Array(dureeJourTravail);
      for (let k = 0; k < dureeJourTravail; k++) {
        occupe[k] = false;
      }
      travailParJour[jour] = occupe;
    }
    const maxIndexDebut = dureeJourTravail - 60;
    for (let debut = 0; debut <= maxIndexDebut; debut++) {
      let libre = true;
      for (let m = debut; m < debut + 60; m++) {
        if (occupe[m]) {
          libre = false;
          break;
        }
      }
      if (libre) {
        const debutTotal = 8 * 60 + debut;
        const finTotal = debutTotal + 59;
        const debutHeure = Math.floor(debutTotal / 60);
        const debutMinute = debutTotal % 60;
        const finHeure = Math.floor(finTotal / 60);
        const finMinute = finTotal % 60;
        const debutHeureStr = (debutHeure < 10 ? '0' : '') + debutHeure;
        const debutMinuteStr = (debutMinute < 10 ? '0' : '') + debutMinute;
        const finHeureStr = (finHeure < 10 ? '0' : '') + finHeure;
        const finMinuteStr = (finMinute < 10 ? '0' : '') + finMinute;
        return jour + ' ' + debutHeureStr + ':' + debutMinuteStr + '-' + finHeureStr + ':' + finMinuteStr;
      }
    }
  }
  return null;
}

