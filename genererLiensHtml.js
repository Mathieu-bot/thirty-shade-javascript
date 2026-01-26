// Shade 27 - Génération de liens HTML
function genererLiensHtml(liens) {
  let html = '';
  for (let i = 0; i < liens.length; i++) {
    const lien = liens[i];
    html += '<a href="' + lien.url + '\">' + lien.text + '</a>';
  }
  return html;
}

