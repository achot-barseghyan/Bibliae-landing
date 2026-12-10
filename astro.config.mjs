// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://bibliae.app',
  trailingSlash: 'ignore',
  // Tout reste statique, sauf /api/contact, /api/testeurs et les pages /liturgie (textes du jour rendus pour Google, cache jusqu'à minuit)
  adapter: vercel(),
  integrations: [
    sitemap({
      // Pages de service (liens des e-mails du quiz : gagnant, mot de passe oublié) : hors index
      filter: (page) => !page.includes('/concours/') && !page.includes('/reinitialiser'),
      // Pages des heures : route dynamique /liturgie/[heure], que le plugin ne peut pas énumérer seul
      customPages: ['office-des-lectures', 'laudes', 'tierce', 'sexte', 'none', 'vepres', 'complies'].map((p) => `https://bibliae.app/liturgie/${p}`),
      // Mêmes URL que les balises canonical (sans « / » final, sauf l'accueil)
      serialize: (item) => {
        const url = item.url.replace(/(\.app\/.+)\/$/, '$1');
        // Le contenu change chaque jour
        return url.includes('/liturgie') ? { ...item, url, changefreq: ChangeFreqEnum.DAILY, priority: url.endsWith('/messe') ? 0.9 : 0.8 } : { ...item, url };
      },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  env: {
    schema: {
      // Formulaire de contact : clé API Brevo (xkeysib-…) et expéditeur (domaine vérifié chez Brevo)
      BREVO_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM: envField.string({ context: 'server', access: 'secret', default: 'Bibliae <formulaire@bibliae.app>' }),
      // Anti-robots du formulaire : Cloudflare Turnstile (clé du site publique, clé secrète vérifiée côté serveur)
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Inscription des testeurs Android : API de l'app (table testers) et clé partagée (SITE_API_KEY côté API)
      // Page /supprimer-mon-compte : API de l'app appelée depuis le navigateur (connexion puis suppression du compte)
      PUBLIC_QUIZ_API_URL: envField.string({ context: 'client', access: 'public', default: 'https://api.bibliae.app' }),
      TESTERS_API_URL: envField.string({ context: 'server', access: 'secret', default: 'https://api.bibliae.app' }),
      TESTERS_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
