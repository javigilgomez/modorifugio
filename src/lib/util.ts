export const stepText = (s: string | { t: string; d?: string; critico?: boolean }) => (typeof s === 'string' ? { t: s } : s);
export const fmtDate = (d: Date) => d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
export const strip = (s: string) => s.replace(/<[^>]+>/g, '');
/** "a ___" nei titoli di Preparati per rischio */
export const PARA: Record<string, string> = {
  blackout: 'un blackout', alluvione: 'un’alluvione o una frana', 'internet-down-globale': 'un down globale di internet',
  'attacco-informatico': 'un attacco informatico', terremoto: 'un terremoto', 'incendio-boschivo': 'un incendio boschivo', 'ondata-di-calore': 'un’ondata di calore',
  'ondata-di-freddo': 'un’ondata di gelo o una nevicata', 'interruzione-idrica': 'un’interruzione dell’acqua', evacuazione: 'un’evacuazione',
  'emergenza-nucleare': 'un’emergenza nucleare', pandemia: 'una pandemia', 'scaffali-vuoti': 'una crisi di approvvigionamento', disordini: 'disordini e tensioni in strada', 'tempesta-solare': 'una tempesta solare', 'ia-fuori-controllo': 'abusi o guasti dei sistemi di intelligenza artificiale',
  'attacco-chimico': 'un incidente o attacco chimico', 'eruzione-vulcanica': 'un’eruzione vulcanica',
  'alluvione-allerta-rossa': 'un’allerta rossa per alluvione', 'terremoto-in-casa': 'un terremoto mentre sei in casa',
};
