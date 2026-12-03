// Génère src/app/projets/<slug>/opengraph-image.jpg (1200x630) : fond aux couleurs du projet + capture encadrée.
// Lancer depuis la racine du projet : node scripts/og-projets.mjs
import sharp from 'sharp';

const PROJETS = [
  ['la-mise-en-place', 'lamisenplace', 'lamisenplace.app', ['#E0A845', '#4A63B8', '#111A30']],
  ['welya', 'welya', 'welya.io', ['#2F6BF0', '#7FD0F2', '#14245E']],
  ['objectively', 'objectively', 'objectively.fr', ['#2CC4C6', '#E94E57', '#0B3540']],
  ['mecateamcluster', 'mecateamcluster', 'mecateamcluster.org', ['#5B4FE0', '#E86A92', '#15164A']],
  ['kronozen', 'kronozen', 'kronozen.fr', ['#1FA672', '#E8C95A', '#0A2C22']],
  ['travium', 'travium', 'travium.fr', ['#F08A3C', '#3B5BDB', '#111A33']],
];

const L = 1200, H = 630;
const CL = 940, BARRE = 34, CH = 560; // capture : largeur, barre de navigateur, hauteur visible

(async () => {
  for (const [slug, fichier, domaine, [a, b, c]] of PROJETS) {
    const fond = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0A1238"/></linearGradient>
        <radialGradient id="ra" cx="0.18" cy="0.2" r="0.6"><stop offset="0" stop-color="${a}" stop-opacity=".85"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
        <radialGradient id="rb" cx="0.88" cy="0.85" r="0.55"><stop offset="0" stop-color="${b}" stop-opacity=".75"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#ra)"/><rect width="100%" height="100%" fill="url(#rb)"/>
      <circle cx="${L * 0.9}" cy="${H * 0.12}" r="170" fill="none" stroke="${a}" stroke-opacity=".45" stroke-width="2"/>
      <circle cx="${L * 0.08}" cy="${H * 0.9}" r="60" fill="none" stroke="${b}" stroke-opacity=".5" stroke-width="2"/>
    </svg>`);

    const capture = await sharp(`public/${fichier}.webp`)
      .resize(CL, CH - BARRE, { fit: 'cover', position: 'top' })
      .toBuffer();
    const cadre = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CL}" height="${CH}">
      <rect width="${CL}" height="${BARRE}" fill="#F1F3F9"/>
      <circle cx="20" cy="17" r="6" fill="#FF6159"/><circle cx="40" cy="17" r="6" fill="#FFBD2E"/><circle cx="60" cy="17" r="6" fill="#28C941"/>
      <rect x="82" y="7" width="${domaine.length * 8 + 28}" height="20" rx="10" fill="#fff"/>
      <text x="96" y="21.5" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#5A6385">${domaine}</text>
    </svg>`);
    const masque = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CL}" height="${CH}"><rect width="${CL}" height="${CH + 30}" rx="18"/></svg>`);
    const fenetre = await sharp(cadre)
      .composite([{ input: capture, top: BARRE, left: 0 }, { input: masque, blend: 'dest-in' }])
      .png()
      .toBuffer();
    const ombre = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CL + 120}" height="${H - 10}"><rect x="60" y="80" width="${CL}" height="${CH}" rx="18" fill="#050A28" fill-opacity=".55"/></svg>`))
      .blur(28)
      .png()
      .toBuffer();

    const x = (L - CL) / 2, y = 70;
    await sharp(fond)
      .composite([
        { input: ombre, left: x - 60, top: y - 60 },
        { input: fenetre, left: x, top: y },
      ])
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(`src/app/projets/${slug}/opengraph-image.jpg`);
    console.log('ok', slug);
  }
})();
