/**
 * Catalogo dei prodotti consigliati.
 * Regole: solo specifiche pubblicate dal produttore (vedi `fuente`) e MAI prezzi
 * (Amazon vieta di mostrare prezzi statici). Se c'è un `asin` verificato su amazon.it,
 * il link va a /dp/ASIN?tag=…; altrimenti si usa la ricerca con il tag.
 */
export interface Producto {
  id: string;
  nombre: string;
  marca: string;
  tipo: string;
  nivel: 'basico' | 'avanzado';
  resumen: string;
  specs: [string, string][];
  pros: string[];
  contras: string[];
  idealPara: string;
  amazonQuery: string;
  asin?: string;
  fuente: string;
  destacado?: string; // etichetta breve: "Per iniziare", ecc.
}

export const PRODUCTOS: Producto[] = [
  // ---------- Power station ----------
  {
    id: 'ecoflow-river-2', nombre: 'EcoFlow RIVER 2', marca: 'EcoFlow', tipo: 'Power station portatile', nivel: 'avanzado',
    resumen: 'La più leggera del gruppo. Ricarica completa dalla presa in circa 60 minuti secondo il produttore: ideale per ricaricarla appena torna la corrente.',
    specs: [['Capacità', '256 Wh'], ['Uscita AC', '300 W (X-Boost 600 W)'], ['Batteria', 'LiFePO4'], ['Ingresso solare', 'fino a 110 W'], ['Peso', '3,5 kg']],
    pros: ['Ricarica rapidissima dalla rete', 'Chimica LiFePO4 di lunga durata', 'Leggera e compatta'],
    contras: ['300 W non bastano per un frigorifero con spunto elevato', '256 Wh bastano per router e telefoni, non per cucinare'],
    idealPara: 'Router, telefoni, luci LED e un portatile durante un blackout di un giorno.',
    amazonQuery: 'EcoFlow RIVER 2 256Wh', asin: 'B0BFQC1CNQ', fuente: 'https://www.ecoflow.com/it/river-2-portable-power-station', destacado: 'Per iniziare',
  },
  {
    id: 'bluetti-eb3a', nombre: 'BLUETTI EB3A', marca: 'BLUETTI', tipo: 'Power station portatile', nivel: 'avanzado',
    resumen: 'Capacità simile alla RIVER 2 ma con il doppio della potenza continua in uscita e più ingresso solare.',
    specs: [['Capacità', '268 Wh'], ['Uscita AC', '600 W'], ['Batteria', 'LiFePO4'], ['Ingresso solare', 'fino a 200 W'], ['Peso', '4,6 kg']],
    pros: ['600 W continui: più margine con piccoli elettrodomestici da cucina', 'Accetta pannelli da 200 W'],
    contras: ['Un po’ più pesante', 'La capacità resta da fascia piccola'],
    idealPara: 'Chi vuole poca capacità ma un po’ di potenza (un bollitore piccolo, un frullatore, attrezzi).',
    amazonQuery: 'BLUETTI EB3A', fuente: 'https://versus.com/it/bluetti-eb3a-vs-ecoflow-river-2', destacado: 'Più potenza in poco spazio',
  },
  {
    id: 'jackery-explorer-300-plus', nombre: 'Jackery Explorer 300 Plus', marca: 'Jackery', tipo: 'Power station portatile', nivel: 'avanzado',
    resumen: 'La più capiente tra le compatte da 300 W, con batteria LiFePO4.',
    specs: [['Capacità', '288 Wh'], ['Uscita AC', '300 W (picco 600 W)'], ['Batteria', 'LiFePO4'], ['Ingresso solare', 'fino a 100 W'], ['Peso', '3,75 kg']],
    pros: ['Un po’ più di capacità delle rivali', 'Formato molto compatto'],
    contras: ['Ingresso solare limitato a 100 W', 'Solo 300 W continui'],
    idealPara: 'Tenere comunicazioni e luce il più a lungo possibile con un solo apparecchio piccolo.',
    amazonQuery: 'Jackery Explorer 300 Plus', fuente: 'https://wattlong.com/models/',
  },
  {
    id: 'ecoflow-river-2-pro', nombre: 'EcoFlow RIVER 2 Pro', marca: 'EcoFlow', tipo: 'Power station portatile', nivel: 'avanzado',
    resumen: 'Il salto di categoria: quasi tre volte la capacità della RIVER 2 senza passare ad apparecchi da 12 kg.',
    specs: [['Capacità', '768 Wh'], ['Uscita AC', '800 W (X-Boost 1.600 W)'], ['Batteria', 'LiFePO4'], ['Ingresso solare', 'fino a 220 W'], ['Peso', '8,25 kg']],
    pros: ['Capacità per un fine settimana di consumi essenziali', 'Ancora trasportabile con una mano'],
    contras: ['Più cara e pesante', 'X-Boost riduce la potenza reale dell’apparecchio collegato'],
    idealPara: 'Famiglie che vogliono alimentare il frigorifero a tratti, comunicazioni e luce per 1-2 giorni.',
    amazonQuery: 'EcoFlow RIVER 2 Pro 768Wh', asin: 'B0BFQD5RMJ', fuente: 'https://www.ecoflow.com/it/river-2-portable-power-station',
  },
  {
    id: 'anker-solix-c1000', nombre: 'Anker SOLIX C1000 Gen 2', marca: 'Anker', tipo: 'Power station portatile', nivel: 'avanzado',
    resumen: 'Classe da 1 kWh: l’opzione per chi dipende da un apparecchio medico o vuole tenere acceso frigorifero e congelatore. È la generazione attuale della C1000, con più potenza in uscita.',
    specs: [['Capacità', '1.024 Wh'], ['Uscita AC', '2.000 W (picco 3.000 W)'], ['Batteria', 'LiFePO4'], ['Ingresso solare', 'fino a 600 W']],
    pros: ['Circa 1 kWh di capacità', 'Potenza per quasi qualsiasi elettrodomestico di casa', 'Accetta molto ingresso solare', 'Ricarica completa dalla presa in circa 49 minuti secondo il produttore'],
    contras: ['Pesa e ingombra molto di più', 'Investimento alto: conviene solo se sai cosa alimenterai'],
    idealPara: 'Persone con CPAP o altri apparecchi medici, smart working critico o blackout lunghi con il frigorifero.',
    amazonQuery: 'Anker SOLIX C1000 Gen 2', fuente: 'https://wattlong.com/models/', destacado: 'Per i blackout lunghi',
  },
  // ---------- Radio ----------
  {
    id: 'midland-er300', nombre: 'Midland ER300', marca: 'Midland', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'Radio AM/FM europea con dinamo, pannello solare, USB e possibilità di pile AA: quattro modi per avere energia.',
    specs: [['Bande', 'AM 531-1629 kHz · FM 87,5-108 MHz'], ['Batteria', 'Li-ion 2.200 mAh o 6 pile AA'], ['Ricarica', 'Manovella, solare, USB'], ['Extra', 'Torcia LED, SOS, power bank'], ['Peso', '470 g']],
    pros: ['Funziona con normali pile AA se tutto il resto fallisce', 'Pensata per il mercato europeo', 'Può dare un po’ di carica al telefono'],
    contras: ['Niente onde corte', 'La manovella dà poca carica al minuto (è normale in tutte)'],
    idealPara: 'Il kit base di qualsiasi casa.',
    amazonQuery: 'Midland ER300 radio emergenza', fuente: 'https://support.midlandeurope.com/media/manual/c/9/d/6/c9d6f5fbf891d741b0e6db652064edcad6ddab15_MANUAL_ER300.pdf', destacado: 'Marchio diffuso in Italia',
  },
  {
    id: 'sangean-mmr-88', nombre: 'Sangean MMR-88 DAB', marca: 'Sangean', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'La versione europea con DAB+ e FM: compatta, con manovella, pannello solare e torcia SOS.',
    specs: [['Bande', 'DAB+ · FM'], ['Batteria', 'Li-ion integrata da 850 mAh'], ['Ricarica', 'Manovella, solare e USB'], ['Extra', 'Torcia SOS e uscita USB']],
    pros: ['Costruzione robusta', 'Riceve il DAB+ (molto diffuso in Italia)', 'Torcia e sirena'],
    contras: ['Batteria piccola per caricare il telefono', 'Non accetta pile AA'],
    idealPara: 'Zaino di evacuazione e chi dà priorità a dimensioni e robustezza.',
    amazonQuery: 'Sangean MMR-88 DAB', fuente: 'https://us.sangean.com/es/product/mmr-88-fcc-yellow',
  },
  {
    id: 'kaito-ka500', nombre: 'Kaito KA500 Voyager', marca: 'Kaito', tipo: 'Radio di emergenza', nivel: 'avanzado',
    resumen: 'La più completa: aggiunge due bande a onde corte per ascoltare emittenti internazionali quando quelle locali tacciono.',
    specs: [['Bande', 'AM · FM · SW1 3,2-8 MHz · SW2 9-22 MHz · WX'], ['Energia', 'NiMH, manovella, solare, 3 AA, USB'], ['Autonomia', 'circa 30 h'], ['Peso', 'circa 770 g (1,7 lb)']],
    pros: ['Onde corte: informazioni anche se cadono le emittenti nazionali', 'Cinque fonti di energia', 'Grande autonomia'],
    contras: ['Sintonia analogica', 'Grande e pesante per uno zaino'],
    idealPara: 'Il prepper che vuole ascoltare le onde corte e avere ridondanza totale.',
    amazonQuery: 'Kaito KA500 radio', fuente: 'https://deal.ai/compare/kaito-ka500-vs-eton-frx3', destacado: 'Per esperti',
  },
  {
    id: 'eton-frx3', nombre: 'Eton FRX3', marca: 'Eton', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'Classica radio di emergenza con batteria 18650 da 2.600 mAh, sufficiente per dare una carica parziale al telefono.',
    specs: [['Bande', 'AM · FM (e WX, utile solo negli USA)'], ['Batteria', '18650 da 2.600 mAh'], ['Autonomia', 'circa 12 h'], ['Ricarica', 'Manovella, solare, USB']],
    pros: ['Batteria più grande per caricare il telefono', 'Display digitale con ricerca automatica'],
    contras: ['Nessuna certificazione di resistenza all’acqua', 'Batteria non sostituibile dall’utente'],
    idealPara: 'Chi vuole una radio e un po’ di riserva di carica per il telefono.',
    amazonQuery: 'Eton FRX3 radio', fuente: 'https://deal.ai/compare/kaito-ka500-vs-eton-frx3',
  },
  // ---------- Frontali ----------
  {
    id: 'petzl-actik-core', nombre: 'Petzl ACTIK', marca: 'Petzl', tipo: 'Torcia frontale', nivel: 'basico',
    resumen: 'Frontale da 450 lumen che funziona con 3 pile AAA (incluse) ed è compatibile con la batteria ricaricabile Petzl CORE: se manca la corrente, la alimenti con le pile che hai in casa.',
    specs: [['Potenza', '450 lm'], ['Alimentazione', '3 pile AAA incluse, oppure batteria ricaricabile CORE (non inclusa)'], ['Illuminazione', '3 livelli di luce bianca'], ['Peso', '98 g (produttore)'], ['Valutazione su Amazon', '4,5 su 5 con oltre 500 recensioni (11/12/2026)']],
    pros: ['Sistema ibrido HYBRID CONCEPT: pile o batteria ricaricabile', 'Funzione LOCK contro le accensioni accidentali nello zaino', 'La custodia la trasforma in una piccola lanterna'],
    contras: ['La batteria ricaricabile CORE si compra a parte', 'Prezzo superiore alle frontali a pile più semplici'],
    idealPara: 'La frontale di casa e dello zaino di evacuazione.',
    amazonQuery: 'Petzl Actik lampada frontale 450 lumen', asin: 'B09X9H3XVV', fuente: 'https://www.amazon.it/dp/B09X9H3XVV', destacado: 'Va bene per quasi tutto',
  },
  {
    id: 'bd-spot-400', nombre: 'Black Diamond Spot 400', marca: 'Black Diamond', tipo: 'Torcia frontale', nivel: 'basico',
    resumen: 'Frontale a pile AAA, sommergibile (IPX8). Semplice e affidabile da tenere nel kit.',
    specs: [['Potenza', '400 lm'], ['Energia', '3 AAA (o batteria BD 1500 a parte)'], ['Tenuta', 'IPX8'], ['Luce rossa', 'Sì, con blocco']],
    pros: ['Davvero resistente all’acqua', 'Funziona con pile comuni', 'Blocco per non accendersi nello zaino'],
    contras: ['Con pile alcaline perde luminosità man mano che si scaricano'],
    idealPara: 'Kit che restano a lungo in un armadio: metti pile al litio e dimenticatene.',
    amazonQuery: 'Black Diamond Spot 400 frontale', asin: 'B09NQL4S1L', fuente: 'https://www.blackdiamondequipment.com/', destacado: 'Ottimo rapporto qualità-prezzo',
  },
  {
    id: 'ledlenser-mh5', nombre: 'Ledlenser MH5', marca: 'Ledlenser', tipo: 'Torcia frontale', nivel: 'basico',
    resumen: 'Testa staccabile che funziona anche come torcia a mano, con batteria 14500 o una pila AA.',
    specs: [['Potenza', '400 lm · portata 180 m'], ['Autonomia', '4 h alta · 35 h bassa'], ['Energia', 'Li-ion 750 mAh o 1 AA'], ['Protezione', 'IP54'], ['Peso', '94 g']],
    pros: ['Fascio regolabile', 'Usa una sola pila AA se la batteria si scarica', 'Fa anche da torcia a mano'],
    contras: ['Cavo magnetico proprietario'],
    idealPara: 'Chi vuole un unico apparecchio per testa e mano.',
    amazonQuery: 'Ledlenser MH5', asin: 'B084P89TPL', fuente: 'https://ledlenser.co.uk/products/mh5',
  },
  // ---------- Acqua ----------
  {
    id: 'helguefer-bg20', nombre: 'Tanica per alimenti 20 L con rubinetto (Helguefer)', marca: 'Plásticos Helguefer', tipo: 'Contenitore per l’acqua', nivel: 'basico',
    resumen: 'Tanica in polietilene per alimenti, impilabile e con rubinetto: il modo più economico di conservare acqua in quantità.',
    specs: [['Capacità', '20 L'], ['Materiale', 'HDPE per uso alimentare'], ['Bocca', '63 mm'], ['Misure', '298 × 365 × 255 mm']],
    pros: ['Impilabile', 'Rubinetto per versare senza rovesciare', 'Robusta'],
    contras: ['Piena pesa più di 20 kg: non è fatta per essere trasportata'],
    idealPara: 'Scorta d’acqua in casa (acqua del rubinetto ruotata ogni 6 mesi).',
    amazonQuery: 'tanica 20 litri rubinetto per alimenti', asin: 'B01M22FS00', fuente: 'https://www.amazon.it/dp/B01M22FS00', destacado: 'Per la scorta di casa',
  },
  {
    id: 'reliance-aqua-tainer', nombre: 'Reliance Aqua-Tainer 26,5 L', marca: 'Reliance', tipo: 'Contenitore per l’acqua', nivel: 'basico',
    resumen: 'Tanica rigida con rubinetto e sfiato, un classico dei kit nordamericani.',
    specs: [['Capacità', '26,5 L'], ['Materiale', 'Senza BPA'], ['Misure', '29 × 29 × 40 cm'], ['Impilabile', 'Sì']],
    pros: ['Rubinetto reversibile che si ripone all’interno', 'Molto robusta'],
    contras: ['Piena pesa circa 27 kg'],
    idealPara: 'Scorta d’acqua per 1-2 settimane.',
    amazonQuery: 'Reliance Aqua-Tainer 26 litri', fuente: 'https://ferrehogar.es/p/reliance-aqua-tainer-bidon-26-5-litros-con-llave-para-agua-potable-00941003',
  },
  {
    id: 'datrex-agua', nombre: 'Datrex acqua di emergenza (buste da 125 ml)', marca: 'Datrex', tipo: 'Acqua confezionata a lunga conservazione', nivel: 'avanzado',
    resumen: 'Acqua purificata in bustine sigillate da 125 ml con 5 anni di durata: per zaino e auto, non per la scorta di casa.',
    specs: [['Formato', 'Buste da 125 ml'], ['Durata', '5 anni (produttore)'], ['Confezione', '64 buste (DX1000W)']],
    pros: ['Non va ruotata ogni pochi mesi', 'Piatta e leggera per gli zaini'],
    contras: ['Costo al litro molto superiore all’acqua in bottiglia'],
    idealPara: 'Zaino di evacuazione e bagagliaio dell’auto.',
    amazonQuery: 'Datrex acqua emergenza 125 ml', fuente: 'https://tormag.mx/comida-y-agua-de-emergencia',
  },
  // ---------- Filtri ----------
  {
    id: 'sawyer-mini', nombre: 'Sawyer Mini', marca: 'Sawyer', tipo: 'Filtro per l’acqua portatile', nivel: 'avanzado',
    resumen: 'Filtro a membrana in fibra cava da 0,1 micron, riutilizzabile con il controlavaggio tramite la siringa inclusa.',
    specs: [['Poro', '0,1 µm'], ['Durata', 'fino a ~378.000 L (produttore)'], ['Include', 'Sacca, cannuccia e siringa di pulizia']],
    pros: ['Leggerissimo', 'Si avvita alle bottiglie comuni', 'Durata enorme se pulito'],
    contras: ['Non elimina virus né sostanze chimiche', 'Si danneggia se gela con acqua dentro'],
    idealPara: 'Zaino di evacuazione ed escursionismo.',
    amazonQuery: 'Sawyer Mini filtro acqua', asin: 'B000FAGUKO', fuente: 'https://www.sawyer.com.co/sp128.html', destacado: 'Per lo zaino',
  },
  {
    id: 'katadyn-befree', nombre: 'Katadyn BeFree AC 1 L', marca: 'Katadyn', tipo: 'Filtro per l’acqua portatile', nivel: 'avanzado',
    resumen: 'Borraccia morbida da 1 L con membrana da 0,1 micron e filtro a carbone attivo; portata alta e si pulisce agitandola.',
    specs: [['Poro', '0,1 µm'], ['Durata', 'fino a 1.000 L secondo la qualità dell’acqua'], ['Formato', 'Borraccia pieghevole da 1 L con carbone attivo'], ['Peso', '76 g']],
    pros: ['Portata rapida', 'Piegata non occupa quasi niente', 'Il carbone migliora il sapore'],
    contras: ['Durata inferiore al Sawyer', 'Non elimina i virus'],
    idealPara: 'Bere direttamente lungo il percorso durante un’evacuazione.',
    amazonQuery: 'Katadyn BeFree AC 1L', asin: 'B0DT9J7MBC', fuente: 'https://www.katadyngroup.com/',
  },
  {
    id: 'lifestraw-personal', nombre: 'LifeStraw Peak Series Personal', marca: 'LifeStraw', tipo: 'Filtro per l’acqua portatile', nivel: 'basico',
    resumen: 'La cannuccia filtrante della serie Peak: niente pezzi in più, niente pompaggio, pensata come piano B nello zaino.',
    specs: [['Formato', 'Cannuccia (Peak Series)'], ['Durata', 'fino a 5 anni (produttore)'], ['Elimina', 'Batteri, parassiti e microplastiche (produttore)']],
    pros: ['Impossibile da usare male', 'Economica e leggera', 'Lunga durata nello zaino'],
    contras: ['Solo per bere sul momento: non riempie bottiglie', 'Non elimina virus né sostanze chimiche'],
    idealPara: 'Un piano B economico in ogni zaino della famiglia.',
    amazonQuery: 'LifeStraw Peak Series Personal', fuente: 'https://lifestraw.com/',
  },
  // ---------- Power bank ----------
  {
    id: 'anker-zolo-20000', nombre: 'Anker Zolo Power Bank 20.000 mAh 30 W', marca: 'Anker', tipo: 'Power bank', nivel: 'basico',
    resumen: 'Con cavo USB-C integrato: non dipendi dal trovare il cavo al buio. È il modello attuale da 30 W.',
    specs: [['Capacità', '20.000 mAh'], ['Uscita max.', '30 W'], ['Porte', 'Cavo USB-C integrato'], ['Peso', '365 g']],
    pros: ['Cavo integrato', 'Ricarica più volte un telefono', 'Può viaggiare in aereo (meno di 100 Wh)'],
    contras: ['Pesante per la tasca'],
    idealPara: 'Avere 3-4 ricariche del telefono in qualsiasi blackout.',
    amazonQuery: 'Anker Zolo power bank 20000 30W cavo integrato', fuente: 'https://www.anker.com/', destacado: 'Va bene per quasi tutto',
  },
  {
    id: 'redmi-20000-18w', nombre: 'Xiaomi Redmi Power Bank 20.000 mAh 18 W', marca: 'Xiaomi', tipo: 'Power bank', nivel: 'basico',
    resumen: 'Opzione economica e molto diffusa con la stessa energia nominale (74 Wh).',
    specs: [['Capacità', '20.000 mAh (74 Wh)'], ['Uscita max.', '18 W'], ['Porte', '2 USB-A · ingresso micro-USB e USB-C']],
    pros: ['Prezzo contenuto', 'Due uscite USB-A'],
    contras: ['Ricarica più lenta', 'Nessuna uscita USB-C'],
    idealPara: 'Seconda batteria della famiglia o quella dell’auto.',
    amazonQuery: 'Xiaomi Redmi power bank 20000 18W', fuente: 'https://www.mi.com/global/', destacado: 'Più economica',
  },
  // ---------- Cibo ----------
  {
    id: 'datrex-3600', nombre: 'Datrex razione di emergenza 3.600 kcal', marca: 'Datrex', tipo: 'Cibo di emergenza', nivel: 'avanzado',
    resumen: 'Barrette compatte pensate per le zattere di salvataggio: non fanno venire sete, non vanno cotte e durano 5 anni.',
    specs: [['Energia', '3.600 kcal per confezione'], ['Formato', '18 barrette da 200 kcal'], ['Durata', '5 anni (produttore)']],
    pros: ['Calorie dense in poco spazio', 'Resistono al caldo del bagagliaio'],
    contras: ['Sapore monotono', 'Solo per vere emergenze, non per tutti i giorni'],
    idealPara: 'Zaino di evacuazione e auto.',
    amazonQuery: 'Datrex 3600 razione emergenza', fuente: 'https://www.datrex.com/product/datrex-emergency-food-ration-20-pack-case/', destacado: 'Per lo zaino',
  },
  {
    id: 'convar-7', nombre: 'NRG-5 (razione di emergenza 500 g)', marca: 'Katadyn', tipo: 'Cibo di emergenza', nivel: 'avanzado',
    resumen: 'Razione di emergenza pronta da mangiare: 9 barrette, 2.380 kcal e una conservazione dichiarata fino a 20 anni. È il riferimento NRG-5 (la stessa famiglia spesso citata come Convar).',
    specs: [['Formato', '9 barrette in confezione da 500 g'], ['Energia', '2.380 kcal'], ['Conservazione', 'fino a 20 anni (produttore)'], ['Dieta', 'Vegana e senza lattosio']],
    pros: ['Pensate per essere stoccate e dimenticate', 'Si mangiano solide o sciolte in acqua'],
    contras: ['Sapore funzionale, non da svago', 'Care per caloria rispetto allo scatolame del supermercato'],
    idealPara: 'La riserva di fondo del prepper avanzato.',
    amazonQuery: 'Katadyn NRG-5 razione emergenza', fuente: 'https://www.katadyngroup.com/',
  },
  // ---------- Regali (guida Natale e Befana 2026) ----------
  {
    id: 'esvyit-calendario-sopravvivenza', nombre: 'Calendario dell’Avvento di sopravvivenza e outdoor, 24 sorprese (Esvyit)', marca: 'Esvyit', tipo: 'Calendario dell’Avvento', nivel: 'basico',
    resumen: 'Il più “da sopravvivenza” tra i calendari che abbiamo controllato. Secondo la scheda contiene tra l’altro fischietto, coperta termica, paracord da 4 m, pinze pieghevoli, sega a corda, carta multifunzione, bussola e torcia frontale, più accessori per trekking e ciclismo (bastoncini pieghevoli, guanti, borraccia pieghevole).',
    specs: [['Contenuto', '24 articoli (dati della scheda del venditore)'], ['Pensato per', 'Escursionismo, ciclismo, campeggio'], ['Valutazione su Amazon', '4,3 su 5 con circa 50 recensioni (5/12/2026)']],
    pros: ['Contiene davvero attrezzatura da emergenza: fischietto, coperta termica, paracord, sega a corda', 'Una sorpresa al giorno, anche come regalo per la Befana', 'Disponibile su Amazon.it quando l’abbiamo controllato'],
    contras: ['Gli accessori sono di qualità base, senza marchi noti', 'Poche recensioni (circa 50): ancora poca esperienza d’uso', 'Il contenuto reale può variare un po’ da lotto a lotto'],
    idealPara: 'Chi ama stare all’aria aperta e apprezza un regalo con 24 sorprese.',
    amazonQuery: 'calendario avvento sopravvivenza uomo 2026', asin: 'B0HJ26287J', fuente: 'https://www.amazon.it/dp/B0HJ26287J', destacado: 'Il calendario di sopravvivenza',
  },
  {
    id: 'jadelink-calendario-attrezzi', nombre: 'Calendario dell’Avvento con attrezzi, 24 sorprese (JadeLink)', marca: 'JadeLink', tipo: 'Calendario dell’Avvento', nivel: 'basico',
    resumen: 'Più fai-da-te che sopravvivenza: secondo la scheda contiene attrezzi manuali veri e una borsa portattrezzi riutilizzabile. Utile per riparazioni di casa, montaggio mobili e piccoli lavori in garage.',
    specs: [['Contenuto', '24 sorprese: attrezzi pratici, con borsa portattrezzi (scheda del venditore)'], ['Valutazione su Amazon', '4,5 su 5 con circa 95 recensioni (5/12/2026)']],
    pros: ['Include una borsa per tenere tutto in ordine', 'Più recensioni della maggior parte dei calendari di questo tipo', 'Attrezzi che servono a casa e in garage'],
    contras: ['Non è un kit di sopravvivenza', 'Gli attrezzi sono di livello base: non sostituiscono quelli di marca'],
    idealPara: 'Chi ama il fai da te, l’auto e le piccole riparazioni.',
    amazonQuery: 'calendario avvento attrezzi 2026 uomo', asin: 'B0H6LXV1L5', fuente: 'https://www.amazon.it/dp/B0H6LXV1L5',
  },
  {
    id: 'light-my-fire-scout-it', nombre: 'Light My Fire Scout, acciarino per fuoco', marca: 'Light My Fire', tipo: 'Acciarino', nivel: 'basico',
    resumen: 'Acciarino svedese con fischietto d’emergenza nell’impugnatura. Secondo il produttore funziona anche con umidità, vento e ad alta quota e dura fino a 3.000 accensioni.',
    specs: [['Accensioni', 'Fino a 3.000 (produttore)'], ['Extra', 'Fischietto d’emergenza integrato'], ['Funziona', 'Anche con umidità e vento (produttore)']],
    pros: ['Piccolo, leggero e insensibile all’umidità', 'Fischietto già incluso', 'Molto ben valutato e economico'],
    contras: ['Accendere il fuoco richiede pratica: provalo prima, magari in giardino', 'Ha senso solo se si va all’aperto'],
    idealPara: 'Un regalino economico per chi fa campeggio, trekking o pesca.',
    amazonQuery: 'Light My Fire acciarino Scout', asin: 'B07NQDFWTW', fuente: 'https://www.amazon.it/dp/B07NQDFWTW',
  },
  {
    id: 'victorinox-huntsman-it', nombre: 'Victorinox Huntsman', marca: 'Victorinox', tipo: 'Coltellino multiuso', nivel: 'basico',
    resumen: 'Il classico coltellino svizzero con 15 funzioni: lama grande, seghetto per legno, forbici, apriscatole e cacciaviti. Un regalo che quasi tutti usano ogni giorno.',
    specs: [['Funzioni', '15'], ['Misure', '91 × 26 × 21 mm'], ['Peso', '97 g'], ['Origine', 'Prodotto in Svizzera (produttore)']],
    pros: ['Marchio di fiducia, con oltre 29.000 recensioni a 4,8 stelle', 'Seghetto e forbici oltre alla lama', 'Sta in qualsiasi tasca'],
    contras: ['Lama senza blocco: usalo con attenzione', 'In Italia il porto di coltelli fuori casa è regolato e in aereo vanno nel bagaglio da stiva (vedi FAQ)'],
    idealPara: 'Quasi chiunque ami escursioni, campeggio o bricolage.',
    amazonQuery: 'Victorinox Huntsman coltellino svizzero', asin: 'B001U53OZ2', fuente: 'https://www.amazon.it/dp/B001U53OZ2',
  },
  {
    id: 'lifestraw-solo-it', nombre: 'LifeStraw Peak Series Solo', marca: 'LifeStraw', tipo: 'Filtro per l’acqua portatile', nivel: 'basico',
    resumen: 'Filtro con filettatura PCO da 28 mm che si avvita su molte borracce standard. Secondo il produttore il microfiltro a membrana filtra fino a 2.000 litri e pesa solo 48 g.',
    specs: [['Capacità filtrante', 'Fino a 2.000 litri (produttore)'], ['Peso', '48 g'], ['Filettatura', 'PCO 28 mm, per borracce standard'], ['Filtra', 'Batteri, parassiti, microplastiche (produttore)']],
    pros: ['Leggerissimo, entra in qualsiasi tasca', 'Si avvita su borracce standard', 'Ben valutato (circa 690 recensioni, 4,6 stelle)'],
    contras: ['Il produttore non indica che elimini virus o sostanze chimiche', 'Va risciacquato (controlavaggio) e asciugato dopo l’uso'],
    idealPara: 'Escursionisti, campeggiatori e chiunque voglia un filtro nello zaino di emergenza.',
    amazonQuery: 'LifeStraw Peak Series Solo filtro acqua', asin: 'B0CVJ1ZNCK', fuente: 'https://www.amazon.it/dp/B0CVJ1ZNCK',
  },
  {
    id: 'rocam-radio-manovella', nombre: 'ROCAM CR1030, radio a manovella e solare', marca: 'ROCAM', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'Radio di emergenza con pannello solare da 8.500 mm², manovella da 650 mA e batteria da 12.000 mAh che funziona anche da power bank. Secondo la scheda ricarica anche il telefono.',
    specs: [['Bande', 'AM · FM'], ['Batteria', '12.000 mAh'], ['Ricarica', 'Pannello solare da 8.500 mm² e manovella da 650 mA'], ['Valutazione su Amazon', '4,7 su 5 con circa 570 recensioni (5/12/2026)']],
    pros: ['Tre modi per ricaricarla: presa, sole e manovella', 'Può dare una mano a ricaricare il telefono', 'Molto ben valutata'],
    contras: ['È di un marchio meno noto di Midland o Sangean', 'La manovella è una riserva: conta soprattutto sulla batteria carica'],
    idealPara: 'Chi vuole una radio per i blackout e le allerte della Protezione Civile.',
    amazonQuery: 'ROCAM radio a manovella 12000 mAh', asin: 'B0F9NKQ779', fuente: 'https://www.amazon.it/dp/B0F9NKQ779',
  },
  // ---------- Radio di emergenza: modelli verificati su Amazon.it (6/12/2026) ----------
  {
    id: 'rocam-cr1030dab', nombre: 'ROCAM CR1030DAB, radio DAB+/FM a manovella e solare', marca: 'ROCAM', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'La più completa tra quelle che abbiamo trovato disponibili: DAB+ e FM, batteria da 12.000 mAh che fa anche da power bank, ricarica via USB-C, solare, manovella o pile AAA, e protezione IPX6 contro l’acqua.',
    specs: [['Bande', 'DAB+ · FM (40 + 40 stazioni memorizzabili)'], ['Batteria', '12.000 mAh, anche power bank'], ['Ricarica', 'USB-C, solare 8.500 mm², manovella 650 mA, pile AAA'], ['Protezione', 'IPX6 (scheda del venditore)'], ['Valutazione su Amazon', '4,6 su 5 con circa 1.000 recensioni (6/12/2026)']],
    pros: ['Quattro modi di ricarica, comprese le pile AAA come ultima riserva', 'DAB+: audio pulito dove arriva il multiplex Rai', 'Batteria grande: ricarica più volte un telefono'],
    contras: ['Niente AM né onde corte', 'Il DAB+ non copre ancora tutta l’Italia: tieni sempre l’FM come alternativa', 'Marchio meno noto di Midland o Philips'],
    idealPara: 'Chi vive dove il DAB+ è ben ricevuto e vuole una radio da casa con tanta batteria.',
    amazonQuery: 'ROCAM CR1030DAB radio DAB+ manovella', asin: 'B0FLQ1B7GG', fuente: 'https://www.amazon.it/dp/B0FLQ1B7GG', destacado: 'La più completa',
  },
  {
    id: 'philips-tar1609', nombre: 'Philips TAR1609E, radio FM/AM con manovella e solare', marca: 'Philips', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'Radio analogica FM/AM di un marchio noto: batteria interna ricaricabile da 2.600 mAh, manovella, pannello solare e pile AAA, con uscita USB per dare una carica d’emergenza al telefono.',
    specs: [['Bande', 'FM · AM, sintonia analogica'], ['Batteria', 'Li-ion 3,7 V / 2.600 mAh, fino a 32 h di ascolto (scheda)'], ['Ricarica', 'USB-C, manovella, solare, 3 pile AAA (non incluse)'], ['Extra', 'Torcia LED, sirena SOS con luce stroboscopica, uscita USB-A'], ['Peso', '390 g']],
    pros: ['Riceve anche l’AM, che nei kit si trova sempre meno', 'Marchio conosciuto, con ricarica USB-C', 'Sintonia analogica con manopole semplici da usare anche al buio'],
    contras: ['Niente DAB+', 'Scheda recente su Amazon.it, ancora con poche recensioni', 'Il telefono si carica poco: serve un power bank vero'],
    idealPara: 'Chi cerca una radio semplice da usare, di un marchio noto, per il kit base.',
    amazonQuery: 'Philips TAR1609E radio emergenza', asin: 'B0HJHVJF9G', fuente: 'https://www.amazon.it/dp/B0HJHVJF9G', destacado: 'Semplice e di marca',
  },
  {
    id: 'prunus-j366', nombre: 'PRUNUS J-366, radio FM/AM/onde corte a manovella', marca: 'PRUNUS', tipo: 'Radio di emergenza', nivel: 'avanzado',
    resumen: 'Piccola e leggera, con onde corte (SW) oltre a FM e AM, batteria da 2.000 mAh con cavi di ricarica integrati e cinque modi di alimentazione.',
    specs: [['Bande', 'FM · AM · SW (onde corte)'], ['Batteria', '2.000 mAh'], ['Ricarica', 'USB-C, solare, manovella, pile AAA (non incluse)'], ['Misure e peso', '14,2 × 5 × 6,8 cm, 242,5 g (scheda del venditore)'], ['Valutazione su Amazon', '4,4 su 5 con circa 260 recensioni (6/12/2026)']],
    pros: ['Onde corte per le emittenti internazionali', 'Entra in tasca e nello zaino di emergenza', 'Cavi USB-C, Micro USB e Lightning integrati'],
    contras: ['Batteria piccola: per il telefono dà solo una carica parziale', 'Altoparlante piccolo, meno adatta come radio principale di casa'],
    idealPara: 'Lo zaino di evacuazione e chi vuole provare le onde corte senza spendere molto.',
    amazonQuery: 'PRUNUS J-366 radio emergenza FM AM SW', asin: 'B0FX22J5S2', fuente: 'https://www.amazon.it/dp/B0FX22J5S2',
  },
  {
    id: 'philips-tar1509', nombre: 'Philips TAR1509, radio FM/MW a pile', marca: 'Philips', tipo: 'Radio di emergenza', nivel: 'basico',
    resumen: 'La soluzione più semplice, quella che indica la Protezione Civile: una piccola radio a pile (2 AAA), con antenna telescopica, presa per cuffie e sintonia analogica.',
    specs: [['Bande', 'FM · MW (AM)'], ['Alimentazione', '2 pile AAA'], ['Extra', 'Presa cuffie, cinghietto da polso'], ['Valutazione su Amazon', '4,4 su 5 con circa 630 recensioni (6/12/2026)']],
    pros: ['Funziona con comuni pile AAA e dura molto', 'Piccola, leggerissima e molto economica', 'Nessuna batteria da ricaricare né da far invecchiare'],
    contras: ['Niente manovella, solare o torcia', 'Non ricarica nulla: servono pile di scorta'],
    idealPara: 'Una radio di riserva economica da tenere nello zaino o in auto, con un set di pile nuove.',
    amazonQuery: 'Philips TAR1509 radio FM MW', asin: 'B0D9HCGMMJ', fuente: 'https://www.amazon.it/dp/B0D9HCGMMJ',
  },
  {
    id: 'xsense-xc0c-sr', nombre: 'X-Sense XC0C-SR, rilevatore di monossido di carbonio', marca: 'X-Sense', tipo: 'Rilevatore di monossido di carbonio', nivel: 'basico',
    resumen: 'Rilevatore autonomo con sensore da 10 anni e pile AA sostituibili (secondo la scheda durano 3 anni). Si appoggia su una superficie piana oppure si fissa al muro con le viti incluse.',
    specs: [['Durata del sensore', '10 anni (produttore)'], ['Alimentazione', 'Pile AA sostituibili'], ['Misure', '75 × 142 × 32 mm'], ['Valutazione su Amazon', '4,6 su 5 con oltre 8.000 recensioni (5/12/2026)']],
    pros: ['Può salvare la vita con stufe, caldaie o bracieri', 'Sensore di lunga durata e pile sostituibili', 'Molto ben valutato'],
    contras: ['Non è un regalo “divertente”, ma è il più utile della lista', 'Va installato rispettando le istruzioni del produttore'],
    idealPara: 'Chi ha in casa stufa, caldaia a gas o camino.',
    amazonQuery: 'X-Sense rilevatore monossido di carbonio XC0C-SR', asin: 'B0D66LK5NP', fuente: 'https://www.amazon.it/dp/B0D66LK5NP',
  },
  // ---------- Rilevatore di monossido di carbonio: modelli verificati su Amazon.it (8/12/2026) ----------
  {
    id: 'smartwares-fga-13041', nombre: 'Smartwares FGA-13041, rilevatore di monossido di carbonio', marca: 'Smartwares', tipo: 'Rilevatore di monossido di carbonio', nivel: 'basico',
    resumen: 'Rilevatore autonomo con display in ppm, sensore elettrochimico da 10 anni e 3 pile AA sostituibili. Il produttore indica la conformità alla EN 50291-1:2018 e un avviso per le concentrazioni basse che durano a lungo.',
    specs: [['Norma', 'EN 50291-1:2018 (dichiarazione di conformità del produttore)'], ['Durata del sensore', '10 anni (produttore)'], ['Alimentazione', '3 pile AA sostituibili (durata 3 anni secondo la scheda)'], ['Display', 'Sì, concentrazione in ppm'], ['Allarme', '85 dB'], ['Valutazione su Amazon', '4,5 su 5 con circa 5.900 recensioni (8/12/2026)']],
    pros: ['Display in ppm e avviso per basse concentrazioni persistenti', 'Conformità EN 50291-1:2018 documentata dal produttore', 'Pile AA comuni'],
    contras: ['Le pile vanno cambiate più volte nella vita del sensore', 'Non rileva fumo né fughe di gas metano o GPL'],
    idealPara: 'Chi vuole vedere sul display quanto CO c’è, anche sotto la soglia di allarme.',
    amazonQuery: 'Smartwares FGA-13041 rilevatore monossido di carbonio', asin: 'B09GKDQD8Y', fuente: 'https://www.smartwares.eu/it-it/smartwares-fga-13041-sensore-monossido-di-carbonio-fga--13041',
  },
  {
    id: 'heiman-hm-722esy', nombre: 'Heiman HM-722ESY, rilevatore di monossido di carbonio con display LCD', marca: 'Heiman', tipo: 'Rilevatore di monossido di carbonio', nivel: 'basico',
    resumen: 'Rilevatore con sensore elettrochimico da 10 anni, display LCD che mostra il livello di CO e LED per stato, allarme e batteria. Funziona con 2 pile AA sostituibili che, secondo la scheda, durano fino a 5 anni.',
    specs: [['Norma', 'EN 50291 (dichiarata nella scheda)'], ['Durata del sensore', '10 anni (produttore)'], ['Alimentazione', '2 pile AA sostituibili, fino a 5 anni (scheda)'], ['Display', 'LCD, livello di CO in tempo reale'], ['Montaggio', 'A parete o appoggiato'], ['Valutazione su Amazon', '4,5 su 5 con circa 3.200 recensioni (8/12/2026)']],
    pros: ['Pile che durano di più: meno cambi nella vita del sensore', 'Display LCD e pulsante Test/Silenzioso', 'Si può appoggiare, senza forare'],
    contras: ['Marchio meno conosciuto in Italia', 'Non rileva fumo né fughe di gas combustibile'],
    idealPara: 'Chi è in affitto e vuole un rilevatore da appoggiare, con pile di lunga durata.',
    amazonQuery: 'Heiman rilevatore monossido di carbonio display LCD', asin: 'B089SHHZ89', fuente: 'https://www.amazon.it/dp/B089SHHZ89',
  },
  {
    id: 'fireangel-fa6813', nombre: 'FireAngel FA6813, rilevatore di monossido di carbonio', marca: 'FireAngel', tipo: 'Rilevatore di monossido di carbonio', nivel: 'basico',
    resumen: 'Rilevatore compatto di un marchio specializzato, conforme alle EN 50291-1 e EN 50291-2 (anche camper e barca) e certificato BSI Kitemark. Sensore da 10 anni, 2 pile AA sostituibili incluse e memoria dell’allarme.',
    specs: [['Norma', 'EN 50291-1:2008 ed EN 50291-2:2019 (scheda), BSI Kitemark'], ['Durata del sensore', '10 anni (produttore)'], ['Alimentazione', '2 pile AA sostituibili (incluse)'], ['Memoria allarme', 'LED rosso se l’allarme è scattato negli ultimi 30 giorni'], ['Misure', '120 × 73 × 35,5 mm'], ['Valutazione su Amazon', '4,7 su 5 con circa 8.900 recensioni (8/12/2026)']],
    pros: ['Valutazione molto alta e molte recensioni su Amazon.it', 'Conforme anche alla EN 50291-2 per camper e barche', 'Memoria dell’allarme e modalità per silenziare l’avviso di batteria scarica per 8 ore'],
    contras: ['Niente display numerico in ppm: avvisa con suono e LED', 'Piccolo, facile da spostare e dimenticare'],
    idealPara: 'Chi vuole un modello di un marchio specializzato, anche per camper o barca.',
    amazonQuery: 'FireAngel FA6813 rilevatore monossido di carbonio', asin: 'B0CKWGSX22', fuente: 'https://www.amazon.it/dp/B0CKWGSX22',
  },
  // ---------- Guide: acqua, frigo, piano familiare (verificati su Amazon.it il 9/12/2026) ----------
  {
    id: 'katadyn-micropur-forte', nombre: 'Katadyn Micropur Forte MF 1T (100 compresse)', marca: 'Katadyn', tipo: 'Disinfettante per l’acqua', nivel: 'basico',
    resumen: 'Compresse al cloro-argento per disinfettare l’acqua da bere: una compressa per litro. Leggere, durano anni e affiancano bollitura e filtro come seconda protezione.',
    specs: [['Confezione', '4 blister da 25 compresse (100 totali)'], ['Dose', '1 compressa per 1 litro'], ['Tempo di azione', '30 minuti (secondo la scheda)'], ['Durata', '5 anni (secondo la scheda)'], ['Peso', '10 g']],
    pros: ['Leggere e compatte: stanno nello zaino 72 ore', 'Agiscono su batteri e virus se si rispetta il tempo di attesa', 'Conservano l’acqua limpida fino a 6 mesi secondo la scheda'],
    contras: ['Non eliminano le sostanze chimiche né rendono limpida l’acqua torbida: prima va filtrata', 'Lasciano un leggero sapore di cloro'],
    idealPara: 'Chi vuole un secondo metodo di potabilizzazione leggero, oltre al fornellino per bollire.',
    amazonQuery: 'Katadyn Micropur Forte MF 1T', asin: 'B006QJN2OA', fuente: 'https://www.amazon.it/dp/B006QJN2OA', destacado: 'Seconda protezione',
  },
  {
    id: 'arceli-termometro-frigo', nombre: 'ARCELI termometro digitale con sonda esterna', marca: 'ARCELI', tipo: 'Termometro per frigorifero', nivel: 'basico',
    resumen: 'Un termometro economico con sonda da 1 metro: lasci il sensore nel frigo o nel congelatore e leggi la temperatura senza aprire la porta. Serve a sapere se sei sopra i 4 °C.',
    specs: [['Intervallo di misura', 'da −50 a +110 °C'], ['Precisione', '±1 °C (secondo la scheda)'], ['Cavo', '100 cm'], ['Alimentazione', '2 pile LR44 incluse'], ['Valutazione su Amazon', '4,2 su 5 (oltre 1.000 recensioni)']],
    pros: ['Leggi la temperatura senza aprire il frigo', 'Costa pochi euro', 'Il cavo passa nella guarnizione della porta'],
    contras: ['Non registra minimi e massimi: guardalo di tanto in tanto', 'Il display è piccolo e non ha allarme'],
    idealPara: 'Chi vuole decidere cosa buttare dopo un blackout in base ai gradi e non a occhio.',
    amazonQuery: 'ARCELI termometro digitale sonda frigorifero', asin: 'B07CDCR2QX', fuente: 'https://www.amazon.it/dp/B07CDCR2QX',
  },
  {
    id: 'amazon-basics-cassetta-ignifuga', nombre: 'Amazon Basics cassetta ignifuga e impermeabile 6,2 L', marca: 'Amazon Basics', tipo: 'Cassetta per documenti', nivel: 'basico',
    resumen: 'Una cassetta con chiave per tenere in casa gli originali dei documenti: resiste al fuoco e all’immersione. Pesa troppo per lo zaino: in zaino vanno le copie.',
    specs: [['Capacità', '6,2 litri'], ['Resistenza al fuoco', 'classe UL 72 Class 350, 30 minuti (secondo la scheda)'], ['Impermeabilità', 'protegge anche dall’immersione (secondo la scheda)'], ['Interno', '21,6 × 30,0 × 9,5 cm'], ['Peso', '8,25 kg']],
    pros: ['Protegge gli originali da incendio e allagamento', 'Doppia chiave inclusa', 'Dimensioni adatte ai fogli A4 piegati'],
    contras: ['Pesante: non si porta via in un’evacuazione', 'La chiusura a chiave non regge a un’effrazione seria'],
    idealPara: 'Chi vive in zone a rischio alluvione o incendio e vuole salvare gli originali.',
    amazonQuery: 'Amazon Basics cassetta ignifuga impermeabile 6,2 L', asin: 'B0DPHT6M99', fuente: 'https://www.amazon.it/dp/B0DPHT6M99',
  },
  // ---------- Inverno: prodotti verificati su Amazon.it (11/12/2026) ----------
  {
    id: 'noco-boost-gb40', nombre: 'NOCO Boost GB40, avviatore di emergenza 1000 A', marca: 'NOCO', tipo: 'Avviatore di emergenza per auto', nivel: 'avanzado',
    resumen: 'Un avviatore al litio da tenere in auto: riparte la batteria a terra senza un’altra vettura e fa anche da power bank USB e da torcia. Il freddo scarica le batterie, e questo è il guaio che capita più spesso.',
    specs: [['Corrente di picco', '1000 A'], ['Motori', 'benzina fino a 6,0 L, diesel fino a 3,0 L'], ['Avviamenti con una carica', 'fino a 20 (produttore)'], ['Ricarica', 'USB-C, circa 3 ore'], ['Peso', '1,2 kg'], ['Valutazione su Amazon', '4,4 su 5 con oltre 100.000 recensioni (11/12/2026)']],
    pros: ['Funziona senza un’altra auto e con protezione da inversione di polarità', 'Fa anche da power bank USB e torcia con modalità SOS', 'Compatto, con grado di protezione IP65'],
    contras: ['Va ricaricato ogni tanto anche se non lo usi', 'Non adatto ai motori diesel più grandi di 3,0 L'],
    idealPara: 'Chi usa l’auto d’inverno al freddo, soprattutto in montagna o fuori città.',
    amazonQuery: 'NOCO Boost GB40 avviatore batteria 1000A', asin: 'B015TKUPIC', fuente: 'https://www.amazon.it/dp/B015TKUPIC', destacado: 'Per l’auto che non parte',
  },
  {
    id: 'cofit-pala-neve', nombre: 'COFIT pala da neve pieghevole in alluminio 120 cm', marca: 'COFIT', tipo: 'Pala da neve pieghevole', nivel: 'basico',
    resumen: 'Una pala smontabile che sta nel bagagliaio o dietro il sedile e serve a liberare le ruote, il tubo di scarico e il vialetto di casa.',
    specs: [['Materiale', 'lega di alluminio'], ['Lunghezze', '78 / 95 / 104 / 120 cm (assemblabile)'], ['Peso', 'circa 800 g'], ['Pezzo più lungo da smontata', 'circa 38 cm'], ['Valutazione su Amazon', '4,4 su 5 con oltre 2.000 recensioni (11/12/2026)']],
    pros: ['Leggera e smontabile: sta in qualsiasi bagagliaio', 'Quattro lunghezze di manico', 'Serve anche per terra, fango e sabbia'],
    contras: ['Per la neve alta e bagnata una pala grande da casa è più veloce', 'Il montaggio a pezzi va provato prima di averne bisogno'],
    idealPara: 'Il kit invernale dell’auto e il liberare il tubo di scarico se resti bloccato.',
    amazonQuery: 'COFIT pala neve pieghevole auto 120 cm', asin: 'B07W1ZNZ7H', fuente: 'https://www.amazon.it/dp/B07W1ZNZ7H',
  },
  {
    id: 'bramble-coperte-termiche', nombre: 'Bramble coperte termiche di emergenza, 10 pezzi (210 × 160 cm)', marca: 'Bramble', tipo: 'Coperta termica di emergenza', nivel: 'basico',
    resumen: 'Fogli isotermici che pesano pochi grammi e occupano quanto un pacchetto di fazzoletti. Trattengono il calore del corpo: stanno nel vano portaoggetti, nello zaino e nel kit di pronto soccorso.',
    specs: [['Confezione', '10 coperte'], ['Misura', '210 × 160 cm'], ['Materiale', 'film isolante in lamina (secondo la scheda)'], ['Ingombro', 'si piega in un piccolo quadrato'], ['Valutazione su Amazon', '4,7 su 5 con oltre 5.000 recensioni (11/12/2026)']],
    pros: ['Costano pochissimo per coperta', 'Leggere e compatte: una per persona in ogni kit', 'Utili contro l’ipotermia in attesa dei soccorsi'],
    contras: ['Non sostituiscono coperte e sacchi a pelo: isolano poco dal freddo del pavimento o del sedile', 'Si strappano e fanno rumore'],
    idealPara: 'Auto, zaino e kit domestico: una scorta di poche euro per tutta la famiglia.',
    amazonQuery: 'Bramble coperte termiche emergenza 210x160', asin: 'B01M19HAEB', fuente: 'https://www.amazon.it/dp/B01M19HAEB',
  },
  {
    id: 'goodyear-star-gripper', nombre: 'Goodyear Star Gripper, calze da neve omologate EN 16662-1', marca: 'Goodyear', tipo: 'Calze da neve', nivel: 'basico',
    resumen: 'Due calze in tessuto da infilare sulle ruote motrici al posto delle catene. Omologate EN 16662-1:2020, valgono come catene dove c’è l’obbligo di averle a bordo. Si montano in pochi minuti e si lavano.',
    specs: [['Omologazione', 'EN 16662-1:2020'], ['Velocità massima', '40 km/h (produttore)'], ['Taglie', 'sei, per cerchi fino a 22 pollici; la scheda collegata mostra la taglia L (R14-R20)'], ['Contenuto', 'due calze e guanti'], ['Valutazione su Amazon', '4,6 su 5 con oltre 2.000 recensioni (11/12/2026)']],
    pros: ['Più facili da montare delle catene metalliche', 'Poco ingombro e peso', 'Lavabili e riutilizzabili'],
    contras: ['Non vanno usate a lungo sull’asfalto asciutto, si consumano', 'La taglia dipende dalla gomma: controlla la tabella sulla scheda Amazon prima di ordinare'],
    idealPara: 'Chi viaggia ogni tanto su strade con obbligo di catene a bordo e non vuole imparare a montare le catene metalliche.',
    amazonQuery: 'Goodyear Star Gripper calze da neve EN 16662-1', asin: 'B0CCDGY1GN', fuente: 'https://www.amazon.it/dp/B0CCDGY1GN',
  },
  {
    id: 'lyvanas-raschietto-guanto', nombre: 'LYVANAS raschietto per ghiaccio con guanto', marca: 'LYVANAS', tipo: 'Raschietto per ghiaccio', nivel: 'basico',
    resumen: 'Un raschietto con bordo largo e un guanto impermeabile integrato: le mani restano all’asciutto e al caldo mentre liberi parabrezza e specchietti.',
    specs: [['Tipo', 'raschietto con guanto integrato'], ['Funzioni', 'bordo largo per il ghiaccio, retro rompighiaccio'], ['Guanto', 'impermeabile, con elastico di chiusura'], ['Valutazione su Amazon', '4,4 su 5 con oltre 1.000 recensioni (11/12/2026)']],
    pros: ['Mani al caldo e all’asciutto', 'Costa pochi euro', 'Il retro rompe il ghiaccio più duro'],
    contras: ['Plastica: con -15 °C può rovinarsi se si forza', 'Non scioglie il ghiaccio, lo toglie solo'],
    idealPara: 'Chi lascia l’auto all’aperto e la mattina trova il parabrezza gelato.',
    amazonQuery: 'LYVANAS raschietto ghiaccio guanto', asin: 'B0BCQ8VYCS', fuente: 'https://www.amazon.it/dp/B0BCQ8VYCS',
  },
  {
    id: 'blukar-lanterna-60-led', nombre: 'Blukar lampada da campeggio ricaricabile, 60 LED', marca: 'Blukar', tipo: 'Lanterna LED ricaricabile', nivel: 'basico',
    resumen: 'Una lanterna a luce diffusa con batteria USB-C: illumina una stanza al posto delle candele, che in un blackout sono un rischio d’incendio. Ha anche una modalità SOS.',
    specs: [['Batteria', '3600 mAh, ricarica USB-C'], ['Autonomia', 'oltre 10 ore a piena carica (produttore)'], ['Modalità', '7, tra cui SOS e stroboscopica'], ['Luce', '60 LED, diffusa a 360°'], ['Valutazione su Amazon', '4,7 su 5 con oltre 8.000 recensioni (11/12/2026)']],
    pros: ['Illumina una stanza senza fiamme libere', 'Si appende o si appoggia', 'Ricaricabile da power bank'],
    contras: ['Non è una torcia a fascio: per camminare fuori serve una frontale', 'Se la batteria si scarica non ha pile di ricambio'],
    idealPara: 'La stanza dove la famiglia passa un blackout invernale.',
    amazonQuery: 'Blukar lampada campeggio ricaricabile 60 LED', asin: 'B09XXQC2K3', fuente: 'https://www.amazon.it/dp/B09XXQC2K3',
  },
  // ---------- Dispensa a lungo termine (conserve): verificati su Amazon.it (11/12/2026) ----------
  {
    id: 'westmark-apriscatole-professionale', nombre: 'Westmark apriscatole professionale', marca: 'Westmark', tipo: 'Apriscatole manuale', nivel: 'basico',
    resumen: 'Un apriscatole manuale robusto, pensato anche per uso commerciale e per lattine grandi: niente corrente, niente pile, e regge centinaia di aperture.',
    specs: [['Tipo', 'Manuale, a manopola'], ['Uso', 'Anche lattine di grandi dimensioni (produttore)'], ['Valutazione su Amazon', '4,5 su 5 con oltre 1.400 recensioni (11/12/2026)']],
    pros: ['Funziona senza elettricità', 'Più solido dei modelli da pochi euro', 'Adatto anche alle latte grandi da ristorazione'],
    contras: ['Più caro di un apriscatole base', 'Lavalo e asciugalo a mano perché la lama duri'],
    idealPara: 'Una dispensa da 250 lattine: un apriscatole rotto è un problema serio. Tienine due.',
    amazonQuery: 'Westmark apriscatole professionale', asin: 'B00154EEAW', fuente: 'https://www.amazon.it/dp/B00154EEAW',
  },
  {
    id: 'garronda-secchio-30l', nombre: 'Garronda secchio con coperchio 30 L per alimenti', marca: 'Garronda', tipo: 'Secchio per alimenti', nivel: 'avanzado',
    resumen: 'Secchio in plastica da 30 litri con coperchio, venduto per la conservazione di prodotti alimentari: per spostare riso, pasta, farina e avena dal sacchetto a un contenitore chiuso.',
    specs: [['Capacità', '30 L'], ['Uso', 'Conservazione di prodotti alimentari (produttore)'], ['Valutazione su Amazon', '4,5 su 5 con oltre 500 recensioni (11/12/2026)']],
    pros: ['Protegge da umidità, luce e insetti', 'Impilabile in cantina o ripostiglio', 'Ci stanno circa 20 kg di riso (indicativo)'],
    contras: ['Pieno di riso supera i 20 kg: mettilo in basso', 'Per legumi e farina aggiungi una bustina assorbiumidità e aprilo poco'],
    idealPara: 'La base secca della dispensa: riso, pasta e avena al riparo per anni.',
    amazonQuery: 'Garronda secchio coperchio 30 L alimenti', asin: 'B0CXHTMFQ5', fuente: 'https://www.amazon.it/dp/B0CXHTMFQ5',
  },
  {
    id: 'bingohive-organizer-lattine', nombre: 'BingoHive organizer lattine per dispensa a 3 livelli', marca: 'BingoHive', tipo: 'Organizer per lattine', nivel: 'avanzado',
    resumen: 'Scaffale componibile a rampe inclinate: carichi le lattine da dietro ed escono davanti, così la più vecchia si consuma per prima (FIFO) senza spostare niente.',
    specs: [['Formato', '3 livelli, componibile'], ['Funzione', 'Rotazione automatica FIFO'], ['Valutazione su Amazon', '4,3 su 5 con oltre 170 recensioni (11/12/2026)']],
    pros: ['Rotazione FIFO automatica', 'Vedi a colpo d’occhio cosa manca', 'Componibile'],
    contras: ['Non adatto a barattoli molto alti o vasetti di vetro grandi', 'Plastica: per centinaia di lattine servono anche scaffali robusti'],
    idealPara: 'Lo strato di conserve che usi ogni settimana, in cucina o in dispensa.',
    amazonQuery: 'organizer lattine dispensa 3 livelli componibile', asin: 'B0FJFQVYC1', fuente: 'https://www.amazon.it/dp/B0FJFQVYC1',
  },
  {
    id: 'multicentrum-adulti-90', nombre: 'Multicentrum Adulti, multivitaminico (90 compresse)', marca: 'Multicentrum', tipo: 'Multivitaminico', nivel: 'avanzado',
    resumen: 'Integratore multivitaminico e multiminerale con vitamine del gruppo B, C e D e minerali: un’assicurazione economica contro le carenze tipiche di una dieta di conserve.',
    specs: [['Formato', '90 compresse (circa 3 mesi a 1 al giorno)'], ['Contiene', 'Vitamine B, C, D e minerali (produttore)'], ['Valutazione su Amazon', '4,6 su 5 con oltre 4.000 recensioni (11/12/2026)']],
    pros: ['Copre vitamina C e D, i buchi più seri della dispensa', 'Compresse piccole e stabili all’asciutto'],
    contras: ['Non sostituisce una dieta varia', 'Per 6 mesi servono due confezioni; controlla la scadenza e ruotale'],
    idealPara: 'Chi tiene una dispensa di 6 mesi e vuole chiudere il buco di vitamina C e D.',
    amazonQuery: 'Multicentrum Adulti 90 compresse', asin: 'B01MU4E73A', fuente: 'https://www.amazon.it/dp/B01MU4E73A',
  },
  {
    id: 'disano-latte-polvere-1kg', nombre: 'Disano latte intero in polvere istantaneo (1 kg)', marca: 'Disano', tipo: 'Latte in polvere', nivel: 'avanzado',
    resumen: 'Latte intero in polvere in confezione da 1 kg: calcio, proteine e calorie che durano mesi senza frigorifero, da bere, per cucinare o per il porridge.',
    specs: [['Formato', '1 kg'], ['Tipo', 'Latte intero in polvere istantaneo'], ['Valutazione su Amazon', '4,6 su 5 con oltre 200 recensioni (11/12/2026)']],
    pros: ['Calcio e proteine per mesi', 'Occupa poco spazio', 'Utile anche per caffè, cacao e dolci'],
    contras: ['Una volta aperto prende umidità: travasalo in un barattolo ermetico', 'Serve acqua potabile per ricostituirlo'],
    idealPara: 'Il latticino della dispensa lunga: circa 30–35 g al giorno a persona, 6 kg in sei mesi.',
    amazonQuery: 'latte intero in polvere 1 kg', asin: 'B09RWZPGVK', fuente: 'https://www.amazon.it/dp/B09RWZPGVK',
  },
  // ---------- Archivio offline (SSD, disco, schede): verificati su Amazon.it (11/12/2026) ----------
  {
    id: 'sandisk-extreme-ssd-2tb', nombre: 'SanDisk Extreme SSD portatile 2 TB (IP65)', marca: 'SanDisk', tipo: 'SSD portatile robusto', nivel: 'avanzado',
    resumen: 'SSD esterno NVMe in involucro di silicone, con protezione contro acqua e polvere dichiarata dal produttore: il disco principale dell’archivio, quello che porti via e usi ogni giorno.',
    specs: [['Capacità', '2 TB'], ['Protezione', 'IP65 (acqua e polvere), resistente a cadute fino a 3 m (produttore)'], ['Velocità', 'lettura fino a 1.050 MB/s, scrittura fino a 1.000 MB/s'], ['Crittografia', 'hardware AES a 256 bit con password (Windows e macOS)'], ['Valutazione su Amazon', '4,7 su 5 con oltre 3.600 recensioni (11/12/2026)']],
    pros: ['Nessuna parte meccanica da rovinare con un urto', 'Piccolo come un pacchetto di carte, entra in un marsupio', 'Con un cavo USB-C si collega anche a molti smartphone Android'],
    contras: ['Da tenere spento non è un archivio eterno: va riacceso e controllato (vedi il piano di manutenzione)', 'Costa più di un disco meccanico di pari capacità'],
    idealPara: 'Il livello “famiglia” e l’archivio completo: tutto l’archivio in un oggetto da zaino.',
    amazonQuery: 'SanDisk Extreme SSD portatile 2TB IP65', asin: 'B0C59G53GS', fuente: 'https://www.amazon.it/dp/B0C59G53GS',
  },
  {
    id: 'lacie-rugged-hdd-2tb-usbc', nombre: 'LaCie Rugged hard disk portatile 2 TB (USB-C)', marca: 'LaCie', tipo: 'Hard disk portatile robusto', nivel: 'avanzado',
    resumen: 'Disco meccanico da 2,5 pollici con paraurti in gomma, per la seconda copia dell’archivio: costa meno al terabyte e non soffre il problema della carica che svanisce delle memorie flash.',
    specs: [['Capacità', '2 TB'], ['Protezione', 'IP52, cadute fino a 1,2 m (MIL-STD-810F), resistenza allo schiacciamento di 1 t (produttore)'], ['Interfaccia', 'USB-C (USB 3.x)'], ['Crittografia', 'hardware AES a 256 bit con password'], ['Valutazione su Amazon', '4,6 su 5 con oltre 2.300 recensioni (11/12/2026)']],
    pros: ['Ottimo per la copia “fredda” in un secondo luogo', 'Prezzo per TB più basso dell’SSD', 'Paraurti e struttura rinforzata'],
    contras: ['Ha parti in movimento: mai urtarlo mentre gira', 'Più lento, più pesante e più assetato di un SSD (si alimenta dalla porta USB)'],
    idealPara: 'La copia di riserva da tenere in un altro luogo (cassetta, casa di un parente), da accendere ogni 6 mesi.',
    amazonQuery: 'LaCie Rugged 2TB USB-C hard disk portatile', asin: 'B01N99Q637', fuente: 'https://www.amazon.it/dp/B01N99Q637',
  },
  {
    id: 'sandisk-extreme-microsd-256', nombre: 'SanDisk Extreme microSDXC 256 GB con adattatore SD', marca: 'SanDisk', tipo: 'Scheda microSD', nivel: 'basico',
    resumen: 'La scheda per il livello “tascabile”: Wikipedia in italiano, mappe d’Italia, guide e documenti in un oggetto grande come un’unghia, da infilare nel portafoglio o nel kit 72 ore.',
    specs: [['Capacità', '256 GB'], ['Classi', 'A2, U3, V30, UHS-I'], ['Velocità', 'lettura fino a 190 MB/s'], ['Resistenza', 'temperature estreme, acqua, urti e raggi X (produttore)'], ['Valutazione su Amazon', '4,7 su 5 con oltre 122.000 recensioni (11/12/2026)']],
    pros: ['Costa pochissimo e si duplica facilmente (una copia in zaino, una in macchina)', 'Si legge con lettore USB-C, con molti telefoni Android e con tablet e portatili con slot', 'Include l’adattatore SD'],
    contras: ['È un contenitore piccolo e facile da perdere: tienila in un astuccio', 'Memoria flash: anche le schede vanno riaccese e verificate'],
    idealPara: 'Il “kit essenziale” da portare sempre e da duplicare più volte.',
    amazonQuery: 'SanDisk Extreme microSD 256GB A2 U3', asin: 'B09X7CRKRZ', fuente: 'https://www.amazon.it/dp/B09X7CRKRZ',
  },
  {
    id: 'ugreen-lettore-schede-usbc', nombre: 'UGREEN lettore di schede SD e microSD (USB-C e USB-A)', marca: 'UGREEN', tipo: 'Lettore di schede', nivel: 'basico',
    resumen: 'Lettore di schede con doppio connettore, USB-C e USB-A: serve per leggere microSD e SD da portatili, tablet e telefoni con porta USB-C.',
    specs: [['Schede', 'SD, microSD (TF)'], ['Connettori', 'USB-C e USB 3.0 (USB-A)'], ['Corpo', 'alluminio con cappuccio protettivo'], ['Valutazione su Amazon', '4,6 su 5 con oltre 25.000 recensioni (11/12/2026)']],
    pros: ['Funziona con computer e smartphone senza adattatori in più', 'Compatto: sta nel portachiavi o nell’astuccio della scheda', 'Costa poco: ne puoi tenere due'],
    contras: ['Il supporto sul telefono dipende dal modello (serve la modalità OTG): provalo prima del blackout', 'Con telefoni senza USB-C serve un adattatore'],
    idealPara: 'Il ponte tra la scheda microSD e qualsiasi dispositivo che ti resta funzionante.',
    amazonQuery: 'UGREEN lettore schede SD microSD USB-C USB 3.0', asin: 'B07D1J88CF', fuente: 'https://www.amazon.it/dp/B07D1J88CF',
  },
  {
    id: 'ugreen-custodia-hdd-25', nombre: 'UGREEN custodia rigida per hard disk 2,5" (EVA)', marca: 'UGREEN', tipo: 'Custodia rigida per dischi', nivel: 'basico',
    resumen: 'Custodia rigida in EVA con imbottitura, descritta dal produttore come impermeabile, con scomparti per disco, cavi e schede: protegge dagli urti e dagli spruzzi, ma non è un contenitore stagno certificato.',
    specs: [['Misure interne', '16 × 8,5 × 3 cm (produttore)'], ['Materiale', 'EVA rigido con 3 strati di schiuma'], ['Chiusura', 'doppia cerniera'], ['Valutazione su Amazon', '4,6 su 5 con oltre 13.000 recensioni (11/12/2026)']],
    pros: ['Tiene insieme disco, cavo e lettore di schede', 'Sta in uno zaino o nel kit 72 ore', 'Costa pochissimo'],
    contras: ['Non è una scatola stagna: per l’acqua mettila dentro un sacchetto ermetico', 'Controlla che il tuo disco rientri nelle misure interne'],
    idealPara: 'Tenere insieme disco, cavi e schede in un solo oggetto, pronto da prendere nella fuga.',
    amazonQuery: 'UGREEN custodia rigida hard disk esterno 2.5', asin: 'B072HJ4FTX', fuente: 'https://www.amazon.it/dp/B072HJ4FTX',
  },
  // ---------- Primo soccorso in casa: prodotti verificati su Amazon.it (12/12/2026) ----------
  {
    id: 'aiesi-kit-termometro-disinfettante', nombre: 'AIESI kit di pronto soccorso con termometro e disinfettante', marca: 'AIESI', tipo: 'Kit di primo soccorso', nivel: 'basico',
    resumen: 'Borsa di medicazione già assemblata, pensata per casa, auto e viaggio: un buon punto di partenza da completare con i tuoi farmaci e i tuoi dispositivi.',
    specs: [['Formato', 'Borsa di emergenza con termometro e disinfettante (scheda del venditore)'], ['Produzione', 'Made in Italy (scheda del venditore)'], ['Valutazione su Amazon', '4,6 su 5 con oltre 14.000 recensioni (12/12/2026)']],
    pros: ['Pronto all’uso: apri e hai già il necessario per piccole ferite', 'Compatto, sta in auto o in un cassetto', 'Molto ben valutato'],
    contras: ['Non sostituisce i farmaci personali', 'Controlla le scadenze e integra con le voci della checklist'],
    idealPara: 'Chi parte da zero e vuole una dotazione base per casa e auto.',
    amazonQuery: 'AIESI kit pronto soccorso termometro disinfettante', asin: 'B07DHMVWNR', fuente: 'https://www.amazon.it/dp/B07DHMVWNR', destacado: 'Per iniziare',
  },
  {
    id: 'aiesi-cassetta-allegato-2-borsa', nombre: 'AIESI cassetta di pronto soccorso (borsa) Allegato 2 completo', marca: 'AIESI', tipo: 'Kit di primo soccorso', nivel: 'basico',
    resumen: 'Dotazione più ricca, costruita sull’elenco dell’Allegato 2 del DM 388/2003 (aziende con meno di 3 lavoratori): in casa non è obbligatoria, ma è un buon riferimento per avere tutto il materiale essenziale.',
    specs: [['Riferimento', 'Allegato 2 del DM 388/2003 (scheda del venditore)'], ['Formato', 'Borsa'], ['Valutazione su Amazon', '4,6 su 5 con oltre 3.600 recensioni (12/12/2026)']],
    pros: ['Più completa di un kit da viaggio', 'Contenuto organizzato e riconoscibile', 'Si può usare anche come reintegro dei materiali'],
    contras: ['Contiene materiale pensato per un luogo di lavoro, non farmaci di uso familiare', 'Va conservata in un posto asciutto e controllata ogni sei mesi'],
    idealPara: 'Famiglie che vogliono una dotazione completa e standardizzata.',
    amazonQuery: 'AIESI cassetta pronto soccorso allegato 2 borsa', asin: 'B07BB62WHY', fuente: 'https://www.amazon.it/dp/B07BB62WHY',
  },
  {
    id: 'bramble-coperte-termiche-10', nombre: 'Bramble 10 coperte termiche di emergenza 210 × 160 cm', marca: 'Bramble', tipo: 'Coperta isotermica', nivel: 'basico',
    resumen: 'Dieci coperte isotermiche oro e argento per tenere al caldo chi ha freddo, è in shock o aspetta i soccorsi: pesano pochissimo e occupano quasi nulla.',
    specs: [['Misure', '210 × 160 cm'], ['Confezione', '10 pezzi'], ['Valutazione su Amazon', '4,7 su 5 con oltre 5.000 recensioni (12/12/2026)']],
    pros: ['Una per ogni persona, anche in auto e nello zaino', 'Ingombro e peso minimi', 'Prezzo molto basso per pezzo'],
    contras: ['Monouso o poco più: si strappa facilmente', 'Non sostituisce coperte e sacchi a pelo'],
    idealPara: 'Zaino 72 ore, auto, kit invernale e cassetta di casa.',
    amazonQuery: 'Bramble coperte termiche emergenza 10 pezzi', asin: 'B01M19HAEB', fuente: 'https://www.amazon.it/dp/B01M19HAEB',
  },
  {
    id: 'braun-termometro-stick', nombre: 'Braun High Speed termometro digitale a stick', marca: 'Braun', tipo: 'Termometro digitale', nivel: 'basico',
    resumen: 'Termometro a stick multisito, semplice e con pochi componenti: lo trovi pronto anche quando è l’unico strumento utile per capire se una febbre sta salendo.',
    specs: [['Tipo', 'Termometro digitale a stick, multisito (scheda del venditore)'], ['Alimentazione', 'Pila sostituibile'], ['Valutazione su Amazon', '4,2 su 5 con oltre 13.000 recensioni (12/12/2026)']],
    pros: ['Costa poco e si trova ovunque', 'Pochi componenti, nessuna ricarica', 'Misura anche in condizioni di blackout'],
    contras: ['Richiede qualche decina di secondi per misurare', 'Per i neonati chiedi indicazioni al pediatra'],
    idealPara: 'Chi vuole un termometro semplice e affidabile da tenere sempre nella cassetta.',
    amazonQuery: 'Braun termometro digitale stick', asin: 'B000FHC0QK', fuente: 'https://www.amazon.it/dp/B000FHC0QK',
  },
  {
    id: 'healthcare-amazon-guanti-nitrile-blu', nombre: 'Healthcare by Amazon guanti monouso in nitrile blu (senza polvere, senza lattice)', marca: 'Healthcare by Amazon', tipo: 'Guanti monouso in nitrile', nivel: 'basico',
    resumen: 'Guanti monouso in nitrile senza lattice e senza polvere: servono a proteggere te e chi aiuti quando c’è sangue o secrezioni.',
    specs: [['Materiale', 'Nitrile, senza polvere e senza lattice'], ['Taglia', 'L (disponibili altre taglie)'], ['Valutazione su Amazon', '4,5 su 5 con oltre 10.000 recensioni (12/12/2026)']],
    pros: ['Adatti a chi è allergico al lattice', 'Ne servono sempre più paia in un’emergenza', 'Costo bassissimo'],
    contras: ['Scegli la taglia giusta, altrimenti si strappano', 'Una volta usati vanno buttati'],
    idealPara: 'Qualsiasi cassetta di casa, auto o zaino.',
    amazonQuery: 'guanti nitrile monouso senza polvere', asin: 'B07TG89CCW', fuente: 'https://www.amazon.it/dp/B07TG89CCW',
  },
];

export const prodById = (id: string) => {
  const p = PRODUCTOS.find((x) => x.id === id);
  if (!p) throw new Error(`Prodotto sconosciuto: ${id}`);
  return p;
};


/** Foto generica del TIPO di prodotto (non di un modello specifico).
 *  Ogni nuovo `tipo` richiede una voce qui e, se manca, un'illustrazione
 *  `src/assets/photos/prod-*.jpg`. Un tipo senza voce usa `prod-generico`
 *  (scatola neutra), mai la foto di un altro prodotto.
 *  Guida: /workspace/README-ilustraciones.md
 *  TODO: quando l'account Amazon Affiliazione avrà 3 vendite e accesso a PA-API o SiteStripe,
 *  sostituire queste immagini con quelle ufficiali del produttore/Amazon.
 *  Non copiare né fare hotlink delle foto di Amazon fino ad allora (policy di Amazon). */
export const TIPO_PHOTO: Record<string, { key: string; alt: string }> = {
  'Power station portatile': { key: 'prod-estacion', alt: 'Power station portatile generica, senza marchio' },
  'Radio di emergenza': { key: 'prod-radio', alt: 'Radio di emergenza a manovella generica, senza marchio' },
  'Torcia frontale': { key: 'prod-linterna', alt: 'Torcia frontale generica, senza marchio' },
  'Contenitore per l’acqua': { key: 'prod-bidon', alt: 'Tanica d’acqua per alimenti con rubinetto, generica' },
  'Acqua confezionata a lunga conservazione': { key: 'prod-agua', alt: 'Acqua confezionata di emergenza, confezioni generiche' },
  'Filtro per l’acqua portatile': { key: 'prod-filtro', alt: 'Filtro per l’acqua portatile generico, senza marchio' },
  'Power bank': { key: 'prod-powerbank', alt: 'Power bank generico, senza marchio' },
  'Calendario dell’Avvento': { key: 'prod-kalender', alt: 'Calendario dell’Avvento, immagine generica senza marchio' },
  'Cibo di emergenza': { key: 'prod-comida', alt: 'Razioni di cibo di emergenza in confezione generica' },
  'Acciarino': { key: 'prod-feuerstahl', alt: 'Acciarino con raschietto, immagine generica senza marchio' },
  'Coltellino multiuso': { key: 'prod-navaja', alt: 'Coltellino multiuso, immagine generica senza marchio' },
  'Kit di primo soccorso': { key: 'prod-kit-primo-soccorso', alt: 'Kit di primo soccorso, immagine generica senza marchio' },
  'Coperta isotermica': { key: 'prod-coperta-isotermica', alt: 'Coperta isotermica oro e argento ripiegata, immagine generica senza marchio' },
  'Termometro digitale': { key: 'prod-termometro', alt: 'Termometro digitale a stick, immagine generica senza marchio' },
  'Guanti monouso in nitrile': { key: 'prod-guanti', alt: 'Scatola di guanti monouso in nitrile, immagine generica senza marchio' },
  'Rilevatore di monossido di carbonio': { key: 'prod-co', alt: 'Rilevatore di monossido di carbonio con display, immagine generica senza marchio' },
};
// Tipi della dispensa di conserve: senza illustrazione propria per ora; usano la scatola generica con un alt specifico.
Object.assign(TIPO_PHOTO, {
  'SSD portatile robusto': { key: 'prod-generico', alt: 'SSD portatile robusto, illustrazione senza marchio' },
  'Hard disk portatile robusto': { key: 'prod-generico', alt: 'Hard disk portatile robusto, illustrazione senza marchio' },
  'Scheda microSD': { key: 'prod-generico', alt: 'Scheda microSD, illustrazione senza marchio' },
  'Lettore di schede': { key: 'prod-generico', alt: 'Lettore di schede SD, illustrazione senza marchio' },
  'Custodia rigida per dischi': { key: 'prod-generico', alt: 'Custodia rigida per dischi, illustrazione senza marchio' },
  'Apriscatole manuale': { key: 'prod-generico', alt: 'Apriscatole manuale generico, illustrazione senza marchio' },
  'Secchio per alimenti': { key: 'prod-generico', alt: 'Secchio con coperchio per alimenti, illustrazione senza marchio' },
  'Organizer per lattine': { key: 'prod-generico', alt: 'Organizer per lattine da dispensa, illustrazione senza marchio' },
  'Multivitaminico': { key: 'prod-generico', alt: 'Multivitaminico in compresse, illustrazione senza marchio' },
  'Latte in polvere': { key: 'prod-generico', alt: 'Latte in polvere in confezione, illustrazione senza marchio' },
});
const GENERIC_PHOTO = { key: 'prod-generico', alt: 'Prodotto generico, immagine senza marca' };
const tipiSenzaFoto = [...new Set(PRODUCTOS.map((p) => p.tipo))].filter((t) => !TIPO_PHOTO[t]);
if (tipiSenzaFoto.length) {
  console.warn(`[tipoPhoto] tipi senza illustrazione propria (fallback prod-generico): ${tipiSenzaFoto.join(', ')}. Vedi /workspace/README-ilustraciones.md`);
}
export function tipoPhoto(tipo: string) {
  const mapped = TIPO_PHOTO[tipo];
  if (mapped) return mapped;
  console.warn(`[tipoPhoto] manca l'illustrazione per tipo="${tipo}" — si usa la scatola generica. Aggiungi una voce in TIPO_PHOTO (vedi /workspace/README-ilustraciones.md).`);
  return GENERIC_PHOTO;
}
