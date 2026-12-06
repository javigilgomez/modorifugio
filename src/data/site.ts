/**
 * Configurazione centrale di Modo Rifugio.
 * Tutto ciò che va cambiato quando si creano gli account è qui.
 */
export const SITE = {
  name: 'Modo Rifugio',
  url: 'https://modorifugio.it',
  tagline: 'Preparati senza paura. Agisci con un piano.',
  description:
    'La guida in italiano per prepararsi a blackout, alluvioni, terremoti, ondate di calore, attacchi informatici e qualsiasi emergenza. Liste base, livello avanzato e playbook scaricabili per il momento in cui succede.',
  locale: 'it_IT',
  lang: 'it',
  social: {} as Record<string, string>,
  /** Data dell'ultima revisione editoriale generale */
  revisado: '2026-11-22',
};

/** Programma di affiliazione Amazon.it. Cambia il tag qui (unico punto) quando Amazon approva l'account. */
export const AMAZON_TAG = 'modorifugio-21';

export const AFFILIATE = {
  enabled: true,
  amazonTag: AMAZON_TAG,
  amazonDomain: 'www.amazon.it',
  rel: 'sponsored nofollow noopener',
  /** Testo obbligatorio dell'Accordo Operativo del Programma Affiliazione Amazon (versione IT). */
  amazonDisclosure: 'In qualità di Affiliato Amazon io ricevo un guadagno dagli acquisti idonei.',
};

/** Google AdSense: disattivato finché l'account non viene approvato. */
export const ADS = {
  enabled: false,
  client: 'ca-pub-0000000000000000',
  slots: { inArticle: '0000000000', sidebar: '0000000000', footer: '0000000000' },
};

/** Google Analytics 4. Lo script gtag si carica in ogni pagina con Consent Mode (impostazione predefinita: denied). I cookie si usano solo dopo il consenso alla misurazione. */
export const ANALYTICS = {
  enabled: true,
  measurementId: 'G-MBHBMKDZ5S',
};

/** Newsletter: fornitore da definire (MailerLite o Brevo). */
export const NEWSLETTER = {
  enabled: false, // quando c'è un fornitore, mettere true e compilare action
  provider: 'DA DEFINIRE',
  action: '#',
  leadMagnet: '/pdf/kit-base-blackout.pdf',
};

/** Dati del titolare. */
export const OWNER = {
  nombre: 'Javier',
  nif: '',
  direccion: '',
  email: 'ciao@modorifugio.it',
  registro: '',
};

export function amazonSearchUrl(query: string) {
  const u = new URL(`https://${AFFILIATE.amazonDomain}/s`);
  u.searchParams.set('k', query);
  u.searchParams.set('tag', AFFILIATE.amazonTag);
  return u.toString();
}
export function amazonAsinUrl(asin: string) {
  return `https://${AFFILIATE.amazonDomain}/dp/${asin}?tag=${AFFILIATE.amazonTag}`;
}

/** Campagna Natale e Befana 2026-27. Si nasconde da sola nel browser dopo `hastaMs` (fine del 6 gennaio, ora italiana UTC+1),
 *  senza bisogno di una nuova build. Per toglierla prima, metti `activa: false`. */
export const PROMO = {
  activa: true,
  clave: 'mri-promo-natale-2026',
  hastaMs: Date.parse('2027-01-07T00:00:00+01:00'),
  guia: '/indispensabili/regali-prepper-sopravvivenza-natale/',
  asin: 'B0HJ26287J',
};
