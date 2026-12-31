// Stijl Doe-het-zelf en tuin (layout 'klussen'): pure hulpjes voor kaarten, productpagina en categoriekop. Geen
// API-verzoeken, geen DOM: los te testen. Alles werkt met wat het productmodel al heeft
// (varianten, kenmerken uit de feed, facetten); er komt niets bij wat de winkel niet zelf weet.

import { tNL, tNLt } from '../../../i18n/tNL';

const clean = (v) => String(v ?? '').trim();
const uniq = (list) => [...new Set((Array.isArray(list) ? list : []).map(clean).filter(Boolean))];
const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));

/**
 * Een klus in stappen uit de tekst van een sectie: alinea's met een lege regel ertussen. De eerste is de inleiding, elke
 * volgende een stap met op de eerste regel de naam. Een product hoort bij de eerste stap die het eerste woord van zijn
 * naam noemt; wat nergens bij hoort, staat in rest. → { intro, stappen: [{ titel, tekst, producten }], rest }
 */
export function klusStappen(tekst, producten = []) {
  const [intro = '', ...delen] = String(tekst || '').split(/\n\s*\n/).map(clean).filter(Boolean);
  const stappen = delen.map((d) => { const [titel, ...r] = d.split('\n').map(clean); return { titel, tekst: r.join(' '), producten: [] }; });
  const rest = [];
  for (const p of producten || []) {
    const woord = (clean(p?.title).toLowerCase().match(/[\p{L}]{4,}/u) || [])[0];
    const s = woord && stappen.find((x) => `${x.titel} ${x.tekst}`.toLowerCase().includes(woord));
    if (s) s.producten.push(p); else rest.push(p);
  }
  return { intro, stappen, rest };
}

/** Gaat de keuze tussen varianten over een accu (los of met accu)? */
export const isAccuChoice = (sizes) => uniq(sizes).some((s) => /accu/i.test(s)) && uniq(sizes).length > 1;

/**
 * Naam boven de variantkeuze: wat de klant kiest. Accu's en sets heten "Uitvoering", liters "Inhoud", maten in
 * mm/cm/m en doorsnedes "Maat", kledingmaten ook "Maat". Anders "Uitvoering".
 */
export function variantLabel(sizes) {
  const list = uniq(sizes);
  if (!list.length) return tNL("Uitvoering");
  if (list.some((s) => /accu|set|stuks|delig/i.test(s))) return tNL("Uitvoering");
  if (list.every((s) => /(\d\s*(ml|liter|l)\b)/i.test(s))) return tNL("Inhoud");
  if (list.every((s) => /(\d\s*(mm|cm|m|meter)\b)|ø|^(xxs|xs|s|m|l|xl|xxl|\d{2})$/i.test(s))) return tNL("Maat");
  return tNL("Uitvoering");
}

/**
 * Korte regel over de varianten op een kaart: "Los of met accu", "3 m, 5 m of 8 m" (korte maten, hoogstens 4) of
 * "In 3 uitvoeringen". Eén variant of geen: null.
 */
export function variantSummary(sizes) {
  const list = uniq(sizes);
  if (list.length < 2) return null;
  if (isAccuChoice(list)) return list.some((s) => /zonder accu/i.test(s)) ? tNL("Los of met accu") : tNLt`In ${list.length} uitvoeringen`;
  if (list.length <= 4 && list.every((s) => s.length <= 9)) return `${list.slice(0, -1).join(', ')} ${tNL("of")} ${list[list.length - 1]}`;
  return tNLt`In ${list.length} uitvoeringen`;
}

/**
 * Prijs per eenheid uit de naam van de variant (of de productnaam): "2,5 liter" en "750 ml" → per liter, "25 kg" →
 * per kg, "Pak 2,22 m²" → per m², "200 stuks" → per stuk. { amount, unit } of null als er geen hoeveelheid in staat
 * (of maar één).
 */
export function unitPrice(price, label) {
  const p = Number(price);
  if (!Number.isFinite(p) || p <= 0) return null;
  const a = parseAmount(label);
  if (!a || !['liter', 'kg', 'm2', 'stuk'].includes(a.unit) || !(a.n > 0) || a.n === 1) return null;
  return { amount: Math.round((p / a.n) * (a.unit === 'stuk' ? 1000 : 100)) / (a.unit === 'stuk' ? 1000 : 100), unit: a.unit };
}
/** "€ 11,18 per liter" (money = de geldfunctie van de winkel). */
export function unitPriceText(u, money) {
  if (!u) return null;
  const v = money(u.amount);
  if (u.unit === 'liter') return tNLt`${v} per liter`;
  if (u.unit === 'kg') return tNLt`${v} per kg`;
  if (u.unit === 'm2') return tNLt`${v} per m²`;
  return tNLt`${v} per stuk`;
}

// ── Hoeveelheden en de projectcalculator ──────────────────────────────────────
const UNITS = [
  [/^(liter|l)$/, 'liter', 1], [/^ml$/, 'liter', 0.001], [/^kg$/, 'kg', 1], [/^(g|gram)$/, 'kg', 0.001],
  [/^(m²|m2|vierkante meter)$/, 'm2', 1], [/^(m|meter|strekkende meter)$/, 'm', 1], [/^cm$/, 'm', 0.01],
  [/^(stuks?|st\.?)$/, 'stuk', 1], [/^rol(len)?$/, 'rol', 1], [/^sets?$/, 'set', 1],
];
const unitOf = (u) => { const w = clean(u).toLowerCase(); for (const [re, unit, f] of UNITS) if (re.test(w)) return [unit, f]; return null; };
/** Eerste hoeveelheid in een tekst: "Pak 2,22 m²" → { n: 2.22, unit: 'm2' }, "750 ml" → { n: 0.75, unit: 'liter' }. */
export function parseAmount(text) {
  const m = /(\d+(?:[.,]\d+)?)\s*(m²|m2|ml|liter|l|kg|gram|g|cm|m|meter|stuks|stuk|st\.?|rollen|rol|sets|set)(?![a-z])/i.exec(clean(text));
  if (!m) return null;
  const u = unitOf(m[2]);
  return u ? { n: Math.round(num(m[1]) * u[1] * 10000) / 10000, unit: u[0] } : null;
}
/**
 * Verbruik uit het kenmerk "verbruik": "4 kg per m²", "0,22 liter per m² (twee lagen)", "1 stuk per 1,8 m, plus 1".
 * { amount, unit, per, base: 'm2' | 'm', extra, rate } (rate = hoeveelheid per m² of meter) of null.
 */
export function parseVerbruik(text) {
  const m = /^\s*(\d+(?:[.,]\d+)?)\s*([^\s\d(,]+)?\s+per\s+(\d+(?:[.,]\d+)?\s*)?(m²|m2|m|meter)(?![a-z0-9])(.*)$/i.exec(clean(text));
  if (!m) return null;
  const amount = num(m[1]);
  const u = m[2] ? unitOf(m[2]) : ['stuk', 1];
  const per = m[3] ? num(m[3]) : 1;
  if (!(amount > 0) || !(per > 0) || !u) return null;
  const extra = Number((/plus\s+(\d+)/i.exec(m[5] || '') || [])[1] || 0);
  return { amount: amount * u[1], unit: u[0], per, base: unitOf(m[4])[0], extra, rate: (amount * u[1]) / per };
}
/** Inhoud van één verpakking in de eenheid van het verbruik (uit de uitvoering of de productnaam), anders 1. */
export function packSize(unit, ...labels) {
  for (const l of labels) {
    const a = parseAmount(l);
    if (a && a.unit === unit && a.n > 0) return a.n;
  }
  return 1;
}
/** Benodigde hoeveelheid voor een oppervlakte of lengte (size), afgerond op 3 decimalen. */
export function needFor(v, size) {
  const s = Number(size);
  if (!v || !(s > 0)) return 0;
  return Math.round((s * v.rate + v.extra) * 1000) / 1000;
}
/**
 * Goedkoopste combinatie van verpakkingen die samen genoeg is. options: [{ key, pack, price }], hoogstens drie
 * soorten worden gecombineerd (meer: alleen per soort). Bij gelijke prijs de minste verpakkingen.
 * [{ key, count }] (alleen soorten met count > 0); leeg als er niets nodig is.
 */
export function planPacks(need, options) {
  const opts = (options || []).filter((o) => o && o.pack > 0 && Number.isFinite(Number(o.price)));
  if (!(need > 0) || !opts.length) return [];
  const eps = 1e-6;
  const upTo = (o, rest) => Math.max(0, Math.ceil(rest / o.pack - eps));
  let best = null;
  const consider = (counts) => {
    const total = counts.reduce((t, c, i) => t + c * opts[i].pack, 0);
    if (total + eps < need) return;
    const cost = counts.reduce((t, c, i) => t + c * Number(opts[i].price), 0);
    const n = counts.reduce((t, c) => t + c, 0);
    if (!best || cost < best.cost - 0.001 || (Math.abs(cost - best.cost) <= 0.001 && n < best.n)) best = { counts, cost, n };
  };
  if (opts.length > 3) opts.forEach((o, i) => consider(opts.map((_, j) => (j === i ? upTo(o, need) : 0))));
  else {
    const [a, b, c] = opts;
    for (let x = 0; x <= upTo(a, need); x += 1) {
      const r1 = need - x * a.pack;
      if (!b) { consider([x]); continue; }
      for (let y = 0; y <= upTo(b, Math.max(0, r1)); y += 1) {
        const r2 = r1 - y * b.pack;
        consider(c ? [x, y, upTo(c, Math.max(0, r2))] : [x, y]);
      }
    }
  }
  return best ? best.counts.map((count, i) => ({ key: opts[i].key, count })).filter((x) => x.count > 0) : [];
}
/** "4,4 liter", "40 kg", "12 m²", "6 stuks" (getal in Nederlandse notatie, hoogstens twee decimalen). */
export function amountText(n, unit) {
  const v = (Math.round(Number(n) * 100) / 100).toLocaleString('nl-NL', { maximumFractionDigits: 2 });
  if (unit === 'm2') return `${v} m²`;
  if (unit === 'm') return `${v} m`;
  if (unit === 'stuk') return Number(n) === 1 ? tNLt`${v} stuk` : tNLt`${v} stuks`;
  if (unit === 'rol') return Number(n) === 1 ? tNLt`${v} rol` : tNLt`${v} rollen`;
  if (unit === 'set') return Number(n) === 1 ? tNLt`${v} set` : tNLt`${v} sets`;
  return `${v} ${unit}`;
}
// Verkleinde varianten van eigen foto's: /api/files/<sleutel> wordt /api/beeld/<breedte>/<sleutel> (webp, alleen de
// breedtes die de server kent). Andere adressen, zoals een CDN uit de feed, blijven zoals ze zijn.
const BEELD_BREEDTES = [160, 320, 480, 640, 960, 1280, 1920];
const EIGEN_BEELD = /^(.*?)\/api\/files\/([^?#]+)$/;
/** Een variant van w pixels breed (voor src). */
export function sizedSrc(url, w) {
  const m = EIGEN_BEELD.exec(String(url || ''));
  return m ? `/api/beeld/${w}/${m[2]}` : (url || undefined);
}
/** De reeks voor srcset tot en met max pixels; de browser kiest met sizes zelf. */
export function srcSetOf(url, max = 1920) {
  if (!EIGEN_BEELD.test(String(url || ''))) return undefined;
  return BEELD_BREEDTES.filter((w) => w <= max).map((w) => `${sizedSrc(url, w)} ${w}w`).join(', ');
}
/** Artikelnummer uit de productref ("129~KWW-MUUR" → "KWW-MUUR"). */
export const artNr = (ref) => { const s = clean(ref); const i = s.indexOf('~'); return i >= 0 ? s.slice(i + 1) : s; };

// Kenmerken die we niet als losse spec willen tonen (staan elders op de pagina of zeggen een klant niets).
const SKIP = /^(klus|project|geschikt[ _]voor|inhoud[ _]verpakking|eenheid|garantie|kleur|merk|brand|ean|gtin|sku|type)$/i;
const keyOf = (k) => clean(k).split(/[.:/]/).pop().trim().toLowerCase();
/**
 * Technische gegevens bovenaan de productpagina (hoogstens n): kenmerken waarvan de waarde met een getal begint en
 * kort is ("18 V", "45 Nm", "1,3 kg"). Volgorde zoals de feed ze geeft. [[sleutel, waarde]]
 */
export function specHighlights(attrs, n = 4) {
  return Object.entries(attrs || {}).filter(([k, v]) => v != null && typeof v !== 'object' && !/^nimbi[\s_.-]/i.test(String(k)) && !SKIP.test(keyOf(k))
    && /^(tot\s+|ø\s*)?\d/i.test(clean(v)) && clean(v).length <= 16).slice(0, n);
}
/** Waarde van een kenmerk op sleutel (ook "additional.klus" of "Klus"). */
export function attrOf(attrs, key) {
  const want = String(key).toLowerCase();
  const hit = Object.entries(attrs || {}).find(([k, v]) => keyOf(k).replace(/\s+/g, '_') === want && v != null && typeof v !== 'object' && clean(v));
  return hit ? clean(hit[1]) : null;
}
/** "Hout, metaal, kunststof" → ['Hout', 'metaal', 'kunststof'] met hoofdletter. */
export function splitList(v) {
  return clean(v).split(/\s*[,;]\s*|\s+en\s+/).map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1)).slice(0, 12);
}

/** Weg naar een categorie in de boom (uit /categories), op pad zonder hoofdlettergevoeligheid. [node, ...] of null. */
export function findTrail(tree, path) {
  const want = String(path || '').split('>').map((x) => x.trim().toLowerCase()).filter(Boolean).join(' > ');
  if (!want) return null;
  const walk = (nodes, trail) => {
    for (const n of nodes || []) {
      const p = String(n?.path || '').toLowerCase();
      const t = [...trail, n];
      if (p === want) return t;
      if (want.startsWith(`${p} > `)) { const f = walk(n.children, t); if (f) return f; }
    }
    return null;
  };
  return walk(tree, []);
}

/**
 * Snelle filters boven de producten: actie (als er iets in de aanbieding is), de uitvoeringen/maten en de merken uit
 * de facetten van deze selectie. Alleen waarden met resultaten (maten: minstens twee), de gekozen eerst. [{ key, value, label, count, on }]
 */
export function quickFilters(facets, sel = {}, { sale = false, max = 10 } = {}) {
  const out = [];
  const f = (k) => (facets || []).find((x) => x?.key === k);
  const saleF = f('sale');
  if (saleF && (Number(saleF.count) > 0 || sale)) out.push({ key: 'sale', value: '1', label: tNL("Actie"), count: Number(saleF.count) || null, on: !!sale });
  for (const k of ['size', 'brand']) {
    const fc = f(k);
    if (!fc) continue;
    const chosen = (sel[k] || []).map((x) => String(x).toLowerCase());
    const min = k === 'size' ? 2 : 1; // een maat die maar bij één artikel hoort, is geen snelle filter
    const vals = (fc.values || []).filter((v) => v && v.value != null && (Number(v.count) >= min || chosen.includes(String(v.value).toLowerCase())));
    if (vals.length < 2 && !chosen.length) continue;
    for (const v of vals.slice(0, k === 'size' ? 6 : 5)) out.push({ key: k, value: v.value, label: v.label || v.value, count: Number(v.count) || null, on: chosen.includes(String(v.value).toLowerCase()) });
  }
  return out.sort((a, b) => Number(b.on) - Number(a.on)).slice(0, max);
}

/** Leverbaar: 'in', 'low' (5 of minder) of 'out', voor de voorraadregel op de productpagina. */
export function stockLevel(variant, anyInStock) {
  if (!variant) return anyInStock ? 'in' : 'out';
  if (!variant.in_stock) return 'out';
  return variant.stock != null && Number(variant.stock) <= 5 ? 'low' : 'in';
}
