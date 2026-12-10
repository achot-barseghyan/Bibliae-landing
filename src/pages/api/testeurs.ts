// Inscription au test fermé Google Play (section « Devenir testeur » de l'accueil).
// Le site vérifie les champs et l'anti-robots, puis enregistre l'inscription dans l'API de l'app
// (table testers, clé partagée). L'API envoie l'alerte « nouveau testeur » par son SMTP (Brevo) ; l'invitation au test se fait à la main.
import type { APIRoute } from 'astro';
import { TESTERS_API_URL, TESTERS_API_KEY } from 'astro:env/server';
import { human, clientIp } from '../../lib/turnstile';

export const prerender = false;

const DEVICES: Record<string, string> = { tel: 'phone', tab: 'tablet' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Failure = 'name' | 'email' | 'stay' | 'consent' | 'full' | 'invalid' | 'captcha' | 'server';
type Result = { ok: true } | { ok: false; error: Failure };

const api = (path: string, init?: RequestInit) =>
  fetch(new URL(path, TESTERS_API_URL), {
    ...init,
    headers: { 'Content-Type': 'application/json', 'X-Site-Key': TESTERS_API_KEY ?? '', ...init?.headers },
    signal: AbortSignal.timeout(8000),
  });

/** Places du test, pour le compteur de la section : { seats, taken }. */
export const GET: APIRoute = async () => {
  const res = await api('/testers/seats').catch((e) => {
    console.error('[testeurs] API injoignable', e);
    return null;
  });
  if (!res?.ok) return Response.json({ ok: false }, { status: 502 });
  const { seats, taken } = (await res.json()) as { seats: number; taken: number };
  return Response.json({ seats, taken }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=300' } });
};

export const POST: APIRoute = async ({ request, url }) => {
  const isJson = !!request.headers.get('content-type')?.includes('application/json');

  // Sans JS, le navigateur poste le formulaire : retour à la section, message affiché par :target
  const reply = (res: Result, status = 200) => {
    if (isJson) return Response.json(res, { status });
    const back = new URL('/', url);
    back.hash = res.ok ? 'testeurs-merci' : 'testeurs-erreur';
    return Response.redirect(back, 303);
  };

  let fields: Record<string, unknown> = {};
  try {
    fields = isJson ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return reply({ ok: false, error: 'invalid' }, 400);
  }
  const str = (k: string) => (typeof fields[k] === 'string' ? (fields[k] as string).trim() : '');

  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return reply({ ok: false, error: 'invalid' }, 403);

  // Pot de miel
  if (str('site')) return reply({ ok: true });

  const name = str('prenom').slice(0, 100);
  const email = str('courriel').toLowerCase();
  const device = DEVICES[str('appareil')] ?? DEVICES.tel;

  if (!name) return reply({ ok: false, error: 'name' }, 422);
  if (!EMAIL_RE.test(email) || email.length > 254) return reply({ ok: false, error: 'email' }, 422);
  if (!str('engagement')) return reply({ ok: false, error: 'stay' }, 422);
  if (!str('accord')) return reply({ ok: false, error: 'consent' }, 422);

  if (!(await human(str('cf-turnstile-response'), clientIp(request), 'testeurs'))) return reply({ ok: false, error: 'captcha' }, 403);

  if (!TESTERS_API_KEY) {
    console.error('[testeurs] TESTERS_API_KEY manquante');
    return reply({ ok: false, error: 'server' }, 500);
  }

  const res = await api('/testers', { method: 'POST', body: JSON.stringify({ firstName: name, email, device }) }).catch((e) => {
    console.error('[testeurs] API injoignable', e);
    return null;
  });
  const out = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

  if (!res?.ok || !out?.ok) {
    if (res?.status === 409) return reply({ ok: false, error: 'full' }, 409);
    if (out?.error === 'name' || out?.error === 'email') return reply({ ok: false, error: out.error }, 422);
    console.error('[testeurs] API', res?.status, out);
    return reply({ ok: false, error: 'server' }, 502);
  }
  return reply({ ok: true });
};
