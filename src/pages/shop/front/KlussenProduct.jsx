// Productpagina in de stijl Doe-het-zelf en tuin (layout.product_page = 'klussen'). Alleen de weergave: staat en
// handelingen komen uit Product in ShopPage (zelfde props als ProProductView), zodat varianten, voorbestellen,
// beschikbaarheid in de winkel, personalisatie, snel afrekenen, verlanglijst, vergelijken, vragen, reviews en
// aanbevelingen werken zoals altijd.
// Wat deze pagina anders doet: de technische gegevens staan als grote cijfers bovenaan (spanning, koppel, inhoud),
// de uitvoeringen zijn regels met hun eigen prijs en voorraad ("Zonder accu" tegenover "Met 2 accu's"), bij inhoud
// en aantallen staat de prijs per liter, kg, m² of stuk, een calculator rekent het aantal verpakkingen uit (kenmerk
// "verbruik"), de voorraad staat per vestiging (gekozen winkel bovenaan) en onder de koop staan technische gegevens,
// "Nodig voor dit project" (zelfde kenmerk "project"), toepassing en "In de doos" met een vaste inhoudsbalk.
// Opmaak: front/klussenCss.js.

import React, { useContext, useEffect, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProductExtras, Reviews, Questions, WidgetRows, MerchantScore } from '../ShopWidgets';
import { ProductVideo, VideoThumb, videoMode, SizeChart, Personalisation, PreorderNotice, swatchColor } from '../checkout/ProductPlus';
import { BuyNowButton, ExpressPayButtons } from '../checkout/ExpressButtons';
import { ProductQuestionLink } from '../service/ShopService';
import { CmsBlocks, BrandTeaser } from './CmsViews';
import { ShopLook } from './proKit';
import { toonPrijs } from './geld';
import { merchantHidden } from '../merchantVisibility';
import { ColorwayChoice } from './ColorwayChoice';
import { tShop, winkelWoord } from './shopTexts';
import { deliveryText as estimateText, returnCheckText } from '../levering';
import { productAlt } from '../legal/a11y';
import { ReportLink } from '../legal/LegalPages';
import UgcGallery from './UgcGallery';
import ProductSafety from './ProductSafety';
import { shownAttributes, attrLabel, attrValue, deliveryText } from './ProProduct';
import { variantLabel, unitPrice, unitPriceText, specHighlights, attrOf, splitList, stockLevel, artNr, sizedSrc, srcSetOf } from './klussenKit';
import { KlussenCalculator, KlussenProjectNeeds } from './KlussenProject';
import { KlussenProductGrid } from './KlussenCards';
import { useChosenStore } from './KlussenChrome';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }
// Deze kenmerken krijgen een eigen blok; in de tabel zouden ze dubbel staan.
const OWN_BLOCK = /^(geschikt[ _]voor|inhoud[ _]verpakking|klus|project)$/i;
const lastKey = (k) => String(k).split(/[.:/]/).pop().trim();

const STORE_STATUS = { in_stock: 'in', low: 'low', out: 'out' };
/** Voorraad per vestiging (Omnichannel, alleen als de winkel het aanzet); de gekozen winkel bovenaan. */
function StoreStock({ api, refId, variant, root }) {
  const [d, setD] = useState(null);
  const mine = useChosenStore(root);
  useEffect(() => { let live = true; setD(null); api(`/omni/availability/${encodeURIComponent(refId)}`).then((x) => { if (live) setD(x); }).catch(() => {}); return () => { live = false; }; }, [api, refId]);
  if (!d?.enabled || !d.locations?.length) return null;
  const list = [...d.locations].sort((a, b) => Number(b.id === mine?.id) - Number(a.id === mine?.id));
  return (
    <section className="shop-klus-stores" aria-labelledby="shop-klus-stores-h">
      <h2 id="shop-klus-stores-h" className="shop-klus-h3">{tNL("Voorraad per vestiging")}</h2>
      {!variant && <p className="shop-klus-muted">{tNL("Kies een uitvoering om de voorraad per vestiging te zien.")}</p>}
      <ul>
        {list.map((l) => {
          const v = variant ? (l.variants || []).find((x) => x.sku_ref === variant.sku_ref) : null;
          const st = STORE_STATUS[v?.status] || 'out';
          return (
            <li key={l.id ?? `${l.name}-${l.city}`} data-mine={l.id === mine?.id ? '1' : '0'}>
              <span className="shop-klus-store-name"><b>{l.name}</b>{l.city && l.city !== l.name && <span>{l.city}</span>}{l.id === mine?.id && <small>{tNL("Mijn winkel")}</small>}</span>
              {variant && <span className="shop-klus-store-st" data-state={st}>{st === 'in' ? tNL("Op voorraad") : st === 'low' ? tNL("Bijna op") : tNL("Niet op voorraad")}{v?.count > 0 ? `, ${v.count}` : ''}</span>}
              {l.pickup && <span className="shop-klus-store-pick">{tNL("Afhalen mogelijk")}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function KlussenProductView(props) {
  const { p, img, setImg, variant, setVariant, qty, setQty, msg, err, setErr, ins, setIns, extras, plus = {}, pers, setPers, missing, preorder, add, ready, lineFor,
    api, go, token, wish, compare, wcfg, root = '', eur, swatchOf, textOnly, Err } = props;
  const colorways = Array.isArray(props.colorways) ? props.colorways : [];
  const pickColorway = props.pickColorway || (() => {});
  const sizeVariants = Array.isArray(props.sizeVariants) ? props.sizeVariants : p.variants;
  const base = props.baseVariant !== undefined ? props.baseVariant : p.variants[0];
  const { info } = useContext(ShopLook);
  const [showVideo, setShowVideo] = React.useState(false);
  const hasVideo = !!videoMode(extras?.video);
  const images = Array.isArray(props.images) ? props.images : (p.images || []);
  const cur = images[img] || images[0];
  const { price, list, from } = toonPrijs(sizeVariants, variant, base); // nog niets gekozen en de prijzen verschillen: "vanaf"
  const onSale = list != null && price != null && Number(list) > Number(price) + 0.004;
  const pct = onSale ? Math.round((1 - Number(price) / Number(list)) * 100) : 0;
  const unit = unitPriceText(unitPrice(price, variant?.size || base?.size), eur);
  const desc = textOnly(p.description);
  const parts = String(p.category || '').split('>').map((x) => x.trim()).filter(Boolean);
  const m = p.merchant || {};
  const anyStock = sizeVariants.some((v) => v.in_stock);
  const estimate = anyStock ? estimateText(p.delivery) : null;
  const returnText = returnCheckText(info);
  const level = stockLevel(variant, anyStock);
  const stockText = level === 'out' ? (preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
    : level === 'low' ? tNLt`Nog ${variant.stock} op voorraad` : tNL("Op voorraad");
  const specs = specHighlights(p.attributes, 4);
  const allAttrs = shownAttributes(p.attributes).filter(([k]) => !OWN_BLOCK.test(lastKey(k))).slice(0, 24);
  const suits = splitList(attrOf(p.attributes, 'geschikt_voor'));
  const inBox = attrOf(p.attributes, 'inhoud_verpakking');
  const klus = attrOf(p.attributes, 'klus');
  const project = attrOf(p.attributes, 'project');
  const sku = variant?.sku || variant?.sku_ref || (sizeVariants.length === 1 ? sizeVariants[0].sku_ref : null) || artNr(p.ref);
  const showSku = sku && !/^\d+~/.test(String(sku)) && String(sku).length <= 40;
  const choose = sizeVariants.length > 1 || (sizeVariants[0]?.size && !/^(standaard|one ?size)$/i.test(sizeVariants[0].size));
  const maxQty = Math.max(1, Math.min(20, variant && !variant.in_stock && preorder ? 20 : variant?.stock ?? 20));
  const sections = [
    (desc || inBox) && ['shop-klus-omschrijving', tNL("Omschrijving")],
    allAttrs.length > 0 && ['shop-klus-specificaties', tNL("Technische gegevens")],
    project && ['shop-klus-project', tNL("Nodig voor dit project")],
    (suits.length > 0 || klus) && ['shop-klus-toepassing', tNL("Toepassing")],
    ['shop-klus-reviews', tNL("Reviews")],
  ].filter(Boolean);
  return (
    <>
      <nav aria-label={tNL("Kruimelpad")} className="shop-klus-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {parts.map((part, i) => {
          const path = parts.slice(0, i + 1).join(' > ');
          return <React.Fragment key={path}><span aria-hidden="true">/</span><a href={`${root}/?categorie=${enc(path)}`} onClick={nav(go, `/?categorie=${enc(path)}`)}>{tShop(part)}</a></React.Fragment>;
        })}
      </nav>
      <div className="shop-klus-pdp">
        <div className="shop-klus-gallery">
          {showVideo && hasVideo ? <ProductVideo video={extras.video} start style={{ marginTop: 0 }} /> : (
            <div className="shop-klus-gallery-main">
              {cur && <img src={sizedSrc(cur, 960)} srcSet={srcSetOf(cur)} sizes="(max-width: 800px) 100vw, 560px" alt={p.image_alt?.[cur] || productAlt(p, colorways.find((c) => c.key === props.colorway)?.label || null)} width="800" height="800" fetchpriority="high" />}
              {onSale && <span className="shop-klus-tag" data-kind="sale">−{pct}%</span>}
            </div>
          )}
          {(images.length > 1 || hasVideo) && (
            <div className="shop-klus-thumbs">
              {images.slice(0, hasVideo ? 7 : 8).map((u, i) => (
                <button key={u} type="button" aria-label={tNLt`Foto ${i + 1} van ${images.length}`} aria-current={u === cur && !showVideo ? 'true' : undefined} onClick={() => { setShowVideo(false); setImg(i); }}>
                  <img src={sizedSrc(u, 160)} srcSet={srcSetOf(u, 320)} sizes="76px" alt="" width="76" height="76" loading="lazy" decoding="async" />
                </button>
              ))}
              {hasVideo && <VideoThumb video={extras.video} className="shop-klus-thumb-video" active={showVideo} onClick={() => setShowVideo(true)} />}
            </div>
          )}
        </div>
        <div className="shop-klus-buy">
          <div className="shop-klus-pdp-meta">
            {p.brand && <a href={`${root}/?merk=${enc(p.brand)}`} onClick={nav(go, `/?merk=${enc(p.brand)}`)}>{p.brand}</a>}
            {showSku && <span>{tNL("Artikelnummer")} {sku}</span>}
          </div>
          <h1 className="shop-klus-pdp-title">{p.title}</h1>
          {specs.length > 0 && (
            <dl className="shop-klus-keyspecs">
              {specs.map(([k, v]) => <div key={k}><dd>{attrValue(v)}</dd><dt>{attrLabel(k)}</dt></div>)}
            </dl>
          )}
          <div className="shop-klus-pricebox">
            <div className="shop-klus-pricerow">
              <span className="shop-klus-pdp-price" data-sale={onSale ? '1' : '0'}>{nieuw() && (from && <small className="shop-vanaf">{tNL("vanaf")} </small>)}{eur(price)}</span>
              {onSale && <s><span className="shop-sr-only">{tNL("Oude prijs")} </span>{eur(list)}</s>}
            </div>
            <div className="shop-klus-pricenote">{unit ? <>{unit}<span aria-hidden="true">, </span></> : null}{tNL("inclusief btw")}</div>
          </div>
          <ProductExtras api={api} refId={p.ref} variant={variant} product={p} go={go} onData={setIns} hideDelivery={!!estimate} />
          <ColorwayChoice pro colorways={colorways} value={props.colorway ?? null} onPick={pickColorway} dotOf={(c) => swatchColor(c, plus.swatches, swatchOf)} />
          {choose && (
            <fieldset className="shop-klus-options">
              <legend>{variantLabel(sizeVariants.map((v) => v.size))}<SizeChart chart={extras?.size_chart} /></legend>
              {sizeVariants.map((v) => {
                const orderable = v.in_stock || !!preorder;
                const on = variant?.sku_ref === v.sku_ref;
                const dot = v.color && !colorways.length ? swatchColor(v.color, plus.swatches, swatchOf) : null;
                return (
                  <button key={v.sku_ref} type="button" className="shop-klus-option" aria-pressed={on} disabled={!orderable} onClick={() => { setVariant(v); setErr(null); }}>
                    <span className="shop-klus-radio" aria-hidden="true" />
                    <span className="shop-klus-option-name">
                      {dot && <i aria-hidden="true" data-kleur="" style={{ background: dot }} />}
                      {[v.size, colorways.length ? null : v.color].filter(Boolean).join(', ') || tNL("Standaard")}
                    </span>
                    <span className="shop-klus-option-stock" data-state={v.in_stock ? 'in' : 'out'}>{v.in_stock ? tNL("Op voorraad") : preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht")}</span>
                    <span className="shop-klus-option-price">{eur(v.price)}</span>
                  </button>
                );
              })}
            </fieldset>
          )}
          <KlussenCalculator p={{ ...p, variants: sizeVariants }} money={eur} onApply={(v, n) => { setVariant(v); setQty(Math.min(maxQty, n)); setErr(null); }} />
          <PreorderNotice preorder={preorder} variant={variant} />
          <Personalisation fields={extras?.personalisation} values={pers} onChange={setPers} missing={missing} />
          {props.typeBox || null}
          <div className="shop-klus-addrow">
            <div className="shop-klus-qty" role="group" aria-label={tNL("Aantal")}>
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1} aria-label={tNL("Eén minder")}>−</button>
              <output aria-live="polite">{qty}</output>
              <button type="button" onClick={() => setQty(Math.min(maxQty, qty + 1))} disabled={qty >= maxQty} aria-label={tNL("Eén meer")}>+</button>
            </div>
            <button type="button" className="shop-klus-add" onClick={add}>{(nieuw() ? !variant && sizeVariants.length > 1 ? tNL("Kies uitvoering") : winkelWoord("In winkelwagen") : tNL("In winkelwagen"))}</button>
          </div>
          <p className="shop-klus-stockline" data-state={level}>
            <span>{stockText}</span>
            {estimate && level !== 'out' && <span>{estimate}</span>}
          </p>
          <StoreStock api={api} refId={p.ref} variant={variant} root={root} />
          <Err text={err} />
          {msg && <div role="status" className="shop-klus-added">{msg} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></div>}
          {(plus.express?.buy_now || wish || compare) && (
            <div className="shop-klus-secondary">
              {plus.express?.buy_now && <BuyNowButton className="shop-klus-btn-line" api={api} go={go} line={lineFor} validate={ready} onError={setErr} />}
              {wish && <button type="button" className="shop-klus-btn-line" aria-pressed={wish.refs.includes(p.ref)} onClick={() => wish.toggle(p.ref)}>{wish.refs.includes(p.ref) ? tNL("Op je verlanglijst") : tNL("Op verlanglijst")}</button>}
              {compare && <button type="button" className="shop-klus-btn-line" aria-pressed={compare.refs.includes(p.ref)} onClick={() => compare.toggle(p.ref)}>{compare.refs.includes(p.ref) ? tNL("Niet vergelijken") : tNL("Vergelijken")}</button>}
            </div>
          )}
          {(plus.express?.apple_pay || plus.express?.google_pay) && <div style={{ maxWidth: 420 }}><ExpressPayButtons api={api} go={go} plus={plus} token={token} root={root} express validate={ready}
            estimate={(price ?? 0) * qty} getCart={async () => { const c = await api('/cart', { method: 'POST', body: { lines: [lineFor()] } }); if (c.unavailable?.length || !c.quote?.parts?.length) throw new Error(tNL("Dit artikel is nu niet leverbaar.")); return c; }} /></div>}
          <dl className="shop-klus-service">
            <div><dt>{tNL("Bezorging")}</dt><dd>{estimate || deliveryText(m.shipping_days) || (m.free_shipping_from != null && Number(m.free_shipping_from) === 0 ? tNL("Gratis verzending") : tNL("Met track & trace"))}</dd></div>
            {m.free_shipping_from != null && Number(m.free_shipping_from) > 0 && <div><dt>{tNL("Verzendkosten")}</dt><dd>{tNLt`Gratis vanaf ${eur(m.free_shipping_from)}`}</dd></div>}
            {returnText && <div><dt>{tNL("Retour")}</dt><dd>{returnText}</dd></div>}
          </dl>
          {p.brand && <BrandTeaser api={api} brand={p.brand} root={root} go={go} />}
          <ProductQuestionLink api={api} go={go} refId={p.ref} />
          {p.merchant && !merchantHidden() && <div className="shop-klus-merchant">{tNL("Verkocht en verzonden door")} <b>{p.merchant.name}</b>{wcfg?.reviews?.merchant_reviews !== false && <MerchantScore api={api} slug={p.merchant.slug} />}</div>}
          <ReportLink go={go} root={root} refId={p.ref} />
        </div>
      </div>
      {sections.length > 1 && (
        <nav className="shop-klus-tabs" aria-label={tNL("Op deze pagina")}>
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      )}
      <div className="shop-klus-info">
        {(desc || inBox) && (
          <section id="shop-klus-omschrijving" aria-labelledby="shop-klus-omschrijving-h">
            <h2 id="shop-klus-omschrijving-h">{tNL("Omschrijving")}</h2>
            <div className="shop-klus-info-body">
              {desc && <p className="shop-klus-desc">{desc}</p>}
              {inBox && <div className="shop-klus-box"><h3>{tNL("In de doos")}</h3><p>{inBox}</p></div>}
              <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 16 }} />
            </div>
          </section>
        )}
        {allAttrs.length > 0 && (
          <section id="shop-klus-specificaties" aria-labelledby="shop-klus-specificaties-h">
            <h2 id="shop-klus-specificaties-h">{tNL("Technische gegevens")}</h2>
            <dl className="shop-klus-spectable">
              {allAttrs.map(([k, v]) => <div key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></div>)}
            </dl>
          </section>
        )}
        {project && <KlussenProjectNeeds p={p} root={root} go={go} ProductList={KlussenProductGrid} />}
        {(suits.length > 0 || klus) && (
          <section id="shop-klus-toepassing" aria-labelledby="shop-klus-toepassing-h">
            <h2 id="shop-klus-toepassing-h">{tNL("Toepassing")}</h2>
            <div className="shop-klus-info-body">
              {suits.length > 0 && <><h3>{tNL("Geschikt voor")}</h3><ul className="shop-klus-suits">{suits.map((s) => <li key={s}>{attrValue(s)}</li>)}</ul></>}
              {klus && <p className="shop-klus-klus">{tNL("Hoort bij de klus")} <a href={`${root}/producten?kenmerk=${enc(`klus=${klus}`)}`} onClick={nav(go, `/producten?kenmerk=${enc(`klus=${klus}`)}`)}>{attrValue(klus)}</a></p>}
            </div>
          </section>
        )}
        {!desc && !inBox && <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 24 }} />}
        {p.safety && <div className="shop-klus-safety"><ProductSafety safety={p.safety} /></div>}
      </div>
      <div id="shop-klus-reviews">
        <Reviews api={api} refId={p.ref} token={token} cfg={wcfg} summary={ins?.review_summary || null} />
      </div>
      {wcfg?.ugc?.enabled && wcfg?.ugc?.product?.enabled !== false && <UgcGallery api={api} go={go} root={root} placement="product" refId={p.ref} />}
      {wcfg?.reviews?.questions !== false && <Questions api={api} refId={p.ref} />}
      <WidgetRows api={api} page="product" refId={p.ref} go={go} token={token} />
    </>
  );
}
