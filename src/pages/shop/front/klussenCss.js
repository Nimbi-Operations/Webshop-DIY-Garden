// Opmaak van de stijl Doe-het-zelf en tuin (layout 'klussen'). Alleen klassen met shop-klus- (plus een paar
// gerichte regels voor bestaande winkelonderdelen), alleen geladen als het thema de stijl gebruikt (themeKit.themeCss).
// Kleuren uit de themavariabelen; koppen in Archivo smal (variabele letter, zelf gehost, OFL): font-stretch werkt
// alleen als de winkel Archivo als koplettertype heeft, met een andere letter blijft hij gewoon staan.
// Beeld: een werkplaats. Kalkwit, grafiet en signaaloranje, rechte hoeken, haarlijnen als in een catalogus.

import { vormWaarden } from './vormCss';

/** Gebruikt het thema iets van de stijl Doe-het-zelf en tuin? */
import { BASE_PATH } from '../../../config.js';

export const usesKlussen = (layout = {}) => ['header', 'card_style', 'product_page', 'category_header', 'footer'].some((k) => layout?.[k] === 'klussen');

export function klussenCss(scope = '.nimbi-shop', nieuw = false) {
  const s = scope;
  const wrap = 'max-width:var(--shop-max,1320px);margin-left:auto;margin-right:auto;padding-left:20px;padding-right:20px;box-sizing:border-box';
  const display = "font-family:var(--shop-font-heading);font-stretch:74%;font-weight:800;letter-spacing:-.005em;line-height:.98";
  const ink = 'var(--shop-text,#17191c)';
  const paper = 'var(--shop-bg,#f4f3ef)';
  const line = 'var(--shop-border,#d6d1c6)';
  const muted = 'var(--shop-muted,#5a5f66)';
  const go = 'var(--shop-primary,#c2410c)';
  const onGo = 'var(--shop-button-text,#fff)';
  return [
    `@font-face{font-family:'Archivo';src:url(${BASE_PATH}/fonts/archivo/archivo-var-latin.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%;font-display:swap}`,
    `${s} .shop-klus-display{${display};text-wrap:balance;margin:0}`,
    `${s} .shop-klus-h2{${display};font-size:clamp(26px,2.6vw,36px);margin:0}`,
    // Sectiekoppen van bestaande secties (productrij, merken, blog) in dezelfde letter.
    `${s} .shop-title{${display};font-size:clamp(24px,2.4vw,32px)!important;text-transform:none!important;letter-spacing:-.005em!important}`,
    `${s} .shop-link-arrow{color:${ink};font-weight:600;text-decoration:underline;text-underline-offset:3px}`,
    `${s} .shop-klus-more{color:${ink};font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;display:inline-flex;align-items:center;min-height:44px}`,
    `${s} .shop-btn,${s} .shop-klus-btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;background:${go};color:${onGo};border:0;border-radius:var(--shop-radius,4px);font-size:16px;font-weight:600;text-decoration:none;cursor:pointer}`,
    `${s} .shop-btn:hover,${s} .shop-klus-btn:hover{filter:brightness(.93)}`,

    // ── Kop: strook, balk, mega-menu, uitklapmenu ──
    `${s} .shop-klus-header{background:${paper};z-index:30;border-bottom:1px solid ${line}}`,
    `${s} .shop-klus-header[data-sticky="1"]{position:sticky;top:0}`,
    // Liggende telefoon: te weinig hoogte voor een vaste kop.
    `@media (max-height:500px){${s} .shop-klus-header[data-sticky="1"]{position:static}}`,
    `${s} .shop-klus-strip{background:${ink};color:${paper};font-size:13.5px}`,
    `${s} .shop-klus-strip-inner{${wrap};display:flex;align-items:center;gap:20px;min-height:44px}`,
    `${s} .shop-klus-strip-links{list-style:none;margin:0 0 0 auto;padding:0;display:flex;gap:22px;align-items:center}`,
    `${s} .shop-klus-strip a{color:${paper};text-decoration:none;display:inline-block;padding:12px 0}`,
    `${s} .shop-klus-strip a:hover{text-decoration:underline;text-underline-offset:4px}`,
    `${s} .shop-klus-strip .shop-klus-hl{font-weight:700;text-decoration:underline;text-decoration-color:${go};text-decoration-thickness:2px;text-underline-offset:5px}`,
    `${s} .shop-klus-pop{position:relative}`,
    `${s} .shop-klus-pop>button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0;background:none;border:0;color:inherit;font:inherit;font-weight:600;cursor:pointer;white-space:nowrap}`,
    `${s} .shop-klus-pop>button::after{content:"";width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg)}`,
    `${s} .shop-klus-projpick{margin-left:auto}`,
    `${s} .shop-klus-strip-links+.shop-klus-projpick{margin-left:0;padding-left:22px;border-left:1px solid color-mix(in srgb,${paper} 24%,transparent)}`,
    `${s} .shop-klus-pin{width:9px;height:9px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${go};display:inline-block}`,
    `${s} .shop-klus-count{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:${go};color:${onGo};font-size:12px;font-weight:700;box-sizing:border-box}`,
    `${s} .shop-klus-pop-body{position:absolute;top:calc(100% + 2px);left:0;z-index:40;width:min(320px,calc(100vw - 24px));background:#fff;color:#17191c;border:1px solid ${line};box-shadow:0 18px 40px rgba(23,25,28,.18);padding:14px 16px}`,
    `${s} .shop-klus-projpick .shop-klus-pop-body{left:auto;right:0}`,
    `${s} .shop-klus-pop-title{margin:0 0 8px;font-weight:700;font-size:14px}`,
    `${s} .shop-klus-pop-empty{margin:0;font-size:14px;color:#5a5f66;line-height:1.5}`,
    `${s} .shop-klus-pop-list{list-style:none;margin:0;padding:0;display:grid;gap:4px}`,
    `${s} .shop-klus-pop-list button,${s} .shop-klus-pop-list a{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;width:100%;min-height:44px;box-sizing:border-box;padding:8px 10px;text-align:left;background:none;border:1px solid transparent;color:#17191c!important;font:inherit;font-size:14.5px;text-decoration:none;cursor:pointer}`,
    `${s} .shop-klus-pop-list button:hover,${s} .shop-klus-pop-list a:hover{background:var(--shop-surface,#e9e6df)}`,
    `${s} .shop-klus-pop-list button[aria-pressed="true"]{border-color:#17191c}`,
    `${s} .shop-klus-pop-list span,${s} .shop-klus-pop-list small{color:#5a5f66;font-size:13px}`,
    `${s} .shop-klus-pop-proj{display:flex;align-items:center;gap:4px}`,
    `${s} .shop-klus-pop-proj>button{flex:0 0 44px;width:44px;justify-content:center;font-size:18px}`,
    `${s} .shop-klus-bar{${wrap};display:flex;align-items:center;gap:18px;padding-top:12px;padding-bottom:12px}`,
    `${s} .shop-klus-brand{display:flex;align-items:center;gap:10px;flex:0 1 auto;min-width:0;min-height:44px;overflow:hidden;color:${ink};text-decoration:none;${display};font-size:26px;white-space:nowrap}`,
    `${s} .shop-klus-brand img{display:block;width:auto;max-width:100%;max-height:40px;object-fit:contain;object-position:left center}`,
    `${s} .shop-klus-assort{display:inline-flex;align-items:center;gap:10px;flex:none;min-height:46px;background:${ink};color:${paper};border:0;border-radius:var(--shop-radius,4px);padding:0 18px 0 16px;font:inherit;font-size:15px;font-weight:700;cursor:pointer}`,
    `${s} .shop-klus-assort[aria-expanded="true"]{background:${go};color:${onGo}}`,
    `${s} .shop-klus-burger{display:inline-grid;gap:4px;width:18px}`,
    `${s} .shop-klus-burger i{display:block;height:2px;background:currentColor;transition:transform .2s ease,opacity .2s ease}`,
    `${s} .shop-klus-burger[data-open="1"] i:nth-child(1){transform:translateY(6px) rotate(45deg)}`,
    `${s} .shop-klus-burger[data-open="1"] i:nth-child(2){opacity:0}`,
    `${s} .shop-klus-burger[data-open="1"] i:nth-child(3){transform:translateY(-6px) rotate(-45deg)}`,
    `${s} .shop-klus-search{position:relative;display:flex;flex:1 1 320px;min-width:0}`,
    `${s} .shop-klus-search form{flex:1 1 auto!important;min-width:0}`,
    `${s} .shop-klus-search input[type="search"]{height:48px;border:2px solid ${ink}!important;border-radius:var(--shop-radius,4px)!important;padding:0 100px 0 14px!important;font-size:16px!important;background:#fff!important;color:#17191c!important}`,
    `${s} .shop-klus-search input[type="search"]::placeholder{color:#6b7078}`,
    `${s} .shop-klus-search-go{position:absolute;right:2px;top:2px;bottom:2px;min-height:44px;z-index:2;padding:0 16px;background:${go};color:${onGo};border:0;border-radius:max(0px,calc(var(--shop-radius,4px) - 2px));font:inherit;font-size:15px;font-weight:600;cursor:pointer}`,
    `${s} .shop-klus-quick-desk{flex:0 1 330px;min-width:0}`,
    `${s} .shop-klus-quickadd{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 58px auto;gap:0;border:1px solid ${line};border-radius:var(--shop-radius,4px);background:#fff;overflow:visible}`,
    `${s} .shop-klus-quickadd input{min-width:0;height:44px;border:0;background:transparent;padding:0 10px;font:inherit;font-size:16px;color:#17191c;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-quickadd input+input{border-left:1px solid ${line};text-align:center;padding:0 4px}`,
    `${s} .shop-klus-quickadd input::placeholder{color:#6b7078}`,
    `${s} .shop-klus-quickadd button{min-height:44px;padding:0 14px;border:0;border-left:1px solid ${line};background:var(--shop-surface,#e9e6df);color:#17191c;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer;border-radius:0 var(--shop-radius,4px) var(--shop-radius,4px) 0}`,
    `${s} .shop-klus-quickadd button:hover{background:${ink};color:${paper}}`,
    `${s} .shop-klus-quickmsg{grid-column:1 / -1;margin:0;padding:8px 10px;border-top:1px solid ${line};font-size:13.5px;color:#2d6a31;background:#fff}`,
    `${s} .shop-klus-quick-desk .shop-klus-quickmsg{position:absolute;left:-1px;right:-1px;top:100%;border:1px solid ${line};box-shadow:0 10px 24px rgba(23,25,28,.12);z-index:5}`,
    `${s} .shop-klus-quickmsg[data-ok="0"]{color:#b3261e}${s} .shop-klus-quickmsg a{color:#17191c;font-weight:700}`,
    `${s} .shop-klus-tools{flex:none;min-width:0}`,
    ...(nieuw ? [`${s} .shop-pro-faq-title,${s} .shop-pro-news-title{${display};font-size:clamp(36px,4.6vw,64px)}`] : []),
    `${s} .shop-klus-tools nav{gap:2px!important}`,
    `${s} .shop-klus-tools a{width:auto!important;height:auto!important;min-width:56px;min-height:44px;flex-direction:column;gap:3px;padding:2px 4px}`,
    ...(nieuw ? [`${s} .shop-klus-tools a::after{content:attr(title);font-size:12px;font-weight:500;line-height:1.1;white-space:nowrap;max-width:104px;overflow:hidden;text-overflow:ellipsis}`] : [`${s} .shop-klus-tools a::after{content:attr(title);font-size:12px;font-weight:500;line-height:1.1;white-space:nowrap;max-width:76px;overflow:hidden;text-overflow:ellipsis}`]),
    `${s} .shop-klus-tools a>span{top:-2px!important;right:6px!important;background:${go}!important;color:${onGo}!important}`,
    `${s} .shop-klus-panel{position:absolute;left:0;right:0;top:100%;background:${paper};color:${ink};border-top:1px solid ${line};border-bottom:3px solid ${ink};box-shadow:0 24px 48px rgba(23,25,28,.16);max-height:calc(100vh - 150px);overflow:auto;animation:shop-klus-drop .16s ease-out}`,
    `@keyframes shop-klus-drop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}`,
    `${s} .shop-klus-mega{${wrap};display:grid;grid-template-columns:repeat(auto-fill,minmax(${nieuw ? 220 : 190}px,1fr));gap:0;padding-top:8px;padding-bottom:20px}`,
    `${s} .shop-klus-mega-col{padding:18px 22px 6px 0;border-right:1px solid ${line};margin-right:22px;min-width:0}`,
    `${s} .shop-klus-mega-dept{display:block;color:${ink};${display};font-size:22px;text-decoration:none;padding-bottom:10px;margin-bottom:8px;border-bottom:2px solid ${go}}`,
    `${s} .shop-klus-mega ul{list-style:none;margin:0;padding:0}`,
    `${s} .shop-klus-mega li a{color:${ink};font-size:14.5px;font-weight:600;text-decoration:none;display:inline-block;padding:5px 0}`,
    `${s} .shop-klus-mega li li a{color:${muted};font-weight:400;font-size:14px;padding:3px 0 3px 10px}`,
    `${s} .shop-klus-mega a:hover{text-decoration:underline;text-underline-offset:3px}`,
    `${s} .shop-klus-menubtn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;background:none;border:1px solid ${line};border-radius:var(--shop-radius,4px);color:${ink};cursor:pointer}`,
    `${s} .shop-klus-drawer{border-top:1px solid ${line};padding:4px 16px 16px;max-height:calc(100vh - 150px);overflow:auto;background:${paper}}`,
    `${s} .shop-klus-drawer-quick{padding:14px 0 16px;border-bottom:2px solid ${ink}}`,
    `${s} .shop-klus-drawer-quick p{margin:0 0 8px;font-size:14px;font-weight:700}`,
    `${s} .shop-klus-drawer-list{list-style:none;margin:0;padding:0}`,
    `${s} .shop-klus-drawer-list>li{border-bottom:1px solid ${line}}`,
    `${s} .shop-klus-drawer-list a,${s} .shop-klus-drawer-row>span,${s} .shop-klus-drawer-extra{display:block;padding:13px 0;color:${ink};text-decoration:none;font-size:16px;font-weight:600;cursor:pointer}`,
    `${s} .shop-klus-drawer-list ul{list-style:none;margin:0 0 10px;padding:0 0 0 14px}`,
    `${s} .shop-klus-drawer-row{display:flex;align-items:center;gap:8px}${s} .shop-klus-drawer-row>a,${s} .shop-klus-drawer-row>span{flex:1 1 auto;min-width:0}`,
    `${s} .shop-klus-drawer-toggle{flex:none;width:44px;height:44px;display:grid;place-items:center;background:none;border:0;color:${ink};cursor:pointer}`,
    `${s} .shop-klus-drawer-toggle::before{content:"";width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-3px) rotate(45deg);transition:transform .15s ease}`,
    `${s} .shop-klus-drawer-toggle[aria-expanded="true"]::before{transform:translateY(2px) rotate(-135deg)}`,
    `${s} .shop-klus-drawer-list ul a{padding:10px 0;font-weight:400;font-size:15px}`,
    `@media (max-width:1180px){${s} .shop-klus-quick-desk{display:none!important}}`,
    `@media (max-width:800px){`
      + `${s} .shop-klus-strip-inner{gap:12px;padding-left:16px;padding-right:16px}${s} .shop-klus-strip-links+.shop-klus-projpick{margin-left:auto;padding-left:0;border-left:0}`
      + `${s} .shop-klus-bar{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"menu brand tools" "search search search";gap:10px 12px;padding:10px 16px 12px}`
      + `${s} .shop-klus-menubtn{grid-area:menu}${s} .shop-klus-brand{grid-area:brand;font-size:22px}${s} .shop-klus-brand img{height:auto!important;max-height:32px}${s} .shop-klus-tools{grid-area:tools}${s} .shop-klus-search{grid-area:search}`
      + `${s} .shop-klus-tools a{min-width:44px}${s} .shop-klus-tools a::after{display:none}`
      + `${s} .shop-klus-pop-body{position:fixed;left:12px;right:12px;top:auto;width:auto;margin-top:2px}${s} .shop-klus-projpick .shop-klus-pop-body{left:12px;right:12px}`
      + '}',
    `@media (max-width:380px){${s} .shop-klus-search-go{padding:0 12px}${s} .shop-klus-search input[type="search"]{padding-right:80px!important;padding-left:12px!important}${s} .shop-klus-brand{font-size:19px}${s} .shop-klus-strip{font-size:13px}}`,

    // Bestaande onderdelen in deze stijl: geen tekst onder 12px, invoervelden op 16px (iOS zoomt anders in).
    `${s} .shop-pro-more,${s} .shop-pro-faq-tag{font-size:12px}`,
    ...(nieuw ? [] : [`${s} .shop-badges span{font-size:12px!important}`]),
    `${s} main aside>button[aria-expanded]{min-height:44px}`,
    // Beelden van gedeelde onderdelen zonder maat: vooraf een vierkant vak, na het laden de echte verhouding.
    `${s} main img:not([width]):not([height]){aspect-ratio:auto 1 / 1}`,
    // Geen verspringen tijdens het laden (CLS):
    // - hoofdvak op elke pagina minstens een scherm hoog, zodat de footer onder de vouw begint en niet wegschiet;
    // - de melding testwinkel (gedeelde code, komt na het laden binnen) als klein label onderin, buiten de opbouw en
    //   niet klikbaar, onder de vaste koopbalk en de projectbalk;
    // - op een telefoon komt de Filters-knop (gedeelde code) boven de resultaten zodra de filters binnen zijn: zijn
    //   plek (knop 44, marge 6, tussenruimte 24) is er al zolang er nog geen regels staan.
    `${s} main{min-height:calc(100svh - 56px)}`,
    // Absoluut geplaatste delen (zoals .shop-sr-only) blijven binnen de winkel: zonder geplaatste voorouder rekent de
    // browser ze tot de hele pagina, die dan breder wordt dan het scherm (Chromium zoomt dan uit).
    `${s}{position:relative}${s} .shop-klus-strip,${s} .shop-klus-footer,${s} .shop-klus-thumbs,${s} .shop-klus-proj-grid{position:relative}`,
    `${s} main input[type="email"],${s} main input[type="text"],${s} main input[type="search"],${s} main input[type="number"],${s} main input[type="tel"],${s} main textarea,${s} main select{font-size:16px!important}`,

    // ── Homepage: band, projecten, register, tabellen ──
    `${s} .shop-klus-band{background:${ink};color:${paper};margin-bottom:40px}`,
    `${s} .shop-klus-band-inner{${wrap};display:flex;align-items:center;gap:20px 32px;flex-wrap:wrap;padding-top:26px;padding-bottom:26px}`,
    `${s} .shop-klus-band-inner>div{flex:1 1 360px;min-width:0}`,
    `${s} .shop-klus-band .shop-klus-display{font-size:clamp(28px,3vw,40px);color:${paper}}`,
    `${s} .shop-klus-band p{margin:8px 0 0;color:color-mix(in srgb,${paper} 76%,transparent);font-size:15.5px;line-height:1.5;max-width:620px}`,
    `${s} .shop-klus-opening{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);background:${ink};color:${paper};margin-bottom:56px}`,
    `${s} .shop-klus-opening-tekst{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:20px;box-sizing:border-box;padding:48px clamp(24px,4vw,64px) 48px max(20px,calc((100vw - var(--shop-max)) / 2 + 20px))}`,
    `${s} .shop-klus-opening .shop-klus-display{margin:0;font-size:clamp(40px,5vw,76px);line-height:.98;color:${paper}}`,
    `${s} .shop-klus-opening p{margin:0;max-width:32ch;font-size:18px;line-height:1.5;color:color-mix(in srgb,${paper} 82%,transparent)}`,
    `${s} .shop-klus-opening img{width:100%;height:clamp(380px,56vh,560px);object-fit:cover;display:block}`,
    `@media (max-width:800px){${s} .shop-klus-opening{grid-template-columns:minmax(0,1fr);margin-bottom:40px}${s} .shop-klus-opening img{order:-1;height:auto;aspect-ratio:16/10}${s} .shop-klus-opening-tekst{padding:26px 16px 30px;gap:16px}}`,
    `${s} .shop-klus-band img{width:220px;height:auto;max-width:100%;aspect-ratio:4 / 3;object-fit:cover;display:block}`,
    `${s} .shop-klus-section{${wrap};margin-bottom:56px}`,
    `${s} .shop-klus-projects{margin-top:32px}`,
    `${s} .shop-klus-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;border-bottom:2px solid ${ink};padding-bottom:10px;margin-bottom:0}`,
    `${s} .shop-klus-h3{font-size:17px;font-weight:700;margin:0 0 10px}`,
    `${s} .shop-klus-muted{color:${muted};font-size:14px}`,
    `${s} .shop-klus-proj-grid{list-style:none;margin:16px 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:14px}`,
    `${s} .shop-klus-proj{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto 1fr;height:100%;box-sizing:border-box;background:#fff;color:#17191c;text-decoration:none;border:1px solid ${line};border-top:4px solid ${go}}`,
    `${s} .shop-klus-proj-img{display:block;aspect-ratio:16 / 9;overflow:hidden;background:var(--shop-surface,#e9e6df)}`,
    `${s} .shop-klus-proj-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}`,
    `${s} .shop-klus-proj:hover .shop-klus-proj-img img{transform:scale(1.035)}`,
    `${s} .shop-klus-proj-name{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 16px 2px;${display};font-size:24px}`,
    `${s} .shop-klus-proj-name::after{content:"";flex:none;width:9px;height:9px;border-top:2px solid currentColor;border-right:2px solid currentColor;transform:rotate(45deg)}`,
    `${s} .shop-klus-proj-sub{padding:2px 16px 14px;font-size:13.5px;color:#5a5f66}`,
    `${s} .shop-klus-proj:hover .shop-klus-proj-name{text-decoration:underline;text-underline-offset:4px}`,
    `${s} .shop-klus-register{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:28px}`,
    `${s} .shop-klus-register>li{padding:14px 0;border-bottom:1px solid ${line};min-width:0}`,
    `${s} .shop-klus-reg-main{display:flex;align-items:baseline;justify-content:space-between;gap:12px;color:${ink};text-decoration:none;padding:4px 0}`,
    `${s} .shop-klus-reg-main small{color:${muted};font-size:13px;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-dept-name{${display};font-size:23px;overflow-wrap:anywhere}`,
    `${s} .shop-klus-reg-main:hover .shop-klus-dept-name{text-decoration:underline;text-underline-offset:4px}`,
    `${s} .shop-klus-dept-kids{list-style:none;margin:4px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:0 14px}`,
    `${s} .shop-klus-dept-kids a{color:${muted};font-size:14px;text-decoration:none;display:inline-block;padding:6px 0}`,
    `${s} .shop-klus-dept-kids a:hover{color:${ink};text-decoration:underline}`,
    `@media (max-width:980px){${s} .shop-klus-proj-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}${s} .shop-klus-register{grid-template-columns:repeat(2,minmax(0,1fr))}}`,
    `@media (max-width:640px){`
      + `${s} .shop-klus-section{padding-left:16px;padding-right:16px;margin-bottom:40px}${s} .shop-klus-projects{margin-top:20px}`
      + `${s} .shop-klus-proj-img{aspect-ratio:3 / 2}${s} .shop-klus-proj-name{font-size:19px;padding:10px 12px 2px}${s} .shop-klus-proj-sub{padding:2px 12px 12px;font-size:12.5px}`
      + `${s} .shop-klus-register{grid-template-columns:minmax(0,1fr)}${s} .shop-klus-dept-name{font-size:21px}`
      + `${s} .shop-klus-band img{display:none}`
      + '}',

    // ── Een klus van begin tot eind: foto over de volle breedte, een donker vlak met de maat eroverheen, daaronder de stappen ──
    ...(nieuw ? [`${s} .shop-klus-verhaal{margin:0 0 64px}`,
      `${s} .shop-klus-verhaal-foto{display:block;width:100%;height:clamp(420px,44vw,660px);object-fit:cover;object-position:50% 40%;background:var(--shop-surface,#e9e6df)}`,
      `${s} .shop-klus-verhaal-in{${wrap};position:relative}`,
      `${s} .shop-klus-verhaal-kop{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:12px 56px;align-items:end;margin-top:-112px;padding:32px 36px 20px;background:#17191c;color:#fff}`,
      `${s} .shop-klus-verhaal-kop h2{font-size:clamp(44px,5.4vw,80px);color:#fff}${s} .shop-klus-verhaal-kop h2+p{margin:14px 0 0;max-width:46ch;font-size:16.5px;line-height:1.5}`,
      `${s} .shop-klus-verhaal-reken{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px 20px;align-items:end}${s} .shop-klus-verhaal-reken .shop-klus-add{grid-column:1/-1;width:100%}`,
      `${s} .shop-klus-verhaal-som{margin:0;min-height:52px;display:flex;flex-direction:column;justify-content:flex-end;font-size:13.5px;font-weight:600}${s} .shop-klus-verhaal-som strong{font-size:30px;line-height:1.1;font-variant-numeric:tabular-nums}`,
      `${s} .shop-klus-verhaal-msg{grid-column:1/-1;margin:0;min-height:24px;font-size:14.5px;text-align:right}${s} .shop-klus-verhaal-msg a{color:inherit;font-weight:700}`,
      `${s} .shop-klus-verhaal-stappen{list-style:none;margin:36px 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:0 28px}`,
      `${s} .shop-klus-verhaal-stappen>li{position:relative;display:grid;grid-template-rows:auto auto auto 1fr;align-content:start;padding-top:28px;border-top:3px solid ${ink}}`,
      `${s} .shop-klus-verhaal-nr{position:absolute;top:-19px;left:0;width:36px;height:36px;display:grid;place-items:center;background:${go};color:${onGo};font-size:18px;font-weight:800;font-variant-numeric:tabular-nums}`,
      `${s} .shop-klus-verhaal-stappen h3{font-size:28px;margin:4px 0 0}${s} .shop-klus-verhaal-stappen li>p{margin:8px 0 16px;font-size:15.5px;line-height:1.5}`,
      `${s} .shop-klus-verhaal-product{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:center;align-self:start;color:${ink};text-decoration:none}`,
      `${s} .shop-klus-verhaal-pfoto{display:block;width:96px;height:96px;background:#fff;overflow:hidden}${s} .shop-klus-verhaal-pfoto img{display:block;width:100%;height:100%;object-fit:cover}`,
      `${s} .shop-klus-verhaal-pnaam{min-width:0;display:flex;flex-direction:column;gap:2px;font-size:14.5px;line-height:1.35}${s} .shop-klus-verhaal-pnaam b{font-size:15.5px}${s} .shop-klus-verhaal-product:hover b{text-decoration:underline;text-underline-offset:3px}`,
      `${s} .shop-klus-verhaal-meer{display:inline-flex;align-items:center;min-height:44px;margin-top:20px}`,
      `@media (max-width:980px){${s} .shop-klus-verhaal-kop{grid-template-columns:minmax(0,1fr);margin-top:-64px;padding:28px 24px 16px;gap:22px}${s} .shop-klus-verhaal-msg{text-align:left}${s} .shop-klus-verhaal-stappen{grid-template-columns:repeat(2,minmax(0,1fr));gap:44px 28px}}`,
      `@media (max-width:640px){${s} .shop-klus-verhaal{margin-bottom:44px}${s} .shop-klus-verhaal-foto{height:300px;object-position:62% 40%}${s} .shop-klus-verhaal-in{padding-left:16px;padding-right:16px}`
        + `${s} .shop-klus-verhaal-kop{margin:0 -16px;padding:24px 16px 12px;gap:18px}${s} .shop-klus-verhaal-stappen{grid-template-columns:minmax(0,1fr);gap:0;margin-top:28px}`
        + `${s} .shop-klus-verhaal-stappen>li{border-top:0;border-left:3px solid ${ink};margin-left:17px;padding:0 0 32px 32px}${s} .shop-klus-verhaal-stappen>li:last-child{padding-bottom:4px}${s} .shop-klus-verhaal-nr{top:0;left:-20px}${s} .shop-klus-verhaal-stappen h3{font-size:26px;margin-top:4px}${s} .shop-klus-verhaal-stappen li>p{margin-bottom:12px}}`] : []),

    // Rij met kaarten op een telefoon: breed genoeg voor lange namen als Accuslagschroevendraaier.
    ...(nieuw ? [`@media (max-width:640px){${s} main .shop-rij-baan{grid-auto-columns:192px}}`] : []),

    // ── Producten als tabelregels ──
    `${s} .shop-carousel-track>.shop-klus-table{display:block!important}`,
    `${s} .shop-klus-table,${s} .shop-klus-matlist{min-width:0;container:klusrows / inline-size}`,
    ...(nieuw ? [`${s} .shop-klus-table-head{display:grid;grid-template-columns:104px minmax(0,1fr) 140px 110px 264px;gap:16px;padding:10px 12px;font-size:12.5px;font-weight:700;color:${muted};border-bottom:1px solid ${line}}`] : [`${s} .shop-klus-table-head{display:grid;grid-template-columns:72px minmax(0,1fr) 150px 120px 250px;gap:16px;padding:10px 12px;font-size:12.5px;font-weight:700;color:${muted};border-bottom:1px solid ${line}}`]),
    `${s} .shop-klus-table-head span:first-child{grid-column:1 / span 2}${s} .shop-klus-table-head span:nth-child(2){text-align:right}`,
    `${s} .shop-klus-rows{list-style:none;margin:0;padding:0;background:#fff;color:#17191c}`,
    ...(nieuw ? [`${s} .shop-klus-row{display:grid;grid-template-columns:104px minmax(0,1fr) 140px 110px 264px;gap:16px;align-items:center;padding:10px 12px;border-bottom:1px solid ${line}}`] : [`${s} .shop-klus-row{display:grid;grid-template-columns:72px minmax(0,1fr) 150px 120px 250px;gap:16px;align-items:center;padding:10px 12px;border-bottom:1px solid ${line}}`]),
    `${s} .shop-klus-row:hover{background:color-mix(in srgb,var(--shop-surface,#e9e6df) 40%,#fff)}`,
    ...(nieuw ? [`${s} .shop-klus-row-img{display:block;width:104px;height:104px;background:var(--shop-surface)}`] : [`${s} .shop-klus-row-img{display:block;width:72px;height:72px;background:#fff}`]),
    `${s} .shop-klus-row-img img{width:100%;height:100%;object-fit:contain;display:block}`,
    `${s} .shop-klus-row[data-out="1"] .shop-klus-row-img img{opacity:.45}`,
    `${s} .shop-klus-row-main{min-width:0;display:grid;gap:4px}`,
    `${s} .shop-klus-row-title{display:block;padding:12px 0;margin:-12px 0;color:#17191c;font-size:15px;font-weight:600;line-height:1.3;text-decoration:none}`,
    `${s} .shop-klus-row-title:hover{text-decoration:underline;text-underline-offset:3px}`,
    `${s} .shop-klus-row-meta{display:flex;flex-wrap:wrap;gap:2px 12px;font-size:12.5px;color:#5a5f66;align-items:center}`,
    `${s} .shop-klus-sku{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;color:#17191c;background:var(--shop-surface,#e9e6df);padding:1px 6px}`,
    `${s} .shop-klus-tag{display:inline-block;background:#17191c;color:#fff;font-size:12px;font-weight:700;padding:3px 7px;line-height:1.1}`,
    `${s} .shop-klus-tag[data-kind="sale"]{background:var(--shop-sale,#b3261e)}`,
    `${s} .shop-klus-row-price{display:grid;justify-items:end;gap:1px;font-variant-numeric:tabular-nums;text-align:right}`,
    `${s} .shop-klus-amount{${display};font-size:24px;line-height:1}`,
    ...(nieuw ? [`${s} .shop-klus-amount small{margin-right:.3em;font-family:var(--shop-font-body);font-stretch:100%;font-weight:400;font-size:12.5px;color:#5a5f66}`] : [`${s} .shop-klus-amount small{font-family:var(--shop-font-body);font-stretch:100%;font-weight:400;font-size:12.5px;color:#5a5f66}`]),
    `${s} .shop-klus-row-price[data-sale="1"] .shop-klus-amount{color:var(--shop-sale,#b3261e)}`,
    `${s} .shop-klus-row-price s,${s} .shop-klus-unit{font-size:12.5px;color:#5a5f66}`,
    `${s} .shop-klus-row-stock{font-size:13px;color:#2d6a31;display:flex;align-items:center;gap:6px}`,
    `${s} .shop-klus-row-stock::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;flex:none}`,
    `${s} .shop-klus-row-stock[data-state="out"]{color:#6b7078}`,
    `${s} .shop-klus-rowbuy{display:flex;align-items:center;gap:8px;justify-content:flex-end;flex-wrap:wrap;position:relative}`,
    ...(nieuw ? [`${s} .shop-klus-step{display:grid;grid-template-columns:44px 44px 44px;height:46px;border:1px solid #8a8f96;border-radius:var(--shop-radius,4px);background:#fff;color:#17191c}`] : [`${s} .shop-klus-step{display:grid;grid-template-columns:44px 44px 44px;height:44px;border:1px solid #8a8f96;border-radius:var(--shop-radius,4px);background:#fff;color:#17191c}`]),
    `${s} .shop-klus-step button{background:none;border:0;font-size:19px;cursor:pointer;color:inherit;padding:0}`,
    `${s} .shop-klus-step button:disabled{color:#b0b3b8;cursor:default}`,
    `${s} .shop-klus-step output{display:grid;place-items:center;font-weight:700;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-rowadd{min-height:44px;padding:0 16px;background:${go};color:${onGo};border:0;border-radius:var(--shop-radius,4px);font:inherit;font-size:14.5px;font-weight:700;cursor:pointer}`,
    `${s} .shop-klus-rowadd[data-done="1"]{background:#2d6a31;color:#fff}`,
    `${s} .shop-klus-rowadd:disabled{opacity:.7;cursor:progress}`,
    `${s} .shop-klus-rowlink{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid #17191c;border-radius:var(--shop-radius,4px);color:#17191c;font-size:14.5px;font-weight:600;text-decoration:none}`,
    `${s} .shop-klus-rowlink:hover{background:#17191c;color:#fff}`,
    `${s} .shop-klus-rowmsg{flex-basis:100%;text-align:right;font-size:12.5px;color:#2d6a31;min-height:0}`,
    `${s} .shop-klus-rowmsg:empty{display:none}${s} .shop-klus-rowmsg a{color:#2d6a31;font-weight:600}`,
    `${s} .shop-klus-table-wait{height:240px;background:linear-gradient(#fff 0 0) 0 0/100% 92px no-repeat,repeating-linear-gradient(#fff 0 91px,${line} 91px 92px)}`,
    ...(nieuw ? [`@container klusrows (max-width:860px){${s} .shop-klus-row,${s} .shop-klus-table-head{grid-template-columns:88px minmax(0,1fr) 96px 264px;gap:12px}${s} .shop-klus-row-stock,${s} .shop-klus-table-head span:nth-child(3){display:none}${s} .shop-klus-row-img{width:88px;height:88px}}`] : [`@container klusrows (max-width:860px){${s} .shop-klus-row,${s} .shop-klus-table-head{grid-template-columns:64px minmax(0,1fr) 120px 210px}${s} .shop-klus-row-stock,${s} .shop-klus-table-head span:nth-child(3){display:none}${s} .shop-klus-row-img{width:64px;height:64px}}`]),
    `@container klusrows (max-width:600px){`
      + `${s} .shop-klus-table-head{display:none}`
      + `${s} .shop-klus-row{grid-template-columns:${nieuw ? 'clamp(72px,21vw,96px)' : '72px'} minmax(0,1fr) auto;grid-template-areas:${nieuw ? '"img main main" "img stock price"' : '"img main price" "img stock stock"'} "buy buy buy";gap:6px 12px;padding:12px}`
      + `${s} .shop-klus-row-img{grid-area:img;width:${nieuw ? 'clamp(72px,21vw,96px)' : '72px'};height:${nieuw ? 'clamp(72px,21vw,96px)' : '72px'};align-self:start}${s} .shop-klus-row-main{grid-area:main}${s} .shop-klus-row-price{grid-area:price;align-self:start}`
      + `${s} .shop-klus-row-stock{grid-area:stock;display:flex}${s} .shop-klus-rowbuy{grid-area:buy;justify-content:stretch}`
      + `${s} .shop-klus-rowadd,${s} .shop-klus-rowlink{flex:1;justify-content:center}${s} .shop-klus-amount{font-size:21px}${s} .shop-klus-amount small{display:block;line-height:1.2}${s} .shop-klus-row-title{${nieuw ? 'overflow-wrap:break-word' : 'overflow-wrap:anywhere;hyphens:auto'}}`
      + `${s} .shop-klus-rowmsg{text-align:left}`
      + '}',

    // ── Categoriekop ──
    `${s} .shop-klus-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:0 8px;font-size:13.5px;color:${muted};margin:0 0 14px}`,
    `${s} .shop-klus-crumbs a{color:${muted};text-decoration:none;display:inline-flex;align-items:center;min-height:44px}${s} .shop-klus-crumbs a:hover{color:${ink};text-decoration:underline}`,
    `${s} .shop-klus-crumbs [aria-current]{color:${ink}}`,
    `${s} .shop-klus-cathead{margin:4px 0 26px}`,
    `${s} .shop-klus-cathead-title{font-size:clamp(38px,4.6vw,64px);margin:0 0 22px}`,
    `${s} .shop-klus-subcats{list-style:none;margin:0 0 18px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));border-top:1px solid ${line};border-left:1px solid ${line}}`,
    `${s} .shop-klus-subcats a{display:flex;align-items:center;gap:12px;min-height:58px;padding:10px 16px;background:#fff;color:#17191c;text-decoration:none;border-right:1px solid ${line};border-bottom:1px solid ${line};height:100%;box-sizing:border-box}`,
    `${s} .shop-klus-subcats img{width:40px;height:40px;object-fit:cover}`,
    `${s} .shop-klus-subcats span{flex:1;font-weight:600;font-size:15px}`,
    `${s} .shop-klus-subcats small,${s} .shop-klus-quick small{color:#5a5f66;font-size:12.5px;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-subcats a:hover span{text-decoration:underline;text-underline-offset:3px}`,
    `${s} .shop-klus-quick{display:flex;flex-wrap:wrap;gap:8px}`,
    `${s} .shop-klus-quick button{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 14px;border:1px solid ${line};background:#fff;color:#17191c;border-radius:var(--shop-radius,4px);font:inherit;font-size:14px;cursor:pointer}`,
    `${s} .shop-klus-quick button:hover{border-color:${ink}}`,
    `${s} .shop-klus-quick button[aria-pressed="true"]{background:${ink};border-color:${ink};color:${paper};font-weight:600}`,
    `${s} .shop-klus-quick button[aria-pressed="true"]::after{content:"×";font-size:16px;line-height:1}`,
    // De gewone kop (kruimelpad, titel, soorten als knoppen) valt weg: de klussenkop toont dat al.
    `${s} .shop-klus-cathead~div:has(>h1),${s} .shop-klus-cathead~div:has(>div>a[href^="categorie/"]),${s} .shop-klus-cathead~h1{display:none}`,
    ...(nieuw ? [`@media (max-width:640px){${s} .shop-klus-subcats{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-klus-subcats li:nth-child(odd):last-child{grid-column:1/-1}${s} .shop-klus-subcats a{padding:10px 12px;min-height:52px}${s} .shop-klus-subcats span{font-size:14px}${s} .shop-klus-quick{flex-wrap:nowrap;overflow-x:auto}${s} .shop-klus-quick button{flex:0 0 auto;min-height:44px}}`] : [`@media (max-width:640px){${s} .shop-klus-subcats{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-klus-subcats a{padding:10px 12px;min-height:52px}${s} .shop-klus-subcats span{font-size:14px}${s} .shop-klus-quick{flex-wrap:nowrap;overflow-x:auto}${s} .shop-klus-quick button{flex:0 0 auto;min-height:44px}}`]),

    // ── Productpagina ──
    `${s} .shop-klus-pdp{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(360px,.92fr);gap:56px;align-items:start;margin-bottom:56px}`,
    `${s} .shop-klus-gallery{min-width:0;position:sticky;top:150px}`,
    `${s} .shop-klus-gallery-main{position:relative;aspect-ratio:1;background:#fff;border:1px solid ${line}}`,
    `${s} .shop-klus-gallery-main img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}`,
    `${s} .shop-klus-gallery-main .shop-klus-tag{position:absolute;left:0;top:16px;font-size:14px;padding:7px 11px}`,
    `${s} .shop-klus-thumbs{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}`,
    `${s} .shop-klus-thumbs button{width:76px;height:76px;padding:0;border:1px solid ${line};background:#fff;cursor:pointer}`,
    `${s} .shop-klus-thumbs button[aria-current="true"]{border:2px solid ${ink}}`,
    `${s} .shop-klus-thumbs img{width:100%;height:100%;object-fit:cover;display:block}`,
    `${s} .shop-klus-buy{display:flex;flex-direction:column;gap:20px;min-width:0}`,
    `${s} .shop-klus-pdp-meta{display:flex;gap:16px;flex-wrap:wrap;align-items:baseline;font-size:13.5px;color:${muted}}`,
    `${s} .shop-klus-pdp-meta a{display:inline-block;padding:13px 0;margin:-13px 0;color:${ink};font-weight:700;font-size:15px;text-decoration:none}${s} .shop-klus-pdp-meta a:hover{text-decoration:underline}`,
    `${s} .shop-klus-pdp-meta span{font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-pdp-title{${display};font-size:clamp(34px,3.4vw,48px);margin:-8px 0 0;text-wrap:balance}`,
    `${s} .shop-klus-keyspecs{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin:0;border-top:2px solid ${ink};border-bottom:1px solid ${line}}`,
    `${s} .shop-klus-keyspecs>div{padding:14px 14px 14px 0;display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px;min-width:0}`,
    `${s} .shop-klus-keyspecs>div+div{padding-left:14px;border-left:1px solid ${line}}`,
    `${s} .shop-klus-keyspecs dd{margin:0;${display};font-size:26px;line-height:1.05;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}`,
    `${s} .shop-klus-keyspecs dt{font-size:12.5px;color:${muted}}`,
    `${s} .shop-klus-pricerow{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-pdp-price{${display};font-size:46px;line-height:1}`,
    `${s} .shop-klus-pdp-price[data-sale="1"]{color:var(--shop-sale,#b3261e)}`,
    `${s} .shop-klus-pricerow s{font-size:17px;color:${muted}}`,
    `${s} .shop-klus-pricenote{font-size:13.5px;color:${muted};margin-top:6px}`,
    `${s} .shop-klus-options{border:0;margin:0;padding:0;display:grid;gap:8px;min-width:0}`,
    `${s} .shop-klus-options legend{font-size:14px;font-weight:700;margin-bottom:8px;padding:0;display:flex;gap:12px;align-items:baseline}`,
    `${s} .shop-klus-option{display:grid;grid-template-columns:20px minmax(0,1fr) auto auto;align-items:center;gap:12px;width:100%;text-align:left;padding:13px 16px;background:#fff;color:#17191c;border:1px solid ${line};border-radius:var(--shop-radius,4px);font:inherit;font-size:15px;cursor:pointer}`,
    `${s} .shop-klus-option:hover:not(:disabled){border-color:${ink}}`,
    `${s} .shop-klus-option[aria-pressed="true"]{border-color:${ink};box-shadow:inset 0 0 0 1px ${ink}}`,
    `${s} .shop-klus-option:disabled{cursor:default;color:#6b7078}`,
    `${s} .shop-klus-radio{width:18px;height:18px;border-radius:50%;border:2px solid #8a8f96;box-sizing:border-box;display:grid;place-items:center}`,
    `${s} .shop-klus-option[aria-pressed="true"] .shop-klus-radio{border-color:${go}}`,
    `${s} .shop-klus-option[aria-pressed="true"] .shop-klus-radio::after{content:"";width:8px;height:8px;border-radius:50%;background:${go}}`,
    `${s} .shop-klus-option-name{display:flex;align-items:center;gap:8px;min-width:0;font-weight:500}`,
    `${s} .shop-klus-option-name i{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.2);flex:none}`,
    `${s} .shop-klus-option-stock{font-size:12.5px;color:#2d6a31;white-space:nowrap}${s} .shop-klus-option-stock[data-state="out"]{color:#6b7078}`,
    `${s} .shop-klus-option-price{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}`,
    `${s} .shop-klus-addrow{display:flex;gap:10px;align-items:stretch}`,
    `${s} .shop-klus-qty{display:grid;grid-template-columns:44px 44px 44px;border:1px solid ${ink};border-radius:var(--shop-radius,4px);background:#fff;color:#17191c}`,
    `${s} .shop-klus-qty button{background:none;border:0;font-size:20px;cursor:pointer;color:inherit}${s} .shop-klus-qty button:disabled{color:#b0b3b8;cursor:default}`,
    `${s} .shop-klus-qty output{display:grid;place-items:center;font-weight:700;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-add{flex:1;min-height:56px;background:${go};color:${onGo};border:0;border-radius:var(--shop-radius,4px);font:inherit;font-size:17px;font-weight:700;cursor:pointer}`,
    `${s} .shop-klus-add:hover{filter:brightness(.93)}`,
    `${s} .shop-klus-stockline{display:flex;gap:6px 16px;flex-wrap:wrap;margin:-8px 0 0;font-size:14px}`,
    `${s} .shop-klus-stockline span:first-child{display:inline-flex;align-items:center;gap:7px;font-weight:600;color:#2d6a31}`,
    `${s} .shop-klus-stockline span:first-child::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}`,
    `${s} .shop-klus-stockline[data-state="low"] span:first-child{color:#9a5b00}${s} .shop-klus-stockline[data-state="out"] span:first-child{color:#6b7078}`,
    `${s} .shop-klus-stockline span+span{color:${muted}}`,
    `${s} .shop-klus-added{font-size:14px;color:#2d6a31}${s} .shop-klus-added a{color:${ink};font-weight:600}`,
    `${s} .shop-klus-secondary{display:flex;gap:8px;flex-wrap:wrap}`,
    `${s} .shop-klus-btn-line{min-height:44px;padding:0 14px;background:transparent;border:1px solid ${line};border-radius:var(--shop-radius,4px);color:${ink};font:inherit;font-size:14px;cursor:pointer}`,
    `${s} .shop-klus-btn-line:hover,${s} .shop-klus-btn-line[aria-pressed="true"]{border-color:${ink}}`,
    `${s} .shop-klus-service{margin:0;border-top:1px solid ${line}}`,
    `${s} .shop-klus-service>div{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;padding:11px 0;border-bottom:1px solid ${line};font-size:14px}`,
    `${s} .shop-klus-service dt{font-weight:600}${s} .shop-klus-service dd{margin:0;color:${muted}}`,
    `${s} .shop-klus-merchant{font-size:13.5px;color:${muted}}`,
    `${s} .shop-klus-tabs{display:flex;gap:30px;border-bottom:1px solid ${line};margin:0 0 8px;overflow-x:auto}`,
    `${s} .shop-klus-tabs a{padding:14px 0;color:${ink};text-decoration:none;font-weight:600;font-size:15px;white-space:nowrap;border-bottom:3px solid transparent;margin-bottom:-1px}`,
    `${s} .shop-klus-tabs a:hover{border-bottom-color:${go}}`,
    `${s} .shop-klus-info>section,${s} .shop-klus-safety{display:grid;grid-template-columns:280px minmax(0,1fr);gap:32px;padding:36px 0;border-bottom:1px solid ${line};scroll-margin-top:150px}`,
    `${s} .shop-klus-info h2{${display};font-size:32px;margin:0}`,
    `${s} .shop-klus-info h3{font-size:15px;font-weight:700;margin:0 0 10px}`,
    `${s} .shop-klus-info-body{min-width:0;max-width:760px}`,
    `${s} .shop-klus-desc{font-size:16px;line-height:1.7;margin:0;white-space:pre-line}`,
    `${s} .shop-klus-box{margin-top:24px;padding:18px 20px;background:var(--shop-surface,#e9e6df)}${s} .shop-klus-box p{margin:0;line-height:1.6}`,
    `${s} .shop-klus-spectable{margin:0;max-width:760px;border-top:1px solid ${line}}`,
    `${s} .shop-klus-spectable>div{display:grid;grid-template-columns:minmax(140px,1fr) minmax(0,1.4fr);gap:16px;padding:11px 12px;border-bottom:1px solid ${line};font-size:15px}`,
    `${s} .shop-klus-spectable>div:nth-child(odd){background:color-mix(in srgb,var(--shop-surface,#e9e6df) 55%,transparent)}`,
    `${s} .shop-klus-spectable dt{color:${muted}}${s} .shop-klus-spectable dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-suits{list-style:none;margin:0 0 20px;padding:0;display:flex;flex-wrap:wrap;gap:8px}`,
    `${s} .shop-klus-suits li{padding:8px 14px;background:#fff;border:1px solid ${line};font-size:14.5px}`,
    `${s} .shop-klus-klus{margin:0;font-size:15px}${s} .shop-klus-klus a{color:${ink};font-weight:700;text-decoration:underline;text-decoration-color:${go};text-decoration-thickness:2px;text-underline-offset:4px}`,
    `${s} #shop-klus-reviews{scroll-margin-top:150px}`,
    ...(nieuw ? [`@media (max-width:900px){`
      + `${s} .shop-klus-pdp{grid-template-columns:1fr;gap:24px}${s} .shop-klus-gallery{position:static}`
      + `${s} .shop-klus-thumbs{flex-wrap:nowrap;overflow-x:auto}${s} .shop-klus-thumbs button{flex:0 0 64px;width:64px;height:64px}`
      + `${s} .shop-klus-keyspecs{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-klus-keyspecs>div:nth-child(3){padding-left:0;border-left:0}${s} .shop-klus-keyspecs>div:nth-child(n+3){border-top:1px solid ${line}}`
      + `${s} .shop-klus-pdp-price{font-size:40px}`
      + `${s} .shop-klus-addrow{position:sticky;bottom:0;z-index:6;background:${paper};margin:0 -16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));border-top:1px solid ${line}}`
      + `${s} .shop-klus-option{grid-template-columns:20px minmax(0,1fr) auto;row-gap:2px}${s} .shop-klus-option-stock{grid-column:2;grid-row:2}${s} .shop-klus-option-price{grid-column:3;grid-row:1}`
      + `${s} .shop-klus-info>section,${s} .shop-klus-safety{grid-template-columns:1fr;gap:16px;padding:28px 0}${s} .shop-klus-info h2{font-size:28px}`
      + `${s} .shop-klus-spectable>div{grid-template-columns:1fr 1fr;padding:10px 8px;font-size:14px}`
      + '}'] : [`@media (max-width:900px){`
      + `${s} .shop-klus-pdp{grid-template-columns:1fr;gap:24px}${s} .shop-klus-gallery{position:static}`
      + `${s} .shop-klus-thumbs{flex-wrap:nowrap;overflow-x:auto}${s} .shop-klus-thumbs button{flex:0 0 64px;width:64px;height:64px}`
      + `${s} .shop-klus-keyspecs{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-klus-keyspecs>div:nth-child(3){padding-left:0;border-left:0}${s} .shop-klus-keyspecs>div:nth-child(n+3){border-top:1px solid ${line}}`
      + `${s} .shop-klus-pdp-price{font-size:40px}`
      + `${s} .shop-klus-addrow{position:sticky;bottom:0;z-index:6;background:${paper};margin:0 -16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));border-top:1px solid ${line}}`
      + `${s} .shop-klus-option{grid-template-columns:20px minmax(0,1fr) auto;row-gap:2px}${s} .shop-klus-option-stock{grid-column:2;grid-row:2}${s} .shop-klus-option-price{grid-column:3;grid-row:1}`
      + `${s} .shop-klus-info>section,${s} .shop-klus-safety{grid-template-columns:1fr;gap:16px;padding:28px 0}${s} .shop-klus-info h2{font-size:28px}`
      + `${s} .shop-klus-spectable>div{grid-template-columns:1fr 1fr;padding:10px 8px;font-size:14px}`
      + '}']),

    // ── Project: calculator en materiaallijst ──
    `${s} .shop-klus-project{margin:0 0 24px}`,
    `${s} .shop-klus-project-head p{max-width:640px;color:${muted};margin:-8px 0 20px;font-size:15.5px;line-height:1.55}`,
    `${s} .shop-klus-calc{display:grid;grid-template-columns:minmax(200px,280px) minmax(140px,1fr) auto;gap:14px 28px;align-items:end;padding:20px 22px;background:${ink};color:${paper};margin-bottom:28px}`,
    `${s} .shop-klus-calc-in label{display:block;font-size:13.5px;font-weight:600;padding:4px 0;margin-bottom:2px}`,
    `${s} .shop-klus-calc-in div{display:flex;align-items:center;background:#fff;color:#17191c;border-radius:var(--shop-radius,4px)}`,
    `${s} .shop-klus-calc-in input{flex:1;min-width:0;width:100%;height:52px;border:0;background:transparent;padding:0 12px;font:inherit;font-size:22px;font-weight:700;color:#17191c;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-calc-in span{padding:0 14px;color:#5a5f66;font-weight:700}`,
    `${s} .shop-klus-calc-sum{display:grid;gap:2px;font-size:13.5px}`,
    `${s} .shop-klus-calc-sum .shop-klus-amount{font-size:40px;color:${paper}}`,
    `${s} .shop-klus-calc-sum small{font-size:12.5px;color:color-mix(in srgb,${paper} 70%,transparent)}`,
    `${s} .shop-klus-calc-act{display:flex;gap:10px;flex-wrap:wrap}`,
    `${s} .shop-klus-calc-act .shop-klus-add{padding:0 26px}`,
    `${s} .shop-klus-calc .shop-klus-btn-line{color:${paper};border-color:color-mix(in srgb,${paper} 45%,transparent);min-height:56px}`,
    `${s} .shop-klus-calc-msg{grid-column:1 / -1;margin:0;font-size:14px}${s} .shop-klus-calc-msg:empty{display:none}${s} .shop-klus-calc-msg a{color:inherit;font-weight:700}`,
    `${s} .shop-klus-matlist{margin-bottom:28px}`,
    `${s} .shop-klus-matlist>h2{border-bottom:2px solid ${ink};padding-bottom:8px;margin:0}`,
    `${s} .shop-klus-matrow{grid-template-columns:44px 64px minmax(0,1fr) 220px 110px}`,
    `${s} .shop-klus-matrow[data-off="1"]>:not(.shop-klus-check){opacity:.5}`,
    `${s} .shop-klus-check{display:grid;place-items:center;width:44px;height:44px;cursor:pointer}`,
    `${s} .shop-klus-check input{width:22px;height:22px;margin:0;accent-color:${go};cursor:pointer}`,
    `${s} .shop-klus-matrow .shop-klus-row-img{width:64px;height:64px}`,
    `${s} .shop-klus-row-packs{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;min-width:0}`,
    `${s} .shop-klus-colorpick{display:flex;align-items:center;gap:8px;font-size:13px;color:#5a5f66}`,
    `${s} .shop-klus-colorpick select{min-height:40px;font-size:16px;padding:0 8px;border:1px solid ${line};background:#fff;color:#17191c;border-radius:var(--shop-radius,4px)}`,
    `${s} .shop-klus-calc-foot{position:sticky;bottom:0;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:${paper};border-top:2px solid ${ink}}`,
    `${s} .shop-klus-calc-foot>span{display:flex;align-items:baseline;gap:10px;font-size:14px}`,
    `${s} .shop-klus-calc-foot .shop-klus-add{flex:0 1 320px}`,
    `@container klusrows (max-width:600px){`
      + `${s} .shop-klus-matrow{grid-template-columns:36px 56px minmax(0,1fr) auto;grid-template-areas:"chk img main main" "chk img packs price";padding:12px 8px}`
      + `${s} .shop-klus-matrow .shop-klus-check{grid-area:chk;width:36px}${s} .shop-klus-matrow .shop-klus-row-img{grid-area:img;width:56px;height:56px}`
      + `${s} .shop-klus-matrow .shop-klus-row-main{grid-area:main}${s} .shop-klus-matrow .shop-klus-row-packs{grid-area:packs}${s} .shop-klus-matrow .shop-klus-row-price{grid-area:price}`
      + '}',
    `@media (max-width:760px){`
      + `${s} .shop-klus-calc{grid-template-columns:minmax(0,1fr);padding:16px;margin-left:-16px;margin-right:-16px}`
      + `${s} .shop-klus-calc-sum{grid-template-columns:auto 1fr;align-items:baseline;gap:0 10px}${s} .shop-klus-calc-sum .shop-klus-amount{font-size:32px}${s} .shop-klus-calc-sum small{grid-column:1 / -1}`
      + `${s} .shop-klus-calc-act .shop-klus-add,${s} .shop-klus-calc-act .shop-klus-btn-line{flex:1 1 100%}`
      + `${s} .shop-klus-calc-foot{margin:0 -16px;flex-wrap:nowrap;padding-top:8px;padding-bottom:calc(8px + env(safe-area-inset-bottom))}${s} .shop-klus-calc-foot>span{display:grid;gap:0;font-size:12.5px}${s} .shop-klus-calc-foot .shop-klus-amount{font-size:22px}${s} .shop-klus-calc-foot .shop-klus-add{flex:1 1 auto;min-height:48px;font-size:15.5px}`
      + '}',
    // Productpagina: calculator, voorraad per vestiging
    `${s} .shop-klus-calc-pdp{display:block;background:var(--shop-surface,#e9e6df);color:${ink};padding:16px 18px;margin:0}`,
    `${s} .shop-klus-calc-pdp .shop-klus-calc-in div{border:1px solid ${ink}}`,
    `${s} .shop-klus-calc-pdp .shop-klus-calc-in input{height:46px;font-size:19px}`,
    `${s} .shop-klus-calc-out{margin:12px 0;display:grid}`,
    `${s} .shop-klus-calc-out>div{display:grid;grid-template-columns:110px minmax(0,1fr);gap:10px;padding:7px 0;border-bottom:1px solid ${line};font-size:14px}`,
    `${s} .shop-klus-calc-out dt{font-weight:600}${s} .shop-klus-calc-out dd{margin:0;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-calc-pdp .shop-klus-btn-line{min-height:44px;background:#fff}`,
    `${s} .shop-klus-stores ul{list-style:none;margin:0;padding:0;border-top:1px solid ${line}}`,
    `${s} .shop-klus-stores li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:10px 0;border-bottom:1px solid ${line};font-size:14px}`,
    `${s} .shop-klus-stores li[data-mine="1"]{background:#fff;padding-left:10px;padding-right:10px;border-left:3px solid ${go}}`,
    `${s} .shop-klus-store-name{display:flex;flex-wrap:wrap;gap:2px 8px;align-items:baseline}${s} .shop-klus-store-name span{color:${muted}}`,
    `${s} .shop-klus-store-name small{font-size:12px;font-weight:700;color:${go}}`,
    `${s} .shop-klus-store-st{font-weight:600;color:#2d6a31;white-space:nowrap}${s} .shop-klus-store-st[data-state="low"]{color:#9a5b00}${s} .shop-klus-store-st[data-state="out"]{color:#6b7078}`,
    `${s} .shop-klus-store-pick{grid-column:1 / -1;font-size:12.5px;color:${muted}}`,

    // ── Footer ──
    `${s} .shop-klus-footer{background:${ink};color:${paper};margin-top:72px}`,
    `${s} .shop-klus-footer a,${s} .shop-klus-footer button{color:color-mix(in srgb,${paper} 80%,transparent)}`,
    `${s} .shop-klus-footer a:hover{color:${paper}}`,
    `${s} .shop-klus-footer-before{${wrap};padding-top:20px}`,
    `${s} .shop-klus-promise{${wrap};list-style:none;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));border-bottom:1px solid color-mix(in srgb,${paper} 16%,transparent)}`,
    `${s} .shop-klus-promise li{padding:28px 24px 28px 0;display:grid;gap:4px}`,
    `${s} .shop-klus-promise li+li{padding-left:24px;border-left:1px solid color-mix(in srgb,${paper} 16%,transparent)}`,
    `${s} .shop-klus-promise b{font-size:15.5px}${s} .shop-klus-promise span{font-size:13.5px;color:color-mix(in srgb,${paper} 66%,transparent)}`,
    `${s} .shop-klus-footer-main{${wrap};display:grid;grid-template-columns:minmax(260px,1fr) minmax(0,2fr);gap:56px;padding-top:48px;padding-bottom:40px}`,
    `${s} .shop-klus-footer-name{${display};font-size:44px;margin:0 0 14px;color:${paper}}`,
    `${s} .shop-klus-footer-about{font-size:14.5px;line-height:1.6;margin:0 0 18px;color:color-mix(in srgb,${paper} 74%,transparent);max-width:380px}`,
    `${s} .shop-klus-footer address a:not(.shop-klus-footer-phone){display:inline-flex;align-items:center;min-height:44px}`,
    `${s} .shop-klus-footer address{font-style:normal;display:grid;gap:6px;font-size:14.5px;color:color-mix(in srgb,${paper} 74%,transparent)}`,
    `${s} .shop-klus-footer a.shop-klus-footer-phone{${display};font-size:32px;color:${paper};text-decoration:none;font-variant-numeric:tabular-nums}`,
    `${s} .shop-klus-footer-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:32px}`,
    `${s} .shop-klus-footer-cols h2{font-size:15px;font-weight:700;margin:0 0 14px;color:${paper};font-family:inherit}`,
    `${s} .shop-klus-footer-cols ul{list-style:none;margin:0;padding:0;display:grid;gap:0}`,
    `${s} .shop-klus-footer-cols a{font-size:14.5px;text-decoration:none;display:inline-flex;align-items:center;min-height:44px}${s} .shop-klus-footer-cols a:hover{text-decoration:underline}`,
    `${s} .shop-klus-footer-bottom{${wrap};display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center;justify-content:space-between;padding-top:20px;padding-bottom:28px;border-top:1px solid color-mix(in srgb,${paper} 16%,transparent);font-size:13px}`,
    `${s} .shop-klus-pay{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}`,
    `${s} .shop-klus-pay li{padding:5px 9px;border:1px solid color-mix(in srgb,${paper} 26%,transparent);font-size:12px;font-weight:600}`,
    `${s} .shop-klus-legal{display:flex;flex-wrap:wrap;align-items:center;gap:0 16px;color:color-mix(in srgb,${paper} 66%,transparent)}`,
    `${s} .shop-klus-legal a{text-decoration:none;display:inline-flex;align-items:center;min-height:44px}${s} .shop-klus-legal button{background:none;border:0;padding:0;min-height:44px;font:inherit;text-decoration:underline;cursor:pointer}`,
    `${s} .shop-klus-settings{display:flex;gap:8px;align-items:center;flex-wrap:wrap}`,
    `${s} .shop-klus-settings select,${s} .shop-klus-settings button{background:transparent!important;color:${paper}!important;border-color:color-mix(in srgb,${paper} 30%,transparent)!important}`,
    `${s} .shop-klus-settings option{color:#17191c}`,
    `@media (max-width:900px){${s} .shop-klus-footer-main{grid-template-columns:1fr;gap:36px}${s} .shop-klus-promise{grid-template-columns:1fr 1fr}${s} .shop-klus-promise li,${s} .shop-klus-promise li+li{padding:18px 12px 18px 0;border-left:0;border-top:1px solid color-mix(in srgb,${paper} 16%,transparent)}${s} .shop-klus-promise li:nth-child(2n){padding-left:12px;border-left:1px solid color-mix(in srgb,${paper} 16%,transparent)}${s} .shop-klus-footer-name{font-size:36px}}`,
  ].join('');
}

// Binnenpagina's en rijen in de stijl Doe-het-zelf en tuin (waarden voor front/vormCss.js): een werkbon met een zwarte
// kopstrook, dikke lijnen en smalle vette koppen.
export const klussenVorm = (s) => vormWaarden(s, {
  rand: 'clamp(16px,1.6vw,20px)',
  'kop-letter': 0.46, kop: 'clamp(42px,6.2vw,88px)', 'kop-dik': 800, 'kop-spatie': '-.012em', 'kop-rek': '74%', 'kop-regel': 0.92, kop2: 'clamp(25px,2.3vw,32px)', 'kop2-dik': 800, 'kop2-spatie': '-.005em', kop3: '18px',
  vlak: 'color-mix(in srgb,var(--shop-bg) 35%,#fff)', 'vlak-rand': '2px solid var(--shop-text)', 'vlak-hoek': 0, bon: 'color-mix(in srgb,var(--shop-bg) 35%,#fff)', 'bon-rand': '2px solid var(--shop-text)', 'bon-hoek': 0, 'bon-pad': '22px',
  veld: 'color-mix(in srgb,var(--shop-bg) 35%,#fff)', 'veld-dikte': '2px', 'veld-hoek': 0, 'veld-hoog': '52px', 'knop-hoog': '54px', 'knop-dik': 700, 'knop-maat': '16px',
  foto: 'color-mix(in srgb,var(--shop-bg) 25%,#fff)', 'foto-verh': 1, 'foto-hoek': 0, 'merk-bg': 'var(--shop-text)', 'merk-tekst': 'var(--shop-bg)', 'merk-hoek': 0, 'merk-rand': 0, mand: '96px',
})
  + `${s},${s} .shop-bon{--v-lijn:2px solid color-mix(in srgb,var(--shop-text) 16%,var(--shop-bg));--v-veld-kleur:color-mix(in srgb,var(--shop-text) 62%,var(--shop-bg));--v-stil-rand:2px solid var(--shop-text)}`
  + `${s} .shop-bonkop{margin:-22px -22px 12px;padding:14px 22px 12px;background:var(--shop-text);color:var(--shop-bg)}${s} .shop-bonregel.shop-bontotaal{font-family:var(--shop-font-heading);font-stretch:74%;font-weight:800;font-size:28px}`
  + `${s} .shop-stap>.shop-kop2{align-items:center;border-bottom:2px solid var(--shop-text);padding-bottom:10px}${s} .shop-stap>.shop-kop2::before{font-size:.8em;line-height:1.5;min-width:1.5em;text-align:center;background:var(--shop-primary);color:var(--shop-button-text)}`;
