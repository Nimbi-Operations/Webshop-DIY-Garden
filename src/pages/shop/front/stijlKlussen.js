// Alles van de stijl Klussen dat de winkel gebruikt, in één apart bestand (laden via front/stijlen.js).
import { klussenCss, klussenVorm } from './klussenCss';
import { nieuweVorm } from './vorm';

export { KlussenHeader, KlussenFooter } from './KlussenChrome';
export { KlussenProductGrid } from './KlussenCards';
export { KlussenProductView } from './KlussenProduct';
export { KlussenProject } from './KlussenProject';
export { KlussenCategoryHead, renderKlussenSection, KLUSSEN_SECTION_TYPES, isKlusVerhaal } from './KlussenSections';
export const css = (scope, layout) => klussenCss(scope, nieuweVorm(layout)) + (nieuweVorm(layout) ? klussenVorm(scope) : '');
export { variantLabel as keuzeNaam } from './klussenKit';
