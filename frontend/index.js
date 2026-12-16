const express = require('express');
const axios = require('axios');
const os = require('os');
const app = express();
const port = 80;

app.use(express.static('public'));

// Couleur associée à chaque classe (purement décoratif)
const classColors = {
  Iop: '#c0392b', Cra: '#5d8a3a', Eniripsa: '#d35d8c', Feca: '#3f7fbf',
  Sacrieur: '#8e1b1b', Xelor: '#2c5d8f', Ecaflip: '#d68a1f', Osamodas: '#7a4fa0',
  Pandawa: '#3e9a8c', Roublard: '#4a4a4a', Huppermage: '#2f8fb3', Sram: '#5b3a6e',
  Enutrof: '#b58b2a', Sadida: '#4f8a2b', Zobal: '#9b6b3d', Steamer: '#3d6b75',
  Eliotrope: '#2fa39a', Ouginak: '#8a5a2b', Forgelance: '#6b6f80'
};

// Style du badge d'alignement
const alignmentStyles = {
  'Bonta': 'background:#ffffff; color:#2b5d8f; border-color:#7fb0de;',
  'Brâkmar': 'background:#5a1a14; color:#f3c800; border-color:#2b0c09;',
  'Neutre': 'background:#cfc9b8; color:#3b3b3b; border-color:#8f8a72;'
};

// Génère une ligne du tableau pour un personnage
function renderRow(name, c, rank) {
  const color = classColors[c.class] || '#626262';
  const popularity = Math.max(0, Math.min(100, Number(c.popularity) || 0));
  const align = alignmentStyles[c.alignment] || alignmentStyles['Neutre'];
  return `
    <tr>
      <td class="rank">${rank}</td>
      <td class="name">${name}</td>
      <td><span class="dot" style="background:${color};">${(c.class || '?').charAt(0)}</span>${c.class}</td>
      <td class="center">${c.level}</td>
      <td class="center">${c.achievements}</td>
      <td>
        <div class="pop"><div class="bar"><div class="fill" style="width:${popularity}%;"></div></div><span>${popularity}%</span></div>
      </td>
      <td class="center"><span class="align" style="${align}">${c.alignment || 'Inconnu'}</span></td>
    </tr>`;
}

// Route pour la page d'accueil
app.get('/', async (req, res) => {
  try {
    const characters = await axios.get('http://backend/characters');

    // Classement par nombre de succès décroissant
    const names = Object.keys(characters.data)
      .sort((a, b) => characters.data[b].achievements - characters.data[a].achievements);

    res.send(`
      <!DOCTYPE html>
      <html lang="fr">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>Dofus Roster</title>
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato:wght@400;700&display=swap" rel="stylesheet">
          <style>
            * { box-sizing: border-box; }
            body {
              margin: 0;
              font-family: 'Lato', Arial, sans-serif;
              font-size: 16px;
              color: #626262;
              background-color: #f8e1b7;
              /* Texture parchemin légère, sans image */
              background-image:
                radial-gradient(circle at 20% 30%, rgba(160,120,60,.08) 0, transparent 40%),
                radial-gradient(circle at 80% 70%, rgba(160,120,60,.10) 0, transparent 45%),
                repeating-linear-gradient(45deg, rgba(120,90,40,.03) 0 2px, transparent 2px 6px);
            }
            /* Barre de navigation */
            nav {
              position: sticky; top: 0; z-index: 10;
              display: flex; align-items: center; gap: 24px;
              padding: 0 24px;
              background: rgba(0,0,0,.85);
              border-top: 3px solid #f3c800;
            }
            .logo {
              font-family: 'Bebas Neue', Impact, sans-serif;
              font-size: 26px; letter-spacing: 1px;
              color: #fff; text-transform: uppercase; padding: 10px 0;
            }
            .logo span { color: #f3c800; }
            .menu { display: flex; gap: 4px; margin-left: auto; }
            .menu span {
              padding: 16px 14px;
              font-size: 13px; font-weight: 700; text-transform: uppercase;
              color: #fff;
            }
            .menu span.active { background: #f3c800; color: #333; }
            /* Bandeau */
            .banner {
              background: #222121;
              color: #fff;
              text-align: center;
              padding: 20px 16px 18px;
              border-bottom: 4px solid #f3c800;
            }
            .banner h1 {
              margin: 0;
              font-family: 'Bebas Neue', Impact, sans-serif;
              font-weight: 400;
              font-size: clamp(34px, 6vw, 52px);
              line-height: 1;
              letter-spacing: 2px;
              text-transform: uppercase;
            }
            .banner p { margin: 4px 0 0; font-size: 15px; color: #d9d4c3; }
            /* Contenu */
            main {
              max-width: 1000px;
              margin: 24px auto;
              padding: 24px 28px 28px;
              background: #fff;
              box-shadow: 0 2px 10px rgba(80,50,10,.18);
            }
            h2 {
              font-family: 'Bebas Neue', Impact, sans-serif;
              font-weight: 400;
              font-size: 36px;
              color: #3b3b3b;
              text-transform: uppercase;
              margin: 0 0 6px;
            }
            .intro { margin: 0 0 18px; }
            .intro b { color: #da4444; }
            .table-wrap { overflow-x: auto; }
            table { width: 100%; border-collapse: collapse; border: 2px solid #626262; }
            th {
              background: #626262; color: #f3c800;
              font-size: 13px; font-weight: 700; text-transform: uppercase;
              padding: 10px 12px; text-align: left; white-space: nowrap;
            }
            td { padding: 9px 12px; color: #3b3b3b; border-top: 1px solid #d3cdb9; white-space: nowrap; }
            tr:nth-child(odd) td { background: #e0dccf; }
            tr:nth-child(even) td { background: #efece4; }
            tr:hover td { background: #f6e7b0; }
            .center { text-align: center; }
            .rank { font-family: 'Bebas Neue', Impact, sans-serif; font-size: 22px; color: #626262; text-align: center; }
            .name { font-weight: 700; color: #da4444; }
            .dot {
              display: inline-flex; align-items: center; justify-content: center;
              width: 24px; height: 24px; margin-right: 8px; border-radius: 50%;
              color: #fff; font-size: 12px; font-weight: 700; vertical-align: middle;
              box-shadow: 0 0 0 2px #fff, 0 0 0 3px #626262;
            }
            .pop { display: flex; align-items: center; gap: 8px; min-width: 140px; }
            .bar { flex: 1; height: 10px; background: #fff; border: 1px solid #626262; }
            .fill { height: 100%; background: #f3c800; }
            .pop span { width: 38px; text-align: right; font-weight: 700; }
            .align {
              display: inline-block; padding: 2px 10px; border: 2px solid; border-radius: 3px;
              font-size: 13px; font-weight: 700; text-transform: uppercase;
            }
            /* Pied de page */
            footer {
              background: #222121; color: #fff;
              font-size: 13px; text-align: right;
              padding: 24px 24px 20px;
              border-top: 3px solid #f3c800;
            }
            footer b { color: #f3c800; }
            @media (max-width: 600px) {
              .menu { display: none; }
              main { margin: 16px; padding: 16px; }
              footer { text-align: center; }
            }
          </style>
        </head>
        <body>
          <nav>
            <div class="logo">Dofus <span>Roster</span></div>
            <div class="menu">
              <span class="active">Roster</span>
              <span>Classes</span>
              <span>Alignements</span>
            </div>
          </nav>
          <div class="banner">
            <h1>Roster des aventuriers</h1>
            <p>Les héros du Monde des Douze, classés par succès</p>
          </div>
          <main>
            <h2>Classement</h2>
            <p class="intro"><b>${names.length}</b> personnages recensés. La popularité est mise à jour par la communauté.</p>
            <div class="table-wrap">
              <table>
                <tr>
                  <th>#</th>
                  <th>Nom</th>
                  <th>Classe</th>
                  <th>Niveau</th>
                  <th>Succès</th>
                  <th>Popularité</th>
                  <th>Alignement</th>
                </tr>
                ${names.map((name, i) => renderRow(name, characters.data[name], i + 1)).join('')}
              </table>
            </div>
          </main>
          <footer>
            Page générée par : <b>${os.hostname()}</b> | Données servies par : <b>${characters.headers['x-served-by'] || 'inconnu'}</b>
          </footer>
        </body>
      </html>
    `);
  } catch (error) {
    res.send("Erreur lors de la récupération des données.");
  }
});

app.listen(port, () => {
  console.log(`Dofus Roster app listening at http://localhost:${port}`);
});
