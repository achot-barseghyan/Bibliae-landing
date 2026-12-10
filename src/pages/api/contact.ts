// Formulaire de contact : seule route rendue côté serveur (fonction Vercel).
// Reçoit le message, le valide et l'envoie à CONTACT_EMAIL via l'API transactionnelle de Brevo.
import type { APIRoute } from 'astro';
import { BREVO_API_KEY, CONTACT_FROM } from 'astro:env/server';
import { CONTACT_EMAIL } from '../../config';
import { human, clientIp } from '../../lib/turnstile';

export const prerender = false;

const TOPICS: Record<string, string> = {
  q: 'Une question',
  err: 'Signaler une erreur',
  idea: 'Une suggestion',
  par: 'Ma paroisse',
  press: 'Presse et partenariat',
};
const EMAIL_RE = /^\S+@\S+\.\S+$/;
const MAX = 2000;

/** « Bibliae <formulaire@bibliae.app> » → { name, email } (format attendu par Brevo). */
const sender = (from: string) => {
  const m = from.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return m ? { name: m[1] || undefined, email: m[2].trim() } : { email: from.trim() };
};

type Result = { ok: true } | { ok: false; error: 'email' | 'short' | 'invalid' | 'captcha' | 'server' };

export const POST: APIRoute = async ({ request, url }) => {
  const isJson = !!request.headers.get('content-type')?.includes('application/json');
  let lang: 'fr' | 'en' = 'fr';

  // Sans JS, le navigateur poste le formulaire : on le renvoie vers la page de contact
  const reply = (res: Result, status = 200) => {
    if (isJson) return Response.json(res, { status });
    const back = new URL(lang === 'en' ? '/en/contact' : '/contact', url);
    back.hash = res.ok ? 'envoye' : 'erreur'; // affiché par :target sur la page
    return Response.redirect(back, 303);
  };

  let fields: Record<string, unknown> = {};
  try {
    fields = isJson ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return reply({ ok: false, error: 'invalid' }, 400);
  }
  const str = (k: string) => (typeof fields[k] === 'string' ? (fields[k] as string).trim() : '');
  if (str('lang') === 'en') lang = 'en';

  // Requêtes venant d'un autre site
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return reply({ ok: false, error: 'invalid' }, 403);

  // Pot de miel : champ caché que seuls les robots remplissent. On fait comme si tout allait bien.
  if (str('site')) return reply({ ok: true });

  const topic = TOPICS[str('objet')] ?? TOPICS.q;
  const name = str('nom').slice(0, 100);
  const email = str('courriel');
  const message = str('message');

  if (!EMAIL_RE.test(email) || email.length > 254) return reply({ ok: false, error: 'email' }, 422);
  if (message.length < 10) return reply({ ok: false, error: 'short' }, 422);
  if (message.length > MAX) return reply({ ok: false, error: 'invalid' }, 422);

  // Anti-robots, vérifié en dernier : le jeton n'est valable qu'une fois
  if (!(await human(str('cf-turnstile-response'), clientIp(request), 'contact'))) return reply({ ok: false, error: 'captcha' }, 403);

  if (!BREVO_API_KEY) {
    console.error('[contact] BREVO_API_KEY manquante');
    return reply({ ok: false, error: 'server' }, 500);
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      sender: sender(CONTACT_FROM),
      to: [{ email: CONTACT_EMAIL }],
      replyTo: name ? { email, name } : { email },
      subject: `[Bibliae] ${topic}${lang === 'en' ? ' (EN)' : ''}`,
      textContent: `${message}\n\n— ${name || 'Sans nom'} · ${email}\nPage : ${lang === 'en' ? '/en/contact' : '/contact'}`,
    }),
  }).catch((e) => {
    console.error('[contact] Brevo injoignable', e);
    return null;
  });

  if (!res?.ok) {
    if (res) console.error('[contact] Brevo', res.status, await res.text());
    return reply({ ok: false, error: 'server' }, 502);
  }
  return reply({ ok: true });
};
