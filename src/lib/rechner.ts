/**
 * Calcolatore di scorte di emergenza: modello dati e rendering
 * (eseguito in build e nel browser).
 * Quantità: kit di 72 ore della Protezione Civile / Commissione europea,
 * scalate su nucleo, giorni e livello (72 ore, 14 giorni, Prepper).
 * Amazon: solo schede /dp/ con ASIN verificati su amazon.it (Wave 5, 17/12/2026: zero link di ricerca); senza ASIN la voce resta testo. Mai ASIN inventati.
 */
import { amazonAsinUrl, AFFILIATE } from '../data/site';

export type Level = 1 | 2 | 3;
export const LEVELS: { id: Level; name: string; short: string; days: number; desc: string }[] = [
  { id: 1, name: '72 ore', short: 'Base', days: 3, desc: 'Il minimo indicato dalla Protezione Civile e dalla UE: acqua, cibo, luce, radio e pronto soccorso per 3 giorni.' },
  { id: 2, name: 'Avanzato', short: '14 giorni', days: 14, desc: 'Due settimane di autonomia: zaino di evacuazione, cucinare senza elettricità, potabilizzare l\'acqua e una riserva di energia.' },
  { id: 3, name: 'Prepper', short: '28 giorni o più', days: 28, desc: 'Per interruzioni lunghe: ridondanza, power station con pannello solare, radio, alimenti a lunga conservazione e autosufficienza.' },
];

export interface State { A: number; K: number; B: number; H: number; C: number; D: number; lv: Level }
export const DEFAULT_STATE: State = { A: 2, K: 1, B: 0, H: 0, C: 0, D: 14, lv: 2 };

export const CATS: { id: string; name: string; icon: string; blurb: string }[] = [
  { id: 'wasser', name: 'Acqua', icon: 'droplets', blurb: 'Protezione Civile e UE: almeno 2 litri a persona al giorno (1,5 L da bere, 0,5 L per cucinare).' },
  { id: 'essen', name: 'Alimenti', icon: 'wheat', blurb: 'Una dispensa che non ha bisogno del frigo, o quasi non ha bisogno del fuoco. Circa 2.200 kcal per adulto al giorno, con prodotti tipici del supermercato italiano.' },
  { id: 'baby', name: 'Neonato', icon: 'baby', blurb: 'I lattanti hanno bisogno di una scorta propria. Parla di latte e farmaci con il pediatra.' },
  { id: 'hygiene', name: 'Igiene e servizi', icon: 'hand-heart', blurb: 'Se non esce acqua dal rubinetto, l\'urgenza è lavarsi le mani, i rifiuti e un WC di emergenza.' },
  { id: 'gesundheit', name: 'Pronto soccorso e salute', icon: 'heart-pulse', blurb: 'Kit di pronto soccorso, febbre, diarrea e i farmaci abituali di ciascuno.' },
  { id: 'licht', name: 'Luce', icon: 'flashlight', blurb: 'Meglio le frontali delle candele: mani libere e niente rischio di incendio.' },
  { id: 'strom', name: 'Energia e elettricità', icon: 'battery-charging', blurb: 'Tenere acceso il telefono, il router e la luce. Un impianto fotovoltaico di solito non produce in blackout, salvo batteria con presa di emergenza.' },
  { id: 'info', name: 'Radio e comunicazione', icon: 'radio', blurb: 'Radio a pile o a manovella (FM), IT-Alert sul telefono e un piano se cade la rete.' },
  { id: 'kochen', name: 'Cucina', icon: 'flame', blurb: 'Cucinare senza corrente: solo all\'aperto o con ottima ventilazione. Mai un fornello a gas in una stanza chiusa.' },
  { id: 'wohnen', name: 'Casa, caldo e freddo', icon: 'house', blurb: 'Caldaia, pompa di calore e molti riscaldamenti hanno bisogno di corrente. Coprirsi e un piano per le ondate di calore.' },
  { id: 'sicherheit', name: 'Sicurezza e attrezzi', icon: 'shield-check', blurb: 'Incendio, monossido di carbonio, attrezzi di base.' },
  { id: 'dokumente', name: 'Documenti e contanti', icon: 'file-lock-2', blurb: 'Copie della carta d\'identità, contanti in tagli piccoli e un backup dei tuoi dati.' },
  { id: 'rucksack', name: 'Zaino di evacuazione', icon: 'backpack', blurb: 'Se devi uscire di casa in 10 minuti (alluvione, incendio, terremoto, ordine di evacuazione).' },
  { id: 'kinder', name: 'Bambini', icon: 'users', blurb: 'Occupazione e materiale proprio, senza schermi.' },
  { id: 'tiere', name: 'Animali domestici', icon: 'paw-print', blurb: 'Cibo, acqua, trasportino e documenti.' },
  { id: 'aufgaben', name: 'Cose da fare, senza spendere', icon: 'list-checks', blurb: 'Niente da comprare, ma importante: si fanno in un pomeriggio e non costano.' },
];

interface Ctx extends State { P: number; F: number; T: number }
export interface Item {
  id: string; cat: string; lv: Level; name: string;
  u?: [string, string];
  q: (x: Ctx) => number;
  note?: string; query?: string; asin?: string; href?: string; hrefLabel?: string;
  kg?: number; l?: number;
  eur?: boolean;
  fixed?: number;
  show?: (x: Ctx) => boolean;
}
function food(id: string, name: string, kgPerPerson10: number, packKg: number, u: [string, string], query: string, note?: string): Item {
  return { id, cat: 'essen', lv: 1, name, u, q: (x) => (x.F * x.D / 10) * kgPerPerson10 / packKg, kg: packKg, note, query };
}
const task = (id: string, lv: Level, name: string, note: string, href?: string, hrefLabel?: string): Item =>
  ({ id, cat: 'aufgaben', lv, name, q: () => 1, note, href, hrefLabel, fixed: 1 });

export const ITEMS: Item[] = [
  // ───────── Acqua
  { id: 'w-fl', cat: 'wasser', lv: 1, name: 'Acqua minerale 1,5 L (confezione da 6)', u: ['bottiglia', 'bottiglie'], q: (x) => (x.P * 2 * x.D) / 1.5, l: 1.5, kg: 1.5, query: 'acqua minerale 1,5 litri confezione 6', note: 'Bere (1,5 L) e cucinare (0,5 L) a persona al giorno. Da Conad, Eurospin, Esselunga o Lidl la confezione da 6 è la più comune.' },
  { id: 'w-tier', cat: 'wasser', lv: 1, name: 'Acqua extra per gli animali', u: ['bottiglia', 'bottiglie'], q: (x) => (x.H * 1 + x.C * 0.25) * x.D / 1.5, l: 1.5, kg: 1.5, show: (x) => x.H + x.C > 0, query: 'acqua minerale 1,5 litri confezione 6', note: 'Orientativo: cane circa 1 L, gatto circa 0,25 L al giorno. Regola in base alla taglia e al veterinario.' },
  { id: 'w-brauch', cat: 'wasser', lv: 2, name: 'Acqua per usi (mani, piatti, WC): tanica da 20 L con rubinetto', u: ['tanica', 'taniche'], q: (x) => (x.P * 1 * x.D) / 20, l: 20, kg: 20, query: 'tanica acqua 20 litri alimentare con rubinetto', note: '1 litro extra a persona al giorno. Se sei in affitto: riempi la vasca se annunciano un\'interruzione.' },
  { id: 'w-filter', cat: 'wasser', lv: 2, name: 'Filtro d\'acqua (fibra cava, 0,1 µm)', u: ['filtro', 'filtri'], q: (x) => Math.max(1, x.P / 2), query: 'filtro acqua outdoor Sawyer Katadyn', asin: 'B000FAGUKO', note: 'Elimina batteri e parassiti. Per i virus: fai bollire o usa diossido di cloro.' },
  { id: 'w-tabs', cat: 'wasser', lv: 2, name: 'Pastiglie potabilizzanti (diossido di cloro)', u: ['confezione', 'confezioni'], q: () => 1, query: 'pastiglie potabilizzanti acqua Micropur', note: 'Riserva per acqua dubbia. Segui le istruzioni della confezione.' },
  { id: 'w-datrex', cat: 'wasser', lv: 3, name: 'Acqua di emergenza in busta, 125 ml (lunga durata)', u: ['busta', 'buste'], q: (x) => x.P * 6, l: 0.125, kg: 0.13, query: 'acqua emergenza 125 ml 5 anni Datrex', note: 'Per lo zaino e l\'auto. Non sostituisce la scorta principale.' },
  { id: 'w-fass', cat: 'wasser', lv: 3, name: 'Riserva: tanica pieghevole da 10 L', u: ['tanica', 'taniche'], q: (x) => Math.max(2, x.P / 2), l: 10, kg: 10, query: 'tanica pieghevole acqua 10 litri alimentare', note: 'Da riempire se avvisano di un\'interruzione idrica (alluvione, guasto, ordinanza).' },
  // ───────── Alimenti (dispensa italiana, ~2.200 kcal/adulto/giorno)
  food('f-nudeln', 'Pasta (spaghetti, penne, 500 g)', 1.2, 0.5, ['pacco', 'pacchi'], 'spaghetti penne 500g'),
  food('f-reis', 'Riso, 1 kg (ribo o originario)', 0.8, 1.0, ['pacco', 'pacchi'], 'riso 1 kg'),
  food('f-haferfl', 'Fiocchi d\'avena, 500 g', 0.5, 0.5, ['pacco', 'pacchi'], 'fiocchi d\'avena 500g'),
  food('f-knaecke', 'Fette biscottate o cracker, 300 g', 0.5, 0.3, ['pacco', 'pacchi'], 'fette biscottate integrali 300g', 'Va bene anche il pane in cassetta a lunga conservazione.'),
  food('f-zwieback', 'Cracker o grissini, 800 g', 0.5, 0.8, ['pacco', 'pacchi'], 'cracker grissini 800g'),
  food('f-gemuese', 'Verdure in scatola (piselli, fagiolini, mais), 400 g', 2.0, 0.4, ['scatola', 'scatole'], 'verdure in scatola piselli fagiolini 400g'),
  food('f-huelsen', 'Legumi in scatola (ceci, lenticchie, fagioli), 400 g', 1.0, 0.4, ['scatola', 'scatole'], 'ceci lenticchie fagioli scatola 400g'),
  food('f-tomaten', 'Pelati o passata di pomodoro, 400 g', 1.0, 0.4, ['confezione', 'confezioni'], 'passata di pomodoro pelati 400g'),
  food('f-obst', 'Frutta sciroppata (pesche, ananas, pere), 400 g', 1.2, 0.4, ['scatola', 'scatole'], 'frutta sciroppata pesche 400g'),
  food('f-trocken', 'Frutta secca (uvetta, datteri, albicocche), 500 g', 0.5, 0.5, ['pacco', 'pacchi'], 'frutta secca mista 500g'),
  food('f-nuesse', 'Frutta a guscio non salata, 500 g', 0.4, 0.5, ['pacco', 'pacchi'], 'frutta secca mista non salata 500g'),
  food('f-apfelmus', 'Composta di mele o frutta in vasetto, 700 g', 0.4, 0.7, ['vasetto', 'vasetti'], 'composta di mele vasetto 700g'),
  food('f-hmilch', 'Latte UHT, 1 litro', 1.5, 1.0, ['brik', 'brik'], 'latte UHT 1L parzialmente scremato', 'Va bene anche una bevanda di avena o soia UHT.'),
  food('f-kaese', 'Formaggio a lunga conservazione o parmigiano, 250 g', 0.5, 0.25, ['pezzo', 'pezzi'], 'parmigiano o formaggio lunga conservazione 250g'),
  food('f-milchpulver', 'Latte in polvere o latte condensato', 0.5, 0.5, ['barattolo', 'barattoli'], 'latte in polvere 500g'),
  food('f-fisch', 'Pesce in scatola (tonno, sgombro, sardine), 80–150 g', 0.5, 0.12, ['scatola', 'scatole'], 'tonno in scatola pack sgombro sardine'),
  food('f-fleisch', 'Carne in scatola o ragù in vetro', 0.4, 0.4, ['confezione', 'confezioni'], 'carne in scatola ragu in vetro'),
  food('f-wurst', 'Salumi conservabili (salame, bresaola confezionata)', 0.3, 0.25, ['pezzo', 'pezzi'], 'salame stagionato bresaola confezione'),
  food('f-oel', 'Olio extravergine di oliva, 1 litro', 0.2, 1.0, ['bottiglia', 'bottiglie'], 'olio extravergine oliva 1L'),
  food('f-erdnuss', 'Crema di arachidi o tahina, 340 g', 0.13, 0.34, ['vasetto', 'vasetti'], 'crema di arachidi 340g'),
  { id: 'f-salz', cat: 'essen', lv: 1, name: 'Sale, zucchero e spezie (base)', u: ['set', 'set'], q: () => 1, query: 'sale zucchero pepe origano', note: 'La marca del supermercato (Conad, Eurospin, Lidl) è più che sufficiente.' },
  { id: 'f-honig', cat: 'essen', lv: 1, name: 'Miele o marmellata in vasetto', u: ['vasetto', 'vasetti'], q: (x) => Math.max(1, x.F * x.D / 20), query: 'miele vasetto 500g', kg: 0.5 },
  { id: 'f-bruehe', cat: 'essen', lv: 1, name: 'Dado o brodo granulare', u: ['scatola', 'scatole'], q: (x) => Math.max(1, x.F * x.D / 30), query: 'dado brodo vegetale granulare' },
  { id: 'f-kaffee', cat: 'essen', lv: 1, name: 'Caffè, tè e orzo (abitudine e morale)', u: ['pacco', 'pacchi'], q: (x) => Math.max(1, x.A * x.D / 15), query: 'caffe solubile te orzo pack' },
  { id: 'f-schoko', cat: 'essen', lv: 1, name: 'Cioccolato, merendine e barrette', u: ['pacco', 'pacchi'], q: (x) => x.P * x.D / 6, query: 'barrette cereali cioccolato pack merendine', note: 'Energia veloce e conforto, soprattutto se ci sono bambini.' },
  { id: 'f-fertig', cat: 'essen', lv: 2, name: 'Piatti pronti in scatola (minestrone, ravioli, lenticchie), 400–800 g', u: ['scatola', 'scatole'], q: (x) => x.F * x.D / 6, kg: 0.6, query: 'minestrone ravioli lenticchie scatola 800g', note: 'Si possono mangiare freddi o caldi. Risparmiano gas e tempo.' },
  { id: 'f-vitamin', cat: 'essen', lv: 2, name: 'Multivitaminici effervescenti', u: ['tubo', 'tubi'], q: (x) => Math.max(1, x.P / 2), query: 'multivitaminico effervescente magnesio', note: 'Integra una dieta monotona; non sostituisce il cibo.' },
  { id: 'f-notration', cat: 'essen', lv: 2, name: 'Razione di emergenza 3.600 kcal (per lo zaino)', u: ['confezione', 'confezioni'], q: (x) => x.A + x.K, query: 'razione di emergenza 3600 kcal NRG-5 Datrex', note: 'Leggera, lunga durata, senza preparazione. Un giorno a persona.' },
  { id: 'f-gefroren', cat: 'essen', lv: 3, name: 'Pasti liofilizzati (outdoor / lunga durata)', u: ['busta', 'buste'], q: (x) => x.F * x.D / 3, query: 'cibo liofilizzato outdoor trekking', note: 'Spesso durano molti anni; basta l\'acqua calda.' },
  { id: 'f-langzeit', cat: 'essen', lv: 3, name: 'Secchielli di riso, lenticchie e avena (lunga durata)', u: ['secchio', 'secchi'], q: (x) => Math.max(1, x.F * x.D / 14), query: 'secchio ermetico alimenti 10 litri con coperchio', note: 'Contenitori per alimenti e, se puoi, assorbitori di ossigeno.' },
  { id: 'f-vakuum', cat: 'essen', lv: 3, name: 'Macchina sottovuoto, buste e assorbitori di ossigeno', u: ['set', 'set'], q: () => 1, query: 'macchina sottovuoto buste assorbitore ossigeno alimenti' },

  // ───────── Neonato
  { id: 'b-milch', cat: 'baby', lv: 1, name: 'Latte per lattanti (tipo 1), 800 g', u: ['barattolo', 'barattoli'], q: (x) => (x.B * x.D * 0.1) / 0.8, show: (x) => x.B > 0, kg: 0.8, query: 'latte per lattanti 1 800g', note: 'Orientativo: circa 100 g di polvere a neonato al giorno. È quello che usi già.' },
  { id: 'b-brei', cat: 'baby', lv: 1, name: 'Omogeneizzati o pappa (se già mangia solidi)', u: ['pz', 'pz'], q: (x) => x.B * x.D / 2, show: (x) => x.B > 0, query: 'omogeneizzati frutta verdura', note: 'Solo se tuo figlio o tua figlia ha già iniziato lo svezzamento.' },
  { id: 'b-wind', cat: 'baby', lv: 1, name: 'Pannolini', u: ['pz', 'pz'], q: (x) => x.B * x.D * 6, show: (x) => x.B > 0, query: 'pannolini taglia pack', note: 'Circa 6 al giorno. Scegli la taglia con un po\' di margine.' },
  { id: 'b-tuecher', cat: 'baby', lv: 1, name: 'Salviettine umidificate, confezione da 64', u: ['confezione', 'confezioni'], q: (x) => x.B * x.D * 4 / 64, show: (x) => x.B > 0, query: 'salviettine neonato 64 pezzi' },
  { id: 'b-flasche', cat: 'baby', lv: 1, name: 'Biberon, tettarelle e sterilizzazione', u: ['set', 'set'], q: (x) => Math.max(1, x.B), show: (x) => x.B > 0, query: 'biberon sterilizzante liquido Milton', note: 'Senza corrente: fai bollire o usa un liquido sterilizzante.' },
  { id: 'b-creme', cat: 'baby', lv: 1, name: 'Crema per le irritazioni', u: ['tubetto', 'tubetti'], q: (x) => Math.max(1, x.B), show: (x) => x.B > 0, query: 'crema irritazioni neonato' },
  { id: 'b-thermo', cat: 'baby', lv: 2, name: 'Termos per acqua calda (preparare il biberon)', u: ['pz', 'pz'], q: () => 1, show: (x) => x.B > 0, query: 'termos 1 L acciaio inox', note: 'Fai bollire l\'acqua prima e tienila nel termos.' },
  // ───────── Igiene
  { id: 'h-klo', cat: 'hygiene', lv: 1, name: 'Carta igienica', u: ['rotolo', 'rotoli'], q: (x) => x.P * x.D * 0.3, query: 'carta igienica 12 rotoli' },
  { id: 'h-tuecher', cat: 'hygiene', lv: 1, name: 'Salviettine umide (mani e corpo), confezione da 80', u: ['confezione', 'confezioni'], q: (x) => x.P * x.D / 8, query: 'salviettine umidificate 80 pezzi adulti', note: 'Per l\'igiene senza acqua corrente.' },
  { id: 'h-seife', cat: 'hygiene', lv: 1, name: 'Sapone (solido o ricarica)', u: ['pz', 'pz'], q: (x) => Math.max(1, x.P / 2), query: 'sapone per le mani ricarica' },
  { id: 'h-desinf', cat: 'hygiene', lv: 1, name: 'Gel igienizzante per le mani, 500 ml', u: ['flacone', 'flaconi'], q: (x) => Math.max(1, x.P / 4), query: 'gel igienizzante mani 500ml' },
  { id: 'h-zahn', cat: 'hygiene', lv: 1, name: 'Dentifricio e spazzolini (scorta)', u: ['set', 'set'], q: (x) => Math.max(1, x.P / 2), query: 'dentifricio spazzolino viaggio set' },
  { id: 'h-damen', cat: 'hygiene', lv: 1, name: 'Prodotti per l\'igiene mestruale', u: ['confezione', 'confezioni'], q: (x) => Math.max(1, x.A * x.D / 12), query: 'assorbenti tamponi pack', note: 'Regola la quantità su chi vive in casa.' },
  { id: 'h-muell', cat: 'hygiene', lv: 1, name: 'Sacchi spazzatura 30–50 L (resistenti)', u: ['rotolo', 'rotoli'], q: (x) => Math.max(1, x.P * x.D / 40), query: 'sacchi spazzatura 50 litri resistenti' },
  { id: 'h-notklo', cat: 'hygiene', lv: 1, name: 'Sacchi WC di emergenza con gel', u: ['sacco', 'sacchi'], q: (x) => x.P * x.D * 2, query: 'sacchi WC emergenza gel camping', note: 'Circa 2 a persona al giorno; vanno su qualsiasi tazza o su un secchio.' },
  { id: 'h-eimer', cat: 'hygiene', lv: 2, name: 'Secchio con coperchio o WC da campeggio', u: ['pz', 'pz'], q: () => 1, query: 'WC campeggio secchio con coperchio' },
  { id: 'h-handsch', cat: 'hygiene', lv: 2, name: 'Guanti in nitrile monouso, 100 pz', u: ['scatola', 'scatole'], q: () => 1, query: 'guanti nitrile 100 pezzi' },
  { id: 'h-reiniger', cat: 'hygiene', lv: 2, name: 'Disinfettante per superfici e detersivo per piatti', u: ['set', 'set'], q: () => 1, query: 'disinfettante superfici detersivo piatti' },
  { id: 'h-waschmittel', cat: 'hygiene', lv: 3, name: 'Detersivo da viaggio e filo stendibiancheria', u: ['set', 'set'], q: () => 1, query: 'detersivo viaggio filo stendibiancheria camping' },
  { id: 'h-schuessel', cat: 'hygiene', lv: 3, name: 'Bacinella pieghevole per lavare', u: ['pz', 'pz'], q: () => 1, query: 'bacinella pieghevole camping' },
  // ───────── Pronto soccorso
  { id: 'g-kasten', cat: 'gesundheit', lv: 1, name: 'Kit di pronto soccorso per la casa', u: ['pz', 'pz'], q: () => 1, query: 'kit pronto soccorso casa completo', note: 'Controlla le scadenze una volta all\'anno. Per la casa non esiste un unico standard; scegline uno completo. Il DM 388/2003 vale soprattutto per i luoghi di lavoro.' },
  { id: 'g-thermo', cat: 'gesundheit', lv: 1, name: 'Termometro digitale', u: ['pz', 'pz'], q: () => 1, query: 'termometro digitale febbre' },
  { id: 'g-schmerz', cat: 'gesundheit', lv: 1, name: 'Antidolorifico e antipiretico (paracetamolo / ibuprofene)', u: ['confezione', 'confezioni'], q: () => 1, note: 'In farmacia, con il dosaggio del foglietto. Per i bambini, formulazioni pediatriche.', query: undefined },
  { id: 'g-elektro', cat: 'gesundheit', lv: 1, name: 'Sali per la reidratazione orale', u: ['confezione', 'confezioni'], q: (x) => Math.max(1, x.P / 2), query: 'sali reidratazione orale farmacia' },
  { id: 'g-wunde', cat: 'gesundheit', lv: 1, name: 'Antisettico e assortimento di cerotti', u: ['set', 'set'], q: () => 1, query: 'disinfettante ferite cerotti assortiti' },
  { id: 'g-decke', cat: 'gesundheit', lv: 1, name: 'Coperta isotermica (oro/argento)', u: ['pz', 'pz'], q: (x) => x.P, query: 'coperta isotermica sopravvivenza pack' },
  { id: 'g-medis', cat: 'gesundheit', lv: 1, name: 'Farmaci abituali personali (scorta di 14 giorni)', u: ['scorta', 'scorta'], q: () => 1, note: 'Parlane con il medico o la farmacia. Non si comprano su Amazon.', query: undefined },
  { id: 'g-ffp2', cat: 'gesundheit', lv: 2, name: 'Mascherine FFP2, confezione da 10', u: ['confezione', 'confezioni'], q: (x) => Math.max(1, x.P / 2), query: 'mascherine FFP2 10 pezzi CE' },
  { id: 'g-auto', cat: 'gesundheit', lv: 2, name: 'Kit di pronto soccorso per l\'auto', u: ['pz', 'pz'], q: () => 1, query: 'kit pronto soccorso auto' },
  { id: 'g-zecke', cat: 'gesundheit', lv: 2, name: 'Pinzetta per zecche, repellente e crema solare SPF 50', u: ['set', 'set'], q: () => 1, query: 'pinzetta zecche repellente crema solare SPF 50', note: 'In Italia il caldo e le zecche contano tanto quanto il freddo.' },
  { id: 'g-aug', cat: 'gesundheit', lv: 2, name: 'Lavaggio oculare e gel per ustioni', u: ['set', 'set'], q: () => 1, query: 'lavaggio oculare gel ustioni' },
  { id: 'g-kurs', cat: 'gesundheit', lv: 2, name: 'Manuale di primo soccorso cartaceo', u: ['pz', 'pz'], q: () => 1, query: 'manuale primo soccorso Croce Rossa', note: 'La carta funziona senza batteria.' },
  { id: 'g-tourni', cat: 'gesundheit', lv: 3, name: 'Bendaggio compressivo / laccio emostatico', u: ['set', 'set'], q: (x) => Math.max(1, x.A / 2), query: 'benda israeliana laccio emostatico primo soccorso', note: 'Usalo solo se hai ricevuto una formazione specifica.' },
  { id: 'g-jod', cat: 'gesundheit', lv: 3, name: 'Ioduro di potassio (solo su indicazione della Protezione Civile)', u: ['confezione', 'confezioni'], q: () => 1, note: 'Farmacia. Prendilo soltanto se le autorità lo indicano dopo un incidente nucleare.', query: undefined },
  { id: 'g-nahtstr', cat: 'gesundheit', lv: 3, name: 'Strip per suture, forbici e materiale di medicazione (scorta)', u: ['set', 'set'], q: () => 1, query: 'strip suture forbici medicazione set' },

  // ───────── Luce
  { id: 'l-stirn', cat: 'licht', lv: 1, name: 'Lampada frontale (LED)', u: ['pz', 'pz'], q: (x) => x.A + x.K, query: 'lampada frontale LED Petzl Black Diamond Ledlenser', asin: 'B09X9H3XVV', note: 'Mani libere per cucinare, salire le scale e medicarsi.' },
  { id: 'l-laterne', cat: 'licht', lv: 1, name: 'Lanterna LED da campeggio (luce ambiente)', u: ['pz', 'pz'], q: (x) => Math.max(1, x.P / 3), query: 'lanterna campeggio LED a pile' },
  { id: 'l-aa', cat: 'licht', lv: 1, name: 'Pile AA, confezione da 24', u: ['confezione', 'confezioni'], q: (x) => x.P * x.D / 16, query: 'pile AA 24 pezzi alcaline' },
  { id: 'l-aaa', cat: 'licht', lv: 1, name: 'Pile AAA, confezione da 24', u: ['confezione', 'confezioni'], q: () => 1, query: 'pile AAA 24 pezzi alcaline' },
  { id: 'l-streich', cat: 'licht', lv: 1, name: 'Fiammiferi antivento o accendino ricaricabile', u: ['confezione', 'confezioni'], q: () => 1, query: 'fiammiferi antivento accendino ricaricabile', note: 'Le candele solo su un supporto stabile. La frontale è più sicura.' },
  { id: 'l-akku', cat: 'licht', lv: 2, name: 'Pile ricaricabili AA (8 pezzi) con caricabatterie', u: ['set', 'set'], q: (x) => Math.max(1, x.P / 4), query: 'pile ricaricabili AA 8 pezzi caricabatterie Eneloop' },
  { id: 'l-kurbel', cat: 'licht', lv: 2, name: 'Lanterna LED a dinamo o solare', u: ['pz', 'pz'], q: (x) => Math.max(1, x.P / 4), query: 'lanterna LED solare dinamo power bank' },
  { id: 'l-knick', cat: 'licht', lv: 2, name: 'Bastoncini luminosi, confezione da 12', u: ['confezione', 'confezioni'], q: () => 1, query: 'bastoncini luminosi 12 pezzi', note: 'Utili con i bambini e per segnare un percorso.' },
  { id: 'l-reserve', cat: 'licht', lv: 3, name: 'Frontali di riserva (seconda fonte di luce)', u: ['pz', 'pz'], q: (x) => x.A + x.K, query: 'lampada frontale LED ricaricabile' },
  { id: 'l-solar', cat: 'licht', lv: 3, name: 'Catena o lampade solari (balcone / terrazzo)', u: ['pz', 'pz'], q: () => 2, query: 'lampada solare LED balcone con batteria' },
  // ───────── Energia
  { id: 's-pb', cat: 'strom', lv: 1, name: 'Power bank 20.000 mAh (USB-C PD)', u: ['pz', 'pz'], q: (x) => Math.max(1, (x.A + x.K) / 2), query: 'power bank 20000mAh USB-C PD Anker', note: 'Ricaricala ogni mese. Controlla di avere il cavo del telefono.' },
  { id: 's-kabel', cat: 'strom', lv: 1, name: 'Set di cavi (USB-C, Lightning, Micro-USB)', u: ['set', 'set'], q: () => 1, query: 'set cavi USB-C Lightning Micro-USB' },
  { id: 's-auto', cat: 'strom', lv: 2, name: 'Caricabatterie 12 V per l\'auto (USB-C)', u: ['pz', 'pz'], q: () => 1, query: 'caricabatterie auto USB-C PD 12V' },
  { id: 's-ps', cat: 'strom', lv: 2, name: 'Power station (~300 Wh, LiFePO4)', u: ['pz', 'pz'], q: () => 1, query: 'power station 300Wh LiFePO4 EcoFlow Jackery Bluetti', asin: 'B0BFQC1CNQ', note: 'Per il router, un portatile e la luce. Un impianto di balcone la carica solo se ha un ingresso solare dedicato.' },
  { id: 's-usv', cat: 'strom', lv: 2, name: 'Mini UPS per il router (12 V)', u: ['pz', 'pz'], q: () => 1, query: 'mini UPS router 12V', note: 'Mantiene il router alcune ore. La rete in sé può cadere.' },
  { id: 's-ps2', cat: 'strom', lv: 3, name: 'Power station grande (~1 kWh) per frigorifero o un dispositivo medico', u: ['pz', 'pz'], q: () => 1, query: 'power station 1000Wh LiFePO4 Anker EcoFlow', asin: 'B0BFQD5RMJ', note: 'Indipendente dalla rete solo con un pannello solare. La River 2 Pro è un riferimento già verificato su questo sito; cerca anche modelli da circa 1 kWh.' },
  { id: 's-solar', cat: 'strom', lv: 3, name: 'Pannello solare pieghevole (100–200 W)', u: ['pz', 'pz'], q: () => 1, query: 'pannello solare pieghevole 200W power station', note: 'Controlla il connettore (MC4 / XT60 / DC).' },
  { id: 's-gen', cat: 'strom', lv: 3, name: 'Generatore inverter (solo all\'aperto, lontano dalle finestre)', u: ['pz', 'pz'], q: () => 1, query: 'generatore inverter 2 kW silenzioso', note: 'Rischio di monossido di carbonio: mai in casa, cantina o garage. Non collegarlo all\'impianto di casa senza un elettricista e un commutatore.' },
  { id: 's-kanister', cat: 'strom', lv: 3, name: 'Tanica di benzina omologata (5 L) per generatore e auto', u: ['tanica', 'taniche'], q: () => 1, query: 'tanica benzina 5 litri omologata UN', note: 'Non tenerla in appartamento. Garage o ripostiglio esterno, e poca quantità.' },
  // ───────── Radio
  { id: 'i-radio', cat: 'info', lv: 1, name: 'Radio a pile o a manovella (FM)', u: ['pz', 'pz'], q: () => 1, query: 'radio emergenza manovella FM pile', note: 'In Italia serve soprattutto la FM (Rai, Radio 24, emittenti locali). IT-Alert arriva solo sul telefono, e il telefono si scarica.' },
  { id: 'i-kontakt', cat: 'info', lv: 1, name: 'Contatti di emergenza su carta (scheda)', u: ['pz', 'pz'], q: (x) => x.A + x.K, fixed: 0, href: '/download/', hrefLabel: 'Vedi i download in PDF', note: 'Il telefono può spegnersi o perdersi.' },
  { id: 'i-karte', cat: 'info', lv: 2, name: 'Carta stradale della tua regione o pianta della città', u: ['pz', 'pz'], q: () => 1, query: 'carta stradale Italia regione' },
  { id: 'i-pmr', cat: 'info', lv: 2, name: 'Walkie-talkie PMR446 (senza licenza), coppia', u: ['coppia', 'coppie'], q: () => 1, query: 'walkie talkie PMR446 senza licenza coppia', note: 'Portata di qualche centinaio di metri in città; di più in aperto.' },
  { id: 'i-welt', cat: 'info', lv: 3, name: 'Ricevitore da onde corte (SSB)', u: ['pz', 'pz'], q: () => 1, query: 'ricevitore onde corte SSB Tecsun' },
  { id: 'i-antenne', cat: 'info', lv: 3, name: 'Radio di riserva (secondo apparecchio con alimentazione propria)', u: ['pz', 'pz'], q: () => 1, query: 'radio tascabile FM a pile' },
  // ───────── Cucina
  { id: 'k-gas', cat: 'kochen', lv: 1, name: 'Fornello a gas con cartuccia a vite (EN 417)', u: ['pz', 'pz'], q: () => 1, query: 'fornello campeggio cartuccia vite EN 417', note: 'Solo all\'aperto o ben ventilato, mai in una stanza chiusa.' },
  { id: 'k-kartusche', cat: 'kochen', lv: 1, name: 'Cartuccia di gas 230 g (EN 417)', u: ['cartuccia', 'cartucce'], q: (x) => (x.P * x.D * 0.04) / 0.23, kg: 0.37, query: 'cartuccia gas 230g EN 417 valvola a vite', note: 'Circa 40 g di gas a persona al giorno.' },
  { id: 'k-dose', cat: 'kochen', lv: 1, name: 'Apriscatole manuale', u: ['pz', 'pz'], q: () => 1, query: 'apriscatole manuale', note: 'Essenziale se manca la corrente.' },
  { id: 'k-thermo', cat: 'kochen', lv: 1, name: 'Thermos da 1 litro', u: ['pz', 'pz'], q: (x) => Math.max(1, x.P / 3), query: 'thermos 1 litro acciaio inox', note: 'Conserva l\'acqua calda di una sola cottura per ore.' },
  { id: 'k-geschirr', cat: 'kochen', lv: 1, name: 'Stoviglie e posate monouso (scorta)', u: ['set', 'set'], q: (x) => Math.max(1, x.P * x.D / 20), query: 'stoviglie posate monouso compostabili', note: 'Risparmia l\'acqua per i piatti.' },
  { id: 'k-topf', cat: 'kochen', lv: 2, name: 'Set di pentole da campeggio con coperchio', u: ['set', 'set'], q: () => 1, query: 'pentole campeggio acciaio coperchio' },
  { id: 'k-spiritus', cat: 'kochen', lv: 2, name: 'Fornello ad alcol (tipo Trangia) e alcol denaturato', u: ['set', 'set'], q: () => 1, query: 'fornello alcol Trangia alcol denaturato', note: 'Seconda modalità di cottura, con un altro combustibile.' },
  { id: 'k-alu', cat: 'kochen', lv: 2, name: 'Alluminio e carta da cucina', u: ['set', 'set'], q: () => 1, query: 'carta alluminio rotolo carta cucina' },
  { id: 'k-esbit', cat: 'kochen', lv: 3, name: 'Pastiglie di combustibile solido (per lo zaino)', u: ['confezione', 'confezioni'], q: () => 1, query: 'pastiglie combustibile solido Esbit 20' },
  { id: 'k-holz', cat: 'kochen', lv: 3, name: 'Fornello a legna / gassificatore (solo all\'aperto)', u: ['pz', 'pz'], q: () => 1, query: 'fornello legna gassificatore outdoor' },

  // ───────── Casa
  { id: 'wo-decke', cat: 'wohnen', lv: 1, name: 'Coperte di lana o sacchi a pelo', u: ['pz', 'pz'], q: (x) => x.P, query: 'coperta lana sacco a pelo comfort 0 gradi' },
  { id: 'wo-thermo', cat: 'wohnen', lv: 2, name: 'Borse dell\'acqua calda', u: ['pz', 'pz'], q: (x) => x.P, query: 'borsa acqua calda 2 litri' },
  { id: 'wo-hand', cat: 'wohnen', lv: 2, name: 'Scaldamani e intimo termico', u: ['set', 'set'], q: (x) => x.A, query: 'scaldamani intimo termico' },
  { id: 'wo-ventil', cat: 'wohnen', lv: 2, name: 'Ventilatore a batteria (ondata di calore)', u: ['pz', 'pz'], q: () => 1, query: 'ventilatore batteria USB silenzioso', note: 'In Italia il caldo è un rischio serio. Dagli priorità in estate.' },
  { id: 'wo-fenster', cat: 'wohnen', lv: 2, name: 'Pellicola isolante o tenda termica per le finestre', u: ['set', 'set'], q: () => 1, query: 'pellicola isolante finestre tenda termica', note: 'Aiuta a non disperdere il fresco o il caldo di una stanza.' },
  { id: 'wo-schlaf', cat: 'wohnen', lv: 2, name: 'Materassini (isolare dal pavimento)', u: ['pz', 'pz'], q: (x) => Math.max(1, x.A + x.K), query: 'materassino autogonfiabile camping' },
  { id: 'wo-zelt', cat: 'wohnen', lv: 3, name: 'Tenda come stanza di emergenza (più caldo in meno spazio)', u: ['pz', 'pz'], q: () => 1, query: 'tenda campeggio 3 persone' },
  // ───────── Sicurezza
  { id: 'si-co', cat: 'sicherheit', lv: 1, name: 'Rilevatore di monossido di carbonio (EN 50291)', u: ['pz', 'pz'], q: () => 1, query: 'rilevatore monossido di carbonio EN 50291', note: 'Molto consigliato se hai una caldaia a gas, una stufa o un camino. Nelle case private non è sempre obbligatorio, ma è una buona idea.' },
  { id: 'si-rauch', cat: 'sicherheit', lv: 1, name: 'Rilevatore di fumo (pila da 10 anni)', u: ['pz', 'pz'], q: () => 1, query: 'rilevatore di fumo pila 10 anni', note: 'In Italia non è obbligatorio in tutte le abitazioni private (lo è in alcuni contesti o edifici nuovi). Resta comunque uno degli acquisti più utili della casa.' },
  { id: 'si-feuer', cat: 'sicherheit', lv: 1, name: 'Estintore o spray estinguente (schiuma / ABC)', u: ['pz', 'pz'], q: () => 1, query: 'estintore 2 kg ABC spray estinguente casa' },
  { id: 'si-loesch', cat: 'sicherheit', lv: 1, name: 'Coperta antifiamma', u: ['pz', 'pz'], q: () => 1, query: 'coperta antifiamma cucina EN 1869' },
  { id: 'si-multi', cat: 'sicherheit', lv: 1, name: 'Coltello o multiutensile', u: ['pz', 'pz'], q: () => 1, query: 'coltellino multiutensile Victorinox' },
  { id: 'si-handsch', cat: 'sicherheit', lv: 2, name: 'Guanti da lavoro', u: ['paio', 'paia'], q: (x) => x.A, query: 'guanti da lavoro antitaglio' },
  { id: 'si-pfeife', cat: 'sicherheit', lv: 2, name: 'Fischietto di emergenza', u: ['pz', 'pz'], q: (x) => x.A + x.K, query: 'fischietto emergenza sopravvivenza' },
  { id: 'si-tape', cat: 'sicherheit', lv: 2, name: 'Nastro telato e fascette', u: ['set', 'set'], q: () => 1, query: 'nastro americano fascette pack' },
  { id: 'si-schutz', cat: 'sicherheit', lv: 3, name: 'Occhiali di protezione e mascherina FFP3', u: ['set', 'set'], q: (x) => x.A, query: 'occhiali protezione lavoro mascherina FFP3' },
  { id: 'si-cord', cat: 'sicherheit', lv: 3, name: 'Paracord e telo', u: ['set', 'set'], q: () => 1, query: 'corda paracord telo impermeabile' },
  // ───────── Documenti
  { id: 'd-mappe', cat: 'dokumente', lv: 1, name: 'Cartellina o buste stagne per i documenti', u: ['pz', 'pz'], q: () => 1, query: 'cartellina stagna documenti impermeabile', note: 'Copie di carta d\'identità, passaporto, tessera sanitaria, polizze e libretto delle vaccinazioni.' },
  { id: 'd-bar', cat: 'dokumente', lv: 1, name: 'Contanti in tagli piccoli (orientativo)', u: ['€', '€'], q: (x) => x.P * 50, eur: true, fixed: 0, note: 'Se POS e bancomat non funzionano. Orientativo: 50 € a persona nel livello base. Tienili in casa in un posto sicuro. È una stima, non una cifra ufficiale.' },
  { id: 'd-tresor', cat: 'dokumente', lv: 2, name: 'Cassetta ignifuga per documenti', u: ['pz', 'pz'], q: () => 1, query: 'cassetta ignifuga documenti stagna', note: 'Controlla il livello di protezione da fuoco e acqua dichiarato dal produttore.' },
  { id: 'd-usb', cat: 'dokumente', lv: 2, name: 'Chiavetta o SSD per copie cifrate', u: ['pz', 'pz'], q: () => 1, query: 'chiavetta USB 128GB cifrata SSD', note: 'Scansioni, elenco password, foto. Cifratura (VeraCrypt o quella di sistema).' },
  { id: 'd-bar2', cat: 'dokumente', lv: 2, name: 'Contanti in tagli piccoli (esteso)', u: ['€', '€'], q: (x) => x.P * 150, eur: true, fixed: 0, note: 'Orientativo per il livello avanzato: 150 € a persona. Sostituisce la cifra del livello base. È una stima nostra.' },
  { id: 'd-tresor2', cat: 'dokumente', lv: 3, name: 'Cassaforte (oltre 20 kg, ancorata)', u: ['pz', 'pz'], q: () => 1, query: 'cassaforte da mobile ancoraggio', note: 'In affitto, chiedi al proprietario prima di ancorarla.' },
  { id: 'd-bar3', cat: 'dokumente', lv: 3, name: 'Contanti in tagli piccoli (Prepper)', u: ['€', '€'], q: (x) => x.P * 300, eur: true, fixed: 0, note: 'Orientativo: 300 € a persona. Sostituisce le cifre inferiori. È una stima, non una raccomandazione ufficiale.' },
  // ───────── Zaino
  { id: 'r-ruck', cat: 'rucksack', lv: 2, name: 'Zaino di evacuazione 30–40 L (adulti)', u: ['pz', 'pz'], q: (x) => x.A, query: 'zaino trekking 35L', note: 'Pronto accanto alla porta. Dettagli nella guida dello zaino 72 ore.', href: '/preparati/zaino-72h/', hrefLabel: 'Guida allo zaino 72 ore' },
  { id: 'r-kind', cat: 'rucksack', lv: 2, name: 'Zainetto per bambini 15–20 L', u: ['pz', 'pz'], q: (x) => x.K, show: (x) => x.K > 0, query: 'zaino bambini 18L' },
  { id: 'r-flasche', cat: 'rucksack', lv: 2, name: 'Borraccia da 1 L (senza BPA)', u: ['pz', 'pz'], q: (x) => x.A + x.K, query: 'borraccia 1 litro acciaio senza BPA' },
  { id: 'r-poncho', cat: 'rucksack', lv: 2, name: 'Poncho o giacca impermeabile', u: ['pz', 'pz'], q: (x) => x.A + x.K, query: 'poncho pioggia impermeabile' },
  { id: 'r-kompass', cat: 'rucksack', lv: 2, name: 'Bussola, taccuino e penna', u: ['set', 'set'], q: () => 1, query: 'bussola tascabile taccuino impermeabile' },
  { id: 'r-schuhe', cat: 'rucksack', lv: 2, name: 'Scarpe comode e un cambio di vestiti (nello zaino)', u: ['set', 'set'], q: (x) => x.A + x.K, fixed: 0, note: 'Cambio, calze, cappello, intimo per 3 giorni. In casa, tieni un paio di scarpe e una torcia accanto al letto: è il consiglio classico della Protezione Civile in caso di terremoto.' },
  { id: 'r-filterrs', cat: 'rucksack', lv: 3, name: 'Secondo zaino di riserva (filtro e razione)', u: ['set', 'set'], q: (x) => x.A, query: 'zaino 40L trekking', note: 'Se uno si rovina o vi separate.' },
  // ───────── Bambini
  { id: 'ki-spiel', cat: 'kinder', lv: 1, name: 'Intrattenimento senza corrente (carte, libri, colori, quaderni)', u: ['set', 'set'], q: (x) => Math.max(1, x.K), show: (x) => x.K > 0, query: 'carte da gioco bambini quaderno da colorare pastelli', note: 'Molte ore senza schermo sono lunghe per un bambino.' },
  { id: 'ki-med', cat: 'kinder', lv: 1, name: 'Antidolorifico e antipiretico pediatrico (secondo l\'età)', u: ['confezione', 'confezioni'], q: () => 1, show: (x) => x.K > 0, note: 'In farmacia; dosaggio secondo il foglietto e il consiglio del pediatra.', query: undefined },
  { id: 'ki-kuschel', cat: 'kinder', lv: 2, name: 'Peluche preferito a portata di mano e frontale per bambini', u: ['set', 'set'], q: (x) => x.K, show: (x) => x.K > 0, query: 'lampada frontale bambini LED', note: 'Il familiare rassicura, anche se bisogna uscire.' },
  // ───────── Animali
  { id: 't-hund', cat: 'tiere', lv: 1, name: 'Crocchette o umido per cane', u: ['kg', 'kg'], q: (x) => x.H * x.D * 0.3, kg: 1, show: (x) => x.H > 0, query: 'crocchette cane 10kg', note: 'Orientativo: 300 g a cane al giorno, secondo la taglia. È una stima; conferma la razione con il veterinario.' },
  { id: 't-katze', cat: 'tiere', lv: 1, name: 'Crocchette e umido per gatto', u: ['kg', 'kg'], q: (x) => x.C * x.D * 0.1, kg: 1, show: (x) => x.C > 0, query: 'crocchette gatto umido scorta', note: 'Orientativo: 100 g a gatto al giorno.' },
  { id: 't-streu', cat: 'tiere', lv: 1, name: 'Lettiera per gatti', u: ['kg', 'kg'], q: (x) => x.C * x.D * 0.15, kg: 1, show: (x) => x.C > 0, query: 'lettiera gatti 10kg' },
  { id: 't-kot', cat: 'tiere', lv: 1, name: 'Sacchetti per deiezioni', u: ['rotolo', 'rotoli'], q: (x) => x.H * x.D * 2 / 15, show: (x) => x.H > 0, query: 'sacchetti deiezioni cane rotoli' },
  { id: 't-box', cat: 'tiere', lv: 1, name: 'Trasportino e guinzaglio / pettorina', u: ['pz', 'pz'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'trasportino cane gatto IATA' },
  { id: 't-napf', cat: 'tiere', lv: 2, name: 'Ciotola pieghevole (acqua e cibo)', u: ['pz', 'pz'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'ciotola pieghevole cane viaggio' },
  { id: 't-apo', cat: 'tiere', lv: 2, name: 'Kit di primo soccorso veterinario', u: ['pz', 'pz'], q: () => 1, show: (x) => x.H + x.C > 0, query: 'kit primo soccorso cane gatto' },
  { id: 't-medis', cat: 'tiere', lv: 2, name: 'Farmaci e libretto dell\'animale (copia)', u: ['scorta', 'scorta'], q: () => 1, show: (x) => x.H + x.C > 0, note: 'Chiedi al veterinario una scorta di 14 giorni.', query: undefined },
  { id: 't-chip', cat: 'tiere', lv: 2, name: 'Medaglietta con telefono e microchip aggiornato (Anagrafe animali)', u: ['pz', 'pz'], q: (x) => x.H + x.C, show: (x) => x.H + x.C > 0, query: 'medaglietta identificativa cane gatto acciaio', note: 'In Italia il microchip è obbligatorio. Controlla che l\'Anagrafe nazionale degli animali d\'affezione abbia il tuo numero aggiornato.' },
  // ───────── Cose da fare
  task('a-nina', 1, 'Attiva IT-Alert e scarica l\'app della Protezione Civile', 'IT-Alert (Cell Broadcast) arriva sui telefoni in Italia se è attivo. Nelle impostazioni, notifiche di emergenza. L\'app della Protezione Civile e le allerte meteo completano il quadro.', '/preparati/comunicazioni/', 'Guida alle comunicazioni'),
  task('a-nr', 1, 'Annota i numeri di emergenza (112, 118, 115, 113)', 'Anche su carta: il telefono può mancare. Il 112 è il numero unico in Italia e in UE.', '/numeri-di-emergenza/', 'Numeri di emergenza'),
  task('a-absperr', 1, 'Trova rubinetti e quadri: acqua, gas e luce', 'Saperli chiudere. Se sei in affitto, chiedi all\'amministratore di condominio.'),
  task('a-doks', 1, 'Copia e scansiona CI, polizze, contratti e libretto delle vaccinazioni', 'Copie nella cartellina stagna; scansioni cifrate.', '/preparati/documenti-e-denaro/', 'Guida a documenti e denaro'),
  task('a-apotheke', 1, 'Controlla il kit di pronto soccorso: scadenze', 'Una volta all\'anno, per esempio al cambio dell\'ora in autunno.'),
  task('a-kuehl', 1, 'Piano per frigorifero e congelatore in caso di blackout', 'Tieni le porte chiuse; mangia prima ciò che si rovina. Vedi il playbook sul blackout.', '/playbook/blackout/', 'Playbook blackout'),
  task('a-letto', 1, 'Tieni scarpe e una torcia accanto al letto', 'Consiglio classico della Protezione Civile in caso di terremoto: al buio e tra i vetri, le scarpe fanno la differenza.', '/playbook/terremoto/', 'Playbook terremoto'),
  task('a-treff', 2, 'Concordate un punto di ritrovo e un piano familiare', 'Dove ci vediamo se non c\'è campo? Includi un secondo punto fuori dal quartiere.', '/inizia-qui/kit-72-ore/', 'Il kit di 72 ore'),
  task('a-nachbarn', 2, 'Conosci i vicini e accordati per aiutarvi', 'Soprattutto con anziani e persone fragili. I vicini sono il tuo primo aiuto.'),
  task('a-kurs', 2, 'Fai un corso di primo soccorso (Croce Rossa, Misericordie, ANPAS)', 'Ripetilo ogni 2 anni. I corsi in presenza ci sono in quasi tutte le città.'),
  task('a-rot', 2, 'Ruota la scorta: prima il più vecchio (FIFO)', 'Consuma ciò che scade prima e metti il nuovo dietro. Un promemoria nel calendario ogni 6 mesi.'),
  task('a-versich', 2, 'Controlla l\'assicurazione casa (alluvione e terremoto)', 'Molte polizze non coprono alluvione o terremoto, o lo fanno con limiti. Leggila prima.', '/playbook/alluvione/', 'Playbook alluvione'),
  task('a-heiz', 2, 'Riscaldamento senza corrente: cosa funziona e cosa no', 'Caldaie a gas, gasolio e pompe di calore di solito hanno bisogno di elettricità. Cerca un\'alternativa di calore.', '/playbook/ondata-di-freddo/', 'Playbook ondata di freddo'),
  task('a-balkon', 2, 'Se hai il fotovoltaico: funziona in isola?', 'Senza rete, la maggior parte degli inverter si spegne. C\'è corrente solo con batteria e presa di emergenza.', '/preparati/energia-e-luce/', 'Guida a energia e luce'),
  task('a-flucht', 2, 'Prova una volta l\'uscita e lo zaino', 'Prova da 10 minuti: zaino, documenti, animali, chiudi casa.'),
  task('a-medis14', 2, 'Farmaci abituali: parla di una scorta di 14 giorni', 'Con il medico o la farmacia; non tutti i farmaci si possono accumulare.'),
  task('a-gemein', 3, 'Crea una rete di vicinato (scorte e piano comune)', 'Un accordo tra vicini regge più di uno scaffale pieno.'),
  task('a-jahr', 3, 'Piano annuale di rotazione, prove e manutenzione', 'Ogni trimestre: radio, pile, caricare la power station, provare il fornello, pulire il filtro.'),
  task('a-funk', 3, 'Esercitati con il PMR446 insieme a chi vive con te; valuta la patente di radioamatore', 'Misura la portata e fissate un canale.'),
  task('a-verteilt', 3, 'Dividi la scorta in più posti (casa, cantina, auto, famiglia)', 'Una perdita d\'acqua o un incendio non devono portarsi via tutto.'),
  task('a-solar', 3, 'Prova la carica solare: power station + pannello', 'Prima che serva: orientamento, tempi di carica e connettori.'),
];

/**
 * Audit di qualità (17/12/2026): niente link di affiliazione per i prodotti da supermercato, drogheria o farmacia
 * (acqua in bottiglia, alimenti di base, igiene, neonato, cibo per animali, farmaci): si comprano nel negozio di sempre.
 * Dove esiste un ASIN verificato su amazon.it che corrisponde all'articolo, si collega la scheda (/dp/) invece della ricerca.
 */
const SENZA_AFFILIAZIONE = new Set([
  'w-fl', 'w-tier',
  'f-nudeln', 'f-reis', 'f-haferfl', 'f-knaecke', 'f-zwieback', 'f-gemuese', 'f-huelsen', 'f-tomaten', 'f-obst', 'f-trocken', 'f-nuesse', 'f-apfelmus',
  'f-hmilch', 'f-kaese', 'f-milchpulver', 'f-fisch', 'f-fleisch', 'f-wurst', 'f-oel', 'f-erdnuss', 'f-salz', 'f-honig', 'f-bruehe', 'f-kaffee', 'f-schoko', 'f-fertig', 'f-vitamin',
  'b-milch', 'b-brei', 'b-wind', 'b-tuecher', 'b-creme',
  'h-klo', 'h-tuecher', 'h-seife', 'h-desinf', 'h-zahn', 'h-damen', 'h-muell', 'h-reiniger',
  'g-elektro', 'g-wunde', 'g-zecke',
  'k-alu', 'k-geschirr',
  't-hund', 't-katze', 't-streu', 't-kot',
]);
const ASIN_VERIFICATO: Record<string, string> = {
  'w-brauch': 'B01M22FS00', 'w-datrex': 'B00ANY4EXM', 'f-notration': 'B0014EL48S', 'f-gefroren': 'B006G5N4XS', 'f-vakuum': 'B0D97B9669',
  'h-notklo': 'B0H87K2SDR', 'h-handsch': 'B07TG89CCW', 'g-kasten': 'B07DHMVWNR', 'k-dose': 'B00154EEAW', 'g-thermo': 'B000FHC0QK', 'g-decke': 'B01M19HAEB',
  'l-laterne': 'B0BNZB7WNX', 'l-streich': 'B0DY7ZBYX7', 's-pb': 'B0CZ9LH53B', 's-auto': 'B0CZ7BL16W', 's-solar': 'B0BW96ZZNS', 's-gen': 'B0983ZZNCV',
  'i-pmr': 'B06WP384DF', 'k-kartusche': 'B0BYPBS5YP', 'wo-ventil': 'B0D4QD3TMW', 'wo-schlaf': 'B0DXVJM334',
  'si-co': 'B0D66LK5NP', 'si-rauch': 'B07CWV3PRS', 'si-feuer': 'B0D2RLGQL4', 'si-loesch': 'B0CBKBSJLL', 'si-multi': 'B0001P15CG', 'si-handsch': 'B01JOCJCVM',
  'si-pfeife': 'B00FOJRF64', 'si-tape': 'B002ZXV57C', 'd-mappe': 'B0BVWQ56P6', 'd-tresor': 'B0DPHT6M99', 'r-ruck': 'B09WZW6PQ7', 'r-poncho': 'B09WHLXYS6',
  // Wave 5 (17/12/2026): ASIN verificati su amazon.it (titolo italiano, disponibile, carrello attivo)
  'w-tabs': 'B006QJN2OA', 'h-eimer': 'B00C76X9M6', 'l-knick': 'B077J2CDS6', 'r-flasche': 'B0CP48PVGP', 'r-kompass': 'B0DT9T5DFF', 'd-usb': 'B01N0YZVQE',
  'k-gas': 'B073YC1DWZ', 'g-auto': 'B07643BZ59', 'ki-kuschel': 'B08VHR7ST6', 'l-kurbel': 'B09B9S7HL1', 's-usv': 'B09JBYZ4KQ', 'k-topf': 'B089FFQRTH',
  'l-akku': 'B09ZLD62CZ', 'k-thermo': 'B0BTTFDTNY', 'r-kind': 'B09MQN3JLJ', 's-kabel': 'B08DDJXMV5', 'l-aa': 'B093C9B1HK', 'i-radio': 'B0F9NKQ779',
};
for (const it of ITEMS) {
  if (SENZA_AFFILIAZIONE.has(it.id)) { delete it.query; delete it.asin; }
  else if (ASIN_VERIFICATO[it.id] && !it.asin) it.asin = ASIN_VERIFICATO[it.id];
}

export function ctxOf(s: State): Ctx {
  const P = s.A + s.K + s.B;
  return { ...s, P, F: s.A + 0.7 * s.K, T: s.D };
}
export interface Row { item: Item; n: number; label: string }
function fmtN(n: number) { return n.toLocaleString('it-IT'); }
export function rows(s: State): Row[] {
  const x = ctxOf(s);
  const out: Row[] = [];
  const hasBar3 = s.lv >= 3, hasBar2 = s.lv >= 2;
  for (const it of ITEMS) {
    if (it.lv > s.lv) continue;
    if (it.show && !it.show(x)) continue;
    if (it.id === 'd-bar' && hasBar2) continue;
    if (it.id === 'd-bar2' && hasBar3) continue;
    if (it.id === 'i-kontakt') { out.push({ item: it, n: x.A + x.K, label: `${x.A + x.K} schede` }); continue; }
    if (it.fixed === 1) { out.push({ item: it, n: 1, label: '' }); continue; }
    if (it.fixed === 0 && !it.eur) { out.push({ item: it, n: 1, label: 'a persona' }); continue; }
    if (x.P === 0 && !it.eur) { /* senza persone: solo animali o voci fisse */ }
    let n = it.q(x);
    if (!(n > 0)) continue;
    if (it.eur) { out.push({ item: it, n, label: `${fmtN(Math.round(n))} €` }); continue; }
    n = Math.ceil(n - 1e-9);
    const u = it.u ?? ['pz', 'pz'];
    const extra = it.id === 'w-fl' ? ` (≈ ${Math.ceil(n / 6)} confezioni da 6)` : '';
    out.push({ item: it, n, label: `${fmtN(n)} ${n === 1 ? u[0] : u[1]}${extra}` });
  }
  return out;
}

export interface Summary { water: number; kcal: number; kg: number; items: number; dayLabel: string }
export function summarize(s: State, rs: Row[]): Summary {
  let water = 0, kg = 0, items = 0;
  for (const r of rs) {
    if (r.item.cat !== 'aufgaben' && !r.item.eur) items++;
    if (r.item.l) water += r.item.l * r.n;
    if (r.item.kg) kg += r.item.kg * r.n;
  }
  const kcal = Math.round((s.A * 2200 + s.K * 1540) * s.D);
  return { water: Math.round(water), kcal, kg: Math.round(kg), items, dayLabel: `${s.D} giorn${s.D === 1 ? 'o' : 'i'}` };
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** HTML di una categoria (build e browser). */
export function renderRows(rs: Row[], cat: string, checked: Record<string, boolean> = {}): string {
  return rs.filter((r) => r.item.cat === cat).map((r) => {
    const it = r.item;
    const on = !!checked[it.id];
    const href = it.asin ? amazonAsinUrl(it.asin) : '';
    const link = href
      ? `<a class="rz-buy" href="${esc(href)}" target="_blank" rel="${AFFILIATE.rel}">Vedi su Amazon<span class="rz-ad">Affiliazione*</span></a>`
      : it.href ? `<a class="rz-buy rz-buy--int" href="${esc(it.href)}">${esc(it.hrefLabel ?? 'Per saperne di più')}</a>` : '';
    const qty = r.label ? `<span class="rz-qty">${esc(r.label)}</span>` : '';
    return `<li class="rz-row${on ? ' is-done' : ''}" data-id="${it.id}"><label class="rz-chk"><input type="checkbox" data-chk="${it.id}"${on ? ' checked' : ''}><span class="rz-box" aria-hidden="true"></span><span class="rz-txt"><span class="rz-name">${esc(it.name)}</span>${it.note ? `<span class="rz-note">${esc(it.note)}</span>` : ''}</span></label><div class="rz-side">${qty}${link}</div></li>`;
  }).join('');
}

/** Testo da copiare o stampare. */
export function toText(s: State, rs: Row[], checked: Record<string, boolean>): string {
  const lv = LEVELS.find((l) => l.id === s.lv)!;
  const head = [`Lista della spesa · scorte di emergenza (Modo Rifugio)`, `${s.A} adulti, ${s.K} bambini, ${s.B} neonati, ${s.H} cani, ${s.C} gatti · ${s.D} giorni · Livello: ${lv.name}`, ''];
  const body: string[] = [];
  for (const cat of CATS) {
    const list = rs.filter((r) => r.item.cat === cat.id);
    if (!list.length) continue;
    body.push(cat.name.toUpperCase());
    for (const r of list) body.push(`${checked[r.item.id] ? '[x]' : '[ ]'} ${r.label ? r.label + ' · ' : ''}${r.item.name}`);
    body.push('');
  }
  body.push('modorifugio.it/calcolatore/');
  return head.concat(body).join('\n');
}
