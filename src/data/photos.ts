import type { ImageMetadata } from 'astro';
import credits from './photo-credits.json';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
/** Nomi dei file in italiano -> chiave storica usata nei contenuti e nei crediti. */
const FILE_KEY: Record<string, string> = {"scaffali-vuoti-supermercato": "abastecimiento", "scorta-acqua-casa": "agua", "acqua-potabile-bottiglie": "agua2", "cibo-dispensa-emergenza": "alimentos", "blackout-casa": "apagon", "ondata-di-calore": "calor", "attacco-informatico": "ciber", "alluvione-strada-allagata": "dana", "contanti-emergenza": "dinero", "disordini-in-citta": "disturbios", "documenti-importanti": "documentos", "energia-luce-blackout": "energia", "energia-autonoma-casa": "energia2", "evacuazione-zaino": "evacuacion", "famiglia-piano-emergenza": "familia", "ondata-di-freddo": "frio", "escursionista-zaino-tramonto": "hero", "igiene-senza-acqua": "higiene", "intelligenza-artificiale": "ia", "incendio-boschivo": "incendio", "internet-down": "internet", "animali-domestici-emergenza": "mascotas", "zaino-emergenza-72-ore": "mochila", "emergenza-nucleare": "nuclear", "pandemia-in-casa": "pandemia", "prodotto-acqua-confezionata": "prod-agua", "prodotto-tanica-acqua": "prod-bidon", "prodotto-rilevatore-co": "prod-co", "prodotto-razioni-emergenza": "prod-comida", "prodotto-power-station": "prod-estacion", "prodotto-acciarino": "prod-feuerstahl", "prodotto-filtro-acqua": "prod-filtro", "prodotto-kit-emergenza": "prod-generico", "prodotto-calendario-avvento": "prod-kalender", "prodotto-torcia": "prod-linterna", "prodotto-multiuso": "prod-multitool", "prodotto-coltellino": "prod-navaja", "prodotto-power-bank": "prod-powerbank", "prodotto-radio-emergenza": "prod-radio", "emergenza-chimica": "quimico", "radio-emergenza": "radio", "rifugio-in-casa": "refugio", "salute-primo-soccorso": "salud", "sicurezza-in-casa": "seguridad", "tempesta-solare": "solar", "terremoto-preparazione": "terremoto"};
const map: Record<string, ImageMetadata> = {};
for (const [p, mod] of Object.entries(files)) {
  const file = p.split('/').pop()!.replace(/\.(jpe?g|png|webp)$/, '');
  const key = FILE_KEY[file] ?? file;
  map[key] = mod.default;
}
export interface Credit { autor: string; autorUrl?: string; fuente: string; url: string; licencia: string; licenciaUrl?: string; alt: string }
const CR = credits as Record<string, Credit>;
const ALIAS: Record<string, string> = { acqua: 'agua', cibo: 'alimentos', 'sicurezza-in-casa': 'seguridad', 'animali-domestici': 'mascotas', famiglia: 'familia', blackout: 'apagon', disordini: 'disturbios', evacuazione: 'evacuacion' };
export function photo(key: string): { src: ImageMetadata; alt: string; credit?: Credit } {
  key = ALIAS[key] ?? key;
  const src = map[key] ?? map['hero'] ?? Object.values(map)[0];
  if (!src) throw new Error('No hay fotos en src/assets/photos');
  const credit = CR[key] ?? CR['hero'];
  return { src, alt: credit?.alt ?? '', credit };
}
export const allCredits = () => Object.entries(CR).filter(([k]) => map[k]);
