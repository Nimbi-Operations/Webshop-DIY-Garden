// Producten in de stijl Doe-het-zelf en tuin (layout.card_style = 'klussen'): geen kaart maar een tabelregel zoals in
// een vakhandel. Kleine foto, naam met artikelnummer en merk, prijs met de prijs per eenheid, voorraad, en rechts het
// aantal met een knop Toevoegen, zodat je vanuit een lijst meteen meerdere artikelen in het mandje legt. Heeft een
// product uitvoeringen (maat, inhoud, kleur), dan staat er "Kies uitvoering" en ga je naar de productpagina.
// Toevoegen gebruikt de winkelwagen van de winkel (ShopLook.addLines) en vraagt de uitvoering op bij het product.
// Opmaak: front/klussenCss.js.

import React, { useContext, useEffect, useRef, useState } from 'react';
import { fotoSoort } from './fotoSoort';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ShopLook, cardBadges, productImg } from './proKit';
import { productPath } from '../productPath';
import { variantSummary, unitPrice, unitPriceText, artNr, sizedSrc, srcSetOf } from './klussenKit';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel
import { vanafPrijs } from './geld';

const MAX = 20; // zoveel per regel neemt de winkelwagen aan
const multi = (p) => (p.sizes || []).length > 1 || (p.colors || []).length > 1;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }

/** Aantal met min en plus (ook los gebruikt in de projectlijst). */
export function QtyStepper({ value, onChange, min = 1, max = MAX, label }) {
  return (
    <div className="shop-klus-step" role="group" aria-label={label || tNL("Aantal")}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={tNL("Eén minder")}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={tNL("Eén meer")}>+</button>
    </div>
  );
}

function RowBuy({ p, go, root }) {
  const { api, addLines } = useContext(ShopLook);
  const [qty, setQty] = useState(1);
  const [state, setState] = useState(null); // null | 'busy' | 'done' | foutmelding
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const to = productPath(p);
  if (p.in_stock === false) return <div className="shop-klus-rowbuy"><a className="shop-klus-rowlink" href={`${root}${to}`} onClick={nav(go, to)}>{tNL("Bekijken")}</a></div>;
  if (multi(p) || vanafPrijs(p) || !api || !addLines) // een duurdere uitvoering: eerst laten kiezen, nooit stil de eerste in de wagen leggen
    return <div className="shop-klus-rowbuy"><a className="shop-klus-rowlink" href={`${root}${to}`} onClick={nav(go, to)}>{tNL("Kies uitvoering")}</a></div>;
  const add = async () => {
    setState('busy');
    try {
      const d = await api(`/products/${encodeURIComponent(p.ref)}`);
      const v = (d?.variants || []).find((x) => x.in_stock) || d?.variants?.[0];
      if (!v) throw new Error(tNL("Dit artikel is nu niet leverbaar."));
      await addLines([{ ref: p.ref, sku_ref: v.sku_ref, quantity: qty }]);
      setState('done');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setState(null), 4000);
    } catch (e) { setState(e.message || tNL("Er ging iets mis.")); }
  };
  return (
    <div className="shop-klus-rowbuy">
      <QtyStepper value={qty} onChange={setQty} label={tNLt`Aantal ${p.title}`} />
      <button type="button" className="shop-klus-rowadd" onClick={add} disabled={state === 'busy'} data-done={state === 'done' ? '1' : '0'}>
        {state === 'done' ? tNL("Toegevoegd") : tNL("Toevoegen")}
      </button>
      <span className="shop-klus-rowmsg" role="status">
        {state === 'done' ? <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNLt`${qty} in je winkelwagen`}</a> : (state && state !== 'busy' ? state : null)}
      </span>
    </div>
  );
}

function KlusRow({ p, i, go, onPick, root, money }) {
  const img = productImg(p.image);
  const badge = cardBadges(p)[0] || null;
  const to = productPath(p);
  const sale = !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
  const from = vanafPrijs(p);
  const variants = variantSummary(p.sizes);
  const unit = from ? null : unitPriceText(unitPrice(p.price, (p.sizes || [])[0] || p.title), money);
  const open = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (onPick) onPick(p, i); go(to); };
  return (
    <li className="shop-klus-row" data-out={p.in_stock === false ? '1' : '0'}>
      <a className="shop-klus-row-img" href={`${root}${to}`} onClick={open} tabIndex={-1} aria-hidden="true">{img && <img onLoad={nieuw() ? fotoSoort : undefined} src={sizedSrc(img, 160)} srcSet={srcSetOf(img, 320)} sizes="72px" alt="" width="72" height="72" loading="lazy" decoding="async" />}</a>
      <div className="shop-klus-row-main">
        <a className="shop-klus-row-title" href={`${root}${to}`} onClick={open}>{p.title}</a>
        <div className="shop-klus-row-meta">
          <span className="shop-klus-sku">{artNr(p.ref)}</span>
          {p.brand && <span>{p.brand}</span>}
          {variants && <span>{variants}</span>}
          {badge && <span className="shop-klus-tag" data-kind={badge.kind}>{badge.label}</span>}
        </div>
      </div>
      <div className="shop-klus-row-price" data-sale={sale ? '1' : '0'}>
        <span className="shop-klus-amount">{from && <small>{tNL("vanaf")} </small>}{money(p.price)}</span>
        {sale && !from && <s><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
        {unit && <small className="shop-klus-unit">{unit}</small>}
      </div>
      <div className="shop-klus-row-stock" data-state={p.in_stock === false ? 'out' : 'in'}>{p.in_stock === false ? tNL("Uitverkocht") : tNL("Op voorraad")}</div>
      <RowBuy p={p} go={go} root={root} />
    </li>
  );
}

/** Productlijst als tabel (zelfde props als ProductGrid in ShopPage). head: kolomnamen tonen (op brede schermen). */
export function KlussenProductGrid({ items, go, onPick = null, head = true }) {
  const { root = '', money } = useContext(ShopLook);
  if (!(items || []).length) return null;
  return (
    <div className="shop-klus-table">
      {head && (
        <div className="shop-klus-table-head" aria-hidden="true">
          <span>{tNL("Artikel")}</span><span>{tNL("Prijs")}</span><span>{tNL("Voorraad")}</span><span>{tNL("Aantal")}</span>
        </div>
      )}
      <ul className="shop-klus-rows">
        {items.map((p, i) => <KlusRow key={p.ref} p={p} i={i} go={go} onPick={onPick} root={root} money={money} />)}
      </ul>
    </div>
  );
}
