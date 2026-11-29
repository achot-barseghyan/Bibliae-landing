import type { APIRoute } from 'astro';
import { ANDROID_CERT_SHA256 } from '../../config';

// App Links Android : les liens https://bibliae.app/concours/… (bouton de l'e-mail du gagnant du quiz)
// ouvrent directement l'app Bibliae si elle est installée. Android vérifie ce fichier à l'installation.
// Sans empreinte renseignée, on répond 404 plutôt qu'un fichier invalide.
export const prerender = false;

export const GET: APIRoute = () => {
  if (!ANDROID_CERT_SHA256.length) return new Response('Not found', { status: 404 });
  const body = JSON.stringify([
    {
      relation: ['delegate_permission/common.handle_all_urls'],
      target: { namespace: 'android_app', package_name: 'com.bibliae.app', sha256_cert_fingerprints: ANDROID_CERT_SHA256 },
    },
  ]);
  return new Response(body, {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' },
  });
};
