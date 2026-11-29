import type { APIRoute } from 'astro';

// Liens universels iOS : les liens https://bibliae.app/concours/… (bouton de l'e-mail du gagnant
// du quiz) ouvrent directement l'app Bibliae si elle est installée, sinon la page du site.
// Apple lit ce fichier à l'installation de l'app : il doit être servi en JSON, sans redirection.
// Rendu à la demande pour garantir le Content-Type (un fichier statique sans extension ne l'a pas).
export const prerender = false;

const APP_ID = 'RTUBA9SDYK.com.bibliae.app';
// /reinitialiser : lien de l'e-mail « mot de passe oublié » du quiz.
const PATHS = ['/concours/*', '/reinitialiser'];

const body = JSON.stringify({
  applinks: {
    // Format iOS 13+ ; `apps` et `paths` restent pour les versions plus anciennes.
    apps: [],
    details: [{ appIDs: [APP_ID], components: PATHS.map((p) => ({ '/': p })), appID: APP_ID, paths: PATHS }],
  },
});

export const GET: APIRoute = () =>
  new Response(body, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
    },
  });
