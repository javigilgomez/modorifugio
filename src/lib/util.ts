export const stepText = (s: string | { t: string; d?: string; critico?: boolean }) => (typeof s === 'string' ? { t: s } : s);
export const fmtDate = (d: Date) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
export const strip = (s: string) => s.replace(/<[^>]+>/g, '');
/** "para ___" en títulos de Prepárate por riesgo */
export const PARA: Record<string, string> = {
  apagon: 'un apagón', 'alluvione': 'una DANA o inundación', 'internet-down-globale': 'una caída mundial de internet',
  ciberataque: 'un ciberataque', terremoto: 'un terremoto', 'incendio-boschivo': 'un incendio forestal', 'ondata-di-calore': 'una ola de calor',
  'ondata-di-freddo': 'una ola de frío o nevada', 'interruzione-idrica': 'un corte de agua', evacuacion: 'una evacuación',
  'emergenza-nucleare': 'una emergencia nuclear', pandemia: 'una pandemia', desabastecimiento: 'una crisis de abastecimiento', disturbios: 'disordini', 'tempesta-solare': 'una tormenta solar', 'ia-fuori-controllo': 'un abuso o un fallo de sistemas de inteligencia artificial',
};
