/* SWECOM — shared header, footer and interactions (French and English) */
(function () {
  "use strict";

  var WA = "237677802654";
  var page = document.body.dataset.page || "home";
  var isEN = (document.documentElement.lang || "fr").toLowerCase().indexOf("en") === 0;
  var altHref = document.documentElement.dataset.alt || "";

  /* Page files: French at the root, English with the -en suffix */
  function P(name) { return name + (isEN ? "-en" : "") + ".html"; }

  var T = isEN ? {
    brand: "SWECOM, home",
    topSupport: "24/7 support for businesses",
    topClient: "Client area",
    nav: { home: "Home", internet: "Internet", particulier: "Home internet", entreprise: "Business", tv: "TV & VOD", interconnexion: "Interconnection", satellite: "Satellite", about: "About", contact: "Contact" },
    subHome: "SWEHome — fibre at home",
    subBiz: "SWEBiz — 1 Mbps to 1 Gbps",
    contact: "Contact us",
    callback: "Request a callback",
    waCallback: "Hello SWECOM, I would like a callback about an offer.",
    waMobile: "Hello SWECOM, I would like a callback.",
    waInfo: "Hello SWECOM, I would like some information.",
    waLead: "Hello SWECOM, I would like to subscribe to an offer.",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile menu",
    langLabel: "Version française",
    langShort: "FR",
    langMobile: "Afficher en français",
    footerAbout: "Fibre internet provider and content distributor in Cameroon since 1998. Internet, digital TV, VOD, site interconnection and satellite.",
    footerProducts: "Products & services",
    fInternetHome: "Home internet",
    fInternetBiz: "Business internet",
    fTv: "Digital television",
    fVod: "Video on demand",
    fInter: "Site interconnection",
    fSat: "Satellite broadcasting",
    fSupport: "Support",
    fClient: "Customer service",
    fAgencies: "Our agencies",
    fFaq: "F.A.Q",
    fClientArea: "Client area",
    fAbout: "About SWECOM",
    fQuote: "Request a quote",
    fContact: "Contact",
    fRes: "Residential",
    fBiz: "Business, 24/7",
    fHq: "Head office: Kotto Fin, goudron Mbangue, Douala",
    rights: "All rights reserved.",
    terms: "Terms & conditions",
    legal: "Legal notice",
    place: "Douala, Cameroon"
  } : {
    brand: "SWECOM, accueil",
    topSupport: "Assistance 24/7 pour les entreprises",
    topClient: "Espace client",
    nav: { home: "Accueil", internet: "Internet", particulier: "Particulier", entreprise: "Entreprise", tv: "TV & VOD", interconnexion: "Interconnexion", satellite: "Satellite", about: "À propos", contact: "Contact" },
    subHome: "SWEHome — fibre à la maison",
    subBiz: "SWEBiz — 1 Mbps à 1 Gbps",
    contact: "Nous contacter",
    callback: "Être rappelé",
    waCallback: "Bonjour SWECOM, je souhaite être rappelé(e) pour une offre.",
    waMobile: "Bonjour SWECOM, je souhaite être rappelé(e).",
    waInfo: "Bonjour SWECOM, j'aimerais des informations.",
    waLead: "Bonjour SWECOM, je souhaite souscrire à une offre.",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    mobileNav: "Menu mobile",
    langLabel: "English version",
    langShort: "EN",
    langMobile: "Switch to English",
    footerAbout: "Fournisseur d'accès internet fibre optique et distributeur de contenus au Cameroun depuis 1998. Internet, TV numérique, VOD, interconnexion et satellite.",
    footerProducts: "Produits & services",
    fInternetHome: "Internet particulier",
    fInternetBiz: "Internet entreprise",
    fTv: "Télévision numérique",
    fVod: "Vidéo à la demande",
    fInter: "Interconnexion de sites",
    fSat: "Diffusion satellite",
    fSupport: "Support",
    fClient: "Service clientèle",
    fAgencies: "Nos agences",
    fFaq: "F.A.Q",
    fClientArea: "Espace client",
    fAbout: "À propos de SWECOM",
    fQuote: "Demander un devis",
    fContact: "Contact",
    fRes: "Résidentiel",
    fBiz: "Entreprises, 24/7",
    fHq: "Siège : Kotto Fin, goudron Mbangue, Douala",
    rights: "Tous droits réservés.",
    terms: "Conditions générales",
    legal: "Mentions légales",
    place: "Douala, Cameroun"
  };

  /* ---------- Icons ---------- */
  var I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.42 1.32 4.9L2 22l5.4-1.42a9.86 9.86 0 0 0 4.64 1.18h.01c5.43 0 9.84-4.4 9.84-9.84S17.47 2 12.04 2Zm5.76 14.03c-.24.68-1.4 1.3-1.94 1.35-.5.05-.96.24-3.24-.68-2.74-1.1-4.46-3.9-4.6-4.08-.14-.18-1.1-1.47-1.1-2.8s.7-1.98.94-2.25c.25-.28.54-.34.72-.34l.52.01c.16 0 .39-.06.6.46.24.56.8 1.95.87 2.09.07.14.12.3.02.48-.1.18-.15.29-.3.45-.14.16-.3.36-.43.48-.15.14-.3.3-.13.58.16.28.73 1.2 1.56 1.95 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.17-.18.7-.8.88-1.08.18-.28.36-.23.6-.14.25.09 1.6.75 1.87.89.28.14.46.2.53.32.07.12.07.68-.17 1.36Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.5H4.2V20h2.7V8.5ZM5.5 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20 13.6c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-3 1.6V8.5h-2.7V20h2.7v-6.1c0-1.6.6-2.4 1.8-2.4 1.1 0 1.6.8 1.6 2.4V20H20v-6.4Z"/></svg>',
    tw: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 3h3l-6.5 7.5L21 21h-5.8l-4.5-5.9L5.4 21H2.3l7-8L2 3h5.9l4.1 5.5L17 3Zm-1.1 16h1.6L7.4 4.6H5.7L15.9 19Z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
  };

  var logoColor = '<img class="brand__logo" src="assets/img/logo-swecom.png?v=2" alt="SWECOM — Always" width="240" height="96">';
  var logoColorAlt = '<img class="brand__logo brand__logo--color" src="assets/img/logo-swecom.png?v=2" alt="" width="240" height="96">';
  var logoWhite = '<img class="brand__logo brand__logo--white" src="assets/img/logo-swecom-white.png" alt="SWECOM — Always" width="240" height="96">';

  /* SVG filter for the subtle glass refraction (used by CSS backdrop-filter) */
  if (!document.getElementById("glass-refract")) {
    var glassSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    glassSvg.setAttribute("width", "0");
    glassSvg.setAttribute("height", "0");
    glassSvg.setAttribute("aria-hidden", "true");
    glassSvg.setAttribute("focusable", "false");
    glassSvg.style.position = "absolute";
    glassSvg.style.overflow = "hidden";
    glassSvg.innerHTML = '<defs><filter id="glass-refract" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.009 0.015" numOctaves="1" seed="11" result="noise"/>' +
      '<feGaussianBlur in="noise" stdDeviation="1.6" result="soft"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="soft" scale="12" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs>';
    document.body.appendChild(glassSvg);
  }

  function wa(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  /* Header and mobile menu: white logo at the top, colour logo on the glass pill.
     Footer: colour logo only. */
  function brand(cls, white) {
    return '<a href="' + P("index") + '" class="brand ' + (cls || '') + '" aria-label="' + T.brand + '">' +
      (white ? logoWhite + logoColorAlt : logoColor) + '</a>';
  }

  var langLinkAttrs = 'href="' + altHref + '" data-set-lang="' + (isEN ? "fr" : "en") + '" lang="' + (isEN ? "fr" : "en") + '"';

  var navItems = [
    { id: "home", label: T.nav.home, href: P("index") },
    { id: "internet", label: T.nav.internet, href: P("particulier"), sub: [
      { label: T.nav.particulier, href: P("particulier"), note: T.subHome },
      { label: T.nav.entreprise, href: P("entreprise"), note: T.subBiz }
    ] },
    { id: "tv", label: T.nav.tv, href: P("tv") },
    { id: "interconnexion", label: T.nav.interconnexion, href: P("interconnexion") },
    { id: "satellite", label: T.nav.satellite, href: P("satellite") },
    { id: "about", label: T.nav.about, href: P("a-propos") },
    { id: "contact", label: T.nav.contact, href: P("contact") }
  ];

  /* ---------- Header ---------- */
  var headerHTML =
    '<div class="topbar"><div class="container topbar__inner">' +
      '<div class="topbar__group"><span><span class="dot"></span>' + T.topSupport + '</span>' +
      '<span class="hide-sm">' + I.pin + ' Douala · Yaoundé · Buea · Kribi · Limbe · Kumba</span></div>' +
      '<div class="topbar__group">' +
        '<a href="tel:+237677802654">' + I.phone + '+237 677 802 654</a>' +
        '<a href="https://my.swecom.cm" target="_blank" rel="noopener">' + I.user + T.topClient + '</a>' +
      '</div>' +
    '</div></div>' +
    '<header class="site-header" id="siteHeader"><div class="container">' +
      '<nav class="nav" aria-label="' + T.mainNav + '">' + brand('', true) +
        '<div class="nav__links">' +
          navItems.map(function (n) {
            var active = (page === n.id) || (n.id === "internet" && (page === "particulier" || page === "entreprise"));
            var cls = "nav__link" + (active ? " is-active" : "");
            if (n.sub) {
              return '<div class="has-menu"><a class="' + cls + '" href="' + n.href + '">' + n.label + I.chev + '</a>' +
                '<div class="submenu">' + n.sub.map(function (s) {
                  return '<a href="' + s.href + '">' + s.label + '<small>' + s.note + '</small></a>';
                }).join("") + '</div></div>';
            }
            return '<a class="' + cls + '" href="' + n.href + '">' + n.label + '</a>';
          }).join("") +
        '</div>' +
        '<div class="nav__actions">' +
          '<a class="lang-switch" ' + langLinkAttrs + ' aria-label="' + T.langLabel + '">' + T.langShort + '</a>' +
          '<a class="btn btn--ghost btn--sm" href="' + P("contact") + '">' + T.contact + '</a>' +
          '<a class="btn btn--primary btn--sm" href="' + wa(T.waCallback) + '" target="_blank" rel="noopener">' + T.callback + '</a>' +
          '<button class="burger" id="burger" type="button" aria-label="' + T.openMenu + '" aria-expanded="false" aria-controls="mobileNav"><span></span></button>' +
        '</div>' +
      '</nav></div></header>' +
    '<div class="scrim" id="scrim"></div>' +
    '<aside class="mobile-nav" id="mobileNav" aria-label="' + T.mobileNav + '">' +
      '<div class="mobile-nav__head">' + brand('', true) +
        '<button class="burger burger--close" id="closeNav" type="button" aria-label="' + T.closeMenu + '" style="display:flex;margin:0"><span></span></button></div>' +
      navItems.map(function (n) {
        if (n.sub) {
          return n.sub.map(function (s) { return '<a class="sub" href="' + s.href + '">' + s.label + '</a>'; }).join("");
        }
        return '<a href="' + n.href + '">' + n.label + '</a>';
      }).join("") +
      '<a class="btn btn--primary btn--block" href="' + wa(T.waMobile) + '" target="_blank" rel="noopener">WhatsApp — ' + T.callback + '</a>' +
      '<a class="btn btn--ghost btn--block" ' + langLinkAttrs + '>' + T.langMobile + '</a>' +
    '</aside>';

  /* ---------- Footer ---------- */
  var footerHTML =
    '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-about">' + brand() +
          '<p>' + T.footerAbout + '</p>' +
          '<div class="socials">' +
            '<a href="https://www.facebook.com/SWECOMBusiness/" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a>' +
            '<a href="https://www.linkedin.com/company/swecom-cameroon" target="_blank" rel="noopener" aria-label="LinkedIn">' + I.li + '</a>' +
            '<a href="https://twitter.com/SwecomCameroon" target="_blank" rel="noopener" aria-label="X / Twitter">' + I.tw + '</a>' +
            '<a href="https://www.youtube.com/channel/UC2Ss1v1mjlwpkG_SlEfdUOw" target="_blank" rel="noopener" aria-label="YouTube">' + I.yt + '</a>' +
          '</div></div>' +
        '<div><h4>' + T.footerProducts + '</h4><div class="footer-links">' +
          '<a href="' + P("particulier") + '">' + T.fInternetHome + '</a>' +
          '<a href="' + P("entreprise") + '">' + T.fInternetBiz + '</a>' +
          '<a href="' + P("tv") + '">' + T.fTv + '</a>' +
          '<a href="' + P("tv") + '#vod">' + T.fVod + '</a>' +
          '<a href="' + P("interconnexion") + '">' + T.fInter + '</a>' +
          '<a href="' + P("satellite") + '">' + T.fSat + '</a>' +
        '</div></div>' +
        '<div><h4>' + T.fSupport + '</h4><div class="footer-links">' +
          '<a href="' + P("contact") + '">' + T.fClient + '</a>' +
          '<a href="' + P("contact") + '#agences">' + T.fAgencies + '</a>' +
          '<a href="' + P("contact") + '#faq">' + T.fFaq + '</a>' +
          '<a href="https://my.swecom.cm" target="_blank" rel="noopener">' + T.fClientArea + '</a>' +
          '<a href="' + P("a-propos") + '">' + T.fAbout + '</a>' +
          '<a href="' + P("contact") + '#devis">' + T.fQuote + '</a>' +
        '</div></div>' +
        '<div><h4>' + T.fContact + '</h4><div class="footer-contact">' +
          '<a href="tel:+237677802654">' + I.phone + '<span>+237 677 802 654<br>' + T.fRes + '</span></a>' +
          '<a href="tel:+237654963047">' + I.phone + '<span>+237 654 96 30 47<br>' + T.fBiz + '</span></a>' +
          '<a href="mailto:callcenter@swecom.cm">' + I.mail + '<span>callcenter@swecom.cm</span></a>' +
          '<a href="' + P("contact") + '#agences">' + I.pin + '<span>' + T.fHq + '</span></a>' +
        '</div></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' SWECOM. ' + T.rights + '</span>' +
        '<span><a href="' + P("contact") + '#faq">' + T.terms + '</a> · <a href="' + P("contact") + '">' + T.legal + '</a> · ' + T.place + '</span>' +
      '</div>' +
    '</div></footer>' +
    '<a class="wa-float" href="' + wa(T.waInfo) + '" target="_blank" rel="noopener">' + I.wa + '<span>WhatsApp</span></a>';

  var hdr = document.getElementById("site-header");
  var ftr = document.getElementById("site-footer");
  if (hdr) hdr.innerHTML = headerHTML;
  if (ftr) ftr.innerHTML = footerHTML;

  /* ---------- Language choice ---------- */
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest("[data-set-lang]") : null;
    if (!link) return;
    try { localStorage.setItem("swecom-lang", link.getAttribute("data-set-lang")); } catch (err) {}
  });

  /* ---------- Sticky header ---------- */
  var siteHeader = document.getElementById("siteHeader");
  function onScroll() {
    if (siteHeader) siteHeader.classList.toggle("is-stuck", window.scrollY > 16);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById("burger");
  var mobileNav = document.getElementById("mobileNav");
  var scrim = document.getElementById("scrim");
  var closeNav = document.getElementById("closeNav");
  function setNav(open) {
    if (!mobileNav) return;
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    if (scrim) scrim.classList.toggle("is-open", open);
    document.body.classList.toggle("no-scroll", open);
    if (burger) {
      burger.setAttribute("aria-expanded", String(open));
      if (open) burger.setAttribute("aria-label", T.closeMenu);
      else burger.setAttribute("aria-label", T.openMenu);
    }
    if (open && closeNav) closeNav.focus();
    if (!open && burger && mobileNav.contains(document.activeElement)) burger.focus();
  }
  if (mobileNav) mobileNav.setAttribute("aria-hidden", "true");
  if (burger) burger.addEventListener("click", function () { setNav(true); });
  if (closeNav) closeNav.addEventListener("click", function () { setNav(false); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

  /* ---------- Floating WhatsApp: stay clear of content ---------- */
  var waBtn = document.querySelector(".wa-float");
  if (waBtn) {
    var waContent = "a, button, input, select, textarea, img, h1, h2, h3, h4, p, li, table, .card, .float-card, .plan, .btn, .quote, .agency, .form-card";
    var waTucked = false;
    var waQueued = false;
    var checkWA = function () {
      waQueued = false;
      var r = waBtn.getBoundingClientRect();
      if (!r.width) return;
      var pts = [
        [r.left + r.width / 2, r.top + r.height / 2],
        [r.left + 8, r.top + 8], [r.right - 8, r.top + 8],
        [r.left + 8, r.bottom - 8], [r.right - 8, r.bottom - 8]
      ];
      var hit = false;
      for (var i = 0; i < pts.length && !hit; i++) {
        var els = document.elementsFromPoint(pts[i][0], pts[i][1]);
        for (var j = 0; j < els.length; j++) {
          var el = els[j];
          if (el.closest && el.closest(".wa-float")) continue;
          if (el.closest && el.closest(waContent)) hit = true;
          break;
        }
      }
      if (hit !== waTucked) {
        waTucked = hit;
        waBtn.classList.toggle("is-tucked", hit);
        waBtn.setAttribute("aria-hidden", String(hit));
      }
    };
    var queueWA = function () {
      if (waQueued) return;
      waQueued = true;
      window.requestAnimationFrame(checkWA);
    };
    window.addEventListener("scroll", queueWA, { passive: true });
    window.addEventListener("resize", queueWA);
    window.setTimeout(checkWA, 300);
    checkWA();
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Tabs (click + keyboard arrows) ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-tab]"));
    var panels = document.querySelectorAll('[data-panel="' + group.dataset.tabs + '"]');
    function select(btn) {
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
        b.setAttribute("tabindex", on ? "0" : "-1");
      });
      panels.forEach(function (p) { p.hidden = p.dataset.tabPanel !== btn.dataset.tab; });
    }
    buttons.forEach(function (btn, i) {
      btn.setAttribute("type", "button");
      btn.setAttribute("aria-selected", String(btn.classList.contains("is-active")));
      btn.setAttribute("tabindex", btn.classList.contains("is-active") ? "0" : "-1");
      btn.addEventListener("click", function () { select(btn); });
      btn.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = buttons[(i + 1) % buttons.length];
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = buttons[(i - 1 + buttons.length) % buttons.length];
        else if (e.key === "Home") next = buttons[0];
        else if (e.key === "End") next = buttons[buttons.length - 1];
        if (next) { e.preventDefault(); select(next); next.focus(); }
      });
    });
  });

  /* ---------- Accordion ---------- */
  document.querySelectorAll(".acc-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".acc-item");
      var body = item.querySelector(".acc-body");
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    });
  });

  /* ---------- Lead forms → WhatsApp ---------- */
  document.querySelectorAll("form[data-lead]").forEach(function (form) {
    var offer = form.dataset.lead;
    var ok = form.querySelector(".form-ok");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      var lines = [T.waLead];
      if (offer) lines.push((isEN ? "Request: " : "Demande : ") + offer);
      data.forEach(function (v, k) {
        v = (v || "").toString().trim();
        if (v) lines.push(k + " : " + v);
      });
      window.open(wa(lines.join("\n")), "_blank", "noopener");
      if (ok) ok.classList.add("is-visible");
    });
  });

  /* ---------- Pricing CTA prefill ---------- */
  document.querySelectorAll("[data-offer]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var target = document.querySelector(btn.dataset.offer);
      if (!target) return;
      e.preventDefault();
      var wanted = btn.dataset.plan;
      if (wanted) {
        target.querySelectorAll("select").forEach(function (sel) {
          for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].value === wanted) { sel.selectedIndex = i; break; }
          }
        });
      }
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      var first = target.querySelector("input, select");
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 550);
    });
  });
})();
