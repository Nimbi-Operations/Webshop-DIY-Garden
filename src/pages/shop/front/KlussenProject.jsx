// Projecten in de stijl Doe-het-zelf en tuin: een materiaallijst met hoeveelheidscalculator. Een project is een
// kenmerk "project" op de producten (bijv. "Tegels zetten"); de tegels op de homepage linken naar
// /producten?kenmerk=project=<naam>. Producten met een kenmerk "verbruik" ("4 kg per m²", "1 stuk per 1,8 m, plus 1")
// krijgen een berekend aantal verpakkingen (goedkoopste combinatie van de uitvoeringen), de rest (gereedschap) staat
// eronder om zelf aan te vinken. Alles in het mandje legt de aangevinkte regels in één keer in de winkelwagen.
// Ook hier: de calculator op de productpagina, "Nodig voor dit project" en Mijn projecten (bewaard in deze browser).

import React, { useContext, useEffect, useId, useMemo, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ShopLook, productImg } from './proKit';
import { productPath } from '../productPath';
import { safeImg } from './themeKit';
import { klusStappen, parseVerbruik, packSize, needFor, planPacks, amountText, artNr, attrOf, sizedSrc, srcSetOf } from './klussenKit';
import { QtyStepper } from './KlussenCards';

const MAX = 20;
const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }
export const projectPath = (name, size = null) => `/producten?kenmerk=${enc(`project=${name}`)}${size ? `&maat_project=${enc(String(size))}` : ''}`;
const UNIT_LABEL = { m2: 'm²', m: 'm' };

// ── Mijn projecten (localStorage, per winkel) ────────────────────────────────
const storeKey = (root) => `nimbi-klus-projecten:${root || '/'}`;
export function loadProjects(root) {
  try { const v = JSON.parse(window.localStorage.getItem(storeKey(root)) || '[]'); return Array.isArray(v) ? v.filter((x) => x?.name).slice(0, 20) : []; } catch { return []; }
}
export function saveProjects(root, list) {
  try { window.localStorage.setItem(storeKey(root), JSON.stringify(list.slice(0, 20))); window.dispatchEvent(new Event('nimbi-klus-projecten')); } catch { /* privémodus: dan niet bewaren */ }
}
export function useProjects(root) {
  const [list, setList] = useState(() => loadProjects(root));
  useEffect(() => {
    const on = () => setList(loadProjects(root));
    window.addEventListener('nimbi-klus-projecten', on);
    window.addEventListener('storage', on);
    return () => { window.removeEventListener('nimbi-klus-projecten', on); window.removeEventListener('storage', on); };
  }, [root]);
  return list;
}

/** Details (varianten, kenmerken) van een lijst producten, op ref. */
function useDetails(api, refs) {
  const key = refs.join('|');
  const [map, setMap] = useState({});
  useEffect(() => {
    let live = true;
    if (!api || !refs.length) { setMap({}); return undefined; }
    Promise.all(refs.map((r) => api(`/products/${enc(r)}`).then((d) => [r, d]).catch(() => [r, null])))
      .then((pairs) => { if (live) setMap(Object.fromEntries(pairs.filter(([, d]) => d))); });
    return () => { live = false; };
  }, [api, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return map;
}

/**
 * Regel voor één product: verbruik, gekozen kleur, en welke verpakkingen bij deze maat horen.
 * { p, v (verbruik), need, packs: [{ variant, count }], cost } of voor gereedschap { p, v: null }.
 */
function planFor(p, size, color) {
  const v = parseVerbruik(attrOf(p.attributes, 'verbruik'));
  const all = (p.variants || []).filter((x) => x.in_stock);
  const colors = [...new Set((p.variants || []).map((x) => x.color).filter(Boolean))];
  const pick = color ? all.filter((x) => x.color === color) : (colors.length > 1 ? all.filter((x) => x.color === colors[0]) : all);
  if (!v) return { p, v: null, colors, packs: [], cost: 0, need: 0 };
  const need = needFor(v, size);
  const options = pick.map((x) => ({ key: x.sku_ref, pack: packSize(v.unit, x.size, p.title), price: x.price }));
  const plan = planPacks(need, options);
  const packs = plan.map((x) => ({ variant: pick.find((y) => y.sku_ref === x.key), count: x.count })).filter((x) => x.variant);
  return { p, v, colors, need, packs, cost: packs.reduce((t, x) => t + x.count * Number(x.variant.price), 0) };
}

function SizeInput({ unit, value, onChange, id }) {
  const label = unit === 'm' ? tNL("Lengte in meters") : tNL("Oppervlakte in m²");
  return (
    <div className="shop-klus-calc-in">
      <label htmlFor={id}>{label}</label>
      <div>
        <input id={id} type="number" inputMode="decimal" min="0" max="500" step="0.5" value={value}
          onChange={(e) => onChange(e.target.value === '' ? '' : Math.max(0, Math.min(500, Number(e.target.value))))} />
        <span aria-hidden="true">{UNIT_LABEL[unit] || unit}</span>
      </div>
    </div>
  );
}

function PacksText({ packs }) {
  if (!packs.length) return <span>{tNL("Niets nodig")}</span>;
  return <span>{packs.map((x) => `${x.count} × ${x.variant.size || tNL("stuk")}${x.variant.color ? `, ${x.variant.color}` : ''}`).join(' + ')}</span>;
}

/**
 * Materiaallijst van een project (vervangt het productoverzicht als ?kenmerk=project=... is gekozen).
 * name: de projectnaam, items: producten uit het overzicht, total: aantal (null = laden).
 */
export function KlussenProject({ name, items, total, go, root = '', initialSize = null }) {
  const { api, addLines, money } = useContext(ShopLook);
  const details = useDetails(api, (items || []).map((p) => p.ref));
  const products = (items || []).map((p) => details[p.ref] ? { ...details[p.ref], ref: p.ref, image: details[p.ref].images?.[0] || p.image } : null).filter(Boolean);
  const verbruik = products.map((p) => parseVerbruik(attrOf(p.attributes, 'verbruik'))).filter(Boolean);
  const unit = verbruik.some((v) => v.base === 'm2') || !verbruik.length ? 'm2' : 'm';
  const [picked, setSize] = useState(() => (Number(initialSize) > 0 ? Number(initialSize) : null)); // null: standaardmaat bij de eenheid
  const size = picked ?? (unit === 'm' ? 9 : 10);
  const [off, setOff] = useState({}); // ref → uitgevinkt
  const [tools, setTools] = useState({}); // ref → aantal gereedschap
  const [color, setColor] = useState({}); // ref → kleur
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const saved = useProjects(root);
  const plans = products.map((p) => planFor(p, Number(size) || 0, color[p.ref]));
  const materials = plans.filter((x) => x.v);
  const gear = plans.filter((x) => !x.v);
  const lines = [
    ...materials.filter((x) => !off[x.p.ref]).flatMap((x) => x.packs.map((k) => ({ ref: x.p.ref, sku_ref: k.variant.sku_ref, quantity: Math.min(MAX, k.count), title: x.p.title }))),
    ...gear.filter((x) => (tools[x.p.ref] || 0) > 0).map((x) => { const v = (x.p.variants || []).find((y) => y.in_stock); return v ? { ref: x.p.ref, sku_ref: v.sku_ref, quantity: tools[x.p.ref], title: x.p.title, price: v.price } : null; }).filter(Boolean),
  ];
  const sum = materials.filter((x) => !off[x.p.ref]).reduce((t, x) => t + x.cost, 0) + lines.filter((l) => l.price != null).reduce((t, l) => t + l.quantity * Number(l.price), 0);
  const capped = materials.some((x) => x.packs.some((k) => k.count > MAX));
  const isSaved = saved.some((x) => x.name === name);
  const addAll = async () => {
    if (!lines.length || !addLines) return;
    setBusy(true); setMsg(null);
    try { await addLines(lines.map(({ ref, sku_ref, quantity }) => ({ ref, sku_ref, quantity }))); setMsg('ok'); } catch (e) { setMsg(e.message || tNL("Er ging iets mis.")); }
    setBusy(false);
  };
  const keep = () => saveProjects(root, [{ name, size: Number(size) || 0, unit, at: new Date().toISOString().slice(0, 10) }, ...saved.filter((x) => x.name !== name)]);
  const loading = total == null || (items.length > 0 && products.length < items.length && Object.keys(details).length === 0);
  return (
    <div className="shop-klus-project">
      <nav aria-label={tNL("Kruimelpad")} className="shop-klus-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a><span aria-hidden="true">/</span>
        <span>{tNL("Projecten")}</span><span aria-hidden="true">/</span><span aria-current="page">{name}</span>
      </nav>
      <div className="shop-klus-project-head">
        <h1 className="shop-klus-display shop-klus-cathead-title">{name}</h1>
        <p>{tNL("Vul de maat in. Per product rekenen we uit hoeveel verpakkingen je nodig hebt, met het verbruik dat bij het product staat.")}</p>
      </div>
      <div className="shop-klus-calc">
        <SizeInput unit={unit} value={size} onChange={setSize} id="shop-klus-project-size" />
        <div className="shop-klus-calc-sum">
          <span>{tNL("Totaal")}</span>
          <strong className="shop-klus-amount">{money(sum)}</strong>
          <small>{tNL("inclusief btw")}</small>
        </div>
        <div className="shop-klus-calc-act">
          <button type="button" className="shop-klus-add" onClick={addAll} disabled={busy || !lines.length}>{tNL("Alles in het mandje")}</button>
          <button type="button" className="shop-klus-btn-line" onClick={keep} aria-pressed={isSaved}>{isSaved ? tNL("Bewaard in Mijn projecten") : tNL("Bewaar in Mijn projecten")}</button>
        </div>
        <p className="shop-klus-calc-msg" role="status">
          {msg === 'ok' ? <>{tNLt`${lines.length} regels in je winkelwagen.`} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></> : msg}
          {capped && msg !== 'ok' ? tNL("Online bestel je tot 20 verpakkingen per artikel.") : null}
        </p>
      </div>
      {loading && <p className="shop-klus-muted">{tNL("Laden…")}</p>}
      {!loading && materials.length > 0 && (
        <section aria-labelledby="shop-klus-mat-h" className="shop-klus-matlist">
          <h2 id="shop-klus-mat-h" className="shop-klus-h3">{tNL("Materiaal")}</h2>
          <ul className="shop-klus-rows">
            {materials.map((x) => (
              <li key={x.p.ref} className="shop-klus-row shop-klus-matrow" data-off={off[x.p.ref] ? '1' : '0'}>
                <label className="shop-klus-check">
                  <input type="checkbox" checked={!off[x.p.ref]} onChange={() => setOff((o) => ({ ...o, [x.p.ref]: !o[x.p.ref] }))} />
                  <span className="shop-sr-only">{tNLt`${x.p.title} meenemen`}</span>
                </label>
                <a className="shop-klus-row-img" href={`${root}${productPath(x.p)}`} onClick={nav(go, productPath(x.p))} tabIndex={-1} aria-hidden="true">{productImg(x.p.image) && <img src={sizedSrc(productImg(x.p.image), 160)} srcSet={srcSetOf(productImg(x.p.image), 320)} sizes="64px" alt="" width="64" height="64" loading="lazy" decoding="async" />}</a>
                <div className="shop-klus-row-main">
                  <a className="shop-klus-row-title" href={`${root}${productPath(x.p)}`} onClick={nav(go, productPath(x.p))}>{x.p.title}</a>
                  <div className="shop-klus-row-meta">
                    <span className="shop-klus-sku">{artNr(x.p.ref)}</span>
                    <span>{tNLt`Nodig: ${amountText(x.need, x.v.unit)}`}</span>
                    <span>{attrOf(x.p.attributes, 'verbruik')}</span>
                  </div>
                  {x.colors.length > 1 && (
                    <label className="shop-klus-colorpick">{tNL("Kleur")}
                      <select value={color[x.p.ref] || x.colors[0]} onChange={(e) => setColor((c) => ({ ...c, [x.p.ref]: e.target.value }))}>
                        {x.colors.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </label>
                  )}
                </div>
                <div className="shop-klus-row-packs"><PacksText packs={x.packs} /></div>
                <div className="shop-klus-row-price"><span className="shop-klus-amount">{money(x.cost)}</span></div>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!loading && gear.length > 0 && (
        <section aria-labelledby="shop-klus-gear-h" className="shop-klus-matlist">
          <h2 id="shop-klus-gear-h" className="shop-klus-h3">{tNL("Gereedschap en toebehoren")}</h2>
          <ul className="shop-klus-rows">
            {gear.map((x) => {
              const v = (x.p.variants || []).find((y) => y.in_stock);
              const choose = (x.p.variants || []).length > 1;
              return (
                <li key={x.p.ref} className="shop-klus-row shop-klus-matrow">
                  <span className="shop-klus-check" aria-hidden="true" />
                  <a className="shop-klus-row-img" href={`${root}${productPath(x.p)}`} onClick={nav(go, productPath(x.p))} tabIndex={-1} aria-hidden="true">{productImg(x.p.image) && <img src={sizedSrc(productImg(x.p.image), 160)} srcSet={srcSetOf(productImg(x.p.image), 320)} sizes="64px" alt="" width="64" height="64" loading="lazy" decoding="async" />}</a>
                  <div className="shop-klus-row-main">
                    <a className="shop-klus-row-title" href={`${root}${productPath(x.p)}`} onClick={nav(go, productPath(x.p))}>{x.p.title}</a>
                    <div className="shop-klus-row-meta"><span className="shop-klus-sku">{artNr(x.p.ref)}</span>{x.p.brand && <span>{x.p.brand}</span>}</div>
                  </div>
                  <div className="shop-klus-row-packs">
                    {!v ? <span>{tNL("Uitverkocht")}</span> : choose ? <a className="shop-klus-rowlink" href={`${root}${productPath(x.p)}`} onClick={nav(go, productPath(x.p))}>{tNL("Kies uitvoering")}</a>
                      : <QtyStepper value={tools[x.p.ref] || 0} min={0} onChange={(n) => setTools((t) => ({ ...t, [x.p.ref]: n }))} label={tNLt`Aantal ${x.p.title}`} />}
                  </div>
                  <div className="shop-klus-row-price"><span className="shop-klus-amount">{v ? money(v.price) : ''}</span></div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {!loading && !products.length && <p>{tNL("Voor dit project staan nog geen producten klaar.")}</p>}
      {!loading && products.length > 0 && (
        <div className="shop-klus-calc-foot">
          <span>{tNLt`Totaal voor ${amountText(Number(size) || 0, unit)}`} <strong className="shop-klus-amount">{money(sum)}</strong></span>
          <button type="button" className="shop-klus-add" onClick={addAll} disabled={busy || !lines.length}>{tNL("Alles in het mandje")}</button>
        </div>
      )}
    </div>
  );
}

/**
 * Calculator op de productpagina (alleen bij een kenmerk "verbruik"): maat invullen → aantal verpakkingen. onApply
 * (variant, aantal) zet de keuze en het aantal in het koopblok.
 */
export function KlussenCalculator({ p, money, onApply }) {
  const v = parseVerbruik(attrOf(p.attributes, 'verbruik'));
  const [size, setSize] = useState(v?.base === 'm' ? 9 : 10);
  const plan = useMemo(() => planFor(p, Number(size) || 0, null), [p, size]);
  if (!v) return null;
  const single = plan.packs.length === 1 ? plan.packs[0] : null;
  return (
    <section className="shop-klus-calc shop-klus-calc-pdp" aria-labelledby="shop-klus-calc-h">
      <h2 id="shop-klus-calc-h" className="shop-klus-h3">{tNL("Hoeveel heb ik nodig?")}</h2>
      <SizeInput unit={v.base} value={size} onChange={setSize} id="shop-klus-calc-size" />
      <dl className="shop-klus-calc-out">
        <div><dt>{tNL("Verbruik")}</dt><dd>{attrOf(p.attributes, 'verbruik')}</dd></div>
        <div><dt>{tNL("Nodig")}</dt><dd>{amountText(plan.need, v.unit)}</dd></div>
        <div><dt>{tNL("Verpakkingen")}</dt><dd><PacksText packs={plan.packs} />{plan.cost > 0 && <> <span className="shop-klus-muted">({money(plan.cost)})</span></>}</dd></div>
      </dl>
      {single && single.count <= MAX && <button type="button" className="shop-klus-btn-line" onClick={() => onApply(single.variant, single.count)}>{tNLt`${single.count} × ${single.variant.size || tNL("stuk")} kiezen`}</button>}
    </section>
  );
}

/**
 * Een klus van begin tot eind op de voorpagina (sectie Tekst met afbeelding met een link naar een project): grote foto,
 * de maat, en de stappen op volgorde met bij elke stap het materiaal en hoeveel ervan nodig is.
 */
export function KlusVerhaal({ api, s, name, root = '', go }) {
  const { addLines, money } = useContext(ShopLook);
  const id = useId();
  const [items, setItems] = useState([]);
  useEffect(() => {
    let live = true;
    api(`/products?${new URLSearchParams({ attr_key: 'project', attr_value: name, limit: '12' })}`).then((d) => { if (live) setItems(d?.products || []); }).catch(() => {});
    return () => { live = false; };
  }, [api, name]);
  const details = useDetails(api, items.map((p) => p.ref));
  const producten = items.map((p) => (details[p.ref] ? { ...details[p.ref], ref: p.ref, image: details[p.ref].images?.[0] || p.image } : p));
  const klaar = items.length > 0 && Object.keys(details).length > 0;
  const { intro, stappen } = klusStappen(s.text, producten);
  const unit = !klaar || producten.some((p) => parseVerbruik(attrOf(p.attributes, 'verbruik'))?.base === 'm2') ? 'm2' : 'm';
  const [maat, setMaat] = useState(20);
  const [msg, setMsg] = useState(null);
  const [bezig, setBezig] = useState(false);
  // Gereedschap en toebehoren zonder verbruik: één stuk.
  const regel = (p) => {
    const x = planFor(p, Number(maat) || 0, null);
    const v = !x.v && (p.variants || []).find((y) => y.in_stock);
    return v ? { ...x, packs: [{ variant: v, count: 1 }], cost: Number(v.price) } : x;
  };
  const plannen = klaar ? stappen.flatMap((st) => st.producten).map(regel) : [];
  const van = (p) => plannen.find((x) => x.p.ref === p.ref);
  const lines = plannen.flatMap((x) => x.packs.map((k) => ({ ref: x.p.ref, sku_ref: k.variant.sku_ref, quantity: Math.min(MAX, k.count) })));
  const alles = async () => {
    setBezig(true); setMsg(null);
    try { await addLines(lines); setMsg('ok'); } catch (e) { setMsg(e.message || tNL("Er ging iets mis.")); }
    setBezig(false);
  };
  const heel = projectPath(name);
  return (
    <section className="shop-klus-verhaal" aria-labelledby={id}>
      <img className="shop-klus-verhaal-foto" src={sizedSrc(safeImg(s.image), 1280)} srcSet={srcSetOf(safeImg(s.image), 1920)} sizes="100vw" alt={s.image_alt || ''} width="1440" height="600" loading="lazy" decoding="async" />
      <div className="shop-klus-verhaal-in">
        <div className="shop-klus-verhaal-kop">
          <div>
            <h2 id={id} className="shop-klus-display">{s.title || name}</h2>
            {intro && <p>{intro}</p>}
          </div>
          <div className="shop-klus-verhaal-reken">
            <SizeInput unit={unit} value={maat} onChange={setMaat} id={`${id}-maat`} />
            <p className="shop-klus-verhaal-som"><span>{tNL("Totaal")}</span> <strong>{klaar ? money(plannen.reduce((t, x) => t + x.cost, 0)) : ''}</strong></p>
            <button type="button" className="shop-klus-add" onClick={alles} disabled={bezig || !lines.length || !addLines}>{tNL("Alles in het mandje")}</button>
          </div>
          <p className="shop-klus-verhaal-msg" role="status">
            {msg === 'ok' ? <>{tNLt`${lines.length} regels in je winkelwagen.`} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></> : msg}
            {plannen.some((x) => x.packs.some((k) => k.count > MAX)) && msg !== 'ok' ? tNL("Online bestel je tot 20 verpakkingen per artikel.") : null}
          </p>
        </div>
        {stappen.length > 0 && (
          <ol className="shop-klus-verhaal-stappen" style={{ '--n': Math.min(4, stappen.length) }}>
            {stappen.map((st, i) => (
              <li key={st.titel}>
                <span className="shop-klus-verhaal-nr" aria-hidden="true">{i + 1}</span>
                <h3 className="shop-klus-display">{st.titel}</h3>
                {st.tekst && <p>{st.tekst}</p>}
                {st.producten.map((p) => {
                  const x = van(p); const img = productImg(p.image);
                  return (
                    <a key={p.ref} className="shop-klus-verhaal-product" href={`${root}${productPath(p)}`} onClick={nav(go, productPath(p))}>
                      <span className="shop-klus-verhaal-pfoto">{img && <img src={sizedSrc(img, 320)} srcSet={srcSetOf(img, 480)} sizes="96px" alt="" width="96" height="96" loading="lazy" decoding="async" />}</span>
                      <span className="shop-klus-verhaal-pnaam"><b>{p.title}</b>{x && <PacksText packs={x.packs} />}{x && x.cost > 0 && <strong>{money(x.cost)}</strong>}</span>
                    </a>
                  );
                })}
              </li>
            ))}
          </ol>
        )}
        <a className="shop-klus-more shop-klus-verhaal-meer" href={`${root}${heel}`} onClick={nav(go, heel)}>{s.button_label || tNL("Alles bekijken")}<span className="shop-sr-only"> {name}</span></a>
      </div>
    </section>
  );
}

/** "Nodig voor dit project": de andere producten met hetzelfde project, als tabelregels. */
export function KlussenProjectNeeds({ p, root = '', go, ProductList }) {
  const { api } = useContext(ShopLook);
  const name = attrOf(p.attributes, 'project');
  const [items, setItems] = useState([]);
  useEffect(() => {
    let live = true;
    if (!name || !api) { setItems([]); return undefined; }
    api(`/products?${new URLSearchParams({ attr_key: 'project', attr_value: name, limit: '12' })}`).then((d) => { if (live) setItems((d?.products || []).filter((x) => x.ref !== p.ref)); }).catch(() => {});
    return () => { live = false; };
  }, [api, name, p.ref]);
  if (!name || !items.length) return null;
  return (
    <section id="shop-klus-project" aria-labelledby="shop-klus-project-h" className="shop-klus-needs">
      <h2 id="shop-klus-project-h">{tNL("Nodig voor dit project")}</h2>
      <div className="shop-klus-info-body">
        <p className="shop-klus-klus">{tNL("Hoort bij")} <a href={`${root}${projectPath(name)}`} onClick={nav(go, projectPath(name))}>{name}</a></p>
        <ProductList items={items.slice(0, 6)} go={go} head={false} />
      </div>
    </section>
  );
}
