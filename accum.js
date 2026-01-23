// Shade 11 - Fonction accum (Mumbling)
function accum(str) {
  const result = [];
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    let part = char.toUpperCase();
    for (let j = 0; j < i; j++) {
      part += char.toLowerCase();
    }
    result.push(part);
  }
  return result.join('-');
}

console.log(accum("abc"));
