// ─────────────────────────────────────────────────────────────────────────
// Games portfolio. To add a game, copy the commented template below,
// put its icon/screenshots in assets/games/<slug>/ and fill in the fields.
// status: "live" (on the App Store) or "soon" (in development).
// Empty list → a "first game coming soon" placeholder is shown.
// ─────────────────────────────────────────────────────────────────────────
window.GAMES = [
  /*
  {
    slug: "my-game",
    name: "My Game",
    status: "live",                         // "live" | "soon"
    badge: { en: "Coming Nov 19", fr: "Bientôt · 19 nov.", es: "Próximamente · 19 nov." }, // optional: replaces the default badge text
    icon: "assets/games/my-game/icon.png",  // 512×512 PNG recommended
    genre: { en: "Puzzle", fr: "Puzzle", es: "Puzle" },
    description: {
      en: "One or two sentences describing the game.",
      fr: "Une ou deux phrases décrivant le jeu.",
      es: "Una o dos frases que describen el juego."
    },
    screenshots: [
      "assets/games/my-game/shot1.png",
      "assets/games/my-game/shot2.png"
    ],
    appStoreUrl: "https://apps.apple.com/app/idXXXXXXXXXX",
    supportEmail: "mygame.support@example.com",   // dedicated support address for this game
    privacyUrl: "privacy.html"
  },
  */
  {
    slug: "joinstead",
    name: "Joinstead",
    status: "live",
    badge: { en: "Out now", fr: "Disponible", es: "Disponible" },
    icon: "assets/games/joinstead/icon.png",
    genre: { en: "Puzzle", fr: "Puzzle", es: "Puzle" },
    description: {
      en: "200 block puzzles, every one of them provably solvable.",
      fr: "200 puzzles de blocs, tous résolubles, preuve à l'appui.",
      es: "200 puzles de bloques, todos demostrados resolubles."
    },
    appStoreUrl: "https://apps.apple.com/app/id6826826622",
    pageUrl: "joinstead/",
    supportEmail: "joinstead@cmounierconsulting.com",
    privacyUrl: "joinstead/privacy.html"
  },
  {
    slug: "parapet",
    name: "Parapet",
    status: "live",
    badge: { en: "Out now", fr: "Disponible", es: "Disponible" },
    icon: "assets/games/parapet/icon.png",
    genre: { en: "Tower defense", fr: "Tower defense", es: "Tower defense" },
    description: {
      en: "A turn-based tower defense puzzle: hold the gate, one move at a time.",
      fr: "Un tower defense au tour par tour : tenez la porte, un coup à la fois.",
      es: "Un tower defense por turnos: defiende la puerta, un movimiento cada vez."
    },
    appStoreUrl: "https://apps.apple.com/app/id6825487295",
    pageUrl: "parapet/",
    supportEmail: "parapet@cmounierconsulting.com",
    privacyUrl: "parapet/privacy.html"
  },
  {
    slug: "clewmark",
    name: "Clewmark",
    status: "live",
    badge: { en: "Out now", fr: "Disponible", es: "Disponible" },
    icon: "assets/games/clewmark/icon.png",
    genre: { en: "Logic puzzle", fr: "Logique", es: "Puzle de lógica" },
    description: {
      en: "A logic-grid detective puzzle: one case a day, no guessing.",
      fr: "Un puzzle de logique policier : une affaire par jour, sans deviner.",
      es: "Un puzle de lógica policial: un caso al día, sin adivinar."
    },
    appStoreUrl: "https://apps.apple.com/app/id6826829894",
    pageUrl: "clewmark/",
    supportEmail: "clewmark@cmounierconsulting.com",
    privacyUrl: "clewmark/privacy.html"
  },
  {
    slug: "gazettry",
    name: "Gazettry",
    status: "soon",
    badge: { en: "Coming January 2027", fr: "Bientôt · janv. 2027", es: "Próximamente · enero de 2027" },
    icon: "assets/games/gazettry/icon.png",
    genre: { en: "Word puzzles", fr: "Jeux de mots", es: "Juegos de palabras" },
    description: {
      en: "Four puzzles a day, in one small app you buy once. Coming soon on the App Store.",
      fr: "Quatre puzzles par jour, dans une petite application achetée une fois. Bientôt sur l'App Store.",
      es: "Cuatro puzles al día, en una pequeña app que compras una sola vez. Próximamente en el App Store."
    },
    pageUrl: "gazettry/",
    supportEmail: "gazettry@cmounierconsulting.com",
    privacyUrl: "gazettry/privacy.html"
  },
  {
    slug: "nonogramnoir",
    name: "Nonogram Noir",
    status: "soon",
    badge: { en: "Pre-order · Dec 10, 2026", fr: "Précommande · 10 déc. 2026", es: "Reserva · 10 dic. 2026" },
    icon: "assets/games/nonogramnoir/icon.png",
    genre: { en: "Picture logic", fr: "Logique en image", es: "Lógica en imagen" },
    description: {
      en: "Picture-logic puzzles in a 1940s missing-person case. Coming soon on the App Store.",
      fr: "Des grilles de logique en image dans une enquête de 1940. Bientôt sur l'App Store.",
      es: "Rejillas de lógica en imagen en un caso de desaparición de 1940. Próximamente en el App Store."
    },
    preorderUrl: "https://apps.apple.com/app/id6826666557",
    pageUrl: "nonogramnoir/",
    supportEmail: "nonogramnoir@cmounierconsulting.com",
    privacyUrl: "nonogramnoir/privacy.html"
  },
  {
    slug: "passbell",
    name: "Passbell",
    status: "live",
    badge: { en: "Out now", fr: "Disponible", es: "Disponible" },
    icon: "assets/games/passbell/icon.png",
    genre: { en: "Puzzle", fr: "Puzzle", es: "Puzle" },
    description: {
      en: "A kitchen timing puzzle: every plate hot at the bell.",
      fr: "Un casse-tête de cuisine : toutes les assiettes chaudes au coup de cloche.",
      es: "Un puzle de cocina: cada plato caliente al toque de campana."
    },
    appStoreUrl: "https://apps.apple.com/app/id6839401232",
    pageUrl: "passbell/",
    supportEmail: "passbell@cmounierconsulting.com",
    privacyUrl: "passbell/privacy.html"
  }
];
