'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/*
  Animations du site, branchées sur le HTML rendu par le serveur.
  Tout est relancé à chaque changement de page et entièrement nettoyé.
  Si l'utilisateur demande moins de mouvement, seul l'affichage des blocs
  et la section courante de la navigation sont gérés.
*/

const COULEURS_CONFETTIS = ['#FFD166', '#FF8A5B', '#6A4BFF', '#7DD3FC', '#34D399', '#ffffff'];
const FONDS: [number, number, number][] = [
  [238, 241, 255],
  [242, 236, 255],
  [255, 240, 232],
];

const tous = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));

/** Fait compter le premier nombre du texte de 0 à sa valeur. Renvoie une fonction d'arrêt. */
const compter = (el: HTMLElement) => {
  const texte = el.textContent ?? '';
  const m = texte.match(/\d+(?:,\d+)?/);
  if (!m) return () => {};
  const cible = parseFloat(m[0].replace(',', '.'));
  const dec = (m[0].split(',')[1] ?? '').length;
  const t0 = performance.now();
  let id = 0;
  const pas = (n: number) => {
    const k = Math.min(1, (n - t0) / 1400);
    const v = cible * (1 - Math.pow(1 - k, 3));
    el.textContent = texte.replace(m[0], v.toFixed(dec).replace('.', ','));
    if (k < 1) id = requestAnimationFrame(pas);
  };
  pas(t0);
  return () => {
    cancelAnimationFrame(id);
    el.textContent = texte;
  };
};

const lancerConfettis = (x: number, y: number) => {
  for (let i = 0; i < 36; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.left = `${x}px`;
    c.style.top = `${y}px`;
    c.style.background = COULEURS_CONFETTIS[i % COULEURS_CONFETTIS.length];
    document.body.appendChild(c);
    const ang = Math.random() * Math.PI * 2;
    const v = 80 + Math.random() * 160;
    const dx = Math.cos(ang) * v;
    const dy = Math.sin(ang) * v - 90;
    const rot = Math.random() * 720 - 360;
    c.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx * 1.3}px,${dy + 260}px) rotate(${rot}deg)`, opacity: 0 },
      ],
      { duration: 1200 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.4,1)' },
    ).onfinish = () => c.remove();
  }
};

const Effets = () => {
  const chemin = usePathname();

  useEffect(() => {
    const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const souris = matchMedia('(pointer: fine)').matches;
    const root = document.documentElement;
    const nettoyages: (() => void)[] = [];
    const ecoute = <K extends keyof WindowEventMap>(
      cible: Window | Document | HTMLElement,
      type: K,
      fn: (e: WindowEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      cible.addEventListener(type, fn as EventListener, opts);
      nettoyages.push(() => cible.removeEventListener(type, fn as EventListener, opts));
    };

    // Apparition des blocs
    const blocs = tous('.rv');
    if (!reduit && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io.unobserve(e.target);
            }
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      blocs.forEach((el) => io.observe(el));
      nettoyages.push(() => io.disconnect());
    } else blocs.forEach((el) => el.classList.add('in'));

    // Section courante dans la navigation (page d'accueil seulement)
    const liens = tous<HTMLAnchorElement>('.nav ul a');
    const sections = liens.map((a) => (a.pathname === location.pathname ? document.getElementById(a.hash.slice(1)) : null));
    if (sections.some(Boolean)) {
      const so = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            liens.forEach((a) => a.removeAttribute('aria-current'));
            const i = sections.indexOf(e.target as HTMLElement);
            if (i > -1) liens[i].setAttribute('aria-current', 'true');
          }),
        { rootMargin: '-45% 0px -50% 0px' },
      );
      sections.forEach((s) => s && so.observe(s));
      nettoyages.push(() => {
        so.disconnect();
        liens.forEach((a) => a.removeAttribute('aria-current'));
      });
    }

    const toutNettoyer = () => nettoyages.splice(0).forEach((fn) => fn());
    if (reduit) return toutNettoyer;

    // Mot qui tourne dans le titre
    const mots = tous('.rot > span');
    if (mots.length > 1) {
      let im = 0;
      const minuteurs: number[] = [];
      const tic = window.setInterval(() => {
        const a = mots[im];
        a.classList.remove('on');
        a.classList.add('out');
        im = (im + 1) % mots.length;
        mots[im].classList.remove('out');
        mots[im].classList.add('on');
        minuteurs.push(window.setTimeout(() => a.classList.remove('out'), 700));
      }, 2800);
      nettoyages.push(() => {
        clearInterval(tic);
        minuteurs.forEach(clearTimeout);
      });
    }

    // Chiffres qui comptent
    const arrets: (() => void)[] = [];
    const co = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            arrets.push(compter(e.target as HTMLElement));
            co.unobserve(e.target);
          }
        }),
      { threshold: 0.6 },
    );
    tous('.resultat b, .malt .stat b, .flot .gros').forEach((el) => {
      if (/\d/.test(el.textContent ?? '')) co.observe(el);
    });
    nettoyages.push(() => {
      co.disconnect();
      arrets.forEach((fn) => fn());
    });

    // Halo qui suit la souris sur les blocs sombres
    ecoute(
      document,
      'pointermove',
      (e) => {
        const s = (e.target as Element | null)?.closest?.<HTMLElement>('.sombre');
        if (!s) return;
        const r = s.getBoundingClientRect();
        s.style.setProperty('--mx', `${e.clientX - r.left}px`);
        s.style.setProperty('--my', `${e.clientY - r.top}px`);
      },
      { passive: true },
    );

    // Boutons magnétiques
    if (souris)
      tous('.btn').forEach((b) => {
        ecoute(b, 'pointermove', (e) => {
          const r = b.getBoundingClientRect();
          b.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px ${(
            (e.clientY - r.top - r.height / 2) *
            0.3
          ).toFixed(1)}px`;
        });
        const lacher = () => (b.style.translate = '');
        ecoute(b, 'pointerleave', lacher);
        nettoyages.push(lacher);
      });

    // Confettis sur les liens email
    tous<HTMLAnchorElement>('a[href^="mailto:"]').forEach((a) =>
      ecoute(a, 'click', (e) => lancerConfettis(e.clientX, e.clientY)),
    );

    // Projets empilés, seulement si chaque carte tient dans l'écran
    const projets = document.getElementById('projets');
    const cas = tous('.cas');
    const testEmpile = () => {
      if (!projets) return;
      projets.classList.add('empile');
      const ok = innerWidth >= 900 && cas.every((c, i) => c.offsetHeight + 84 + i * 12 + 16 <= innerHeight);
      projets.classList.toggle('empile', ok);
      if (!ok)
        cas.forEach((c) => {
          c.style.scale = '';
          c.style.filter = '';
        });
    };
    if (projets) {
      testEmpile();
      ecoute(window, 'resize', testEmpile);
      nettoyages.push(() => {
        projets.classList.remove('empile');
        cas.forEach((c) => {
          c.style.scale = '';
          c.style.filter = '';
        });
      });
    }

    // Boucle : cartes flottantes, bandeau de mots, parallaxe, progression, couleur de fond, empilement
    const flots = tous('[data-prof]');
    const photos = tous('[data-px]');
    const piste = document.getElementById('mots');
    const barre = document.querySelector<HTMLElement>('.progres');
    let mx = 0,
      my = 0,
      cx = 0,
      cy = 0,
      dernierY = scrollY,
      vit = 0,
      id = 0;
    ecoute(
      window,
      'pointermove',
      (e) => {
        mx = (e.clientX / innerWidth - 0.5) * 2;
        my = (e.clientY / innerHeight - 0.5) * 2;
      },
      { passive: true },
    );

    const boucle = () => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      flots.forEach((el) => {
        const p = Number(el.dataset.prof);
        el.style.transform = `translate(${(cx * p).toFixed(1)}px,${(cy * p).toFixed(1)}px)`;
      });

      const y = scrollY;
      vit += (y - dernierY - vit) * 0.1;
      dernierY = y;
      const f = Math.min(1, y / Math.max(1, root.scrollHeight - innerHeight));
      if (barre) barre.style.transform = `scaleX(${f.toFixed(4)})`;
      const seg = Math.min(1, Math.floor(f * 2));
      const k = f * 2 - seg;
      const [a, b] = [FONDS[seg], FONDS[seg + 1]];
      root.style.setProperty('--fond', `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`);

      const parent = piste?.parentElement;
      if (piste && parent) {
        const r = parent.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          // Sur toute la traversée de l'écran, la piste avance d'un cycle complet : chaque mot passe une fois.
          const kk = (innerHeight - r.top) / (innerHeight + r.height);
          const debutRepetition = piste.children[Number(piste.dataset.mots) || 0] as HTMLElement | undefined;
          const cycle = debutRepetition?.offsetLeft ?? piste.scrollWidth * 0.4;
          const penche = Math.max(-12, Math.min(12, -vit * 0.4));
          piste.style.transform = `translateX(${(-kk * cycle).toFixed(1)}px) skewX(${penche.toFixed(2)}deg)`;
        }
      }

      if (innerWidth >= 900)
        photos.forEach((im) => {
          const bb = im.parentElement?.getBoundingClientRect();
          if (!bb || bb.bottom < 0 || bb.top > innerHeight) return;
          const t = (bb.top + bb.height / 2 - innerHeight / 2) / (innerHeight / 2 + bb.height / 2);
          im.style.transform = `translateY(${(t * 5).toFixed(2)}%)`;
        });

      if (projets?.classList.contains('empile'))
        for (let i = 0; i < cas.length - 1; i++) {
          const cur = cas[i].getBoundingClientRect();
          const nxt = cas[i + 1].getBoundingClientRect();
          const p = Math.max(0, Math.min(1, 1 - (nxt.top - cur.top) / cur.height));
          cas[i].style.scale = (1 - p * 0.06).toFixed(4);
          cas[i].style.filter = p > 0 ? `brightness(${(1 - p * 0.3).toFixed(3)})` : '';
        }

      id = requestAnimationFrame(boucle);
    };
    id = requestAnimationFrame(boucle);
    nettoyages.push(() => {
      cancelAnimationFrame(id);
      root.style.removeProperty('--fond');
      [...flots, ...photos].forEach((el) => (el.style.transform = ''));
      if (piste) piste.style.transform = '';
      if (barre) barre.style.transform = '';
    });

    return toutNettoyer;
  }, [chemin]);

  return <div className="progres" aria-hidden="true" />;
};

export default Effets;
