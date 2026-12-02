/* Mektup Gönder: ek içerik (zarflar, kâğıtlar, yazı tipleri, emojiler, şablonlar, efektler) ve mektup kâğıdı CSS'i.
   Hem uygulamada hem dışarı verilen dosyalarda (açılan zarf HTML'i) aynı tanımlar kullanılır. */
(function () {
  'use strict';
  const C = window.CONFIG;
  const VERSION = '202612021117';

  /* ---- zarflar: mevcut 9 + yenileri */
  C.ENVELOPES.push(
    { id: 'visne',    name: 'Vişne',          back: '#7b1f3a', front: '#a12b4f', flap: '#8e2444', accent: '#f1c27d', pattern: 'diamonds' },
    { id: 'okyanus',  name: 'Okyanus',        back: '#1d6a8a', front: '#3c9bbd', flap: '#2c84a6', accent: '#f6e7b4', pattern: 'waves' },
    { id: 'kiraz',    name: 'Kiraz Çiçeği',   back: '#f3b6c8', front: '#fde3ec', flap: '#f7c9d8', accent: '#c2455f', pattern: 'flowers' },
    { id: 'orman',    name: 'Orman',          back: '#2f5d46', front: '#4a8466', flap: '#3b7156', accent: '#f0d98a', pattern: 'dots' },
    { id: 'seker',    name: 'Pamuk Şeker',    back: '#f7a8d6', front: '#ffd3ec', flap: '#fbbde0', accent: '#7a3b8f', pattern: 'sparks' },
    { id: 'bulut',    name: 'Bulut',          back: '#b9d4ea', front: '#e8f3fb', flap: '#cfe3f3', accent: '#5c86b6', pattern: 'clouds' },
    { id: 'murdum',   name: 'Mürdüm',         back: '#5b3a78', front: '#7d5aa0', flap: '#6b4a8c', accent: '#f4d58d', pattern: 'diamonds' },
    { id: 'siyah',    name: 'Siyah Altın',    back: '#17171c', front: '#26262e', flap: '#1f1f26', accent: '#d9b25a', pattern: 'stripes' },
    { id: 'turkuaz',  name: 'Turkuaz',        back: '#2fa7a0', front: '#6fd0c9', flap: '#4dbcb5', accent: '#134e4a', pattern: 'waves' },
    { id: 'beyaz',    name: 'Düğün Beyazı',   back: '#f1ece4', front: '#fffdf8', flap: '#f7f2ea', accent: '#b99a5b', pattern: 'flowers' },
    { id: 'noel',     name: 'Kırmızı Kış',    back: '#a8262b', front: '#c8453f', flap: '#b5322f', accent: '#f5e6a8', pattern: 'snow' },
    { id: 'sonbahar', name: 'Sonbahar',       back: '#b4602c', front: '#d68a4c', flap: '#c47638', accent: '#5a2d0c', pattern: 'diamonds' },
    { id: 'seftali',  name: 'Şeftali',        back: '#f2a27d', front: '#fdd0b6', flap: '#f7b995', accent: '#9a3f1f', pattern: 'sparks' },
    { id: 'orkide',   name: 'Orkide',         back: '#a54a97', front: '#d58bc6', flap: '#c070b3', accent: '#fff0f8', pattern: 'petals' },
    { id: 'fistik',   name: 'Antep Fıstığı',  back: '#8aa84a', front: '#c5dd8d', flap: '#a9c46c', accent: '#3b4f12', pattern: 'leaves' },
    { id: 'gumus',    name: 'Gümüş',          back: '#9aa3ad', front: '#d9dee3', flap: '#bcc4cc', accent: '#37414d', pattern: 'sparks' },
    { id: 'morgece',  name: 'Mor Gece',       back: '#3b2a63', front: '#5a4590', flap: '#4a3777', accent: '#f6d77b', pattern: 'stars' },
    { id: 'ayisigi',  name: 'Ay Işığı',       back: '#2a2d4f', front: '#3d4175', flap: '#33376a', accent: '#ffe9a8', pattern: 'moons' },
    { id: 'mercan',   name: 'Mercan',         back: '#e0675a', front: '#f59a8c', flap: '#ec7f70', accent: '#fff3dc', pattern: 'dots' },
    { id: 'lacivert', name: 'Lacivert',       back: '#1f3a5f', front: '#2f5a8f', flap: '#274b78', accent: '#f2e3b3', pattern: 'stripes' },
    { id: 'kahve',    name: 'Kahve',          back: '#5b3a29', front: '#7d5440', flap: '#6b4635', accent: '#f1d9b5', pattern: 'diamonds' },
    { id: 'gulkurusu', name: 'Gül Kurusu',    back: '#c98a8f', front: '#e6b8bb', flap: '#d9a0a4', accent: '#5b2a33', pattern: 'flowers' },
    { id: 'zumrut',   name: 'Zümrüt',         back: '#0f5c4d', front: '#1c8a73', flap: '#157563', accent: '#f1d57a', pattern: 'diamonds' },
    { id: 'limon',    name: 'Limon',          back: '#f2d33b', front: '#fbeb86', flap: '#f6e05b', accent: '#7a5b00', pattern: 'dots' },
    { id: 'kiremit',  name: 'Kiremit',        back: '#b4482f', front: '#d9694d', flap: '#c65a40', accent: '#fbe3c8', pattern: 'diamonds' },
    { id: 'buz',      name: 'Buz',            back: '#9ccbe6', front: '#dff1fb', flap: '#bfe1f2', accent: '#2c6a93', pattern: 'snow' },
    { id: 'pudra',    name: 'Pudra',          back: '#e8c9c0', front: '#f8e6e0', flap: '#f0d6cd', accent: '#a0524a', pattern: 'hearts' },
    { id: 'bahar',    name: 'Bahar',          back: '#9bcf6b', front: '#cdeba3', flap: '#b4dd85', accent: '#33591a', pattern: 'leaves' },
    { id: 'ekose',    name: 'Ekose',          back: '#8a2b2b', front: '#b34545', flap: '#9c3636', accent: '#f3e5c2', pattern: 'plaid' },
    { id: 'balon',    name: 'Balon',          back: '#6fb7e3', front: '#bfe3f7', flap: '#96cdef', accent: '#c2455f', pattern: 'bubbles' },
    { id: 'tarcin',   name: 'Tarçın',         back: '#a65a32', front: '#cc7f52', flap: '#b86c42', accent: '#fbe7c6', pattern: 'zigzag' }
  );
  C.SEALS = [...new Set(C.SEALS.concat(['💖', '🎀', '🧿', '🌸', '🐚', '🪻', '🎁', '🍓', '☕', '🧸', '🦢', '🌈', '💫', '🌺', '🍀', '🦋', '🕊️', '🔥', '🌙', '💎', '👑', '🗝️', '🍒', '🐝', '🦄', '🐻', '🍃', '🪐', '🎈', '🍯', '🥂', '💐', '🪄', '🐞', '🌻', '🍉']))];

  /* ---- kâğıtlar. bg/fg/hd(başlık)/mu(tarih), img: arka plan deseni */
  const tile = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const PAPERS = [
    { id: 'krem',     name: 'Krem',        bg: '#fffdf7', fg: '#3b2a2a', hd: '#7a2e45', mu: '#8a6f6f' },
    { id: 'cizgili',  name: 'Çizgili',     bg: '#fffdf7', fg: '#3b2a2a', hd: '#7a2e45', mu: '#8a6f6f', img: 'repeating-linear-gradient(transparent 0 29px, #c9dcee 29px 30px)', pos: '0 16px' },
    { id: 'kareli',   name: 'Kareli',      bg: '#fffdf7', fg: '#3b2a2a', hd: '#7a2e45', mu: '#8a6f6f', img: 'linear-gradient(#d7e4f0 1px, transparent 1px), linear-gradient(90deg, #d7e4f0 1px, transparent 1px)', size: '22px 22px' },
    { id: 'pembe',    name: 'Pembe',       bg: '#fff0f4', fg: '#3b2a2a', hd: '#a12b4f', mu: '#9b7480' },
    { id: 'gece',     name: 'Gece',        bg: '#1f2540', fg: '#f1e9d2', hd: '#f0d98a', mu: '#aab0cf' },
    { id: 'eski',     name: 'Eski kâğıt',  bg: '#f1e2bf', fg: '#4a3720', hd: '#7a4b1a', mu: '#8d7550', img: 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,.35), rgba(120,80,20,.18) 100%)' },
    { id: 'nane',     name: 'Nane',        bg: '#eefaf3', fg: '#22403a', hd: '#2f6b56', mu: '#6f8f84' },
    { id: 'lavanta',  name: 'Lavanta',     bg: '#f4eefc', fg: '#33274d', hd: '#5b3f8f', mu: '#8a7ea6' },
    { id: 'kalpli',   name: 'Kalpli',      bg: '#fff3f6', fg: '#4a2530', hd: '#b53a5c', mu: '#a07a86', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><path d='M22 33C10 24 12 14 18 14c2.6 0 3.6 1.6 4 2.8.4-1.2 1.4-2.8 4-2.8 6 0 8 10-4 19z' fill='#e48aa3' fill-opacity='.22'/></svg>") },
    { id: 'yildizli', name: 'Yıldızlı',    bg: '#1b2342', fg: '#f4ecdc', hd: '#f6d77b', mu: '#a9b0d0', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='46' height='46'><path d='M12 6l1.2 3.6 3.8.1-3 2.4 1.1 3.7L12 13.6 8.9 15.8 10 12.1 7 9.7l3.8-.1z' fill='#f6d77b' fill-opacity='.3'/><circle cx='34' cy='30' r='1.3' fill='#f6d77b' fill-opacity='.35'/></svg>") },
    { id: 'gunbatimi', name: 'Gün batımı', bg: '#ffe9d6', fg: '#4a2a1c', hd: '#b04a24', mu: '#9a7a66', img: 'linear-gradient(180deg, #fff4e6 0%, #ffe0c4 55%, #ffc9a3 100%)' },
    { id: 'kar',      name: 'Kar',         bg: '#f3f8fd', fg: '#26384d', hd: '#4a6fa5', mu: '#7d92ab', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='38' height='38'><circle cx='9' cy='10' r='1.4' fill='#9fbbd8' fill-opacity='.45'/><circle cx='27' cy='24' r='1.8' fill='#9fbbd8' fill-opacity='.4'/></svg>") },
    { id: 'siyah',    name: 'Siyah',       bg: '#17171c', fg: '#ece6d6', hd: '#e0bb62', mu: '#9a968a' },
    { id: 'cicekli',  name: 'Çiçekli',     bg: '#fff7f9', fg: '#3b2a30', hd: '#b04a6a', mu: '#9b7a86', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><g fill='#e48aa3' fill-opacity='.22'><circle cx='12' cy='8' r='3.4'/><circle cx='18' cy='12' r='3.4'/><circle cx='15' cy='18' r='3.4'/><circle cx='9' cy='18' r='3.4'/><circle cx='6' cy='12' r='3.4'/></g><circle cx='12' cy='13' r='2' fill='#f2c46b' fill-opacity='.4'/><circle cx='38' cy='36' r='2' fill='#e48aa3' fill-opacity='.25'/></svg>") },
    { id: 'yaprakli', name: 'Yapraklı',    bg: '#f6fbf0', fg: '#2b3a26', hd: '#4a7a34', mu: '#7d9272', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><path d='M6 20C6 10 12 5 21 5c0 9-5 15-15 15z' fill='#7fb35f' fill-opacity='.25'/><path d='M28 40c0-7 4-11 11-11 0 7-4 11-11 11z' fill='#7fb35f' fill-opacity='.2'/></svg>") },
    { id: 'puantiye', name: 'Puantiyeli',  bg: '#fffaf0', fg: '#3b2a2a', hd: '#c2455f', mu: '#8a6f6f', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><circle cx='8' cy='8' r='3' fill='#e9788c' fill-opacity='.22'/><circle cx='23' cy='23' r='3' fill='#e9788c' fill-opacity='.22'/></svg>") },
    { id: 'ekose',    name: 'Ekose',       bg: '#fff8f2', fg: '#3b2a2a', hd: '#b53a4c', mu: '#8a6f6f', img: 'repeating-linear-gradient(0deg, rgba(200,88,108,.13) 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, rgba(200,88,108,.13) 0 14px, transparent 14px 28px)' },
    { id: 'ay',       name: 'Ay ışığı',    bg: '#232846', fg: '#f0ead6', hd: '#ffe08a', mu: '#a9afcf', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><path d='M20 8a10 10 0 1 0 8 15A8.5 8.5 0 0 1 20 8z' fill='#ffe08a' fill-opacity='.2'/><circle cx='46' cy='14' r='1.3' fill='#ffe08a' fill-opacity='.4'/><circle cx='40' cy='46' r='1.1' fill='#ffe08a' fill-opacity='.35'/></svg>") },
    { id: 'deniz',    name: 'Deniz',       bg: '#eaf6fb', fg: '#17394a', hd: '#1d6a8a', mu: '#6f94a6', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='32' height='16'><path d='M0 8Q8 0 16 8T32 8' fill='none' stroke='#3c9bbd' stroke-opacity='.28' stroke-width='1.6'/></svg>") },
    { id: 'seftali',  name: 'Şeftali',     bg: '#fff0e6', fg: '#4a2c1e', hd: '#b5532c', mu: '#a0806c', img: 'linear-gradient(180deg, #fff6ee 0%, #ffe3d0 100%)' },
    { id: 'limon',    name: 'Limon',       bg: '#fffbe0', fg: '#3d3410', hd: '#9a7400', mu: '#9a8d55' },
    { id: 'kraft',    name: 'Kraft',       bg: '#d9bd96', fg: '#3a2915', hd: '#6b3f12', mu: '#775d3a', img: 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,.2), rgba(90,55,15,.2) 100%)' },
    { id: 'parsomen', name: 'Parşömen',    bg: '#f6e8c8', fg: '#45331a', hd: '#8a4b14', mu: '#8d7a54', img: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.4), transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(140,90,30,.2), transparent 60%)' },
    { id: 'bordo',    name: 'Bordo',       bg: '#4a1426', fg: '#f7e6d6', hd: '#f1c27d', mu: '#c9a0aa' },
    { id: 'zumrut',   name: 'Zümrüt',      bg: '#12362f', fg: '#e9f3e2', hd: '#f1d57a', mu: '#9cbfb0' },
    { id: 'gokkusagi', name: 'Gökkuşağı',  bg: '#fff8fb', fg: '#3b2a3a', hd: '#a8439b', mu: '#8d7a8d', img: 'linear-gradient(135deg, #ffe3ec 0%, #fff1d6 25%, #e4f6dc 50%, #dcefff 75%, #eadcff 100%)' },
    { id: 'mermer',   name: 'Mermer',      bg: '#f5f5f4', fg: '#2f2f35', hd: '#5a5a70', mu: '#8a8a95', img: 'radial-gradient(ellipse at 20% 15%, rgba(170,170,185,.28), transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(170,170,185,.25), transparent 55%)' },
    { id: 'altin',    name: 'Altın',       bg: '#2a2112', fg: '#f6e7c1', hd: '#e8c25a', mu: '#b9a46d', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='M10 4l1.6 4.4L16 10l-4.4 1.6L10 16 8.4 11.6 4 10l4.4-1.6z' fill='#e8c25a' fill-opacity='.25'/><circle cx='30' cy='28' r='1.3' fill='#e8c25a' fill-opacity='.35'/></svg>") },
    { id: 'pudra',    name: 'Pudra',       bg: '#fbeeea', fg: '#43292a', hd: '#a0524a', mu: '#9d7c78' },
    { id: 'bulutlu',  name: 'Bulutlu',     bg: '#eef6fd', fg: '#25384d', hd: '#4a76ac', mu: '#7d92ab', img: tile("<svg xmlns='http://www.w3.org/2000/svg' width='64' height='40'><path d='M12 30a6 6 0 0 1 1-11.9A8 8 0 0 1 28.5 18 5.5 5.5 0 0 1 29 30z' fill='#9fbbd8' fill-opacity='.28'/></svg>") }
  ];
  C.PAPERS = PAPERS.map((p) => ({ id: p.id, name: p.name }));

  /* ---- yazı tipleri (hepsi cihaza gömülü, Türkçe karakterleri destekler).
     fam: @font-face adı, slug: fonts/ dosya öneki, ws: dosyası olan ağırlıklar, fs: boyut çarpanı, lh: satır aralığı */
  const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  const FONTS = [
    { id: 'klasik',  name: 'Klasik',      css: "Georgia, 'Times New Roman', serif", fs: 1 },
    { id: 'el',      name: 'El yazısı',   css: "'Caveat', 'Segoe Script', 'Bradley Hand', cursive", fs: 1.3, lh: 1.45, fam: 'Caveat', slug: 'caveat', ws: [500, 700] },
    { id: 'daktilo', name: 'Daktilo',     css: "'Courier New', Courier, monospace", fs: .9 },
    { id: 'sade',    name: 'Sade',        css: SANS, fs: .95 },
    { id: 'dancing', name: 'Zarif el',    css: "'Dancing Script', cursive", fs: 1.2, lh: 1.55, fam: 'Dancing Script', slug: 'dancing-script', ws: [400, 700] },
    { id: 'vibes',   name: 'Davetiye',    css: "'Great Vibes', cursive", fs: 1.45, lh: 1.5, fam: 'Great Vibes', slug: 'great-vibes', ws: [400] },
    { id: 'pari',    name: 'Parisienne',  css: "'Parisienne', cursive", fs: 1.3, lh: 1.5, fam: 'Parisienne', slug: 'parisienne', ws: [400] },
    { id: 'pacifico', name: 'Pacifico',   css: "'Pacifico', cursive", fs: .98, lh: 1.7, fam: 'Pacifico', slug: 'pacifico', ws: [400] },
    { id: 'lobster', name: 'Lobster',     css: "'Lobster', cursive", fs: 1.12, lh: 1.55, fam: 'Lobster', slug: 'lobster', ws: [400] },
    { id: 'indie',   name: 'Kalem',       css: "'Indie Flower', cursive", fs: 1.12, lh: 1.6, fam: 'Indie Flower', slug: 'indie-flower', ws: [400] },
    { id: 'patrick', name: 'Defter',      css: "'Patrick Hand', cursive", fs: 1.15, lh: 1.55, fam: 'Patrick Hand', slug: 'patrick-hand', ws: [400] },
    { id: 'kalam',   name: 'Tükenmez',    css: "'Kalam', cursive", fs: 1.05, lh: 1.6, fam: 'Kalam', slug: 'kalam', ws: [400, 700] },
    { id: 'karalama', name: 'Karalama',   css: "'Shadows Into Light', cursive", fs: 1.3, lh: 1.5, fam: 'Shadows Into Light', slug: 'shadows-into-light', ws: [400] },
    { id: 'amatic',  name: 'İnce el',     css: "'Amatic SC', cursive", fs: 1.5, lh: 1.4, fam: 'Amatic SC', slug: 'amatic-sc', ws: [400, 700] },
    { id: 'cormorant', name: 'Edebi',     css: "'Cormorant Garamond', Georgia, serif", fs: 1.22, lh: 1.6, fam: 'Cormorant Garamond', slug: 'cormorant-garamond', ws: [400, 700] },
    { id: 'lora',    name: 'Roman',       css: "'Lora', Georgia, serif", fs: 1, lh: 1.75, fam: 'Lora', slug: 'lora', ws: [400, 700] },
    { id: 'courier', name: 'Daktilo 2',   css: "'Courier Prime', 'Courier New', monospace", fs: .92, lh: 1.7, fam: 'Courier Prime', slug: 'courier-prime', ws: [400, 700] },
    { id: 'comfortaa', name: 'Yuvarlak',  css: "'Comfortaa', " + SANS, fs: .92, lh: 1.75, fam: 'Comfortaa', slug: 'comfortaa', ws: [400, 700] },
    { id: 'nunito',  name: 'Tatlı sade',  css: "'Nunito', " + SANS, fs: 1, lh: 1.7, fam: 'Nunito', slug: 'nunito', ws: [400, 700] }
  ];
  for (const f of FONTS) f.needsFont = !!f.fam;

  /* ---- açılış efektleri (zarf açılınca yağan şeyler) */
  const EFFECTS = [
    { id: 'kalp',    name: 'Kalp yağmuru', icon: '💕', list: ['❤️', '💕', '💖', '💗', '💘'] },
    { id: 'konfeti', name: 'Konfeti',      icon: '🎉', list: null },
    { id: 'yildiz',  name: 'Yıldızlar',    icon: '✨', list: ['⭐', '✨', '🌟', '💫'] },
    { id: 'cicek',   name: 'Çiçekler',     icon: '🌸', list: ['🌸', '🌷', '🌹', '🌼', '🌺'] },
    { id: 'kelebek', name: 'Kelebekler',   icon: '🦋', list: ['🦋', '🦋', '✨'], up: true },
    { id: 'kar',     name: 'Kar',          icon: '❄️', list: ['❄️', '❅', '❆'] },
    { id: 'balon',   name: 'Balonlar',     icon: '🎈', list: ['🎈', '🎈', '🎀', '💖'], up: true },
    { id: 'yaprak', name: 'Sonbahar',     icon: '🍂', list: ['🍂', '🍁', '🍃'] },
    { id: 'yagmur', name: 'Yağmur',       icon: '🌧️', list: ['💧', '💦', '☔'] },
    { id: 'ay',     name: 'Gece',         icon: '🌙', list: ['🌙', '⭐', '✨', '💫'] },
    { id: 'havai',  name: 'Havai fişek',  icon: '🎆', list: ['🎆', '🎇', '✨', '🎉'] },
    { id: 'gul',    name: 'Gül yaprağı',  icon: '🌹', list: ['🌹', '🥀', '❤️', '🌷'] },
    { id: 'tatli',  name: 'Tatlılar',     icon: '🧁', list: ['🧁', '🍰', '🍫', '🍓', '🍩'] },
    { id: 'deniz',  name: 'Deniz',        icon: '🐚', list: ['🐚', '🌊', '🐠', '💧'], up: true },
    { id: 'sihir',  name: 'Sihir',        icon: '🪄', list: ['🪄', '✨', '🔮', '⭐'] },
    { id: 'kus',    name: 'Güvercin',     icon: '🕊️', list: ['🕊️', '💌', '🤍'], up: true },
    { id: 'yok',     name: 'Efektsiz',     icon: '🚫', list: [] }
  ];

  /* ---- emoji sekmeleri */
  const EMOJI_CATS = [
    { id: 'ask',     name: '❤️ Aşk',     list: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🤍', '🖤', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💌', '💋', '🫶', '💍', '🌹', '😍', '🥰', '😘', '💑'] },
    { id: 'yuz',     name: '😊 Yüzler',  list: ['😊', '😁', '😂', '🤣', '🥹', '😭', '😴', '🤗', '😎', '🤩', '😇', '😉', '🙈', '🥺', '😋', '🤭', '😅', '🙃', '🫠', '😌', '🤤', '😏', '🫣', '😳'] },
    { id: 'doga',    name: '🌸 Doğa',    list: ['🌸', '🌷', '🌻', '🌼', '🍀', '🌿', '🌙', '⭐', '🌟', '✨', '☀️', '🌈', '☁️', '❄️', '🔥', '🌊', '🍂', '🍁', '🌺', '🪻', '🦋', '🐝', '⛅', '🌄'] },
    { id: 'yemek',   name: '☕ Yiyecek', list: ['☕', '🍫', '🍰', '🧁', '🍓', '🍒', '🍕', '🍔', '🍿', '🍷', '🥂', '🍦', '🍩', '🥐', '🍉', '🍑', '🍯', '🧋', '🍪', '🥞'] },
    { id: 'kutlama', name: '🎁 Kutlama', list: ['🎁', '🎉', '🎊', '🎂', '🎈', '🎀', '🕯️', '🥳', '🪩', '🎵', '🎶', '🎬', '📸', '🏖️', '✈️', '🏡', '🚗', '🗺️', '🎡', '🏔️'] },
    { id: 'hayvan',  name: '🐻 Hayvan',  list: ['🐻', '🧸', '🐱', '🐶', '🐰', '🦊', '🐼', '🐨', '🐧', '🦄', '🐥', '🐢', '🦢', '🕊️', '🐬', '🐞', '🦦', '🐿️'] },
    { id: 'seyahat', name: '🌍 Seyahat', list: ['🌍', '🗺️', '✈️', '🚆', '🚢', '🏝️', '⛰️', '🏕️', '🗼', '🕌', '🏰', '🌉', '🧳', '🎒', '🚂', '🛫', '🚲', '⛵', '🌅', '🏙️', '🚌', '🛶', '🌋', '🏜️'] },
    { id: 'hobi',    name: '🎨 Hobi',    list: ['🎨', '🎸', '🎹', '🎻', '🎤', '🎧', '📚', '📖', '✏️', '🧶', '🧩', '🎯', '🎲', '🎮', '📷', '🧵', '🪴', '🍳', '⚽', '🏀', '🎾', '🏊', '🚴', '🧘'] },
    { id: 'el',      name: '🙏 Eller',   list: ['👋', '🤝', '🙏', '👏', '🙌', '🤞', '✌️', '💪', '🤟', '👍', '🤲', '👐', '☝️', '🤙', '✋', '🫶', '👌', '🤌'] },
    { id: 'saglik',  name: '🩺 Sağlık',  list: ['🩺', '💉', '💊', '🏥', '🩹', '🌡️', '🧬', '🔬', '🧪', '🚑', '🫀', '🦷', '🧴', '😷', '🛌'] },
    { id: 'bayram',  name: '🌙 Bayram',  list: ['🌙', '⭐', '🕌', '🤲', '📿', '🕋', '🕯️', '🪔', '🌟', '🍬', '🍭', '🎁', '🐑', '🌹', '🕊️', '✨'] },
    { id: 'sembol',  name: '✨ Simge',   list: ['✨', '💫', '⭐', '🔔', '🎵', '♾️', '☮️', '💯', '✅', '🔑', '🔒', '🧿', '🗝️', '💎', '👑', '🪄', '🔮', '🎗️', '❣️', '💟', '☀️', '🌙', '⚡', '🔥'] },
    { id: 'ayrac',   name: '✦ Ayraç',    list: ['❀ ━━━━ ❀', '· · · ♡ · · ·', '✦ ✧ ✦', '— ♥ —', '🌹 ⸻ 🌹', '✿ ✿ ✿', '♡ ～～～ ♡', '꒰ ♡ ꒱', '✧･ﾟ: *✧･ﾟ:*', '⋆｡°✩ ₊˚', '❥ ─────── ❥', '☾ ⋆ ☽', '❁ ❁ ❁ ❁ ❁', '⊹ ࣪ ˖ ♡ ˖ ࣪ ⊹', '✿ ━━━ ♡ ━━━ ✿', '· · ·  🌙  · · ·', '☆ ☆ ☆ ☆ ☆', '⸝⸝ ♡ ⸝⸝'], wide: true }
  ];

  /* ---- hazır mektup şablonları */
  const TEMPLATES = [
    { name: '☀️ Günaydın', title: 'Günaydın aşkım', body: 'Günaydın canım!\n\nUyandığımda aklıma gelen ilk şey sen oldun. Bugün her şey yolunda gidecek, çünkü biliyorum ki sen varsın.\n\nKahveni al, gülümse; ben de uzaktan sana sarılıyorum. ☕❤️' },
    { name: '🥹 Seni özledim', title: 'Seni özledim', body: 'Canım,\n\nBugün seni çok özledim. Sesini, kahkahanı, bana bakışını… Hepsini.\n\nGörüşene kadar bu mektubu cebinde taşı; ne zaman özlesen aç ve oku. Seni çok seviyorum. 🫶' },
    { name: '💍 Yıldönümü', title: 'Yıldönümümüz kutlu olsun', body: 'Sevgilim,\n\nBir yıl daha geçti ve ben seni ilk günkü kadar, hatta daha çok seviyorum.\n\nBirlikte güldüğümüz, birlikte büyüdüğümüz her an için teşekkür ederim. Daha nice yıllara, seninle. 💕\n\nHep senin' },
    { name: '🎂 Doğum günü', title: 'Doğum günün kutlu olsun!', body: 'Canım,\n\nDoğum günün kutlu olsun! 🎂🎉\n\nBu yıl sana sağlık, huzur ve içinden geçen her şeyin gerçek olmasını diliyorum. Seni tanıdığım için ne kadar şanslı olduğumu bilmeni isterim.\n\nSeni çok seviyorum! 🎁' },
    { name: '🎆 Yeni yıl', title: 'Yeni yıl dileklerim', body: 'Sevgilim,\n\nYeni yıl sana ve bize güzel şeyler getirsin. Daha çok kahkaha, daha çok yolculuk, daha çok birlikte geçen akşamlar…\n\nBu yıl için bir sözüm var: Seni her gün biraz daha mutlu etmeye çalışacağım. ✨' },
    { name: '🙏 Özür dilerim', title: 'Özür dilerim', body: 'Canım,\n\nSeni üzdüğüm için çok özür dilerim. Söylediklerimi ve yaptıklarımı düşündüm; haklı olduğun yerler var.\n\nSeni kırmak asla istemem. Bana bir şans verirsen daha dikkatli olacağım. Seni seviyorum. 🌹' },
    { name: '🌷 Teşekkür ederim', title: 'İyi ki varsın', body: 'Sevgilim,\n\nBana gösterdiğin sabır, verdiğin destek ve her gün hissettirdiğin sevgi için teşekkür ederim.\n\nSeninle olmak hayatımın en güzel kararı. İyi ki varsın. 💌' },
    { name: '💘 Sevgililer Günü', title: 'Sevgililer Günü', body: 'Aşkım,\n\nBugün sadece takvimde değil, her günüm Sevgililer Günü, çünkü sen varsın.\n\nSana ne kadar değer verdiğimi kelimelere sığdıramam ama bu mektup bir başlangıç olsun. Seni çok seviyorum! 💘🌹' },
    { name: '✈️ Uzaktayken', title: 'Aramızdaki mesafe', body: 'Canım,\n\nAramızda kilometreler olsa da aklım hep sende. Her gün sana biraz daha yaklaşıyorum, kavuşacağımız günü sayıyorum.\n\nO güne kadar kalbim yanında. Sakın üzülme, çok yakında sarılacağız. 💞' },
    { name: '💍 Evlilik teklifi', title: 'Bir sorum var', body: 'Sevgilim,\n\nSeninle geçen her gün bana yuvanın bir insanda da olabileceğini gösterdi. Sabahları sana uyanmak, akşamları sana dönmek istiyorum.\n\nBir sorum var: Hayatımın geri kalanını benimle paylaşır mısın? 💍\n\nCevabın ne olursa olsun, seni seviyorum.' },
    { name: '🌙 Ramazan Bayramı', title: 'Bayramınız mübarek olsun', body: 'Canım,\n\nBayramın mübarek olsun. Sofralar bereketli, evin huzurlu, kalbin hep sevgiyle dolu olsun.\n\nYanında olamasam da duam ve sevgim seninle. Bayram tatlısı gibi tatlı günler dilerim. 🍬🌙' },
    { name: '🐑 Kurban Bayramı', title: 'Kurban Bayramınız kutlu olsun', body: 'Sevgilim,\n\nKurban Bayramın kutlu olsun. Paylaşmanın, yardımlaşmanın ve sevgi dolu sofraların bayramı sana ve sevdiklerine bol bereket getirsin.\n\nSeninle nice bayramlara. 🤲💞' },
    { name: '🕯️ Mübarek geceler', title: 'Mübarek geceniz kutlu olsun', body: 'Canım,\n\nBu mübarek gece dualarımız kabul olsun, gönlümüzdeki iyi dilekler gerçek olsun. Sana ve ailene huzur, sağlık ve bereket diliyorum.\n\nDuamda hep sen varsın. 🕯️🤲' },
    { name: '🌷 Anneler Günü', title: 'Anneler Günü', body: 'Anneciğim,\n\nBeni büyüten, her düştüğümde kaldıran, her gülüşümde en çok sevinen sensin. Bu mektup sana duyduğum sevginin küçücük bir özeti.\n\nAnneler Günün kutlu olsun. İyi ki benim annemsin. 🌷💕' },
    { name: '👔 Babalar Günü', title: 'Babalar Günü', body: 'Babacığım,\n\nBana güçlü olmayı, dürüst kalmayı ve pes etmemeyi sen öğrettin. Arkamda hep olduğunu bilmek en büyük güvencem.\n\nBabalar Günün kutlu olsun. Seni çok seviyorum. 💙' },
    { name: '🎓 Mezuniyet', title: 'Tebrikler, mezun oldun!', body: 'Canım,\n\nSonunda başardın! Gecelerin uykusuzluğu, sınav stresleri, yorgun sabahlar… Hepsinin karşılığını aldın.\n\nSeninle gurur duyuyorum. Önünde parlak bir gelecek var, ben de yanında olacağım. 🎓✨' },
    { name: '📚 Başarılar', title: 'Sınavın için', body: 'Güzelim,\n\nBugün büyük gün! Ne kadar çok çalıştığını biliyorum. Derin bir nefes al, kendine güven; sen hazırsın.\n\nNe olursa olsun ben seninle gurur duyuyorum. Bol şans, sonra kocaman bir sarılma var. 📚🍀' },
    { name: '🏥 Nöbetin kolay geçsin', title: 'Nöbetin kolay geçsin', body: 'Canım,\n\nBugün uzun bir gün seni bekliyor. Yorulduğunda bir an dur, derin bir nefes al; başkalarına iyi gelirken kendine de iyi bak.\n\nSabah olunca seni bir kahve ve sıcacık bir sarılma bekliyor olacak. Kolay gelsin. 🩺☕' },
    { name: '🩹 Geçmiş olsun', title: 'Geçmiş olsun', body: 'Canım,\n\nRahatsızlandığını duyunca çok üzüldüm. Şimdi tek yapman gereken dinlenmek, kendine iyi bakmak ve acele etmemek.\n\nBir şeye ihtiyacın olursa hemen haber ver. Çok yakında geçecek, geçmiş olsun. 💛' },
    { name: '☕ İlk buluşmamız', title: 'İlk buluşmamızı hatırlıyor musun?', body: 'Sevgilim,\n\nİlk buluştuğumuz günü hatırlıyorum da, ne kadar heyecanlıydım! Ne giyeceğimi bile bilememiştim.\n\nO gün yeni bir hikâyenin başladığını bilmiyordum. İyi ki o gün geldim, iyi ki sen de geldin. ☕💞' },
    { name: '🎁 Sürpriz var!', title: 'Küçük bir sürpriz', body: 'Canım,\n\nBu mektubu açtıysan küçük bir sürpriz seni bekliyor demektir. 🎁\n\nİpucu: Sevdiğin yerde, sevdiğin saatte, sevdiğin kişiyle. Hazır ol, çok yakında!' },
    { name: '🕊️ Barışalım', title: 'Barışalım mı?', body: 'Sevgilim,\n\nKüsmek ikimize de yakışmıyor. Seninle konuşmadığım her dakika bir eksiklik gibi.\n\nGel, yaşananları sakin sakin konuşalım; ikimiz de biraz anlayış gösterelim. Seni kaybetmek istemiyorum. 🕊️💞' },
    { name: '🏡 Yeni evimiz', title: 'Yeni evimiz hayırlı olsun', body: 'Canım,\n\nYeni evin hayırlı olsun! Duvarları kahkahalarla, mutfağı güzel kokularla, her köşesi sevgiyle dolsun.\n\nİlk misafirin ben olmak istiyorum. Yeni evde nice güzel günler! 🏡🌿' },
    { name: '🌙 İyi geceler', title: 'İyi geceler', body: 'Güzelim,\n\nGün bitti, yıldızlar çıktı. Bugün için kendine teşekkür et, yarına güzel bir gülümsemeyle uyan.\n\nTatlı rüyalar. Rüyanda ben de olayım. 🌙✨' }
  ];

  /* ---- mektup kâğıdı CSS'i (uygulama + dışarı verilen dosyalar) */
  function letterCSS() {
    let css = `.lt{--bg:#fffdf7;--fg:#3b2a2a;--hd:#7a2e45;--mu:#8a6f6f;--fs:1;--lh:1.75;--ff:Georgia,serif;box-sizing:border-box;position:relative;background-color:var(--bg);color:var(--fg);border-radius:14px;padding:26px 24px 24px;font-family:var(--ff);font-size:calc(17px*var(--fs));line-height:var(--lh);border:1px solid rgba(0,0,0,.07);box-shadow:0 6px 22px rgba(60,30,30,.14);text-align:left;overflow-wrap:anywhere}
.lt .d{font:13px/1.3 system-ui,Arial,sans-serif;color:var(--mu);margin-bottom:8px}
.lt h2{font-family:var(--ff);font-weight:700;font-size:1.3em;line-height:1.3;margin:0 0 12px;color:var(--hd)}
.lt .b{white-space:pre-wrap}
.lt .f{text-align:right;margin-top:16px;font-size:1.1em}
.lt .ph{margin:16px 0 0;background:#fff;padding:8px 8px 24px;border-radius:4px;box-shadow:0 2px 9px rgba(0,0,0,.18);transform:rotate(-1.2deg)}
.lt .ph img{display:block;width:100%;height:auto;border-radius:2px}
.lt .sticker{display:inline-block;width:1.45em;height:1.45em;vertical-align:-.32em}
.lt .sticker svg{width:100%;height:100%;display:block}
`;
    for (const p of PAPERS) {
      css += `.lt[data-p=${p.id}]{--bg:${p.bg};--fg:${p.fg};--hd:${p.hd};--mu:${p.mu};${p.img ? `background-image:${p.img};` : ''}${p.size ? `background-size:${p.size};` : ''}${p.pos ? `background-position:${p.pos};` : ''}}\n`;
    }
    for (const f of FONTS) css += `.lt[data-ff=${f.id}]{--ff:${f.css};--fs:${f.fs};${f.lh ? `--lh:${f.lh};` : ''}}\n`;
    return css;
  }
  const style = document.createElement('style');
  const RANGE = { latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD', 'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF' };
  const faceCSS = (f) => f.ws.map((w) => ['latin', 'latin-ext'].map((sub) => `@font-face{font-family:'${f.fam}';font-weight:${w};font-display:swap;src:url(fonts/${f.slug}-${sub}-${w}-normal.woff2) format('woff2');unicode-range:${RANGE[sub]}}`).join('\n')).join('\n');
  /* Dışarı verilen HTML yalnızca seçilen yazı tipini gömer (dosya küçük kalır). */
  const fontFaceOf = (id) => { const f = FONTS.find((x) => x.id === id); return f && f.fam ? faceCSS(f) : ''; };
  const FONT_FACE_CSS = '\n' + FONTS.filter((f) => f.fam).map(faceCSS).join('\n');
  style.textContent = letterCSS() + FONT_FACE_CSS;
  document.head.append(style);

  window.EXTRA = { VERSION, PAPERS, FONTS, EFFECTS, EMOJI_CATS, TEMPLATES, letterCSS, FONT_FACE_CSS, fontFaceOf };
})();
