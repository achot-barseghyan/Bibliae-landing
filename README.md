# Bibliae — site vitrine

Astro (HTML statique) + CSS natif + un petit script d'animation en vanilla TS.

## Commandes

```bash
npm install
npm run dev               # http://localhost:4321
npm run build             # → dist/
npm run preview
npm run check
```

## Pré-lancement / sortie

Le site est en mode pré-lancement (« Sur iPhone le 22 octobre », boutons stores désactivés).
Chaque plateforme a son interrupteur dans `src/config.ts` : le jour de la sortie iOS, passer `IOS.live` à `true` et renseigner `APP_STORE_ID` ; idem plus tard pour `ANDROID` (et `PLAY_STORE_URL`), puis rebuilder. `PRELAUNCH` en découle (vrai tant qu'aucune version n'est sortie) ; chaque bouton de store s'active seul.

Pour un texte qui dépend du mode, utiliser `ModeText` :

```astro
<ModeText>
  <Fragment slot="live">Télécharger</Fragment>
  <Fragment slot="soon">Fin 2026</Fragment>
</ModeText>
```

## Où modifier quoi

- `src/config.ts` : sorties `IOS` / `ANDROID` (statut et date affichée), liens et identifiants des stores, URL du site, e-mail de contact.
- `astro.config.mjs` et `public/robots.txt` : domaine (`https://bibliae.app`).
- `src/components/` : une section par fichier ; `src/styles/global.css` : tokens, polices et boucles d'animation.
- `src/scripts/motion.ts` : apparitions, parallaxe, barre de progression, nav, inclinaison, téléphone fixe.
- `/liturgie` (`src/pages/liturgie.astro`, `src/components/liturgie/`, `src/scripts/liturgie/`) : liturgie du jour, messe et liturgie des heures (forme ordinaire). Les textes sont chargés dans le navigateur depuis l'API AELF (`api.aelf.org`, zone France) ; `?date=AAAA-MM-JJ` ouvre un autre jour.
- `scripts/gen-icons.mjs` : regénère `public/favicon.ico` et `public/og-image.jpg` à partir de `assets/icone/icon-1024.png`.

## Formulaire de contact

`/contact` et `/en/contact` envoient vers `/api/contact` (`src/pages/api/contact.ts`), la seule route rendue côté serveur (fonction Vercel via `@astrojs/vercel`). Le message part vers `CONTACT_EMAIL` (`src/config.ts`) par l'API transactionnelle de Brevo, avec l'adresse du visiteur en « répondre à ».

- Variables (voir `.env.example`) : `BREVO_API_KEY` (obligatoire, clé API « xkeysib-… »), `CONTACT_FROM` (facultatif). En local dans `.env`, en production dans Vercel › Settings › Environment Variables.
- Le domaine de `CONTACT_FROM` (bibliae.app) doit être vérifié chez Brevo (enregistrements DNS : SPF, DKIM), comme pour les e-mails de l'app.
- Anti-spam : champ caché « pot de miel » et refus des requêtes d'un autre domaine.

## Inscription des testeurs Android

La section « Devenir testeur » de l'accueil (`src/components/Testers.astro`, lien dans le menu) envoie vers `/api/testeurs`. Après le pot de miel et Turnstile, la route enregistre l'inscription dans l'API de l'app (`TESTERS_API_URL`, table `testers` du Postgres du VPS), avec la clé partagée `TESTERS_API_KEY` (= `SITE_API_KEY` du serveur), et l'API envoie l'alerte « nouveau testeur » par son SMTP (Brevo). `GET /api/testeurs` donne le compteur de places affiché sur la page. L'ajout dans la Play Console et l'envoi du lien du test se font à la main. La section et le lien disparaissent quand `ANDROID.live` passe à `true`.

## Suppression du compte du quiz

`/supprimer-mon-compte` et `/en/delete-account` (`src/components/DeleteAccountPage.astro`) : le lien à donner à Google Play (Play Console › Contenu de l'application › Sécurité des données › Suppression des données). La page se connecte à l'API de l'app depuis le navigateur (`PUBLIC_QUIZ_API_URL`, `/auth/login`), puis appelle `DELETE /me`. Le site ne voit passer ni l'adresse ni le mot de passe. Côté serveur, `CORS_ORIGINS` doit inclure `https://bibliae.app`.

## Reste à fournir avant la mise en ligne

- Capture de l'écran de lecture / annotation (hero et étape I sont encore des maquettes HTML).
- Captures haute résolution (≥ 1170 px de large) dans `src/assets/screens/`.
- Badges officiels App Store et Google Play (remplacer les dessins de `StoreButtons.astro`).
- Identifiants stores.
- Pages légales (`/confidentialite`, `/en/privacy`, `/mentions-legales`, `/en/legal-notice`) : textes dans `src/content/privacy/` et `src/content/legal/`, mise en page dans `src/components/LegalLayout.astro`. Vérifier l'adresse privacy@bibliae.app, la rétention des logs Vercel (30 jours), la certification DPF et l'adresse postale de Vercel ; faire relire par un juriste.
- Après la mise en ligne : valider le domaine dans Google Search Console et y envoyer `https://bibliae.app/sitemap-index.xml`.
