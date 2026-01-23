// Shade 13 - Décodage d'un message caché
function decoderMessageCache(phrase) {
  const wordArray = phrase.split(' ');
  let message = '';
  for (let i = 0; i < wordArray.length; i++) {
    if (wordArray[i].length > i) {
      message += wordArray[i][i];
    }
  }
  return message;
}

console.log(decoderMessageCache('Yet we rise'))
