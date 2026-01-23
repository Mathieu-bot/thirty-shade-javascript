// Shade 12 - Séparation des mots en Camel Case
function separerCamelCaseV1(str) {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c >= 'A' && c <= 'Z' && i !== 0) {
      result += ' ';
    }
    result += c;
  }
  return result;
}

function separerCamelCaseV2(str) {
  return str.replace(/([A-Z])/g, ' $1').trim();
}

function separerCamelCaseV3(str) {
  let result = '';
  let lastCharWasUpper = false;
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= 'A' && str[i] <= 'Z') {
      if (!lastCharWasUpper) {
        result += ' ';
      }
      lastCharWasUpper = true;
    } else {
      lastCharWasUpper = false;
    }
    result += str[i];
  }
  return result.trim();
}