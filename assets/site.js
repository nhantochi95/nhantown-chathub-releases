// Folder-index landing kit: language switch, download buttons for the visitor's OS,
// latest-release details and scroll reveal. Each page sets window.SITE before loading this file:
//   { repo: 'owner/name', storageKey: 'x_lang', assets: { win: '.msi', mac: '.dmg' }, strings: { en: {...}, vi: {...} } }
// Text nodes use data-t="key" (innerHTML), attributes use data-t-attr="attr:key;attr:key".
// Download links use data-dl="main|alt" with a [data-dl-label] child; release text uses
// data-release="key" (after the GitHub API answers) and data-release-fallback="key" (before, or offline).
(() => {
  const S = window.SITE;
  const ua = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent;
  const os = /Mac/i.test(ua) ? 'mac' : /Win/i.test(ua) ? 'win' : 'other';
  const latest = `https://github.com/${S.repo}/releases/latest`;
  const langs = Object.keys(S.strings);
  const saved = localStorage.getItem(S.storageKey);
  let lang = langs.includes(saved) ? saved : langs.find(l => (navigator.language || '').toLowerCase().startsWith(l)) || langs[0];
  let release = null;

  const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
  const asset = ext => release?.assets?.find(a => a.name.toLowerCase().endsWith(ext))?.browser_download_url;

  function downloads(t) {
    const win = asset(S.assets.win), mac = asset(S.assets.mac);
    if (os === 'mac') return mac
      ? { main: [mac, t.dlMac], alt: [win || latest, win ? t.dlOtherWin : t.all] }
      : { main: [latest, t.dlMacSoon], alt: [win || latest, win ? t.dlOtherWin : t.all] };
    if (os === 'win') return { main: [win || latest, t.dlWin], alt: [mac || latest, mac ? t.dlOtherMac : t.all] };
    return { main: [latest, t.dl], alt: [latest, t.all] };
  }

  function render() {
    const t = S.strings[lang];
    const vars = {
      v: release ? release.tag_name.replace(/^v/, '') : t.verUnknown,
      fv: release ? release.tag_name.replace(/^v/, '') : 'x.y.z',
      d: release ? new Date(release.published_at).toLocaleDateString(t.locale, { year: 'numeric', month: 'long', day: 'numeric' }) : '',
      latest
    };
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    document.querySelectorAll('[data-t]').forEach(n => { const v = t[n.dataset.t]; if (v != null) n.innerHTML = fill(v, vars); });
    document.querySelectorAll('[data-t-attr]').forEach(n => n.dataset.tAttr.split(';').forEach(p => {
      const [attr, key] = p.split(':'); if (t[key] != null) n.setAttribute(attr, fill(t[key], vars));
    }));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const dl = downloads(t);
    document.querySelectorAll('[data-dl]').forEach(a => {
      const [href, label] = dl[a.dataset.dl];
      a.href = href;
      const l = a.querySelector('[data-dl-label]'); if (l) l.textContent = label;
    });
    // data-missing=".dmg": shown only once the latest release is known and has no such file yet.
    document.querySelectorAll('[data-missing]').forEach(n => { n.hidden = !(release && !asset(n.dataset.missing)); });
    document.querySelectorAll('[data-release]').forEach(n => {
      const key = release ? n.dataset.release : n.dataset.releaseFallback;
      n.innerHTML = key && t[key] ? fill(t[key], vars) : '';
    });
  }

  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; localStorage.setItem(S.storageKey, lang); render();
  }));
  document.querySelectorAll('[data-year]').forEach(n => { n.textContent = new Date().getFullYear(); });

  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal]').forEach(n => io ? io.observe(n) : n.classList.add('in'));

  // [data-play]: a big play button over the poster; the native controls come back once it plays.
  document.querySelectorAll('[data-play]').forEach(b => {
    const v = b.parentElement.querySelector('video');
    if (!v) return;
    v.controls = false; b.hidden = false;
    b.addEventListener('click', () => { b.remove(); v.controls = true; v.play().catch(() => {}); v.focus(); });
  });

  render();
  fetch(`https://api.github.com/repos/${S.repo}/releases/latest`)
    .then(r => (r.ok ? r.json() : null))
    .then(j => { if (j && j.tag_name) { release = j; render(); } })
    .catch(() => {});
})();
