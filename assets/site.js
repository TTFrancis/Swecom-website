/* SWECOM — shared header, footer and interactions */
(function () {
  "use strict";

  var WA = "237677802654";
  var page = document.body.dataset.page || "home";

  /* ---------- Icons ---------- */
  var I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.42 1.32 4.9L2 22l5.4-1.42a9.86 9.86 0 0 0 4.64 1.18h.01c5.43 0 9.84-4.4 9.84-9.84S17.47 2 12.04 2Zm5.76 14.03c-.24.68-1.4 1.3-1.94 1.35-.5.05-.96.24-3.24-.68-2.74-1.1-4.46-3.9-4.6-4.08-.14-.18-1.1-1.47-1.1-2.8s.7-1.98.94-2.25c.25-.28.54-.34.72-.34l.52.01c.16 0 .39-.06.6.46.24.56.8 1.95.87 2.09.07.14.12.3.02.48-.1.18-.15.29-.3.45-.14.16-.3.36-.43.48-.15.14-.3.3-.13.58.16.28.73 1.2 1.56 1.95 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.17-.18.7-.8.88-1.08.18-.28.36-.23.6-.14.25.09 1.6.75 1.87.89.28.14.46.2.53.32.07.12.07.68-.17 1.36Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.5H4.2V20h2.7V8.5ZM5.5 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20 13.6c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-3 1.6V8.5h-2.7V20h2.7v-6.1c0-1.6.6-2.4 1.8-2.4 1.1 0 1.6.8 1.6 2.4V20H20v-6.4Z"/></svg>',
    tw: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 3h3l-6.5 7.5L21 21h-5.8l-4.5-5.9L5.4 21H2.3l7-8L2 3h5.9l4.1 5.5L17 3Zm-1.1 16h1.6L7.4 4.6H5.7L15.9 19Z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    wire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18"/><path d="M7 17V9l5-4 5 4v8"/><path d="M11 17v-4h2v4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.4 3 8 7 9 4-1 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="m8 3 4 4 4-4"/></svg>',
    sat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 19 9-9"/><path d="M14 5a5 5 0 0 1 5 5"/><path d="M14 2a8 8 0 0 1 8 8"/><path d="m9 7 8 8"/><path d="m3 13 8 8"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 14.5 14.5 9.5"/><path d="M7 17a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 0"/><path d="M17 7a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6 0"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12 5 5L20 6"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.8a15 15 0 0 1 20 0"/><path d="M5 12.5a10.5 10.5 0 0 1 14 0"/><path d="M8.5 16.2a5.5 5.5 0 0 1 7 0"/><circle cx="12" cy="20" r="1.1" fill="currentColor" stroke="none"/></svg>'
  };

  var logo = '<img class="brand__logo" src="assets/img/logo-swecom.png" alt="SWECOM — Always" width="240" height="78">';

  function brand(cls) {
    return '<a href="index.html" class="brand ' + (cls || '') + '" aria-label="SWECOM, accueil">' +
      logo + '</a>';
  }

  var navItems = [
    { id: "home", label: "Accueil", href: "index.html" },
    { id: "internet", label: "Internet", href: "particulier.html", sub: [
      { label: "Particulier", href: "particulier.html", note: "SWEHome — fibre à la maison" },
      { label: "Entreprise", href: "entreprise.html", note: "SWEBiz — 1 Mbps à 1 Gbps" }
    ] },
    { id: "tv", label: "TV & VOD", href: "tv.html" },
    { id: "interconnexion", label: "Interconnexion", href: "interconnexion.html" },
    { id: "satellite", label: "Satellite", href: "satellite.html" },
    { id: "about", label: "À propos", href: "a-propos.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];

  /* ---------- Header ---------- */
  var headerHTML =
    '<div class="topbar"><div class="container topbar__inner">' +
      '<div class="topbar__group"><span><span class="dot"></span>Assistance 24/7 pour les entreprises</span>' +
      '<span class="hide-sm">' + I.pin + ' Douala · Yaoundé · Buea · Kribi · Limbe · Kumba</span></div>' +
      '<div class="topbar__group">' +
        '<a href="tel:+237677802654">' + I.phone + '+237 677 802 654</a>' +
        '<a href="https://my.swecom.cm" target="_blank" rel="noopener">' + I.user + 'Espace client</a>' +
      '</div>' +
    '</div></div>' +
    '<header class="site-header" id="siteHeader"><div class="container">' +
      '<nav class="nav" aria-label="Navigation principale">' + brand() +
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
          '<a class="btn btn--ghost btn--sm" href="contact.html">Nous contacter</a>' +
          '<a class="btn btn--primary btn--sm" href="' + wa("Bonjour SWECOM, je souhaite être rappelé(e) pour une offre.") + '" target="_blank" rel="noopener">Être rappelé</a>' +
          '<button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false"><span></span></button>' +
        '</div>' +
      '</nav></div></header>' +
    '<div class="scrim" id="scrim"></div>' +
    '<aside class="mobile-nav" id="mobileNav" aria-label="Menu mobile">' +
      '<div class="mobile-nav__head">' + brand() +
        '<button class="burger" id="closeNav" aria-label="Fermer le menu" style="display:flex;margin:0"><span></span></button></div>' +
      navItems.map(function (n) {
        if (n.sub) {
          return n.sub.map(function (s) { return '<a class="sub" href="' + s.href + '">' + s.label + '</a>'; }).join("");
        }
        return '<a href="' + n.href + '">' + n.label + '</a>';
      }).join("") +
      '<a class="btn btn--primary btn--block" href="' + wa("Bonjour SWECOM, je souhaite être rappelé(e).") + '" target="_blank" rel="noopener">WhatsApp — être rappelé</a>' +
    '</aside>';

  /* ---------- Footer ---------- */
  var footerHTML =
    '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-about">' + brand() +
          '<p>Fournisseur d\'accès internet fibre optique et distributeur de contenus au Cameroun depuis 1998. Internet, TV numérique, VOD, interconnexion et satellite.</p>' +
          '<div class="socials">' +
            '<a href="https://www.facebook.com/SWECOMBusiness/" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a>' +
            '<a href="https://www.linkedin.com/company/swecom-cameroon" target="_blank" rel="noopener" aria-label="LinkedIn">' + I.li + '</a>' +
            '<a href="https://twitter.com/SwecomCameroon" target="_blank" rel="noopener" aria-label="X / Twitter">' + I.tw + '</a>' +
            '<a href="https://www.youtube.com/channel/UC2Ss1v1mjlwpkG_SlEfdUOw" target="_blank" rel="noopener" aria-label="YouTube">' + I.yt + '</a>' +
          '</div></div>' +
        '<div><h4>Produits & services</h4><div class="footer-links">' +
          '<a href="particulier.html">Internet particulier</a>' +
          '<a href="entreprise.html">Internet entreprise</a>' +
          '<a href="tv.html">Télévision numérique</a>' +
          '<a href="tv.html#vod">Vidéo à la demande</a>' +
          '<a href="interconnexion.html">Interconnexion de sites</a>' +
          '<a href="satellite.html">Diffusion satellite</a>' +
        '</div></div>' +
        '<div><h4>Support</h4><div class="footer-links">' +
          '<a href="contact.html">Service clientèle</a>' +
          '<a href="contact.html#agences">Nos agences</a>' +
          '<a href="contact.html#faq">F.A.Q</a>' +
          '<a href="https://my.swecom.cm" target="_blank" rel="noopener">Espace client</a>' +
          '<a href="a-propos.html">À propos de SWECOM</a>' +
          '<a href="contact.html#devis">Demander un devis</a>' +
        '</div></div>' +
        '<div><h4>Contact</h4><div class="footer-contact">' +
          '<a href="tel:+237677802654">' + I.phone + '<span>+237 677 802 654<br>Résidentiel</span></a>' +
          '<a href="tel:+237654963047">' + I.phone + '<span>+237 654 96 30 47<br>Entreprises, 24/7</span></a>' +
          '<a href="mailto:callcenter@swecom.cm">' + I.mail + '<span>callcenter@swecom.cm</span></a>' +
          '<a href="contact.html#agences">' + I.pin + '<span>Siège : Kotto Fin, goudron Mbangue, Douala</span></a>' +
        '</div></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' SWECOM. Tous droits réservés.</span>' +
        '<span><a href="contact.html#faq">Conditions générales</a> · <a href="contact.html">Mentions légales</a> · Douala, Cameroun</span>' +
      '</div>' +
    '</div></footer>' +
    '<a class="wa-float" href="' + wa("Bonjour SWECOM, j'aimerais des informations.") + '" target="_blank" rel="noopener">' + I.wa + '<span>WhatsApp</span></a>';

  function wa(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  var hdr = document.getElementById("site-header");
  var ftr = document.getElementById("site-footer");
  if (hdr) hdr.innerHTML = headerHTML;
  if (ftr) ftr.innerHTML = footerHTML;

  /* ---------- Sticky header ---------- */
  var siteHeader = document.getElementById("siteHeader");
  function onScroll() {
    if (siteHeader) siteHeader.classList.toggle("is-stuck", window.scrollY > 8);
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
    if (scrim) scrim.classList.toggle("is-open", open);
    document.body.classList.toggle("no-scroll", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
  }
  if (burger) burger.addEventListener("click", function () { setNav(true); });
  if (closeNav) closeNav.addEventListener("click", function () { setNav(false); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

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

  /* ---------- Tabs ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var buttons = group.querySelectorAll("[data-tab]");
    var panels = document.querySelectorAll('[data-panel="' + group.dataset.tabs + '"]');
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
        panels.forEach(function (p) { p.hidden = p.dataset.tabPanel !== btn.dataset.tab; });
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
      var lines = ["Bonjour SWECOM, je souhaite souscrire à une offre."];
      if (offer) lines.push("Demande : " + offer);
      ["Offre", "Ville", "Quartier", "Type de client", "Bouquet", "Solution", "Sujet"].forEach(function (k) {
        var v = data.get(k);
        if (v) lines.push(k + " : " + v);
      });
      var name = (data.get("Nom") || "").toString().trim();
      if (name) lines.push("Nom : " + name);
      var tel = (data.get("Téléphone") || "").toString().trim();
      if (tel) lines.push("Téléphone : " + tel);
      var mail = (data.get("Email") || "").toString().trim();
      if (mail) lines.push("Email : " + mail);
      var msg = (data.get("Message") || "").toString().trim();
      if (msg) lines.push("Message : " + msg);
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
      var select = target.querySelector("select[name='Offre']");
      var wanted = btn.dataset.plan;
      if (select && wanted) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value === wanted) { select.selectedIndex = i; break; }
        }
      }
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      var first = target.querySelector("input, select");
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 550);
    });
  });
})();
