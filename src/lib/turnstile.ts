import { TURNSTILE_SECRET_KEY } from 'astro:env/server';

/** Vérifie le jeton Cloudflare Turnstile. Sans clé secrète configurée, la vérification est ignorée. */
export async function human(token: string, ip: string | null, tag: string) {
  if (!TURNSTILE_SECRET_KEY) {
    console.warn(`[${tag}] TURNSTILE_SECRET_KEY manquante : formulaire sans anti-robots`);
    return true;
  }
  if (!token || token.length > 2048) return false;
  const body = new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token });
  if (ip) body.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body }).catch((e) => {
    console.error(`[${tag}] Turnstile injoignable`, e);
    return null;
  });
  if (!res?.ok) return false;
  const out = (await res.json().catch(() => null)) as { success?: boolean; 'error-codes'?: string[] } | null;
  if (!out?.success) console.warn(`[${tag}] Turnstile refusé`, out?.['error-codes']);
  return !!out?.success;
}

/** Adresse IP du visiteur, telle que Vercel la transmet. */
export const clientIp = (request: Request) => request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? null;
