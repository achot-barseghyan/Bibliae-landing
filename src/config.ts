/**
 * Sorties par plateforme. Le jour d'une sortie : passer `live` à true, renseigner l'identifiant du store, puis rebuilder.
 * `label` est la date affichée tant que la version n'est pas sortie.
 */
export const IOS = { live: true, label: '22 octobre' };
export const ANDROID = { live: false, label: 'prochainement' };
/** true tant qu'aucune version n'est disponible (« Sur iPhone le 22 octobre »). */
export const PRELAUNCH = !IOS.live && !ANDROID.live;
/**
 * Test fermé Google Play (section « Devenir testeur » de l'accueil, lien du menu). Les inscriptions et le compteur
 * de places viennent de l'API de l'app (table testers) ; `seats` ne sert qu'à l'affichage avant sa réponse.
 * La section disparaît quand `open` passe à false.
 */
export const TESTERS = { open: !ANDROID.live, seats: 20 };
export const APP_STORE_ID = '6822832756';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=XXX';
export const SITE_URL = 'https://bibliae.app';
export const CONTACT_EMAIL = 'contact@bibliae.app';
/** Page web de la liturgie du jour (lectures de la messe, liturgie des heures). Ancres : #lecture, #heures, #jour. */
export const LITURGY_URL = '/liturgie';
/** Page web du chapelet guidé. */
export const ROSARY_URL = '/chapelet';
/**
 * Lien qui ouvre l'app (schéma bibliae://), utilisé par la page /concours/gagnant.
 * Passer à true une fois en ligne la version de l'app qui le gère, sinon le bouton mène à une erreur du navigateur.
 */
export const APP_LINKS_LIVE = true;
export const APP_WIN_LINK = 'bibliae://quiz/gagnant';
/** Écran « Nouveau mot de passe » de l'app (page /reinitialiser, lien de l'e-mail) ; le jeton est ajouté en ?jeton=. */
export const APP_RESET_LINK = 'bibliae://quiz/reinitialiser';
/**
 * App Links Android : empreintes SHA-256 du certificat qui signe l'app (Play Console › Configuration ›
 * Intégrité de l'application › Certificat de la clé de signature d'application). Vide : /.well-known/assetlinks.json répond 404.
 */
export const ANDROID_CERT_SHA256: string[] = [];
