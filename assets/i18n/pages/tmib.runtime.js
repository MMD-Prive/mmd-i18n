/* Trust Me in Bangkok. Keep Webflow's elements, events, media and access checks intact. */
(function (W, D) {
  "use strict";

  const path = W.location.pathname.replace(/\/+$/, "");
  if (!["/tmib", "/trustme", "/tmib/stories"].includes(path)) return;

  // The embeds mix bare text with links, line breaks, styled fragments and controls.
  // Bind only exact source strings, never replace the containing element's HTML.
  const selector = [
    "#tmib-v3", "#tmt", "#tmib-lv15", "#tmib-account", "#tmib-public-lv3",
    "#hima-reader-note", "#hs-view", ".bt-entry", "head title",
    'meta[name="description"],meta[name="twitter:description"],meta[name="twitter:title"]', 'meta[property$=":description"]', 'meta[property$=":title"]'
  ].join(",");
  const ignore = "script,style,svg,noscript,template,code,pre,[contenteditable]," +
    "[data-no-i18n],#hima-editor-picks,#hima-comments blockquote,#hima-comments cite,.tmib-languages";
  const attrs = ["title", "alt", "aria-label", "placeholder", "aria-description", "data-wait"];
  const keys = new Map();
  const originals = new WeakMap();
  const roots = new Set();
  const statusCopies = new WeakMap();
  const normalize = value => value.replace(/\s+/g, " ").trim();
  const dict = W.I18N_DICT;
  for (const [key, text] of Object.entries(dict.th)) {
    if (key.startsWith("tmib.")) keys.set(normalize(text), key);
  }
  let lang = "th";
  let control;
  const message = key => dict[lang][key] || dict.th[key];

  function translate(raw) {
    if (lang === "th") return raw;
    const key = keys.get(normalize(raw));
    if (key) return raw.replace(/\S[\s\S]*\S|\S/, () => message(key));
    // The stage writes both lines to the same text node when a shot is selected.
    if (raw.includes("\n")) return raw.split("\n").map(translate).join("\n");
    return raw;
  }

  function render(node, attr, raw) {
    if (!raw) return;
    let fields = originals.get(node);
    const previous = fields && fields.get(attr);
    const source = previous && previous.output === raw ? previous.source : raw;
    let output = translate(source);
    if (output === source && !previous) return;
    if (lang === "en" && !attr && node.parentElement && !/\s$/.test(output)) {
      const next = node.nextSibling || node.parentElement.nextSibling;
      if (next && (next.nodeName === "WBR" || (next.nodeName === "I" && node.parentElement.id === "opening-title"))) output += " ";
    }
    if (!fields) originals.set(node, fields = new Map());
    fields.set(attr, { source, output });
    if (output === raw) return;
    if (attr) node.setAttribute(attr, output);
    else if (W.TextTrackCue && node instanceof W.TextTrackCue) node.text = output;
    else node.data = output;
  }

  // The live hero checks these Thai status strings via textContent to decide when
  // to retry. A rendered span keeps the status text readable by that code verbatim.
  function status(el) {
    const text = el.textContent;
    const key = keys.get(normalize(text));
    const current = statusCopies.get(el);
    if (lang === "th" || !key) {
      if (current && current.parentNode === el) el.textContent = text;
      statusCopies.delete(el);
      return;
    }
    let span = current;
    if (!span || span.parentNode !== el) {
      span = D.createElement("span");
      span.attachShadow({mode: "open"});
      span.textContent = text;
      statusCopies.set(el, span);
      el.replaceChildren(span);
    }
    if (span.shadowRoot.textContent !== message(key)) span.shadowRoot.textContent = message(key);
  }

  function accountLabel(el) {
    const key = keys.get(normalize(el.textContent));
    return key && key.startsWith("tmib.account.");
  }

  function update(el) {
    if (el.matches(ignore)) return;
    // Account names are user data, even if a name happens to match a title.
    if (el.matches("#tmib-account .ma-info b") && !accountLabel(el)) {
      const copy = statusCopies.get(el);
      if (copy && copy.parentNode === el) el.textContent = copy.textContent;
      statusCopies.delete(el);
      return;
    }
    for (const attr of attrs) render(el, attr, el.getAttribute(attr));
    if (el.matches("meta")) render(el, "content", el.content);
    if (el.matches('input[type="submit"]')) render(el, "value", el.getAttribute("value"));
    if (el.matches("#tmib-account .ma-info b,#hh7 .status")) {
      status(el);
      return;
    }
    if (el.matches("#tmib-v3,#tmib-account,#hima-after-05,#hiei-special,#tmib-lv15")) el.lang = lang;
    if (el.matches("#hima-pen,#hima-text") && el.validity.customError &&
        ["th", "en", "zh"].some(code => el.validationMessage === dict[code]["tmib.comment.required"])) {
      el.setCustomValidity(message("tmib.comment.required"));
    }
    if (el.matches("textarea")) return;
    for (const child of el.childNodes) {
      if (child.nodeType === 3) render(child, "", child.data);
      else if (child.nodeType === 1) update(child);
    }
  }

  // Only the existing end-credit cue is localized. Preserve timings and music.
  function credits() {
    for (const video of D.querySelectorAll('video[data-tmib-score="youth"]')) {
      for (const track of video.textTracks) {
        if (track.label !== dict.th["tmib.credits.label"]) continue;
        for (const cue of track.cues || []) {
          if (cue.text === dict.th["tmib.credits.end"] || originals.has(cue)) render(cue, "", cue.text);
        }
      }
    }
  }

  function portrait() {
    const dialog = D.querySelector("#tmib-v3 #portrait");
    const selected = dialog && dialog.querySelector('[data-image][aria-pressed="true"]');
    if (!selected) return;
    const photo = dialog.querySelector("img");
    const name = (dialog.dataset.person || "").toUpperCase() || message("tmib.stage.openHouse");
    const front = dialog.dataset.view === "front" ? " " + message("tmib.photo.face") : "";
    const alt = name + " · " + selected.textContent + front;
    if (photo && photo.alt !== alt) photo.alt = alt;
  }

  function refreshControl() {
    if (!control) return;
    control.setAttribute("aria-label", message("tmib.nav.language"));
    for (const button of control.children) {
      button.setAttribute("aria-pressed", String(button.lang === lang));
    }
  }

  function switcher(header) {
    const row = header && header.querySelector(".hpfh-header-inner");
    if (!control) {
      control = D.createElement("div");
      control.className = "tmib-languages";
      control.setAttribute("role", "group");
      for (const [code, label, full] of [["th", "TH", "ไทย"], ["en", "EN", "English"], ["zh", "中文", "简体中文"]]) {
        const button = D.createElement("button");
        button.type = "button";
        button.lang = code;
        button.textContent = label;
        button.setAttribute("aria-label", full);
        button.addEventListener("click", () => W.MMD_I18N.setLang(code));
        control.append(button);
      }
    }
    const style = D.createElement("style");
    style.textContent = [
      ".tmib-languages{display:flex;justify-content:center;align-items:center;gap:2px;flex:none;background:#501f2d;color:#fff8ef}",
      ".tmib-languages button{font:600 12px/1 system-ui,sans-serif;min-height:40px;min-width:36px;padding:0 6px;color:inherit;border:0;cursor:pointer;background:transparent}",
      ".tmib-languages button[aria-pressed=true]{color:#f6d49c;text-decoration:underline;text-underline-offset:5px}",
      ".tmib-languages button:focus-visible{outline:2px solid #f6d49c;outline-offset:-3px}",
      ".hpfh-header-inner .tmib-languages{background:transparent;margin-left:auto}",
      ".hpfh-header-inner .hpfh-nav+.tmib-languages{margin-left:0}",
      "@media(max-width:380px){.hpfh-header-inner .bh-brand-name{display:none}}"
    ].join("\n");
    if (row) {
      header.append(style);
      row.insertBefore(control, row.querySelector("[data-hpfh-menu-button]"));
    } else {
      D.head.append(style);
      D.body.prepend(control);
    }
    refreshControl();
  }

  function refresh() {
    for (const root of roots) {
      if (!root.isConnected) roots.delete(root);
      else if (root instanceof ShadowRoot) Array.from(root.children).forEach(update);
      else update(root);
    }
    portrait();
    credits();
    refreshControl();
  }

  const observer = new MutationObserver(records => {
    const changed = new Set();
    for (const record of records) {
      const el = record.target.nodeType === 3 ? record.target.parentElement : record.target;
      if (!el || !el.isConnected || !el.closest || el.closest(ignore)) continue;
      if (el.closest("#hh7 .status,#tmib-account .ma-info b")) {
        changed.add(el.closest("#hh7 .status,#tmib-account .ma-info b"));
      } else if (record.type === "attributes") {
        render(el, record.attributeName, el.getAttribute(record.attributeName));
      } else if (record.type === "characterData") {
        render(record.target, "", record.target.data);
      } else {
        for (const added of record.addedNodes) {
          if (added.nodeType === 3) render(added, "", added.data);
          if (added.nodeType === 1) changed.add(added);
        }
      }
    }
    for (const el of changed) if (el.isConnected) update(el);
    if (D.querySelector("#portrait[open]")) portrait();
  });

  function register(root) {
    if (!root || roots.has(root)) return;
    roots.add(root);
    // Keep the generic Webflow reverse binder off these mixed-content embeds.
    if (!(root instanceof ShadowRoot)) root.setAttribute("data-mmd-i18n-skip", "");
    observer.observe(root, {
      subtree: true, childList: true, characterData: true, attributes: true,
      attributeFilter: attrs.concat("value")
    });
  }

  function discover() {
    const header = D.querySelector("[data-mmd-home-bar]")?.shadowRoot;
    if (header && !roots.has(header)) {
      register(header);
      switcher(header);
    }
    register(D.getElementById("tmib-memories")?.shadowRoot);
    register(D.getElementById("hs-view"));
    register(D.querySelector(".bt-entry"));
  }

  function start() {
    for (const node of D.querySelectorAll(selector)) register(node);
    discover();
    if (!control) switcher();
    // The player creates its shadow tree on first open, without adding a host node.
    const ending = D.querySelector("#tmib-v3 #ending");
    if (ending) {
      const mounted = new MutationObserver(() => {
        const player = D.getElementById("tmib-memories")?.shadowRoot;
        if (!player) return;
        mounted.disconnect();
        register(player);
        Array.from(player.children).forEach(update);
      });
      mounted.observe(ending, { attributes: true, attributeFilter: ["open"] });
    }
    new MutationObserver(() => {
      const count = roots.size;
      discover();
      if (roots.size !== count) refresh();
    }).observe(D.body, { childList: true });
    D.addEventListener("loadedmetadata", event => {
      if (event.target.matches?.('video[data-tmib-score="youth"]')) queueMicrotask(credits);
    }, true);
    D.addEventListener("input", event => {
      const input = event.target;
      if (input.matches?.("#hima-pen,#hima-text") && input.validity.customError &&
          input.validationMessage === dict.th["tmib.comment.required"]) {
        input.setCustomValidity(message("tmib.comment.required"));
      }
    });
    const css = D.createElement("style");
    css.textContent = [
      '#tmib-account[data-hh-checking] .ma-info:before{content:attr(data-checking)}',
      'html[lang="en"] #tmt .t17{white-space:normal;text-wrap:balance}',
      'html[lang="en"] #tmt :is(.t28,.t66,.t70),html[lang="en"] #tmib-v3 h1{text-wrap:balance;overflow-wrap:anywhere}',
      '@media(max-width:520px){html:not([lang="th"]) #tmib-lv15 .si-head{flex-wrap:wrap;gap:10px 16px}html:not([lang="th"]) #tmib-lv15 .si-head .si-more{position:static;margin-bottom:0}}',
      'html[lang="zh"] :is(#tmt,#tmib-v3,#tmib-lv15) :is(h1,h2,h3,p){line-break:strict;word-break:normal}'
    ].join("\n");
    D.head.append(css);
    D.addEventListener("mmd:i18n:ready", language);
    D.addEventListener("mmd:i18n:change", language);
    if (W.MMD_I18N) language({detail: {lang: W.MMD_I18N.getLang()}});
  }

  function language(event) {
    lang = event.detail.lang;
    // Keep links opened with ?lang= consistent with subsequent manual choices.
    const url = new URL(W.location.href);
    if (event.type === "mmd:i18n:change" && url.searchParams.has("lang") && url.searchParams.get("lang") !== lang) {
      url.searchParams.set("lang", lang);
      W.history.replaceState(W.history.state, "", url);
    }
    const info = D.querySelector("#tmib-account .ma-info");
    if (info) info.dataset.checking = message("tmib.account.checking");
    refresh();
  }

  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, {once: true});
  else start();
})(window, document);
