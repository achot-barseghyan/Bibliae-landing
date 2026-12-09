// Page /chapelet/mediter : le chapelet en main, l'écran guide la méditation de chaque mystère.
import { DAYS, DECADE_COLORS as DCOL, ROMAN, todaySet } from './data';
import { MED_SETS } from './mediter-data';
import { GOLD, N, cardHTML, glossaryHTML, nextLabel, pathIndex, pathItems, stepOf } from './mediter-view';

const KEY = 'bibliae.rosaire.mediter';
const EASE = 'cubic-bezier(.2,.7,.2,1)';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s)!;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

const root = $('[data-md]');
const card = $('[data-card]');
const drawer = $('[data-gl-panel]');

/* ---------- État (conservé pour la journée) ---------- */

interface Saved {
  set: number;
  i: number;
  texts: boolean;
  day: string;
}
const load = (): Partial<Saved> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
};
const today = new Date().toDateString();
const saved = load();
const sameDay = saved.day === today;
let set = sameDay && saved.set != null ? saved.set : todaySet();
let i = sameDay && saved.i != null ? Math.max(0, Math.min(N - 1, saved.i)) : 0;
let texts = !!saved.texts;
let sil = 180;
let left: number | null = null;
let timer = 0;
let glKey: string | null = null;
let glReturn: HTMLElement | null = null;

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ set, i, texts, day: today } satisfies Saved));
  } catch {
    /* navigation privée */
  }
};

/* ---------- Rendu ---------- */

function renderHead() {
  $('[data-day]').textContent = `Méditation · ${DAYS[new Date().getDay()]}`;
  $('[data-set-adj]').textContent = MED_SETS[set].adj;
  $$('[data-set]').forEach((el, k) => {
    el.classList.toggle('is-on', k === set);
    el.setAttribute('aria-pressed', String(k === set));
  });
}

function renderPath() {
  const items = pathItems(set);
  const cur = pathIndex(i);
  const { ph } = stepOf(i);
  $$('[data-path]').forEach((el, k) => {
    const p = items[k];
    const col = p.k >= 0 ? DCOL[p.k] : GOLD;
    el.style.setProperty('--col', col);
    el.classList.toggle('is-cur', k === cur);
    el.classList.toggle('is-done', k < cur);
    if (k === cur) el.setAttribute('aria-current', 'step');
    else el.removeAttribute('aria-current');
    $('[data-path-name]', el).textContent = p.name;
    $$('[data-path-dot]', el).forEach((dot, q) => dot.classList.toggle('is-on', k === cur && q <= ph));
  });
  $('[data-path-fill]').style.height = `calc((100% - 48px) * ${(cur / 6).toFixed(3)})`;
}

function renderTabs() {
  const { isMyst, d, ph, accent } = stepOf(i);
  const tabs = $('[data-tabs]');
  tabs.hidden = !isMyst;
  $$('[data-tab]', tabs).forEach((el, q) => {
    el.classList.toggle('is-on', q === ph);
    el.setAttribute('aria-selected', String(q === ph));
    el.dataset.go = String(1 + d * 4 + q);
  });
  root.style.setProperty('--accent', accent);
}

function animateCard() {
  if (reduce || !card.animate) return;
  $$('[data-a]', card).forEach((el, k) =>
    el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 60 + k * 90, easing: EASE, fill: 'backwards' }),
  );
}

function renderCard(animate: boolean) {
  const { isMyst, d } = stepOf(i);
  card.innerHTML = cardHTML(set, i, texts);
  $('[data-big]').textContent = isMyst ? ROMAN[d] : i === 0 ? '✦' : '✝';
  root.style.setProperty('--glow', isMyst ? `${DCOL[d]}33` : 'rgba(107,30,35,0.2)');
  root.style.setProperty('--water', isMyst ? `${DCOL[d]}22` : 'rgba(226,190,110,0.08)');
  $('[data-next-label]').textContent = nextLabel(i);
  $('[data-prev]').classList.toggle('is-dim', i === 0);
  renderSilence();
  if (animate) animateCard();
}

function render(animate = true) {
  renderHead();
  renderPath();
  renderTabs();
  renderCard(animate);
}

/* ---------- Temps de silence ---------- */

const fmt = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

function renderSilence() {
  const box = card.querySelector<HTMLElement>('[data-sil]');
  if (!box) return;
  const running = left != null && left > 0;
  $('[data-sil-arc]', box).setAttribute('stroke-dashoffset', left == null ? '1' : (left / sil).toFixed(3));
  $('[data-sil-breath]', box).classList.toggle('is-on', running);
  $('[data-sil-label]', box).textContent = left == null ? '◦' : left === 0 ? '✓' : fmt(left);
  $('[data-sil-hint]', box).textContent =
    left === 0
      ? 'Le temps de silence est terminé. Continuez quand vous êtes prêt.'
      : running
        ? 'Respirez lentement. Restez avec Jésus, sans chercher de mots.'
        : 'Restez sous le regard de Jésus, sans rien dire. Choisissez une durée.';
  $$('[data-sil-opt]', box).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.silOpt) === sil && left != null)));
}

function stopSilence() {
  clearInterval(timer);
  timer = 0;
}

function startSilence(sec: number) {
  stopSilence();
  if (left != null && sil === sec) {
    left = null;
    renderSilence();
    return;
  }
  sil = sec;
  left = sec;
  renderSilence();
  timer = window.setInterval(() => {
    left = (left ?? 1) - 1;
    if (left <= 0) {
      left = 0;
      stopSilence();
    }
    renderSilence();
  }, 1000);
}

/* ---------- Navigation ---------- */

function to(n: number) {
  i = Math.max(0, Math.min(N - 1, n));
  stopSilence();
  left = null;
  save();
  render();
  const top = $('[data-card-top]').getBoundingClientRect().top;
  if (top < 0) window.scrollBy({ top: top - 24, behavior: reduce ? 'auto' : 'smooth' });
}
const go = (delta: number) => to(i + delta);

function pickSet(k: number) {
  set = k;
  i = 0;
  stopSilence();
  left = null;
  save();
  render();
}

/* ---------- Lexique ---------- */

function openGlossary(key: string) {
  if (!glKey) glReturn = document.activeElement as HTMLElement | null;
  glKey = key;
  $('[data-gl-body]').innerHTML = glossaryHTML(key);
  $('[data-gl-body]').scrollTop = 0;
  const isTerm = key !== 'index';
  $('[data-gl-back]').hidden = !isTerm;
  $('[data-gl-kicker]').hidden = isTerm;
  drawer.removeAttribute('inert');
  root.classList.add('gl-open');
  $('[data-gl-close]').focus({ preventScroll: true });
}

function closeGlossary() {
  if (!glKey) return;
  glKey = null;
  root.classList.remove('gl-open');
  drawer.setAttribute('inert', '');
  glReturn?.focus({ preventScroll: true });
}

/* ---------- Événements ---------- */

root.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('button, [data-gl-shade]');
  if (!t) return;
  if (t.dataset.gl) return openGlossary(t.dataset.gl);
  if (t.matches('[data-gl-close], [data-gl-shade]')) return closeGlossary();
  if (t.dataset.set) return pickSet(Number(t.dataset.set));
  if (t.dataset.path) return to(Number(t.dataset.path));
  if (t.dataset.go) return to(Number(t.dataset.go));
  if (t.dataset.silOpt) return startSilence(Number(t.dataset.silOpt));
  if (t.matches('[data-prev]')) return go(-1);
  if (t.matches('[data-next]')) return i === N - 1 ? to(0) : go(1);
  if (t.matches('[data-reset]')) return to(0);
  if (t.matches('[data-texts]')) {
    texts = !texts;
    save();
    renderCard(false);
    return;
  }
  if (t.matches('[data-bead]')) {
    const open = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', String(open));
    $('.md-sign', t).textContent = open ? '−' : '+';
    (t.nextElementSibling as HTMLElement).hidden = !open;
  }
});

window.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  if (glKey) {
    if (e.key === 'Escape') closeGlossary();
    return;
  }
  if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]')) return;
  if (e.key === 'ArrowRight') go(1);
  else if (e.key === 'ArrowLeft') go(-1);
});

render(false);
root.classList.add('is-ready');
