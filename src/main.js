import { SITE, REELS, MOTION, FILMS, POSTERS, SERVICES, CLIENTS, STATS, TOOLS } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const h = (tag, attrs = {}, html = '') => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (html) el.innerHTML = html;
  return el;
};
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/></svg>',
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor"/><path d="m16 9 5 6M21 9l-5 6"/></svg>',
};

/* ---------- hero stack ---------- */
const stack = $('#hero-stack');
[REELS[2], REELS[1], REELS[0]].forEach((r, i) => {
  const c = h('span', { class: 'card' });
  // the front card loads first; the side ones can wait
  c.append(h('img', { src: r.poster, alt: '', width: 540, height: 960, decoding: 'async', ...(i < 2 ? { loading: 'lazy' } : { fetchpriority: 'high' }) }));
  if (i === 2) c.append(h('span', { class: 'play' }, ICON.play));
  stack.append(c);
});

/* ---------- ticker ---------- */
const words = ['Reel editing', 'Motion design', 'Poster design', 'Kinetic captions', '3D artwork', 'Colour grading', 'Sound design', 'Key art'];
const row = words.map((w) => `<span>${w}</span><i>✦</i>`).join('');
$('#ticker').innerHTML = row + row;

/* ---------- reels: lazy, adaptive quality ---------- */
// Only fetch covers near the viewport. Video sources are assigned on the first tap.
const covers = new IntersectionObserver((entries, observer) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    target.poster = target.dataset.cover;
    observer.unobserve(target);
  }
}, { rootMargin: '400px 0px' });
const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
let pref = 'auto';
try { pref = localStorage.getItem('pk-quality') || 'auto'; } catch { /* Storage may be disabled. */ }
function pickQ(r) {
  if (pref === 'hd') return 'hd';
  const { effectiveType, downlink, saveData } = conn || {};
  if (r.lite && (pref === 'sd' || saveData || /2g/.test(effectiveType) || downlink < 0.7)) return 'lite';
  if (pref === 'sd' || saveData || /[23]g/.test(effectiveType) || downlink < 2) return 'sd';
  return 'hd';
}

const qBtns = document.querySelectorAll('.quality button');
const syncQ = () => qBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.q === pref)));
syncQ();
qBtns.forEach((b) => b.addEventListener('click', () => {
  pref = b.dataset.q;
  try { localStorage.setItem('pk-quality', pref); } catch { /* Use this tab's preference. */ }
  syncQ();
  current?.requality();
}));

let current = null;

function addPlayer(r, grid, film = false) {
  const fig = h('figure', { class: `reel reveal${film ? ' film' : ''}` });
  if (film) fig.style.setProperty('--ar', r.ar.toFixed(4));
  const box = h('div', { class: 'player', role: 'button', tabindex: '0', 'aria-label': `Play ${r.title}` });
  if (film) box.style.aspectRatio = String(r.ar);
  const v = h('video', { playsinline: '', preload: 'none', 'data-cover': r.poster, 'aria-label': r.title });
  covers.observe(v);
  v.playsInline = true;
  box.append(v, h('span', { class: 'shade' }), h('span', { class: 'play' }, ICON.play), h('span', { class: 'spin' }),
    h('span', { class: 'dur' }, r.dur));
  const mute = h('button', { class: 'mute', type: 'button', 'aria-label': 'Mute' }, ICON.on);
  const bar = h('span', { class: 'bar' }, '<i></i>');
  box.append(mute, bar);
  fig.append(box, h('figcaption', {}, `<h3>${esc(r.title)}</h3><p>${esc(r.client)} · ${r.dur}</p>`));
  grid.append(fig);

  let q = null;
  let stallT = 0;
  let position = 0;
  const play = () => v.play().catch((e) => {
    if (e.name === 'NotAllowedError' && current === p && !v.muted) {
      v.muted = true;
      mute.innerHTML = ICON.off;
      mute.setAttribute('aria-label', 'Unmute');
      v.play().catch(() => {});
    }
  });
  const load = (quality, at = 0, resume = false) => {
    clearTimeout(stallT);
    q = quality;
    position = at;
    v.src = r[q];
    v.onloadedmetadata = () => { if (position) v.currentTime = position; };
    if (resume) play();
  };
  const elapsed = () => v.readyState ? v.currentTime : position;
  const p = {
    stop() {
      clearTimeout(stallT);
      position = elapsed();
      v.pause();
      // Release the connection and decoder before starting another video.
      v.removeAttribute('src');
      v.load();
      q = null;
      box.classList.remove('started', 'loading', 'playing');
      box.setAttribute('aria-label', `Play ${r.title}`);
    },
    requality() {
      if (!q) return;
      const want = pickQ(r);
      if (want !== q) load(want, elapsed(), !v.paused);
    },
  };

  const toggle = () => {
    if (current && current !== p) current.stop();
    current = p;
    if (!q) { load(pickQ(r), position); box.classList.add('started'); }
    if (v.paused) play();
    else v.pause();
  };
  box.addEventListener('click', (e) => { if (!mute.contains(e.target)) toggle(); });
  box.addEventListener('keydown', (e) => { if (e.target === box && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(); } });
  mute.addEventListener('click', () => {
    v.muted = !v.muted;
    mute.innerHTML = v.muted ? ICON.off : ICON.on;
    mute.setAttribute('aria-label', v.muted ? 'Unmute' : 'Mute');
  });

  v.addEventListener('play', () => { box.classList.add('playing'); box.setAttribute('aria-label', `Pause ${r.title}`); });
  v.addEventListener('pause', () => { clearTimeout(stallT); box.classList.remove('playing', 'loading'); box.setAttribute('aria-label', `Play ${r.title}`); });
  const lower = () => q === 'hd' ? 'sd' : q === 'sd' && r.lite ? 'lite' : null;
  v.addEventListener('waiting', () => {
    if (v.paused || current !== p) return;
    box.classList.add('loading');
    clearTimeout(stallT);
    if (pref === 'auto' && lower()) stallT = setTimeout(() => {
      if (current === p && pref === 'auto' && !v.paused && v.readyState < 3 && lower()) load(lower(), elapsed(), true);
    }, 2500);
  });
  v.addEventListener('error', () => {
    if (!v.error || current !== p) return;
    if (pref === 'auto' && lower()) return load(lower(), elapsed(), true);
    p.stop();
    box.setAttribute('aria-label', `Retry ${r.title}`);
  });
  const ready = () => { box.classList.remove('loading'); clearTimeout(stallT); };
  v.addEventListener('playing', ready);
  v.addEventListener('canplay', ready);
  v.addEventListener('timeupdate', () => { bar.firstChild.style.width = `${(v.currentTime / (v.duration || 1)) * 100}%`; });
  v.addEventListener('ended', () => { v.currentTime = 0; box.classList.remove('playing'); });
}
REELS.forEach((r) => addPlayer(r, $('#reel-grid')));
const motionGrid = $('#motion-grid');
MOTION.forEach((m) => addPlayer(m, motionGrid));
motionGrid.append(h('a', { class: 'motion-more reveal', href: SITE.instagram, target: '_blank', rel: 'noopener' },
  `<span class="eyebrow">More motion</span><b>New pieces land on Instagram first.</b><span class="go">${SITE.igHandle} <span aria-hidden="true">→</span></span>`));
const filmGrid = $('#film-grid');
FILMS.forEach((f) => addPlayer(f, filmGrid, true));
// keeps the last row of the justified film grid from stretching
filmGrid.append(h('span', { class: 'films-fill', 'aria-hidden': 'true' }));

// a reel scrolled out of view stops playing
const offscreen = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) e.target.querySelector('video').pause(); }), { threshold: 0.15 });
document.querySelectorAll('.player').forEach((p) => offscreen.observe(p));

/* ---------- posters + lightbox ---------- */
const pg = $('#poster-grid');
POSTERS.forEach((p, i) => {
  const b = h('button', { class: 'poster reveal', type: 'button', 'aria-label': `Open ${p.title} — ${p.client}` });
  b.style.aspectRatio = p.ar;
  const img = h('img', { src: p.thumb, alt: `${p.title} — ${p.client}`, loading: 'lazy', decoding: 'async', width: 560 });
  img.style.aspectRatio = p.ar;
  const shown = () => img.classList.add('in');
  if (img.complete) shown(); else img.addEventListener('load', shown, { once: true });
  b.append(img, h('span', {}, esc(p.title)));
  b.addEventListener('click', () => openLb(i));
  pg.append(b);
});

const lb = $('#lightbox');
const lbImg = $('img', lb);
const lbCap = $('figcaption', lb);
let lbI = 0;
let lastFocus = null;
const showLb = (i) => {
  lbI = (i + POSTERS.length) % POSTERS.length;
  const p = POSTERS[lbI];
  // the thumbnail is already cached: show it at once, swap in the sharp one when it arrives
  lbImg.src = p.thumb;
  const full = new Image();
  full.onload = () => { if (POSTERS[lbI] === p) lbImg.src = p.src; };
  full.src = p.src;
  lbImg.alt = `${p.title} — ${p.client}`;
  lbCap.innerHTML = `<b>${esc(p.title)}</b> · ${esc(p.client)} · ${lbI + 1}/${POSTERS.length}`;
};
function openLb(i) {
  lastFocus = document.activeElement;
  showLb(i);
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.lb-close', lb).focus();
}
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus?.focus(); };
$('.lb-close', lb).addEventListener('click', closeLb);
$('.lb-prev', lb).addEventListener('click', () => showLb(lbI - 1));
$('.lb-next', lb).addEventListener('click', () => showLb(lbI + 1));
lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
addEventListener('keydown', (e) => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') showLb(lbI - 1);
  if (e.key === 'ArrowRight') showLb(lbI + 1);
});
let tx = 0;
lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showLb(lbI + (d < 0 ? 1 : -1)); });

/* ---------- services, clients, about ---------- */
$('#service-grid').innerHTML = SERVICES.map((s) => `
  <article class="card-s reveal">
    <span class="n">${s.n}</span>
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.line)}</p>
    <ul class="tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <span class="time">Typical turnaround · ${s.time}</span>
  </article>`).join('');
$('#client-grid').innerHTML = CLIENTS.map(([n, k]) => `<li class="reveal"><b>${esc(n)}</b><small>${esc(k)}</small></li>`).join('');
$('#stats').innerHTML = STATS.map(([v, l]) => `<div><dt>${v}</dt><dd>${l}</dd></div>`).join('');
$('#tools').innerHTML = TOOLS.map((t) => `<li>${t}</li>`).join('');

/* ---------- contact ---------- */
$('#brief').href = SITE.brief;
$('#ig').href = SITE.instagram;
$('#mail').textContent = `${SITE.email} · ${SITE.igHandle}`;
const copyBtn = $('#copy');
copyBtn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(SITE.email); copyBtn.textContent = 'Copied ✓'; } catch { copyBtn.textContent = SITE.email; }
  setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2200);
});
$('#year').textContent = new Date().getFullYear();

/* ---------- nav border + reveal ---------- */
const nav = $('.nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.querySelectorAll('.head, .about-copy, .portrait, .contact').forEach((el) => el.classList.add('reveal'));
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
