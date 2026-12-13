// Quiet Shift — single source of truth for deployment, routing, bilingual
// copy, episode data and book metadata. Change SITE_URL / SITE_BASE_PATH
// (env vars) to move the site between a subpath and a standalone domain.
// See ../../DEPLOYMENT.md for the exact steps.

export type Lang = "en" | "es";

function normalizeBasePath(path: string): string {
  if (!path || path === "/") return "/";
  let out = path.startsWith("/") ? path : `/${path}`;
  if (out.endsWith("/") && out !== "/") out = out.slice(0, -1);
  return out;
}

/** Root URL the site is (or will be) served from. Set SITE_URL to switch
 * between e.g. https://ledelab.group and https://yourquietshift.com. */
export const SITE_URL = (process.env.SITE_URL ?? "https://ledelab.group").replace(/\/+$/, "");

/** Subpath the site is mounted under. "/" for a standalone domain,
 * "/quietshift" (default) when living inside an existing site. */
export const SITE_BASE_PATH = normalizeBasePath(process.env.SITE_BASE_PATH ?? "/quietshift");

/** Prefix any internal path (routes, images, fonts, favicon) with the
 * active base path. Always use this instead of a hardcoded leading slash. */
export function withBase(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (SITE_BASE_PATH === "/") return clean;
  return `${SITE_BASE_PATH}${clean}`;
}

/** Absolute URL for canonical tags, OpenGraph, JSON-LD and sitemaps. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${withBase(path)}`;
}

export const DEFAULT_LANG: Lang = "en";

// ---------------------------------------------------------------------------
// Brand / organization
// ---------------------------------------------------------------------------

export const brand = {
  name: "Quiet Shift",
  wordmark: "QUIET SHIFT",
  youtubeHandle: "@yourquietshift",
  youtubeUrl: "https://www.youtube.com/@yourquietshift",
  season1PlaylistUrl: "https://www.youtube.com/playlist?list=PLHANXYlcJUCc",
  season2PlaylistUrl: "https://www.youtube.com/playlist?list=PLKDltQe0dldo",
  contactEmail: "hello@yourquietshift.com",
  publisher: {
    name: "LedeLab Press",
    org: "LedeLab Group OÜ",
  },
  author: {
    name: "Leonardo De la Hoz",
    credentialsEn: "M.A. in Educational Technology · Industrial Engineer",
    credentialsEs: "Magíster en Tecnología Educativa · Ingeniero Industrial",
    alumniOf: "University of Tartu",
  },
} as const;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const nav = {
  links: [
    { href: "#episodes", en: "Episodes", es: "Episodios" },
    { href: "#book", en: "The Book", es: "El Libro" },
    { href: "#seasons", en: "The 7 Seasons", es: "Las 7 Temporadas" },
    { href: "#author", en: "Author", es: "Autor" },
  ],
  watchCta: { en: "Watch on YouTube", es: "Ver en YouTube" },
};

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

export const hero = {
  eyebrow: {
    en: "A GUIDE TO UNLEARNING VIGILANCE AND FINDING YOUR WAY HOME",
    es: "UNA GUÍA PARA DESAPRENDER LA VIGILANCIA Y ENCONTRAR EL CAMINO DE REGRESO",
  },
  title: "QUIET SHIFT",
  subtitle: {
    en: "Armor, release, and the walk back to a steady nervous system.",
    es: "Armadura, liberación y el camino de regreso a un sistema nervioso tranquilo.",
  },
  lead: {
    en: "Calm essays and practical reflections for high-responsibility adults learning how to stop standing guard—without abandoning the life they built.",
    es: "Ensayos serenos y reflexiones prácticas para personas hiperresponsables que están aprendiendo a dejar de montar guardia, sin abandonar la vida que construyeron.",
  },
  primaryCta: { en: "Watch Season 2: RELEASE", es: "Ver Temporada 2: SOLTAR" },
  secondaryCta: { en: "Join the Book Waitlist", es: "Unirme a la lista del libro" },
};

// ---------------------------------------------------------------------------
// Episodes — Season 2: RELEASE
// ---------------------------------------------------------------------------

export type EpisodeStatus = "live" | "upcoming";

export interface Episode {
  code: string;
  titleEn: string;
  titleEs: string;
  themeEn: string;
  themeEs: string;
  youtubeUrl: string;
  duration: string;
  status: EpisodeStatus;
  thumbnailTag: string;
}

export const season2Episodes: Episode[] = [
  {
    code: "S2E1",
    titleEn: "Why You Can't Relax Even When Nothing Is Wrong",
    titleEs: "Por Qué No Puedes Relajarte Aunque Nada Esté Mal",
    themeEn: "Rest & nervous-system guilt",
    themeEs: "El descanso y la culpa del sistema nervioso",
    youtubeUrl: "https://youtu.be/Ie4innqTJEM",
    duration: "5:58",
    status: "live",
    thumbnailTag: "chair",
  },
  {
    code: "S2E2",
    titleEn: "What Happens When You Stop Being the One Who Figures Everything Out",
    titleEs: "Qué Pasa Cuando Dejas De Ser Quien Resuelve Todo",
    themeEn: "Releasing the rescuer role",
    themeEs: "Soltar el rol de rescatista",
    youtubeUrl: "",
    duration: "",
    status: "upcoming",
    thumbnailTag: "door",
  },
  {
    code: "S2E3",
    titleEn: "Why You Act Like Everything Is Fine Even With People You Trust",
    titleEs: "Por Qué Actúas Como Si Todo Estuviera Bien Incluso Con Quienes Confías",
    themeEn: "Dropping the social mask with loved ones",
    themeEs: "Soltar la máscara social con los seres queridos",
    youtubeUrl: "",
    duration: "",
    status: "upcoming",
    thumbnailTag: "phone",
  },
  {
    code: "S2E4",
    titleEn: "The Quiet Grief of Outgrowing Who You Had to Be",
    titleEs: "El Duelo Silencioso de Superar a Quien Tuviste Que Ser",
    themeEn: "Mourning survival versions of yourself",
    themeEs: "Despedir las versiones de supervivencia de ti mismo",
    youtubeUrl: "",
    duration: "",
    status: "upcoming",
    thumbnailTag: "window",
  },
  {
    code: "S2E5",
    titleEn: "How to Stay Kind Without Letting People Use You",
    titleEs: "Cómo Seguir Siendo Amable Sin Dejar Que Te Usen",
    themeEn: "Boundaries without hardening",
    themeEs: "Límites sin endurecerse",
    youtubeUrl: "",
    duration: "",
    status: "upcoming",
    thumbnailTag: "figure",
  },
  {
    code: "S2E6",
    titleEn: "Building a Quiet Life Nobody Around You Understands Yet",
    titleEs: "Construir Una Vida Tranquila Que Nadie A Tu Alrededor Entiende Todavía",
    themeEn: "Protecting a calmer rhythm in private",
    themeEs: "Proteger un ritmo más calmado en privado",
    youtubeUrl: "",
    duration: "",
    status: "upcoming",
    thumbnailTag: "chair",
  },
  {
    code: "S2E7",
    titleEn: "When Quiet Finally Starts to Feel Like Home",
    titleEs: "Cuando La Quietud Por Fin Se Siente Como Un Hogar",
    themeEn: "Calm as baseline, not reward",
    themeEs: "La calma como base, no como premio",
    youtubeUrl: "",
    duration: "",
    status: "upcoming",
    thumbnailTag: "window",
  },
];

export const episodesSection = {
  eyebrow: { en: "SEASON 2 · RELEASE", es: "TEMPORADA 2 · SOLTAR" },
  heading: { en: "Seven episodes on letting go.", es: "Siete episodios sobre soltar." },
  watchLabel: { en: "Watch Episode", es: "Ver Episodio" },
  comingSoon: { en: "Coming Soon", es: "Próximamente" },
  season1Callout: {
    en: "Looking for where it started?",
    es: "¿Buscas por dónde empezó?",
  },
  season1CalloutCta: { en: "Watch Season 1: ARMOR →", es: "Ver Temporada 1: ARMADURA →" },
  season2Callout: {
    en: "Want to watch the whole season in one go?",
    es: "¿Quieres ver toda la temporada de una vez?",
  },
  season2CalloutCta: { en: "Watch Season 2: RELEASE →", es: "Ver Temporada 2: SOLTAR →" },
};

// ---------------------------------------------------------------------------
// The Book
// ---------------------------------------------------------------------------

export const book = {
  titleEn: "Quiet Shift — Volume 1: Armor & Release",
  titleEs: "Quiet Shift — Volumen 1: Armadura y Liberación",
  label: {
    en: "UPCOMING PRINT & KINDLE EDITION · LEDELAB PRESS",
    es: "PRÓXIMA EDICIÓN IMPRESA Y KINDLE · LEDELAB PRESS",
  },
  heading: {
    en: "Why can't you relax even when nothing is wrong?",
    es: "¿Por qué no logras relajarte aunque todo esté bien?",
  },
  blurb: {
    en: [
      "If taking a break in the middle of a normal day feels less like relief and more like sneaking away, nothing is wrong with you. Your nervous system simply learned that staying useful and visible was how you stayed safe.",
      "Drawing on ancient wisdom, adult learning science, and modern nervous system regulation, Quiet Shift (Volume 1: Armor & Release) expands Seasons 1 and 2 into fourteen unhurried chapters—each closing with a brief practical pause to help you unlearn chronic vigilance and finally come home to yourself.",
    ],
    es: [
      "Si tomarte un respiro en medio de un día normal se siente menos como alivio y más como escapar a escondidas, no hay nada malo contigo. Tu sistema nervioso simplemente aprendió que mantenerte útil y visible era la forma de estar a salvo.",
      "Apoyado en la sabiduría antigua, la ciencia del aprendizaje adulto y la regulación moderna del sistema nervioso, Quiet Shift (Volumen 1: Armadura y Liberación) expande las temporadas 1 y 2 en catorce capítulos serenos —cada uno con una pausa práctica al cierre— para desaprender la vigilancia crónica y regresar a ti.",
    ],
  },
  specs: {
    en: '~190 Pages · 5.5 × 8.5" Cream Paperback & Kindle · English & Spanish Editions · LedeLab Press',
    es: "~190 páginas · Tapa blanda papel crema y Kindle · Ediciones en inglés y español · LedeLab Press",
  },
  images: {
    coverEn: "/images/quiet-shift-v1-cover-en.jpg",
    jacketEn: "/images/quiet-shift-v1-jacket-en.jpg",
    coverEs: "/images/quiet-shift-v1-cover-es.jpg",
    jacketEs: "/images/quiet-shift-v1-jacket-es.jpg",
  },
  waitlist: {
    endpoint: "https://formspree.io/f/xaejqrnb",
    label: { en: "Get notified when Volume 1 launches", es: "Avísame cuando salga el Volumen 1" },
    placeholder: { en: "you@example.com", es: "tu@correo.com" },
    submit: { en: "Join the waitlist", es: "Unirme a la lista" },
    sending: { en: "Sending…", es: "Enviando…" },
    confirmation: {
      en: "You're on the quiet list. No weekly spam—only one note when Volume 1 is ready.",
      es: "Ya estás en la lista tranquila. Sin spam semanal, solo un aviso cuando el Volumen 1 esté listo.",
    },
    error: {
      en: "Something went wrong. Please try again in a moment.",
      es: "Algo salió mal. Por favor, intenta de nuevo en un momento.",
    },
    disabledNotice: {
      en: "Waitlist opening soon.",
      es: "La lista abrirá pronto.",
    },
  },
};

// ---------------------------------------------------------------------------
// The 7-season arc
// ---------------------------------------------------------------------------

export type SeasonStatus = "live" | "current" | "upcoming";

export interface Season {
  number: string;
  titleEn: string;
  titleEs: string;
  status: SeasonStatus;
  descriptionEn: string;
  descriptionEs: string;
}

export const seasons: Season[] = [
  {
    number: "01",
    titleEn: "ARMOR",
    titleEs: "ARMADURA",
    status: "live",
    descriptionEn:
      "Hyper-independence, carrying everyone else, and the hidden cost of always being the strong one.",
    descriptionEs:
      "Hiperindependencia, cargar con todos los demás y el costo oculto de ser siempre la persona fuerte.",
  },
  {
    number: "02",
    titleEn: "RELEASE",
    titleEs: "SOLTAR",
    status: "current",
    descriptionEn:
      "Unlearning guilt around rest, letting go of control, and holding kind boundaries.",
    descriptionEs:
      "Desaprender la culpa alrededor del descanso, soltar el control y mantener límites amables.",
  },
  {
    number: "03",
    titleEn: "BODY",
    titleEs: "CUERPO",
    status: "upcoming",
    descriptionEn:
      "Listening to physical signals before burnout—sleep, pace, nourishment, and caring for your body out of respect.",
    descriptionEs:
      "Escuchar las señales físicas antes del agotamiento: sueño, ritmo, nutrición y cuidar tu cuerpo por respeto.",
  },
  {
    number: "04",
    titleEn: "ENOUGH",
    titleEs: "SUFICIENTE",
    status: "upcoming",
    descriptionEn:
      "Sustainable ambition, financial calm, and choosing depth over chronic overextension.",
    descriptionEs:
      "Ambición sostenible, calma financiera y elegir la profundidad sobre la sobreextensión crónica.",
  },
  {
    number: "05",
    titleEn: "PRESENCE",
    titleEs: "PRESENCIA",
    status: "upcoming",
    descriptionEn:
      "Showing up unhurried for the people who matter most without trying to manage or rescue them.",
    descriptionEs:
      "Estar presente sin prisa para las personas más importantes, sin intentar manejarlas o rescatarlas.",
  },
  {
    number: "06",
    titleEn: "CLARITY",
    titleEs: "CLARIDAD",
    status: "upcoming",
    descriptionEn:
      "Independent thinking, lifelong learning, and human agency in an age of constant noise.",
    descriptionEs:
      "Pensamiento independiente, aprendizaje continuo y agencia humana en una era de ruido constante.",
  },
  {
    number: "07",
    titleEn: "HORIZON",
    titleEs: "HORIZONTE",
    status: "upcoming",
    descriptionEn:
      "Reinvention in midlife, crossing new borders by choice, and building a steady long-term purpose.",
    descriptionEs:
      "Reinvención en la mediana edad, cruzar nuevas fronteras por elección y construir un propósito firme a largo plazo.",
  },
];

export const seasonsSection = {
  eyebrow: { en: "THE LONG ARC", es: "EL ARCO COMPLETO" },
  heading: { en: "The 7-Season Architecture", es: "Las 7 Temporadas" },
  statusLabels: {
    live: { en: "Live", es: "Disponible" },
    current: { en: "Current Season", es: "Temporada Actual" },
    upcoming: { en: "Upcoming", es: "Próximamente" },
  },
};

// ---------------------------------------------------------------------------
// Philosophy & About the Author
// ---------------------------------------------------------------------------

export const philosophy = {
  eyebrow: { en: "PHILOSOPHY", es: "FILOSOFÍA" },
  pullQuote: {
    en: "The real mark of a calm nervous system is not that nothing ever rattles you—it is that you know the road back, and the walk home gets shorter every time.",
    es: "La señal real de un sistema nervioso tranquilo no es que nunca te sacudan los días, sino que conoces el camino de vuelta, y cada vez te toma menos regresar a casa.",
  },
  pillars: [
    {
      titleEn: "Stoic Clarity",
      titleEs: "Claridad Estoica",
      subEn: "Seneca, Epictetus, Marcus Aurelius",
      subEs: "Séneca, Epicteto, Marco Aurelio",
    },
    {
      titleEn: "Jungian Self-Awareness",
      titleEs: "Autoconciencia Junguiana",
      subEn: "Persona, identity & inner steadiness",
      subEs: "La persona, la identidad y la firmeza interior",
    },
    {
      titleEn: "Adult Learning & Nervous-System Regulation",
      titleEs: "Aprendizaje Adulto y Regulación del Sistema Nervioso",
      subEn: "Self-regulated learning, reflective scaffolding & sustainable behavior change",
      subEs: "Aprendizaje autorregulado, andamiaje reflexivo y cambio sostenible de comportamiento",
    },
  ],
};

export const author = {
  heading: { en: "ABOUT THE AUTHOR", es: "SOBRE EL AUTOR" },
  name: "LEONARDO DE LA HOZ",
  credentials: {
    en: "M.A. in Educational Technology · Industrial Engineer",
    es: "Magíster en Tecnología Educativa · Ingeniero Industrial",
  },
  bio: {
    en: [
      "Leonardo De la Hoz is an educator, researcher, and entrepreneur with more than thirty years of experience leading companies and international projects across Latin America, the United States, and Europe.",
      "He holds a Master of Arts in Educational Technology from the University of Tartu, Estonia, where his research focused on self-regulated learning, reflective scaffolding, and sustainable behavior change. Rather than approaching calm as clinical theory, he treats it as an adult learning process—unlearning chronic vigilance and practicing steadier habits one small pause at a time.",
      "He is the creator of Quiet Shift and founder of LedeLab Press.",
    ],
    es: [
      "Leonardo De la Hoz es educador, investigador y empresario con más de treinta años de experiencia liderando compañías y proyectos internacionales entre América Latina, Estados Unidos y Europa.",
      "Es Master of Arts en Tecnología Educativa por la Universidad de Tartu, Estonia, donde su investigación se centró en el aprendizaje autorregulado, el andamiaje reflexivo y el cambio sostenible de comportamiento. Más que abordar la calma como una teoría clínica, la entiende como un proceso de aprendizaje adulto: desaprender la vigilancia crónica y practicar hábitos más serenos una pausa a la vez.",
      "Es creador de Quiet Shift y fundador de LedeLab Press.",
    ],
  },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footer = {
  links: {
    youtube: { en: "YouTube", es: "YouTube" },
    waitlist: { en: "Book Waitlist", es: "Lista del Libro" },
    privacy: { en: "Privacy Notice", es: "Aviso de Privacidad" },
  },
  legal: `© ${new Date().getFullYear()} Quiet Shift · LedeLab Press (LedeLab Group OÜ)`,
};

// ---------------------------------------------------------------------------
// Misc. copy
// ---------------------------------------------------------------------------

export const esEpisodeNote = {
  en: "",
  es: "Edición y narración en español en producción.",
};

export const seo = {
  titleEn: "Quiet Shift — Armor, Release, and a Steadier Nervous System",
  titleEs: "Quiet Shift — Armadura, Liberación y un Sistema Nervioso Más Firme",
  descriptionEn:
    "Calm essays and video reflections on Stoicism, Jungian self-awareness, and nervous-system regulation for high-responsibility adults who are learning to stop standing guard. By Leonardo De la Hoz, LedeLab Press.",
  descriptionEs:
    "Ensayos serenos y reflexiones en video sobre estoicismo, autoconciencia junguiana y regulación del sistema nervioso para adultos hiperresponsables que están aprendiendo a dejar de montar guardia. Por Leonardo De la Hoz, LedeLab Press.",
};
