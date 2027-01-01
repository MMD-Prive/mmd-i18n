// Adapt the two Webflow embeds without replacing controls or payment data.
(function (W, D) {
  "use strict";
  const path = W.location.pathname.replace(/\/+$/, "");
  const membership = path === "/pay/membership";
  if (!membership && path !== "/pay/checkout") return;
  const scope = membership ? "#mmd-membership-lvmax" : "[data-spk]";
  const ns = membership ? "pay.membership." : "pay.checkout.";
  const skip = [
    "script", "style", "svg", "noscript", "textarea", "[contenteditable]", "[data-pay-languages]",
    "[data-method-bank-name]", "[data-method-account-name]", "[data-method-account-number]",
    "[data-spk-bank-name]", "[data-spk-account-name]", "[data-spk-account-number]",
    "[data-spk-file-name]", "[data-spk-reference]", "[data-spk-payment-ref]", "[data-spk-session-id]",
    "[data-card-price]", "[data-spk-amount]", "[data-spk-due]", "[data-spk-total]"
  ].join(",");
  const languages = ["th", "en", "zh"];
  const originals = new WeakMap();
  const keys = new Map();
  const normalize = s => s.trim().replace(/\s+/g, " ");
  let lang, root;
  function translate(node, field, value) {
    const data = originals.get(node) || {};
    const prev = data[field];
    const raw = prev && prev.output === value ? prev.raw : value;
    const source = normalize(raw);
    if (!source) return value;
    const lookup = k => W.I18N_DICT[lang]?.[ns + k] || W.I18N_DICT.th[ns + k];
    const key = keys.get(source);
    let copy = key && W.I18N_DICT[lang]?.[key];
    // Amounts and validity dates come from the checkout itself.
    const el = node.parentElement;
    if (field === "text" && el.matches("[data-card-monthly]") && /^[\d,.]+ THB \/ เดือน$/.test(source))
      copy = source.replace(/เดือน$/, lookup("month"));
    if (field === "text" && el.matches("[data-fact-price],[data-card-term]") && /^(?:[\d,.]+ THB · )?\d+ ปี$/.test(source))
      copy = source.replace(/ปี$/, lookup(/(?:^| )1 ปี$/.test(source) ? "yearUnit" : "yearsUnit"));
    if (field === "text" && el.matches("[data-spk-expiry]") && source.startsWith("ลิงก์นี้ใช้ได้ถึง "))
      copy = source.replace("ลิงก์นี้ใช้ได้ถึง", lookup("state.valid"));
    if (!copy) { delete data[field]; return value; }
    const output = lang === "th" ? raw : raw.replace(raw.trim(), () => copy);
    data[field] = {raw, output};
    originals.set(node, data);
    return output;
  }

  function update() {
    if (!root) return;
    const walker = D.createTreeWalker(root, 4);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (n.parentElement.closest(skip)) {
        // Only translate the two exact generic fallbacks in legacy bank fields.
        const key = n.parentElement.matches("[data-spk-bank-name]") ? "approved"
          : n.parentElement.matches("[data-spk-account-number]") ? "approvedInfo" : null;
        if (!key || ![W.I18N_DICT.th[ns + key], originals.get(n)?.text?.output].includes(n.data.trim())) continue;
      }
      const value = translate(n, "text", n.data);
      if (n.data !== value) n.data = value;
    }
    for (const el of root.querySelectorAll("[aria-label],[alt],[title],[placeholder]")) {
      if (el.closest(skip) && !el.matches("textarea")) continue;
      for (const attr of ["aria-label", "alt", "title", "placeholder"]) {
        const before = el.getAttribute(attr);
        if (!before) continue;
        const after = translate(el, attr, before);
        if (before !== after) el.setAttribute(attr, after);
      }
    }
    for (const el of root.querySelectorAll(".lv-hero-detail[lang]")) el.lang = lang;
    for (const b of root.querySelectorAll("[data-pay-languages] button"))
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
  }

  // www and apex have separate localStorage. Carry only a short-lived locale.
  function bridge(code) {
    if (!/^https:\/\/(www\.)?mmdbkk\.com$/.test(W.location.origin)) return;
    try {
      D.cookie = "mmd_pay_lang=" + code + "; Domain=mmdbkk.com; Path=/pay/; Max-Age=1800; Secure; SameSite=Lax";
    } catch (_) { /* The in-page controls still work with cookies disabled. */ }
  }

  function start() {
    if (!W.MMD_I18N || !W.I18N_DICT?.th) return;
    root = D.querySelector(scope);
    if (!root || root.querySelector("[data-pay-languages]")) return;
    for (const [key, source] of Object.entries(W.I18N_DICT.th)) {
      if (key.startsWith(ns) && !key.endsWith("Unit")) keys.set(normalize(source), key);
    }
    lang = W.MMD_I18N.getLang();
    if (!languages.includes(lang)) lang = "th";
    try {
      const shared = D.cookie.match(/(?:^|;\s*)mmd_pay_lang=(th|en|zh)(?:;|$)/)?.[1];
      if (!membership && shared && !new URLSearchParams(W.location.search).has("lang"))
        lang = W.MMD_I18N.setLang(shared);
    } catch (_) { /* Retain the core locale. */ }
    if (membership) bridge(lang);
    const bar = D.createElement("div");
    bar.dataset.payLanguages = "";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "ภาษา / Language / 语言");
    for (const code of languages) {
      const b = D.createElement("button");
      b.type = "button";
      b.dataset.setLang = code;
      b.lang = code;
      b.textContent = code.toUpperCase();
      bar.append(b);
    }
    const css = D.createElement("style");
    css.textContent = [
      "[data-pay-languages]{display:flex;justify-content:flex-end;align-items:center;background:#103e39;padding:0 14px;gap:4px}",
      "[data-pay-languages] button{background:none;color:#fff;border:none;border-bottom:2px solid transparent;font:600 15px/1.3 system-ui;min-width:44px;min-height:44px;padding:0;cursor:pointer}",
      "[data-pay-languages] button[aria-pressed=true]{color:#ffe3a6;border-bottom-color:currentColor}",
      "html[lang=en] " + scope + " :is(button,summary,h1,h2,h3,p){overflow-wrap:anywhere;white-space:normal}",
      "@media(max-width:540px){[data-spk] [data-pay-languages]{margin-inline:calc(50% - 50vw)}}"
    ].join("\n");
    D.head.append(css);
    if (membership) root.prepend(bar);
    else if (root.querySelector(".spk__top")) root.querySelector(".spk__top").after(bar);
    else root.prepend(bar);
    D.addEventListener("mmd:i18n:change", e => {
      if (!languages.includes(e.detail?.lang)) return;
      lang = e.detail.lang;
      bridge(lang);
      update();
    });
    update();
    new MutationObserver(update).observe(root, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ["aria-label", "alt", "title", "placeholder"]
    });
  }
  // The membership embed mounts its template at startup.
  if (D.readyState === "complete") start();
  else W.addEventListener("load", start, {once: true});
})(window, document);
