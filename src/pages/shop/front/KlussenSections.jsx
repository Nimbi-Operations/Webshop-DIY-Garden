// Homepage-secties en categoriekop in de stijl Doe-het-zelf en tuin (layout.header = 'klussen'). Zelfde soorten en
// instellingen als altijd (theme.js SECTION_TYPES), alleen een andere vorm:
// - category_tiles 'overlay': "Wat ga je doen?", projecttegels met een kleine foto en het aantal artikelen; een tegel
//   die naar /producten?kenmerk=project=... linkt opent de materiaallijst met calculator (KlussenProject);
// - product_carousel: geen carrousel maar een prijstabel met regels om direct toe te voegen (KlussenCards);
// - category_tiles 'below': de afdelingen als register (naam, aantal, de eerste soorten), zonder grote foto's;
// - hero: een grafiet vlak met titel en knop, de foto ernaast tot de rand (zonder foto en in de vorige vorm een smalle band);
// - usp_bar: niet op de homepage, de beloftes staan in de footer van elke pagina.
// KlussenCategoryHead: kop van een productoverzicht met kruimelpad, titel, de soorten als register en snelle
// filters uit de facetten. Opmaak: front/klussenCss.js.

import React, { useEffect, useId, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ThemeLink } from './ShopChrome';
import { safeImg, linkHref, nodeSlug } from './themeKit';
import { useAutoImage, linkSource, useTopCategories, useSourceProducts } from './storeData';
import { fmtCount } from './proKit';
import { tShop } from './shopTexts';
import { findTrail, quickFilters, sizedSrc, srcSetOf } from './klussenKit';
import { KlussenProductGrid } from './KlussenCards';
import { KlusVerhaal } from './KlussenProject';
import { nieuw } from './vorm';

export const KLUSSEN_SECTION_TYPES = ['hero', 'category_tiles', 'usp_bar', 'product_carousel'];
/** Tekst met een foto en een link naar een project: in de nieuwe vorm de klus van begin tot eind. */
export const isKlusVerhaal = (sec) => nieuw() && sec?.type === 'text_image' && !!safeImg(sec.settings?.image) && !!projectOf(sec.settings?.link);
/** Staat de winkel in de stijl Doe-het-zelf en tuin (dan krijgen deze secties de eigen vorm)? */
export const isKlussen = (theme) => theme?.layout?.header === 'klussen';
/** Projectnaam uit een link naar /producten?kenmerk=project=<naam>, anders null. */
export function projectOf(link) {
  const href = linkHref(link);
  if (!href || !href.startsWith('/producten?')) return null;
  const k = new URLSearchParams(href.slice(href.indexOf('?') + 1)).get('kenmerk') || '';
  return k.startsWith('project=') ? k.slice(8).trim() || null : null;
}

// ── Opening (smalle band) ────────────────────────────────────────────────────
export function KlusHero({ s, root, go, first = false }) {
  const img = safeImg(s.image);
  const H = first ? 'h1' : 'h2';
  if (!img && !s.title) return null;
  if (nieuw() && img) {
    return (
      <section className="shop-klus-opening">
        <div className="shop-klus-opening-tekst">
          {s.title && <H className="shop-klus-display">{s.title}</H>}
          {s.text && <p>{s.text}</p>}
          {s.button_label && linkHref(s.button_link) && <ThemeLink link={s.button_link} root={root} go={go} className="shop-klus-btn">{s.button_label}</ThemeLink>}
        </div>
        <img src={sizedSrc(img, 1280)} srcSet={srcSetOf(img)} sizes="(max-width: 800px) 100vw, 62vw" alt={s.image_alt || ''} width="1600" height="1000" fetchpriority={first ? 'high' : undefined} />
      </section>
    );
  }
  return (
    <section className="shop-klus-band" data-img={img ? '1' : '0'}>
      <div className="shop-klus-band-inner">
        <div>
          {s.title && <H className="shop-klus-display">{s.title}</H>}
          {s.text && <p>{s.text}</p>}
        </div>
        {s.button_label && linkHref(s.button_link) && <ThemeLink link={s.button_link} root={root} go={go} className="shop-klus-btn">{s.button_label}</ThemeLink>}
        {img && <img src={sizedSrc(img, 480)} srcSet={srcSetOf(img, 640)} sizes="220px" alt={s.image_alt || ''} width="440" height="330" fetchpriority={first ? 'high' : undefined} />}
      </div>
    </section>
  );
}

// ── Wat ga je doen? (projecten) ──────────────────────────────────────────────
function ProjectTile({ api, tile, root, go, eager }) {
  const own = safeImg(tile.image);
  const auto = useAutoImage(api, linkSource(tile.link), !own);
  const img = own || auto;
  const name = projectOf(tile.link);
  const [count, setCount] = useState(null);
  useEffect(() => {
    let live = true;
    if (api && name) api(`/products?${new URLSearchParams({ attr_key: 'project', attr_value: name, limit: '1' })}`).then((d) => { if (live) setCount(Number(d?.total) || 0); }).catch(() => {});
    return () => { live = false; };
  }, [api, name]);
  return (
    <li>
      <ThemeLink link={tile.link} root={root} go={go} className="shop-klus-proj">
        <span className="shop-klus-proj-img">{img && <img src={sizedSrc(img, 480)} srcSet={srcSetOf(img, 960)} sizes="(max-width: 800px) 50vw, 330px" alt={own ? (tile.image_alt || '') : ''} width="480" height="320" loading={eager ? undefined : 'lazy'} decoding="async" />}</span>
        <span className="shop-klus-proj-name">{tile.label}</span>
        {name && <span className="shop-klus-proj-sub">{count ? tNLt`${count} artikelen, met rekenhulp` : tNL("Materiaallijst met rekenhulp")}</span>}
      </ThemeLink>
    </li>
  );
}
function Projects({ api, s, root, go, first }) {
  const cats = useTopCategories(api, Math.max(2, Math.min(6, Number(s.limit) || 4)), s.mode === 'auto');
  const tiles = s.mode === 'auto' ? cats.map((c) => ({ label: c.name, link: { type: 'category', value: c.path } })) : (s.tiles || []).filter((t) => t?.label && linkHref(t.link));
  const id = useId();
  const H = first ? 'h1' : 'h2';
  if (!tiles.length) return null;
  return (
    <section className="shop-klus-section shop-klus-projects" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Projecten")}>
      {s.title && <div className="shop-klus-head"><H id={id} className="shop-klus-h2">{s.title}</H></div>}
      <ul className="shop-klus-proj-grid" style={{ '--n': Math.min(tiles.length, 4) }}>{tiles.map((t, i) => <ProjectTile key={`${t.label}-${i}`} api={api} tile={t} root={root} go={go} eager={i < 4} />)}</ul>
    </section>
  );
}

// ── Acties als prijstabel ────────────────────────────────────────────────────
function DealTable({ api, s, root, go }) {
  const [products, ready] = useSourceProducts(api, s.source, Math.max(3, Math.min(10, Number(s.limit) || 8)));
  const id = useId();
  const all = s.source?.type === 'list' && s.source.value === 'sale' ? { type: 'url', value: '/producten?sale=1' } : (s.source?.type === 'category' ? { type: 'category', value: s.source.value } : { type: 'all' });
  if (ready && !products.length) return null;
  return (
    <section className="shop-klus-section" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Producten")}>
      <div className="shop-klus-head">
        {s.title && <h2 id={id} className="shop-klus-h2">{s.title}</h2>}
        {s.show_link !== false && <ThemeLink link={all} root={root} go={go} className="shop-klus-more">{s.link_label || tNL("Alles bekijken")}</ThemeLink>}
      </div>
      {products.length > 0 ? <KlussenProductGrid items={products} go={go} /> : <div className="shop-klus-table-wait" aria-hidden="true" />}
    </section>
  );
}

// ── Afdelingen als register ──────────────────────────────────────────────────
function Register({ api, s, root, go }) {
  const cats = useTopCategories(api, Math.max(2, Math.min(12, Number(s.limit) || 6)), true);
  const id = useId();
  if (!cats.length) return null;
  return (
    <section className="shop-klus-section" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Afdelingen")}>
      {s.title && <div className="shop-klus-head"><h2 id={id} className="shop-klus-h2">{s.title}</h2><ThemeLink link={{ type: 'all' }} root={root} go={go} className="shop-klus-more">{tNL("Alle producten")}</ThemeLink></div>}
      <ul className="shop-klus-register">
        {cats.map((c) => {
          const kids = (c.children || []).filter((k) => k?.path && (k.count == null || k.count > 0)).slice(0, 5);
          return (
            <li key={c.path}>
              <ThemeLink link={{ type: 'category', value: c.path, slug: nodeSlug(c) }} root={root} go={go} className="shop-klus-reg-main">
                <span className="shop-klus-dept-name">{c.name}</span>{c.count > 0 && <small>{fmtCount(c.count)}</small>}
              </ThemeLink>
              {kids.length > 0 && (
                <ul className="shop-klus-dept-kids">
                  {kids.map((k) => <li key={k.path}><ThemeLink link={{ type: 'category', value: k.path, slug: nodeSlug(k) }} root={root} go={go}>{tShop(k.name)}</ThemeLink></li>)}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Sectie in de klussen-vorm, of null (dan rendert HomeSections hem zoals altijd, behalve usp_bar). */
export function renderKlussenSection(sec, i, { api, root, go, first = false }) {
  const s = sec.settings || {};
  const k = sec.id || `${sec.type}-${i}`;
  switch (sec.type) {
    case 'hero': return <KlusHero key={k} s={s} root={root} go={go} first={first} />;
    case 'category_tiles': return s.style === 'overlay' ? <Projects key={k} api={api} s={s} root={root} go={go} first={first} /> : <Register key={k} api={api} s={s} root={root} go={go} />;
    case 'product_carousel': return <DealTable key={k} api={api} s={s} root={root} go={go} />;
    case 'text_image': return <KlusVerhaal key={k} api={api} s={s} name={projectOf(s.link)} root={root} go={go} />;
    case 'usp_bar': return null; // staat in de footer
    default: return null;
  }
}

// ── Kop van een productoverzicht ─────────────────────────────────────────────
function crumbTo(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }
/**
 * Kop boven de producten (layout.category_header = 'klussen'). tree: categorieboom, category: gekozen categoriepad,
 * brand: gekozen merk, total: aantal resultaten (null = laden), facets/sel: uit de catalogus, onToggle(key, value),
 * onSale(bool): filters zetten.
 */
export function KlussenCategoryHead({ tree, category, brand = null, sale = false, total, facets, sel = {}, root = '', go, onToggle, onSale }) {
  const trail = category ? findTrail(tree, category) : null;
  const node = trail ? trail[trail.length - 1] : null;
  const kids = (node ? node.children : (tree || [])).filter((k) => k?.path && k.name !== 'Overig' && (k.count == null || k.count > 0));
  const title = node ? node.name : (brand || (sale ? tNL("Actie") : tNL("Alle producten")));
  const chips = quickFilters(facets, sel, { sale });
  return (
    <div className="shop-klus-cathead">
      <nav aria-label={tNL("Kruimelpad")} className="shop-klus-crumbs">
        <a href={root || '/'} onClick={crumbTo(go, '/')}>{tNL("Home")}</a>
        <span aria-hidden="true">/</span>
        {node ? <a href={`${root}/producten`} onClick={crumbTo(go, '/producten')}>{tNL("Alle producten")}</a> : <span aria-current="page">{tNL("Alle producten")}</span>}
        {(trail || []).map((n, i) => (
          <React.Fragment key={n.path}>
            <span aria-hidden="true">/</span>
            {i === trail.length - 1 ? <span aria-current="page">{n.name}</span> : <a href={`${root}/categorie/${nodeSlug(n)}`} onClick={crumbTo(go, `/categorie/${nodeSlug(n)}`)}>{n.name}</a>}
          </React.Fragment>
        ))}
      </nav>
      <h1 className="shop-klus-display shop-klus-cathead-title" data-loading={total == null ? '1' : '0'}>{title}</h1>
      {kids.length > 0 && (
        <ul className="shop-klus-subcats" aria-label={tNL("Categorieën")}>
          {kids.slice(0, 12).map((k) => (
            <li key={k.path}>
              <a href={`${root}/categorie/${nodeSlug(k)}`} onClick={crumbTo(go, `/categorie/${nodeSlug(k)}`)}>
                {safeImg(k.image) && <img src={sizedSrc(safeImg(k.image), 160)} alt="" width="64" height="64" loading="lazy" decoding="async" />}
                <span>{k.name}</span>{k.count > 0 && <small>{fmtCount(k.count)}</small>}
              </a>
            </li>
          ))}
        </ul>
      )}
      {chips.length > 0 && (
        <div className="shop-klus-quick" role="group" aria-label={tNL("Snel filteren")}>
          {chips.map((c) => (
            <button key={`${c.key}-${c.value}`} type="button" aria-pressed={c.on} onClick={() => (c.key === 'sale' ? onSale?.(!c.on) : onToggle?.(c.key, c.value))}>
              {c.key === 'brand' || c.key === 'sale' ? c.label : tShop(c.label)}{c.count != null && !c.on && <small>{fmtCount(c.count)}</small>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
