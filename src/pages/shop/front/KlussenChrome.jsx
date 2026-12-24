// Kop en footer in de stijl Doe-het-zelf en tuin (layout.header = 'klussen', layout.footer = 'klussen').
// Kop als in een vakhandel: een smalle grafiet strook met de winkelkiezer (welke vestiging, voor de voorraad op de
// productpagina), de overige menulinks en Mijn projecten; daaronder logo, de knop Assortiment (mega-menu met per
// afdeling een kolom), het zoekveld, een snelbestelveld (artikelnummer en aantal, via /quick-order) en de
// pictogrammen. Op een telefoon: strook, dan logo en pictogrammen, het zoekveld eronder; snelbestellen en het
// assortiment staan in het uitklapmenu. Bij scrollen blijft alleen de balk staan, de strook scrolt mee.
// Footer: grafiet vlak met de servicebeloftes uit de USP-balk van de winkel, contact met het telefoonnummer groot
// (zonder e-mailadres het contactformulier), de linkkolommen en betaalmethoden. Opmaak: front/klussenCss.js.

import React, { useContext, useEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { safeImg } from './themeKit';
import { returnCheckText } from '../levering';
import { ShopLook } from './proKit';
import { useProjects, saveProjects, projectPath } from './KlussenProject';
import { productPath } from '../productPath';

const isDept = (it) => !!it?.mega && (it.children || []).length > 0;
const STORE_KEY = (root) => `nimbi-klus-winkel:${root || '/'}`;
/** Gekozen vestiging uit deze browser ({ id, name, city }) of null. */
export function chosenStore(root) {
  try { const v = JSON.parse(window.localStorage.getItem(STORE_KEY(root)) || 'null'); return v && v.id != null ? v : null; } catch { return null; }
}
/** Gekozen vestiging, bijgewerkt als de klant een andere kiest (ook in de kop). */
export function useChosenStore(root) {
  const [s, setS] = useState(() => chosenStore(root));
  useEffect(() => {
    const on = () => setS(chosenStore(root));
    window.addEventListener('nimbi-klus-winkel', on);
    return () => window.removeEventListener('nimbi-klus-winkel', on);
  }, [root]);
  return s;
}
function chooseStore(root, store) {
  try { window.localStorage.setItem(STORE_KEY(root), JSON.stringify(store)); } catch { /* niet bewaren */ }
  window.dispatchEvent(new Event('nimbi-klus-winkel'));
}

/** Klein uitklapvenster onder een knop in de strook (sluit met Escape en bij klikken ernaast). */
function Popover({ label, id, children, className = '' }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    const out = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    window.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', out);
    return () => { window.removeEventListener('keydown', esc); document.removeEventListener('pointerdown', out); };
  }, [open]);
  return (
    <div className={`shop-klus-pop ${className}`} ref={box}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((x) => !x)}>{label}</button>
      {open && <div className="shop-klus-pop-body" id={id}>{children(() => setOpen(false))}</div>}
    </div>
  );
}

/** Winkelkiezer: alleen als de winkel vestigingen met voorraad toont (Omnichannel, /omni/stores). */
function StorePicker({ root }) {
  const { api } = useContext(ShopLook) || {};
  const [stores, setStores] = useState([]);
  const cur = useChosenStore(root);
  useEffect(() => { if (api) api('/omni/stores').then((d) => setStores(d?.enabled ? (d.stores || []) : [])).catch(() => setStores([])); }, [api]);
  if (!stores.length) return null;
  const sel = stores.find((x) => x.id === cur?.id) || null;
  return (
    <Popover id="shop-klus-stores" className="shop-klus-storepick" label={<><span className="shop-klus-pin" aria-hidden="true" />{sel ? tNLt`Mijn winkel: ${sel.name}` : tNL("Kies je winkel")}</>}>
      {(close) => (
        <>
          <p className="shop-klus-pop-title">{tNL("Voorraad tonen van")}</p>
          <ul className="shop-klus-pop-list">
            {stores.map((st) => (
              <li key={st.id}>
                <button type="button" aria-pressed={sel?.id === st.id} onClick={() => { chooseStore(root, { id: st.id, name: st.name, city: st.city }); close(); }}>
                  <b>{st.name}</b>{st.city && st.city !== st.name && <span>{st.city}</span>}{st.pickup && <small>{tNL("Afhalen mogelijk")}</small>}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Popover>
  );
}

/** Mijn projecten: bewaarde materiaallijsten (deze browser), met de maat die de klant invulde. */
function ProjectsMenu({ root, go }) {
  const list = useProjects(root);
  return (
    <Popover id="shop-klus-projects" className="shop-klus-projpick" label={<>{tNL("Mijn projecten")}{list.length > 0 && <span className="shop-klus-count">{list.length}</span>}</>}>
      {(close) => (
        <>
          <p className="shop-klus-pop-title">{tNL("Mijn projecten")}</p>
          {list.length === 0 ? <p className="shop-klus-pop-empty">{tNL("Nog niets bewaard. Open een project en kies Bewaar in Mijn projecten.")}</p> : (
            <ul className="shop-klus-pop-list">
              {list.map((x) => (
                <li key={x.name} className="shop-klus-pop-proj">
                  <a href={`${root}${projectPath(x.name, x.size)}`} onClick={(e) => { e.preventDefault(); close(); go(projectPath(x.name, x.size)); }}>
                    <b>{x.name}</b>{x.size > 0 && <span>{x.size} {x.unit === 'm' ? 'm' : 'm²'}</span>}
                  </a>
                  <button type="button" aria-label={tNLt`${x.name} weghalen`} onClick={() => saveProjects(root, list.filter((y) => y.name !== x.name))}>×</button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Popover>
  );
}

/** Snelbestellen: artikelnummer (of EAN) en aantal, direct in de winkelwagen. */
function QuickAdd({ go, root, id, onDone }) {
  const { api, addLines } = useContext(ShopLook) || {};
  const [code, setCode] = useState('');
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  if (!api || !addLines) return null;
  const submit = async (e) => {
    e.preventDefault();
    const c = code.trim();
    if (!c) return;
    setBusy(true); setMsg(null);
    try {
      const r = await api('/quick-order', { method: 'POST', body: { lines: [{ code: c, quantity: Math.max(1, Math.min(20, Number(qty) || 1)) }] } });
      if (r?.lines?.length) {
        await addLines(r.lines);
        setMsg({ ok: true, text: tNLt`${r.lines[0].quantity} × ${r.lines[0].title} in je winkelwagen` });
        setCode(''); setQty(1);
        onDone?.();
      } else {
        // Artikelnummer van een product met uitvoeringen: naar het product, daar kies je de uitvoering.
        const d = await api(`/products?${new URLSearchParams({ search: c, limit: '1' })}`).catch(() => null);
        const hit = (d?.products || []).find((p) => String(p.ref).split('~').pop().toLowerCase() === c.toLowerCase());
        if (hit) { onDone?.(); go(productPath(hit)); }
        else setMsg({ ok: false, text: tNLt`Artikelnummer ${c} niet gevonden` });
      }
    } catch (x) { setMsg({ ok: false, text: x.message }); }
    setBusy(false);
  };
  return (
    <form className="shop-klus-quickadd" onSubmit={submit} aria-label={tNL("Snel bestellen")}>
      <label className="shop-sr-only" htmlFor={`${id}-code`}>{tNL("Artikelnummer")}</label>
      <input id={`${id}-code`} value={code} onChange={(e) => setCode(e.target.value)} placeholder={tNL("Artikelnummer")} autoComplete="off" spellCheck="false" maxLength={60} />
      <label className="shop-sr-only" htmlFor={`${id}-qty`}>{tNL("Aantal")}</label>
      <input id={`${id}-qty`} type="number" inputMode="numeric" min="1" max="20" value={qty} onChange={(e) => setQty(e.target.value)} />
      <button type="submit" disabled={busy}>{tNL("Toevoegen")}</button>
      {msg && (
        <p className="shop-klus-quickmsg" role="status" data-ok={msg.ok ? '1' : '0'}>
          {msg.text}{msg.ok && <> <a href={`${root}/winkelwagen`} onClick={(e) => { e.preventDefault(); go('/winkelwagen'); }}>{tNL("Bekijken")}</a></>}
        </p>
      )}
    </form>
  );
}

// Knop naast het zoekveld: dient het formulier van het zoekveld in (zelfde zoekopdracht, zelfde suggesties).
function SearchSlot({ search }) {
  const ref = useRef(null);
  const submit = () => {
    const form = ref.current?.querySelector('form');
    if (!form) return;
    if (typeof form.requestSubmit === 'function') form.requestSubmit();
    else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  };
  return (
    <div className="shop-klus-search" ref={ref}>
      {search}
      <button type="button" className="shop-klus-search-go" onClick={submit}>{tNL("Zoeken")}</button>
    </div>
  );
}

/** Mega-menu: elke afdeling een kolom met haar soorten (en hun onderdelen). */
function MegaMenu({ depts, Link, root, go, close, id }) {
  return (
    <div className="shop-klus-panel" id={id}>
      <div className="shop-klus-mega">
        {depts.map((d) => (
          <div key={d.id || d.label} className="shop-klus-mega-col">
            <Link link={d.link || d.children?.[0]?.link} root={root} go={go} onClick={close} className="shop-klus-mega-dept">{d.label}</Link>
            <ul>
              {(d.children || []).slice(0, 10).map((k) => (
                <li key={k.id || k.label}>
                  <Link link={k.link} root={root} go={go} onClick={close}>{k.label}</Link>
                  {(k.children || []).length > 0 && <ul>{k.children.slice(0, 5).map((g) => <li key={g.id || g.label}><Link link={g.link} root={root} go={go} onClick={close}>{g.label}</Link></li>)}</ul>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Uitklaplijst op een telefoon: afdelingen als uitklapper, de overige items als gewone link. */
// Een afdeling in het uitklapmenu: de naam is een link naar de afdeling, de knop ernaast klapt de soorten uit.
function DrawerDept({ it, Link, root, go, close }) {
  const [open, setOpen] = useState(false);
  const id = `shop-klus-dept-${String(it.id || it.label).replace(/[^A-Za-z0-9_-]/g, '')}`;
  return (
    <>
      <div className="shop-klus-drawer-row">
        {it.link ? <Link link={it.link} root={root} go={go} onClick={close}>{it.label}</Link> : <span>{it.label}</span>}
        <button type="button" className="shop-klus-drawer-toggle" aria-expanded={open} aria-controls={id} aria-label={tNLt`${it.label} openen`} onClick={() => setOpen((x) => !x)} />
      </div>
      {open && (
        <ul id={id}>
          {it.children.map((k) => <li key={k.id || k.label}><Link link={k.link} root={root} go={go} onClick={close}>{k.label}</Link></li>)}
        </ul>
      )}
    </>
  );
}
function DrawerList({ items, Link, root, go, close }) {
  return (
    <ul className="shop-klus-drawer-list">
      {items.map((it) => (
        <li key={it.id || it.label}>
          {(it.children || []).length ? <DrawerDept it={it} Link={Link} root={root} go={go} close={close} />
            : <Link link={it.link} root={root} go={go} onClick={close} className={it.highlight ? 'shop-klus-hl' : undefined}>{it.label}</Link>}
        </li>
      ))}
    </ul>
  );
}

/**
 * Kop van de winkel. search: het zoekveld (SearchBox), tools: de pictogrammen voor favorieten, account en
 * winkelwagen (met aantallen), Link: ThemeLink (als prop, zodat dit bestand ShopChrome niet importeert).
 */
export function KlussenHeader({ theme, shop, root, go, menu = [], search, tools, Link }) {
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const box = useRef(null);
  const logo = safeImg(theme.brand?.logo);
  const depts = menu.filter(isDept);
  const links = menu.filter((it) => !isDept(it));
  const close = () => { setOpen(false); setDrawer(false); };
  useEffect(() => {
    if (!open && !drawer) return undefined;
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); setDrawer(false); } };
    const out = (e) => { if (open && box.current && !box.current.contains(e.target)) setOpen(false); };
    window.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', out);
    return () => { window.removeEventListener('keydown', esc); document.removeEventListener('pointerdown', out); };
  }, [open, drawer]);
  const brand = (
    <a href={root || '/'} className="shop-klus-brand" onClick={(e) => { e.preventDefault(); close(); go('/'); }}>
      {logo && <img data-shop-logo src={logo} alt={theme.brand.logo_alt || shop.name} style={{ height: Number(theme.brand.logo_height) || 36 }} />}
      {(!logo || theme.brand.show_name) && <span>{shop.name}</span>}
    </a>
  );
  return (
    <>
      <div className="shop-klus-strip">
        <div className="shop-klus-strip-inner">
          <StorePicker root={root} />
          <ul className="shop-klus-strip-links shop-desktop-only">
            {(depts.length ? links : []).map((it) => (
              <li key={it.id || it.label}><Link link={it.link || (it.children?.[0]?.link)} root={root} go={go} onClick={close} className={it.highlight ? 'shop-klus-hl' : undefined}>{it.label}</Link></li>
            ))}
            <li><a href={`${root}/snel-bestellen`} onClick={(e) => { e.preventDefault(); close(); go('/snel-bestellen'); }}>{tNL("Bestellen op lijst")}</a></li>
          </ul>
          <ProjectsMenu root={root} go={go} />
        </div>
      </div>
      <header className="shop-klus-header" data-sticky={theme.layout?.sticky_header === false ? '0' : '1'} ref={box}>
        <div className="shop-klus-bar">
          {menu.length > 0 && (
            <button type="button" className="shop-klus-menubtn shop-mobile-only" aria-expanded={drawer} aria-controls="shop-klus-drawer"
              aria-label={drawer ? tNL("Menu sluiten") : tNL("Menu openen")} onClick={() => setDrawer((x) => !x)}>
              <span className="shop-klus-burger" aria-hidden="true" data-open={drawer ? '1' : '0'}><i /><i /><i /></span>
            </button>
          )}
          {brand}
          {depts.length > 0 && (
            <button type="button" className="shop-klus-assort shop-desktop-only" aria-expanded={open} aria-controls="shop-klus-panel" onClick={() => setOpen((x) => !x)}>
              <span className="shop-klus-burger" aria-hidden="true" data-open={open ? '1' : '0'}><i /><i /><i /></span>{tNL("Assortiment")}
            </button>
          )}
          <SearchSlot search={search} />
          <div className="shop-klus-quick-desk shop-desktop-only"><QuickAdd go={go} root={root} id="shop-klus-qa" /></div>
          <div className="shop-klus-tools">{tools}</div>
        </div>
        {open && depts.length > 0 && <MegaMenu depts={depts} Link={Link} root={root} go={go} close={close} id="shop-klus-panel" />}
        {drawer && (
          <nav id="shop-klus-drawer" className="shop-klus-drawer shop-mobile-only" aria-label={tNL("Menu")}>
            <div className="shop-klus-drawer-quick">
              <p>{tNL("Snel bestellen op artikelnummer")}</p>
              <QuickAdd go={go} root={root} id="shop-klus-qa-m" onDone={close} />
            </div>
            <DrawerList items={menu} Link={Link} root={root} go={go} close={close} />
            <a className="shop-klus-drawer-extra" href={`${root}/snel-bestellen`} onClick={(e) => { e.preventDefault(); close(); go('/snel-bestellen'); }}>{tNL("Bestellen op lijst")}</a>
          </nav>
        )}
      </header>
    </>
  );
}

/**
 * Footer. Krijgt dezelfde gegevens als de gewone footer (ShopFooter rekent ze uit) plus de servicebeloftes uit de
 * USP-balk van de homepage (usps: [{ text, detail }]); zonder USP-balk valt die strook weg.
 */
export function KlussenFooter({ f, shop, info, cols, legal, ct, socialCol, root, go, before = null, settings = null, Link, payLabel = {}, socialLabel = {}, usps = [] }) {
  const phone = ct.phone ? String(ct.phone).replace(/[^0-9+]/g, '') : null;
  const strip = (usps || []).filter((u) => u?.text).slice(0, 4);
  return (
    <footer className="shop-klus-footer">
      {before && <div className="shop-klus-footer-before">{before}</div>}
      {strip.length > 0 && (
        <ul className="shop-klus-promise" aria-label={tNL("Service")}>
          {strip.map((u) => <li key={u.text}><b>{u.text}</b>{u.detail && <span>{u.detail}</span>}</li>)}
        </ul>
      )}
      <div className="shop-klus-footer-main">
        <div className="shop-klus-footer-shop">
          <p className="shop-klus-footer-name">{shop.name}</p>
          {f.about && <p className="shop-klus-footer-about">{f.about}</p>}
          {/* Zonder e-mailadres in de instellingen: het contactformulier van de winkel. */}
          <address>
            {phone && <a className="shop-klus-footer-phone" href={`tel:${phone}`}>{ct.phone}</a>}
            {ct.hours && <span>{ct.hours}</span>}
            {ct.email ? <a href={`mailto:${ct.email}`}>{ct.email}</a>
              : <a href={`${root}/contact`} onClick={(e) => { e.preventDefault(); go('/contact'); }}>{tNL("Contactformulier")}</a>}
            {ct.address && <span style={{ whiteSpace: 'pre-line' }}>{ct.address}</span>}
          </address>
        </div>
        <div className="shop-klus-footer-cols">
          {cols.map((c, i) => (
            <nav key={`${c.title}-${i}`} aria-label={c.title || tNL("Links")}>
              {c.title && <h2>{c.title}</h2>}
              <ul>{(c.links || []).map((l) => <li key={l.id || l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link link={l.link} root={root} go={go}>{l.label}</Link>}</li>)}</ul>
            </nav>
          ))}
          {socialCol && (
            <nav aria-label={tNL("Volg ons")}>
              <h2>{tNL("Volg ons")}</h2>
              <ul>{f.social.map((s) => <li key={s.network}><a href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a></li>)}</ul>
            </nav>
          )}
        </div>
      </div>
      <div className="shop-klus-footer-bottom">
        {f.payment_icons?.length > 0 && <ul aria-label={tNL("Betaalmethoden")} className="shop-klus-pay">{f.payment_icons.map((p) => <li key={p}>{payLabel[p] || p}</li>)}</ul>}
        <div className="shop-klus-legal">
          <span>{f.copyright || `© ${new Date().getFullYear()} ${shop.name}`}</span>
          {ct.kvk && <span>{tNL("KvK")} {ct.kvk}</span>}
          {ct.vat && <span>{tNL("Btw")} {ct.vat}</span>}
          {legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {(f.legal?.extra || []).map((l) => <Link key={l.id || l.label} link={l.link} root={root} go={go}>{l.label}</Link>)}
          {f.legal?.returns && returnCheckText(info) ? <span>{returnCheckText(info)}</span> : null}
          <button type="button" onClick={() => window.dispatchEvent(new Event('nimbi:cookie-settings'))}>{tNL("Cookie-instellingen")}</button>
          {f.social?.length > 0 && !socialCol && f.social.map((s) => <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a>)}
        </div>
        {settings && <div role="group" aria-label={tNL("Land, taal en valuta")} className="shop-klus-settings">{settings}</div>}
      </div>
    </footer>
  );
}
