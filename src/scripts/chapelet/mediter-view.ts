// Chapelet médité : rendu HTML de la carte et du lexique, partagé entre la page (rendu initial)
// et le script client (scripts/chapelet/mediter.ts).
import { DECADE_COLORS as DCOL, ROMAN, T } from './data';
import { ASK, CLOSE, DECADE, G, LEX, MED_SETS, OPEN, ORD_LONG, PHASES, SIL, type BeadRow } from './mediter-data';

/** Étapes : 0 = ouverture, 1..20 = mystère d × temps p, 21 = conclusion */
export const N = 22;
export const GOLD = '#E2BE6E';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function stepOf(i: number) {
  const isMyst = i >= 1 && i <= 20;
  const d = isMyst ? Math.floor((i - 1) / 4) : -1;
  const ph = isMyst ? (i - 1) % 4 : -1;
  return { isMyst, d, ph, accent: isMyst ? DCOL[d] : GOLD };
}

/** Le chemin : ouverture, cinq mystères, conclusion. */
export function pathItems(set: number) {
  const s = MED_SETS[set];
  return [{ k: -1, mark: '✦', kicker: 'Ouverture', name: 'Croix et pendentif', at: 0 }]
    .concat(s.m.map((m, k) => ({ k, mark: ROMAN[k], kicker: `${ORD_LONG[k]} mystère`, name: m[0], at: 1 + k * 4 })))
    .concat([{ k: -2, mark: '✝', kicker: 'Conclusion', name: 'Salut, ô Reine et action de grâce', at: 21 }]);
}
export const pathIndex = (i: number) => (i === 0 ? 0 : i === 21 ? 6 : stepOf(i).d + 1);

export function nextLabel(i: number) {
  const { d, ph } = stepOf(i);
  if (i === 0) return 'Premier mystère';
  if (i === N - 1) return 'Recommencer';
  if (ph === 3) return d === 4 ? 'Dizaine priée · Conclure' : 'Dizaine priée · Suivant';
  if (ph === 2) return 'Prier la dizaine';
  return 'Continuer';
}

const paras = (arr: string[]) => arr.map((t) => `<p class="md-p" data-a>${esc(t)}</p>`).join('');

function beadsBox(title: string, rows: BeadRow[], pips: boolean[], note: string, texts: boolean) {
  const pipHtml = pips.map((big) => `<span class="md-pip${big ? ' is-big' : ''}"></span>`).join('');
  const rowHtml = rows
    .map(([k, where, n]) => {
      const name = T[k][0] + (n > 1 ? ` × ${n}` : '');
      return `<div class="md-bead">
<button class="md-bead-btn" type="button" data-bead aria-expanded="${texts}">
<span class="md-bead-id"><span class="md-bead-name">${esc(name)}</span><span class="md-bead-where">${esc(where)}</span></span>
<span class="md-sign" aria-hidden="true">${texts ? '−' : '+'}</span>
</button>
<div class="md-bead-text"${texts ? '' : ' hidden'}><p>${esc(T[k][1].replace(/\n/g, ' '))}</p><button class="md-mini" type="button" data-gl="${k}">D'où vient cette prière ?</button></div>
</div>`;
    })
    .join('');
  return `<div class="md-beads" data-a>
<div class="md-beads-head"><span class="md-beads-id"><span class="md-k md-k-gold">${esc(title)}</span>${pips.length ? `<span class="md-pips" aria-hidden="true">${pipHtml}</span>` : ''}</span>
<button class="md-mini" type="button" data-texts>${texts ? 'Masquer les textes' : 'Afficher tous les textes'}</button></div>
${rowHtml}${note ? `<div class="md-beads-note">${esc(note)}</div>` : ''}
</div>`;
}

function fruitList(set: number) {
  return `<div class="md-list">${MED_SETS[set].m
    .map(
      (m, k) => `<div class="md-li" data-a><span class="md-li-n" style="color:${DCOL[k]}">${ROMAN[k]}</span><span><span class="md-li-name">${esc(m[0])}</span><button class="md-li-fruit" type="button" data-gl="${esc(m[2])}">${esc(m[2])}</button></span></div>`,
    )
    .join('')}</div>`;
}

function silenceBox() {
  return `<div class="md-sil" data-a data-sil>
<div class="md-sil-dial">
<svg width="74" height="74" viewBox="0 0 74 74" aria-hidden="true"><circle cx="37" cy="37" r="33" class="md-sil-track"></circle><circle cx="37" cy="37" r="33" class="md-sil-arc" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-sil-arc></circle></svg>
<span class="md-sil-breath" data-sil-breath></span>
<span class="md-sil-label" data-sil-label role="timer" aria-live="off">◦</span>
</div>
<div class="md-sil-text">
<div class="md-k md-k-gold">Un temps de silence</div>
<div class="md-sil-hint" data-sil-hint>Restez sous le regard de Jésus, sans rien dire. Choisissez une durée.</div>
<div class="md-sil-opts">${SIL.map(([sec, l]) => `<button class="md-sil-opt" type="button" data-sil-opt="${sec}" aria-pressed="false">${l}</button>`).join('')}</div>
</div>
</div>`;
}

/** Contenu de la carte pour l'étape i des mystères `set`. */
export function cardHTML(set: number, i: number, texts: boolean) {
  const S = MED_SETS[set];
  const { d, ph, accent } = stepOf(i);
  const head = (eyebrow: string, title: string, phaseKey?: string, ref?: string) =>
    `<div class="md-eyebrow-row" data-a><span class="md-k" style="color:${accent}">${esc(eyebrow)}</span>${
      phaseKey ? `<button class="md-chip" type="button" data-gl="${phaseKey}">Qu'est-ce que c'est ?</button>` : ''
    }${ref ? `<span class="md-ref">${esc(ref)}</span>` : ''}</div><h2 class="md-title" data-a>${esc(title)}</h2>`;

  if (i === 0) {
    return (
      head('Avant de commencer', 'Prendre son chapelet') +
      paras([
        "Choisissez un endroit calme et prenez votre chapelet en main. Demandez à l'Esprit Saint de vous guider.",
        'Pour chaque mystère : se représenter la scène, écouter la Parole, contempler Jésus, puis prier la dizaine sur votre chapelet en gardant le mystère devant les yeux.',
      ]) +
      beadsBox('Sur la croix et le pendentif', OPEN, [true, false, false, false, true], `Les mystères ${S.adj} de ce jour suivent.`, texts) +
      fruitList(set)
    );
  }
  if (i === N - 1) {
    return (
      head('Pour terminer', 'Rendre grâce') +
      paras([
        'Le chapelet est achevé. Restez un instant en silence et remerciez Dieu pour ce que vous avez reçu.',
        'Gardez une phrase ou une image de cette méditation, et revenez-y pendant la journée.',
      ]) +
      beadsBox('Sur la médaille', CLOSE, [], 'Les fruits demandés :', texts) +
      fruitList(set) +
      `<a class="md-link" href="/chapelet" data-a>Prier le chapelet complet avec ces mystères →</a>`
    );
  }
  const M = S.m[d];
  const eb = `${ORD_LONG[d]} mystère ${S.adj}`;
  if (ph === 0) {
    return head(`${eb} · ${PHASES[0][1]}`, M[0], PHASES[0][0], M[1]) + paras([M[3], 'Fermez les yeux un instant. Voyez les lieux, les visages, les gestes. Entrez dans la scène comme si vous y étiez.']);
  }
  if (ph === 1) {
    return (
      head(`${eb} · ${PHASES[1][1]}`, M[0], PHASES[1][0], M[1]) +
      `<blockquote class="md-quote" style="border-color:${accent}" data-a>${esc(M[4][0])}</blockquote><div class="md-quote-ref" data-a>${esc(M[4][1])} · Bible Crampon</div>` +
      paras(['Relisez lentement. Laissez un mot ou une phrase vous toucher, et restez-y.'])
    );
  }
  if (ph === 2) {
    return (
      head(`${eb} · ${PHASES[2][1]}`, M[0], PHASES[2][0], M[1]) +
      paras([M[5]]) +
      silenceBox() +
      `<div class="md-question" data-a><div class="md-k md-k-gold">Une question pour aujourd'hui</div><div class="md-question-t">${esc(M[7])}</div></div>`
    );
  }
  return (
    head(`${eb} · Sur votre chapelet`, M[0], PHASES[3][0], M[1]) +
    paras([
      M[6],
      'Récitez la dizaine lentement, en gardant la scène sous les yeux. Avant de commencer, demandez le fruit du mystère avec la phrase ci-dessous, puis redites-la dans votre cœur pendant les Je vous salue Marie.',
    ]) +
    `<div class="md-fruit" data-a><span class="md-k md-k-gold">Fruit à demander</span><button class="md-fruit-v" type="button" data-gl="${esc(M[2])}">${esc(M[2])}<span class="md-q" aria-hidden="true">?</span></button></div>` +
    (ASK[M[2]] ? `<p class="md-ask" data-a><span class="md-k">Comment le demander</span><em>« ${esc(ASK[M[2]])} »</em></p>` : '') +
    beadsBox('La dizaine', DECADE, [true, ...Array<boolean>(10).fill(false)], '', texts)
  );
}

/** Contenu du panneau du lexique : l'index, ou un terme. */
export function glossaryHTML(key: string) {
  if (key === 'index') {
    return `<h3 class="gl-h gl-h-index">Lexique du <em>chapelet</em></h3>${LEX.map(
      ([title, keys]) =>
        `<div class="gl-group"><span>${esc(title)}</span><span></span></div><div class="gl-items">${keys
          .filter((k) => G[k])
          .map((k) => `<button class="gl-item" type="button" data-gl="${esc(k)}">${esc(G[k][1])}</button>`)
          .join('')}</div>`,
    ).join('')}`;
  }
  const e = G[key];
  if (!e) return '';
  const ps = ASK[key] ? [...e[2], `Pour le demander : « ${ASK[key]} »`] : e[2];
  return `<div class="gl-cat">${esc(e[0])}</div><h3 class="gl-h">${esc(e[1])}</h3>${ps.map((p) => `<p class="gl-p">${esc(p)}</p>`).join('')}${
    e[3] ? `<div class="gl-ref">${esc(e[3])}</div>` : ''
  }`;
}
