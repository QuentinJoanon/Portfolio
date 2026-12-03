// Génère src/app/opengraph-image.jpg (accueil) et src/app/tarifs/opengraph-image.jpg, 1200x630.
// Lancer depuis la racine du projet : node scripts/og-pages.mjs (polices Segoe UI : à lancer sous Windows)
import sharp from 'sharp';
const L = 1200, H = 630;
const F = 'Segoe UI, Arial, sans-serif';

const fond = (extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A1238"/><stop offset=".55" stop-color="#1A2A8F"/><stop offset="1" stop-color="#4A3AD0"/></linearGradient>
    <radialGradient id="s" cx="0.85" cy="0.15" r="0.5"><stop offset="0" stop-color="#FF8A5B" stop-opacity=".45"/><stop offset="1" stop-color="#FF8A5B" stop-opacity="0"/></radialGradient>
    <radialGradient id="v" cx="0.1" cy="0.95" r="0.5"><stop offset="0" stop-color="#7DD3FC" stop-opacity=".35"/><stop offset="1" stop-color="#7DD3FC" stop-opacity="0"/></radialGradient>
    <linearGradient id="soleil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFD166"/><stop offset="1" stop-color="#FF8A5B"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#s)"/><rect width="100%" height="100%" fill="url(#v)"/>
  ${extra}
</svg>`;

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

(async () => {
  // Accueil
  const portrait = await sharp('public/quentin_joanon.webp').resize(300, 300, { fit: 'cover', position: 'top' }).toBuffer();
  const rond = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><circle cx="150" cy="150" r="150"/></svg>`);
  const portraitRond = await sharp(portrait).composite([{ input: rond, blend: 'dest-in' }]).png().toBuffer();
  const accueil = fond(`
    <circle cx="1020" cy="300" r="170" fill="none" stroke="url(#soleil)" stroke-width="6"/>
    <text x="72" y="110" font-family="${F}" font-size="28" font-weight="600" fill="#C9D2FF">Quentin Joanon</text>
    <text font-family="${F}" font-size="60" font-weight="800" fill="#fff" letter-spacing="-1.5">
      <tspan x="72" y="205">Du prototype au SaaS</tspan>
      <tspan x="72" y="276">qui tient en</tspan>
      <tspan x="72" y="347" fill="#FFB35C">production.</tspan>
    </text>
    <text font-family="${F}" font-size="26" font-weight="600" fill="#DDE3FF"><tspan x="72" y="418">Développeur freelance Next.js</tspan><tspan x="72" y="454">Product engineer SaaS</tspan></text>
    <rect x="72" y="496" width="388" height="56" rx="28" fill="#ffffff" fill-opacity=".14" stroke="#ffffff" stroke-opacity=".3"/>
    <text x="100" y="532" font-family="${F}" font-size="23" font-weight="700" fill="#fff">★ Supermalter · 5,0 sur 8 avis</text>
  `);
  await sharp(Buffer.from(accueil))
    .composite([{ input: portraitRond, left: 1020 - 150, top: 300 - 150 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile('src/app/opengraph-image.jpg');

  // Tarifs
  const lignes = [
    ['Audit de reprise', '900 €'],
    ['Passage en production', 'dès 3 900 €'],
    ['SaaS de lancement', 'dès 9 900 €'],
    ['Garde de prod', 'dès 390 € / mois'],
    ['Renfort produit', '500 € / jour'],
  ];
  const grille = lignes
    .map(([o, p], i) => {
      const y = 250 + i * 66;
      return `<rect x="600" y="${y - 40}" width="528" height="56" rx="16" fill="#ffffff" fill-opacity=".1" stroke="#ffffff" stroke-opacity=".22"/>
        <text x="624" y="${y - 3}" font-family="${F}" font-size="23" font-weight="600" fill="#DDE3FF">${esc(o)}</text>
        <text x="1104" y="${y - 3}" text-anchor="end" font-family="${F}" font-size="24" font-weight="800" fill="#FFD166">${esc(p)}</text>`;
    })
    .join('');
  const tarifs = fond(`
    <text x="72" y="110" font-family="${F}" font-size="28" font-weight="600" fill="#C9D2FF">Quentin Joanon · Tarifs</text>
    <text font-family="${F}" font-size="68" font-weight="800" fill="#fff" letter-spacing="-1.5">
      <tspan x="72" y="215">Combien coûte</tspan>
      <tspan x="72" y="295" fill="#FFB35C">votre app ?</tspan>
    </text>
    <text font-family="${F}" font-size="26" font-weight="600" fill="#DDE3FF">
      <tspan x="72" y="380">Prix affichés, hors taxes.</tspan>
      <tspan x="72" y="418">Prix fixe annoncé avant de commencer.</tspan>
    </text>
    <text x="600" y="168" font-family="${F}" font-size="22" font-weight="700" fill="#C9D2FF" letter-spacing="2">OFFRES · PRIX HT</text>
    ${grille}
  `);
  await sharp(Buffer.from(tarifs)).jpeg({ quality: 86, mozjpeg: true }).toFile('src/app/tarifs/opengraph-image.jpg');
  console.log('ok');
})();
