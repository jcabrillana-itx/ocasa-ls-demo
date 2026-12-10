/* OCASA Life Sciences – maqueta de demo (Interaxa). Estructura basada en ocasa.com/life-sciences. */
(function () {
  "use strict";

  /* ---------- Idioma ---------- */
  var LANG_KEY = "ls-demo-lang";
  function getLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "es" || q === "en") return q;
    try { var s = localStorage.getItem(LANG_KEY); if (s === "es" || s === "en") return s; } catch (e) {}
    return (navigator.language || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es";
  }
  var lang = getLang();

  var T = {
    es: {
      "nav.home": "Inicio", "nav.solutions": "Soluciones", "nav.contact": "Contacto",
      "nav.tracking": "Sigue tu envío", "nav.talk": "Habla con un experto",
      "footer.tag": "Logística especializada para la industria de ciencias de la vida, con estructura propia en LATAM, USA, Europa y Asia.",
      "footer.b2c": "¿Buscas un envío personal? Sigue tu envío aquí",
      "footer.demo": "Maqueta de demostración preparada por Interaxa para OCASA. Uso interno.",
      "demo.nomessenger": "Messenger sin configurar: completar deploymentId en assets/genesys-config.js",
      "svc.specialized": "Nuestras soluciones especializadas",
      "svc.other": "Explorar otras capacidades",
      "svc.cta.title": "Habla con un experto de OCASA",
      "svc.cta.text": "Nuestro asistente te orienta y toma tu consulta en pocos pasos.",
      "svc.cta.btn": "Iniciar conversación",
      "more": "Ver más >"
    },
    en: {
      "nav.home": "Home", "nav.solutions": "Solutions", "nav.contact": "Contact",
      "nav.tracking": "Track your shipment", "nav.talk": "Talk to an expert",
      "footer.tag": "Specialized logistics for the life sciences industry, with our own structure in LATAM, USA, Europe and Asia.",
      "footer.b2c": "Looking for a personal shipment? Track it here",
      "footer.demo": "Demo mock-up prepared by Interaxa for OCASA. Internal use.",
      "demo.nomessenger": "Messenger not configured: set deploymentId in assets/genesys-config.js",
      "svc.specialized": "Our specialized solutions",
      "svc.other": "Explore other capabilities",
      "svc.cta.title": "Talk to an OCASA expert",
      "svc.cta.text": "Our assistant guides you and takes your request in a few steps.",
      "svc.cta.btn": "Start a conversation",
      "more": "See more >"
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || k; }

  /* ---------- Líneas de servicio (según el sitio actual) ---------- */
  var SERVICES = {
    clinical: {
      url: "clinical-logistics.html", icon: "⚗",
      name: "Clinical Logistics Services",
      es: "Gestión integral de muestras biológicas, biorepositorio y envío de kits de laboratorio para estudios clínicos, en línea con regulaciones internacionales.",
      en: "End-to-end biological sample management, biorepository and lab kit shipping for clinical studies, aligned with international regulations.",
      items: ["Global Bio Kit Assembly", "Global Bio Kit Distribution Services", "Biological Sample Collection & Distribution Services", "Customs Brokerage Services", "Importer of Record (IoR) Solutions", "Active & Passive Shipping Solutions", "Consultancy"]
    },
    gxp: {
      url: "gxp-depot.html", icon: "▦",
      name: "Clinical Supplies Depot Solutions (GxP)",
      es: "Gestión y almacenamiento de suministros clínicos en warehouses propios en las Américas, Europa y Asia, para la industria biofarmacéutica.",
      en: "Clinical supplies management and storage in our own warehouses across the Americas, Europe and Asia for the biopharma industry.",
      items: ["Clinical Supplies Management Services", "Temperature Controlled Storage", "Packaging & Labeling", "Clinical Drug Supply Services (IMP)", "Comparator Sourcing", "Ancillaries Sourcing", "BioStorage", "QP Services / Regulatory", "Returns, Reconciliation & Destruction Services"]
    },
    patient: {
      url: "patient-care.html", icon: "♥",
      name: "Patient Care",
      es: "Logística crítica y sensible a los tiempos para pacientes y proveedores de atención médica, incluida la cadena de terapias celulares y génicas.",
      en: "Critical, time-sensitive logistics for patients and healthcare providers, including the cell & gene therapy supply chain.",
      items: ["Cell & Gene Supply Chain Services", "Cell & Gene Control Center", "DTP / DFP", "Home Healthcare Services", "Sharps & Bio Waste MGMT", "Patient Control Services", "Patient transportation", "Nursing"]
    },
    medtech: {
      url: "medtech-pharma.html", icon: "✚",
      name: "Medtech / Pharma Services",
      es: "Soluciones logísticas para tecnología médica y farmacéutica comercial: almacenamiento, preparación de pedidos y distribución local e internacional.",
      en: "Logistics for medical technology and commercial pharma: storage, order preparation and local and international distribution.",
      items: ["WH Storage (Temp Controlled)", "Shipment Preparation Pick & Pack", "Local & Intl Distribution", "Home Healthcare Pack & Label"]
    }
  };
  window.LS_SERVICES = SERVICES;

  var page = document.body.dataset.page || "home";
  var B2C_URL = "https://tracking.ocasa.com/TrackingClient";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function serviceCard(key) {
    var s = SERVICES[key];
    return '<article class="card svc-card"><div class="icon" aria-hidden="true">' + s.icon + "</div>" +
      "<h3>" + esc(s.name) + '</h3><p class="muted">' + esc(s[lang]) + "</p>" +
      '<a class="more" href="' + s.url + '">' + t("more") + "</a></article>";
  }

  /* Rellena bloques marcados con data-render */
  function renderBlocks() {
    document.querySelectorAll('[data-render="service-cards"]').forEach(function (el) {
      var skip = el.dataset.skip;
      el.innerHTML = Object.keys(SERVICES).filter(function (k) { return k !== skip; }).map(serviceCard).join("");
    });
    var svc = SERVICES[page];
    var detail = document.querySelector('[data-render="service-detail"]');
    if (svc && detail) {
      document.title = svc.name + " | OCASA Life Sciences | Demo";
      detail.innerHTML =
        '<section class="hero small"><div class="wrap">' +
          '<span class="eyebrow">' + (lang === "es" ? "Capacidades" : "Capabilities") + "</span>" +
          "<h1>" + esc(svc.name) + '</h1><p class="lead">' + esc(svc[lang]) + "</p>" +
        "</div></section>" +
        '<section><div class="wrap split">' +
          "<div><h2>" + t("svc.specialized") + '</h2><ul class="checklist">' +
            svc.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
          "</ul></div>" +
          '<div class="panel"><h3>' + t("svc.cta.title") + '</h3><p class="muted">' + t("svc.cta.text") + "</p>" +
          '<button class="btn btn-primary js-open-chat" data-track="cta_servicio">' + t("svc.cta.btn") + "</button></div>" +
        "</div></section>" +
        '<section class="alt"><div class="wrap"><div class="section-head"><h2>' + t("svc.other") + "</h2></div>" +
          '<div class="grid grid-3">' + Object.keys(SERVICES).filter(function (k) { return k !== page; }).map(serviceCard).join("") + "</div>" +
        "</div></section>";
    }
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-es]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang);
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    renderBlocks();
    applyI18n();
    pushContextToMessenger();
  }

  /* ---------- Header / footer ---------- */
  function renderChrome() {
    var solActive = page === "solutions" || !!SERVICES[page];
    var dd = Object.keys(SERVICES).map(function (k) {
      return '<a href="' + SERVICES[k].url + '"' + (page === k ? ' aria-current="page"' : "") + ">" + esc(SERVICES[k].name) + "</a>";
    }).join("");
    var nav =
      '<a href="index.html"' + (page === "home" ? ' aria-current="page"' : "") + ' data-i18n="nav.home"></a>' +
      '<div class="dropdown"><a href="soluciones.html"' + (solActive ? ' aria-current="page"' : "") + ' data-i18n="nav.solutions"></a>' +
        '<div class="dropdown-menu">' + dd + "</div></div>" +
      '<a href="contacto.html"' + (page === "contact" ? ' aria-current="page"' : "") + ' data-i18n="nav.contact"></a>';

    var brand = '<a class="brand" href="index.html"><strong>OCASA</strong><span class="brand-arrow" aria-hidden="true">↗</span>' +
      '<span class="brand-sub">LIFE<br>SCIENCES</span></a>';

    var header = document.getElementById("site-header");
    if (header) header.innerHTML =
      '<div class="topbar"><div class="wrap">' +
        '<a href="' + B2C_URL + '" target="_blank" rel="noopener" data-track="b2c_link" data-i18n="nav.tracking"></a>' +
        '<div class="lang-switch" role="group" aria-label="Idioma">' +
          '<button data-lang="es">ES</button><button data-lang="en">EN</button>' +
        "</div></div></div>" +
      '<div class="wrap nav">' + brand +
        '<button class="menu-btn" aria-label="Menú" aria-expanded="false">☰</button>' +
        '<nav class="links">' + nav + "</nav>" +
        '<button class="btn btn-primary js-open-chat" data-track="cta_header" data-i18n="nav.talk"></button>' +
      "</div>";

    var footer = document.getElementById("site-footer");
    if (footer) footer.innerHTML =
      '<div class="wrap footer-grid">' +
        "<div>" + brand + '<p data-i18n="footer.tag"></p></div>' +
        '<div class="footer-links">' + dd + "</div>" +
        '<div class="footer-links"><a href="contacto.html" data-i18n="nav.contact"></a>' +
          '<a class="b2c-link" href="' + B2C_URL + '" target="_blank" rel="noopener" data-track="b2c_link" data-i18n="footer.b2c"></a></div>' +
      "</div>" +
      '<div class="wrap footer-note" data-i18n="footer.demo"></div>';

    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.dataset.lang); });
    });
    var mb = document.querySelector(".menu-btn");
    if (mb) mb.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      mb.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Genesys Messenger + Predictive Engagement ---------- */
  var cfg = window.GENESYS_DEMO_CONFIG || {};
  var region = (window.GENESYS_REGIONS || {})[cfg.region];
  var genesysOn = !!(cfg.deploymentId && region);

  function loadGenesys() {
    if (!genesysOn) {
      console.warn("[demo] " + t("demo.nomessenger"));
      var n = document.createElement("div");
      n.className = "demo-banner";
      n.textContent = t("demo.nomessenger");
      document.body.appendChild(n);
      return;
    }
    /* Snippet estándar de Genesys Cloud Messenger */
    (function (g, e, n, es, ys) {
      g["_genesysJs"] = e;
      g[e] = g[e] || function () { (g[e].q = g[e].q || []).push(arguments); };
      g[e].t = 1 * new Date();
      g[e].c = es;
      ys = document.createElement("script"); ys.async = 1; ys.src = n; ys.charset = "utf-8";
      document.head.appendChild(ys);
    })(window, "Genesys", "https://apps." + region.domain + "/genesys-bootstrap/genesys.min.js", {
      environment: region.environment,
      deploymentId: cfg.deploymentId
    });

    pushContextToMessenger();
  }

  /* Datos de contexto que el bot lee como custom attributes / participant data */
  function pushContextToMessenger() {
    if (!genesysOn || typeof window.Genesys !== "function") return;
    window.Genesys("command", "Database.set", {
      messaging: {
        customAttributes: {
          ls_idioma: lang,
          ls_pagina: page,
          ls_servicio: SERVICES[page] ? SERVICES[page].name : "",
          ls_origen: "web_life_sciences"
        }
      }
    });
  }

  function record(eventName, attrs) {
    if (!genesysOn || typeof window.Genesys !== "function") {
      console.info("[demo] evento Journey (simulado):", eventName, attrs || {});
      return;
    }
    window.Genesys("command", "Journey.record", {
      eventName: eventName,
      customAttributes: Object.assign({ idioma: lang, pagina: page }, attrs || {})
    });
  }

  function openChat(source) {
    record("ls_chat_cta", { origen_cta: source || "boton" });
    if (genesysOn && typeof window.Genesys === "function") {
      pushContextToMessenger();
      window.Genesys("command", "Messenger.open");
    } else {
      alert(t("demo.nomessenger"));
    }
  }

  function wireTracking() {
    document.addEventListener("click", function (ev) {
      var chat = ev.target.closest(".js-open-chat");
      if (chat) { ev.preventDefault(); openChat(chat.dataset.track); return; }
      var tr = ev.target.closest("[data-track]");
      if (tr) record("ls_" + tr.dataset.track, { destino: tr.getAttribute("href") || "" });
    });
    /* Señal de intención B2B: llegó a la página de contacto */
    if (page === "contact") record("ls_vio_contacto");
  }

  /* ---------- Init ---------- */
  renderChrome();
  renderBlocks();
  applyI18n();
  wireTracking();
  loadGenesys();
})();
