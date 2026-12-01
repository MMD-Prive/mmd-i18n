// Only opt-in UI nodes are localized. Order values, profile names and chat messages
// can contain the same words as controls and must remain exactly as received.
export function installLocale(dict, extra, surface, world) {
  const root = document.documentElement;
  root.dataset.mmdApp = '2027';
  if (world) root.dataset.mmdWorld = world;
  const codes = ['th', 'en', 'zh'];
  const rows = new Map(Object.entries(dict.th).map(([key, thai]) => [thai, codes.map(code => dict[code][key])]));
  for (const row of extra) rows.set(row[0], row);
  const originals = new WeakMap();
  let stored;
  try { stored=document.cookie.match(/(?:^|;\s*)mmd_ui_locale=(th|en|zh)(?:;|$)/)?.[1]; } catch { /* Cookies may be disabled. */ }
  function remember(code) {
    const shared=location.hostname==='mmdbkk.com'||location.hostname.endsWith('.mmdbkk.com');
    try { document.cookie='mmd_ui_locale='+code+'; Path=/; Max-Age=31536000; SameSite=Lax'+(shared?'; Domain=mmdbkk.com':'')+(location.protocol==='https:'?'; Secure':''); } catch { /* Keep the selection for this view. */ }
  }
  const query = new URL(location.href).searchParams.get('lang');
  let lang = codes.includes(query) ? query : stored || 'th';
  if (codes.includes(query)) remember(query);
  const read = value => rows.get(value)?.[codes.indexOf(lang)] || value;
  const selectors = {
    home: '#app :is(h1,h2,em,p,strong,small,summary,button,a,span), #home :is(summary,li>a,.sigil-dock button), #member-status strong, [data-mmd-label], .ad button',
    verify: '#verify-heading,#app-status,#line-state,#member-state,#mmd-home-line-retry,#mmd-home-mini-app',
    kenji: 'header a,.intro h1,form label,form button,form input,[data-login],[data-choice-label],[data-chat-action],[role=status],[role=log]',
    receipt: '.receipts :is(h1,h2,dt,.back,.cover span,main>p,main>a:not(.item))',
    renewal: '#renewal-card :is(.rn-home,h2,h2 span,.rn-intro,legend,legend small,.rn-steps li,.rn-rule,.rn-rule small,.rn-price small,summary,.rn-spend span,.rn-date-row span,#rn-selection,#renewal-action,#renewal-message,#rn-retry)',
    blackcard: '.site-header .back,main :is(h1,h2,button,.intro),dialog :is(h2,button,label),#stage-title,#status',
    signup: '#sigil-pay-v21 :is(h1,h2,h3,label,summary,button),#sigil-pay-v21 [data-mmd-label]',
    checkout: '.spkpm__tabs,.spkpm__tab,.spkpm__head strong,.spkpm__head span,.spkpm__qr p,.spkpm__bank summary span,.spkpm__bankbody span,[data-method-copy],.spkpm__fee span,.spkpm__note,[data-method-paypal] span,[data-method-paypal] small,[data-method-status]'
  };
  function translate(node, attr) {
    const current = attr ? node.getAttribute(attr) : node.nodeValue;
    if (!current?.trim()) return;
    let memo = originals.get(node);
    if (!memo) { memo = new Map(); originals.set(node, memo); }
    const prev = memo.get(attr);
    const base = prev?.last === current ? prev.base : current;
    const key = base.trim();
    const next = base.replace(key, () => read(key));
    memo.set(attr, { base, last:next });
    if (next !== current) {
      if (attr) node.setAttribute(attr, next);
      else node.nodeValue = next;
    }
  }
  function draw() {
    root.lang = lang === 'zh' ? 'zh-Hans' : lang;
    for (const el of document.querySelectorAll(selectors[surface])) {
      if(el.hasAttribute('data-profile-name')) continue;
      for (const node of el.childNodes) if (node.nodeType === Node.TEXT_NODE) translate(node);
      for (const attr of ['aria-label','placeholder']) if (el.hasAttribute(attr)) translate(el, attr);
    }
    for(const b of picker.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.value === lang));
  }
  const picker = document.createElement('div');
  picker.className = 'mmd-locale';
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label','ภาษา / Language / 语言');
  for(const [i,code] of codes.entries()) {
    const b=document.createElement('button');
    b.type='button'; b.value=code; b.lang=code==='zh'?'zh-Hans':code;
    b.textContent=['TH','EN','中文'][i];
    b.setAttribute('aria-label',['ไทย','English','简体中文'][i]);
    b.onclick=()=>{
      lang=code;
      remember(code);
      // Old Home deep links may already contain lang. Update that parameter only.
      if(codes.includes(query)){const url=new URL(location.href); url.searchParams.set('lang',code); history.replaceState(history.state,'',url);}
      draw();
    };
    picker.append(b);
  }
  const old=document.querySelector('.rt-lang');
  if(old) old.replaceWith(picker);
  else if(surface==='home' && document.querySelector('.ad')) { /* Keep the approved full-screen ad. */ }
  else {
    const anchor=document.querySelector(({kenji:'main header',verify:'header.brand',home:'#member-status',checkout:'.spkpm',receipt:'.receipts header',renewal:'.rn-brand',blackcard:'.site-header',signup:'#sigil-pay-v21 header'})[surface]);
    if(!anchor && surface==='signup')document.querySelector('#sigil-pay-v21')?.prepend(picker);
    if(anchor) surface==='checkout'?anchor.prepend(picker):anchor.after(picker);
  }
  draw();
  // Status changes, chat choices and points arrive after the first render.
  const observer=new MutationObserver(()=>{observer.disconnect();draw();watch()});
  function watch(){observer.observe(document.body,{subtree:true,childList:true,characterData:true})}
  watch();
}
