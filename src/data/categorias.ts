/** Le 12 categorie di "Preparati". Ognuna ha pagina Base, Avanzato e Prepper (src/content/preparate). */
export interface Categoria {
  id: string;
  nombre: string;
  icon: string; // nome lucide (kebab-case)
  photo: string; // chiave in data/photos.ts
  claim: string; // frase breve per le schede
}
export const CATEGORIAS: Categoria[] = [
  { id: 'acqua', nombre: 'Acqua', icon: 'droplets', photo: 'agua', claim: 'Quanta conservarne, come ruotarla e come renderla potabile.' },
  { id: 'cibo', nombre: 'Cibo', icon: 'wheat', photo: 'alimentos', claim: 'Una dispensa che non ha bisogno di frigo né di fuoco.' },
  { id: 'energia-e-luce', nombre: 'Energia e luce', icon: 'zap', photo: 'energia', claim: 'Torce, pile, power bank e power station solari.' },
  { id: 'comunicazioni', nombre: 'Comunicazioni', icon: 'radio', photo: 'radio', claim: 'Radio, piano di contatto e cosa fare senza campo.' },
  { id: 'salute-e-primo-soccorso', nombre: 'Salute e primo soccorso', icon: 'heart-pulse', photo: 'salud', claim: 'Kit di pronto soccorso, farmaci abituali e primo soccorso.' },
  { id: 'casa-caldo-e-freddo', nombre: 'Casa, caldo e freddo', icon: 'house', photo: 'refugio', claim: 'Tenere la casa vivibile senza riscaldamento né condizionatore.' },
  { id: 'igiene-e-servizi', nombre: 'Igiene e servizi', icon: 'hand-heart', photo: 'higiene', claim: 'Igiene personale, rifiuti e WC quando manca l’acqua.' },
  { id: 'documenti-e-denaro', nombre: 'Documenti e denaro', icon: 'file-lock-2', photo: 'documentos', claim: 'Contanti, copie e i tuoi dati al sicuro.' },
  { id: 'sicurezza-in-casa', nombre: 'Sicurezza in casa', icon: 'shield-check', photo: 'seguridad', claim: 'Incendi, gas, monossido e una casa che non diventi una trappola.' },
  { id: 'zaino-72h', nombre: 'Zaino di evacuazione 72 h', icon: 'backpack', photo: 'mochila', claim: 'Cosa prendi se hai 10 minuti per uscire.' },
  { id: 'animali-domestici', nombre: 'Animali domestici', icon: 'paw-print', photo: 'mascotas', claim: 'Cibo, acqua, documenti e trasportino pronti.' },
  { id: 'famiglia', nombre: 'Bambini, anziani e persone fragili', icon: 'users', photo: 'familia', claim: 'Neonati, anziani e chi dipende da una presa elettrica.' },
];
export const catById = (id: string) => CATEGORIAS.find((c) => c.id === id)!;

export const GRUPOS_PLAYBOOK = {
  suministros: { nombre: 'Interruzioni dei servizi', icon: 'plug-zap', desc: 'Luce, acqua, internet, cibo: quando viene a mancare ciò che diamo per scontato.' },
  naturaleza: { nombre: 'Fenomeni naturali', icon: 'cloud-lightning', desc: 'Alluvioni e frane, terremoti, vulcani, incendi, caldo e freddo estremi.' },
  sociedad: { nombre: 'Crisi tecnologiche e sociali', icon: 'radiation', desc: 'Attacchi informatici, IA, emergenze nucleari e chimiche, pandemie e disordini.' },
} as const;
export type GrupoPlaybook = keyof typeof GRUPOS_PLAYBOOK;
