// Chapelet médité (page /chapelet/mediter) : scènes, citations, lexique et fruits.
// Les textes des prières, les jours et les couleurs des dizaines viennent de ./data.
import type { PrayerKey } from './data';

/** [titre, référence du mystère, fruit, scène, [citation, réf], contempler, prière, question] */
export type MedMystery = [string, string, string, string, [string, string], string, string, string];
export interface MedSet {
  name: string;
  adj: string;
  days: string;
  m: MedMystery[];
}
/** [prière, où sur le chapelet, nombre, facultative] */
export type BeadRow = [PrayerKey, string, number, boolean?];

export const ORD_LONG = ['Premier', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième'];
/** Les quatre temps de chaque mystère : [clé du lexique, libellé, signe] */
export const PHASES: [string, string, string][] = [['scene', 'Se représenter', '◈'], ['parole', 'Écouter', '❦'], ['contemple', 'Contempler', '✦'], ['dizaine', 'La dizaine', '✙']];

// Citations : Bible Crampon, texte exact.
export const MED_SETS: MedSet[] = [
  { name: "Joyeux", adj: "joyeux", days: "Lundi · samedi", m: [
    ["L'Annonciation", "Lc 1, 26-38", "L'humilité",
      "Une maison simple à Nazareth. Une jeune fille, Marie, est en prière. L'ange Gabriel entre et la salue. Elle est troublée, elle pose une question, puis elle consent.",
      ["Marie dit alors : « Voici la servante du Seigneur, qu'il me soit fait selon votre parole. »", "Lc 1, 38"],
      "Le Fils de Dieu choisit d'attendre le oui d'une jeune fille. En cet instant, il se fait homme dans le sein de Marie. Celui qui a créé le monde devient un enfant caché.",
      "Seigneur Jésus, apprends-moi à dire oui à ce que tu me demandes aujourd'hui, même quand je ne comprends pas tout.",
      "Quel oui m'est demandé cette semaine ?"],
    ["La Visitation", "Lc 1, 39-56", "La charité fraternelle",
      "Marie part en hâte vers le pays des montagnes, en Judée. Elle porte Jésus en elle. Elle entre chez sa cousine Élisabeth, âgée et enceinte de Jean.",
      ["Heureuse celle qui a cru ! car elles seront accomplies les choses qui lui ont été dites de la part du Seigneur !", "Lc 1, 45"],
      "Jésus, encore caché, se fait reconnaître. Jean tressaille de joie avant même de naître. Là où Marie apporte Jésus, la joie entre dans la maison.",
      "Seigneur, fais de moi quelqu'un qui te porte aux autres, par un service concret et discret.",
      "Qui puis-je aider cette semaine, sans attendre qu'on me le demande ?"],
    ["La Nativité", "Lc 2, 1-20", "L'esprit de pauvreté",
      "La nuit à Bethléem. Il n'y a plus de place pour eux. Marie met au monde son fils dans un abri pour les bêtes et le couche dans une mangeoire. Des bergers arrivent des champs.",
      ["Et elle mit au monde son fils premier-né, l'enveloppa de langes et le coucha dans une crèche, parce qu'il n'y avait pas de place pour eux dans l'hôtellerie.", "Lc 2, 7"],
      "Dieu vient sans puissance ni richesse. Il a froid, il dépend de ses parents, il se laisse prendre dans les bras. Les premiers à le voir sont des bergers pauvres.",
      "Jésus, enfant de la crèche, libère mon cœur de ce qui l'encombre, pour te faire de la place.",
      "Qu'est-ce qui prend trop de place dans ma vie ?"],
    ["La Présentation au Temple", "Lc 2, 22-40", "L'obéissance",
      "Quarante jours après la naissance, Marie et Joseph montent au Temple de Jérusalem. Ils offrent deux petites colombes, l'offrande des pauvres. Un vieillard, Siméon, prend l'enfant dans ses bras.",
      ["L'Esprit-Saint lui avait révélé qu'il ne mourrait point avant d'avoir vu le Christ du Seigneur.", "Lc 2, 26"],
      "Jésus est offert à son Père dès ses premiers jours. Siméon reconnaît en lui la lumière des nations. Il annonce aussi à Marie qu'un glaive transpercera son âme.",
      "Seigneur, je te présente ma vie telle qu'elle est. Fais de moi une offrande qui te plaise.",
      "Qu'est-ce que je peux remettre à Dieu aujourd'hui ?"],
    ["Le Recouvrement au Temple", "Lc 2, 41-52", "La recherche de Dieu",
      "Jésus a douze ans. Après la fête de la Pâque, il reste à Jérusalem sans prévenir. Pendant trois jours, Marie et Joseph le cherchent dans l'angoisse. Ils le retrouvent au Temple, assis au milieu des docteurs.",
      ["Alors il descendit avec eux, et vint à Nazareth, et il leur était soumis. Et sa mère conservait toutes ces choses dans son cœur.", "Lc 2, 51"],
      "Jésus explique qu'il doit être aux affaires de son Père. Puis il redescend à Nazareth et obéit à ses parents pendant de longues années. La sainteté se vit aussi dans la vie de tous les jours.",
      "Seigneur, quand je te perds de vue, donne-moi de te chercher sans me décourager.",
      "Où est-ce que je cherche Dieu dans ma journée ?"]] },
  { name: "Lumineux", adj: "lumineux", days: "Jeudi", m: [
    ["Le Baptême de Jésus", "Mt 3, 13-17", "La docilité à l'Esprit",
      "Au bord du Jourdain, une foule vient recevoir le baptême de Jean. Jésus prend place parmi les pécheurs et descend dans l'eau.",
      ["L'Esprit-Saint descendit sur lui sous une forme corporelle, comme une colombe, et du ciel une voix se fit entendre, disant : « Tu es mon Fils bien-aimé ; en toi j'ai mes complaisances. »", "Lc 3, 22"],
      "Jésus n'a pas de péché, mais il se place au milieu de nous. Le Père le désigne comme son Fils, l'Esprit repose sur lui : toute la Trinité se manifeste.",
      "Seigneur, rappelle-moi que je suis enfant de Dieu par mon baptême. Rends-moi docile à ton Esprit.",
      "Est-ce que je connais la date de mon baptême ?"],
    ["Les Noces de Cana", "Jn 2, 1-12", "La confiance en Marie",
      "Une noce de village en Galilée. Le vin vient à manquer et la fête risque de tourner à la honte. Marie s'en aperçoit avant tout le monde.",
      ["Sa mère dit aux serviteurs : « Faites tout ce qu'il vous dira. »", "Jn 2, 5"],
      "Jésus fait son premier signe à la demande de sa mère. Six jarres d'eau deviennent un vin excellent. Il ne laisse pas s'éteindre la joie des hommes.",
      "Marie, confie à ton Fils ce qui manque dans ma vie et dans celle de mes proches.",
      "Qu'est-ce que je voudrais confier à Marie ?"],
    ["L'Annonce du Royaume", "Mc 1, 14-15", "La conversion",
      "Jésus parcourt la Galilée. Il parle dans les synagogues, au bord du lac, sur la montagne. Il guérit les malades, pardonne les péchés et appelle des pêcheurs à le suivre.",
      ["Dès lors Jésus commença à prêcher, en disant : « Repentez-vous, car le royaume des cieux est proche. »", "Mt 4, 17"],
      "Le Royaume est là, en Jésus lui-même. Il accueille les petits et les pécheurs. Il demande un cœur qui se retourne vers Dieu.",
      "Seigneur, donne-moi la grâce de la conversion. Montre-moi ce que je dois changer.",
      "Quand ai-je reçu pour la dernière fois le sacrement de la réconciliation ?"],
    ["La Transfiguration", "Mt 17, 1-9", "Le désir de sainteté",
      "Jésus emmène Pierre, Jacques et Jean à l'écart, sur une haute montagne. Pendant qu'il prie, son visage change. Moïse et Élie s'entretiennent avec lui.",
      ["Et il fut transfiguré devant eux : son visage resplendit comme le soleil, et ses vêtements devinrent blancs comme la lumière.", "Mt 17, 2"],
      "Les apôtres voient un instant la gloire cachée de Jésus, avant la Passion. La voix du Père leur dit de l'écouter. Cette lumière les soutiendra quand viendra la croix.",
      "Seigneur, quand tout est sombre, rappelle-moi la lumière de ton visage.",
      "Quel moment de ma vie m'a fait sentir la présence de Dieu ?"],
    ["L'Institution de l'Eucharistie", "Mt 26, 26-29", "L'adoration",
      "Le jeudi soir, au Cénacle, Jésus célèbre la Pâque avec les Douze. Il sait qu'il va être livré. Il prend le pain, puis la coupe.",
      ["Pendant le repas, Jésus prit le pain ; et, ayant prononcé une bénédiction, il le rompit et le donna à ses disciples, en disant : « Prenez et mangez, ceci est mon corps. »", "Mt 26, 26"],
      "Jésus se donne en nourriture et reste avec nous jusqu'à la fin des temps. Chaque messe rend présent ce don. L'hostie consacrée est son Corps.",
      "Seigneur Jésus, présent dans l'Eucharistie, je t'adore. Augmente ma foi en ta présence.",
      "Quand puis-je passer un moment devant le Saint-Sacrement ?"]] },
  { name: "Douloureux", adj: "douloureux", days: "Mardi · vendredi", m: [
    ["L'Agonie à Gethsémani", "Lc 22, 39-46", "La contrition",
      "Après la Cène, Jésus va au jardin des Oliviers. Il est saisi d'angoisse et prie, le visage contre terre. Les apôtres s'endorment.",
      ["Veillez et priez, afin que vous n'entriez point en tentation ; l'esprit est prompt, mais la chair est faible.", "Mt 26, 41"],
      "Jésus connaît la peur et la tristesse. Il porte le poids de tous nos péchés. Il choisit pourtant la volonté de son Père.",
      "Seigneur, je regrette mes péchés. Donne-moi de veiller avec toi au lieu de m'endormir.",
      "De quoi est-ce que je dois demander pardon ?"],
    ["La Flagellation", "Jn 19, 1", "La pureté",
      "Au prétoire, Pilate ne trouve aucun crime en Jésus. Pour apaiser la foule, il le livre aux soldats pour être flagellé.",
      ["Alors Pilate prit Jésus et le fit flageller.", "Jn 19, 1"],
      "Jésus se tait sous les coups. Son corps est blessé pour guérir le nôtre. Le prophète Isaïe l'avait annoncé : c'est par ses blessures que nous sommes guéris.",
      "Seigneur, purifie mon cœur et mon regard. Apprends-moi à respecter mon corps et celui des autres.",
      "Qu'est-ce qui trouble mon regard ou mes pensées ?"],
    ["Le Couronnement d'épines", "Mt 27, 27-31", "Le courage",
      "Les soldats rassemblent toute la cohorte. Ils posent sur Jésus un manteau de pourpre et une couronne d'épines. Ils se moquent de lui comme d'un faux roi.",
      ["Jésus sortit donc, portant la couronne d'épines et le manteau d'écarlate ; et Pilate leur dit : « Voici l'homme. »", "Jn 19, 5"],
      "Le vrai Roi est humilié et ne se défend pas. Sa royauté n'est pas de ce monde. Il règne par l'amour.",
      "Seigneur, donne-moi le courage de te reconnaître devant les autres, même quand on se moque.",
      "Où ai-je honte de dire ma foi ?"],
    ["Le Portement de la croix", "Jn 19, 17", "La patience",
      "Jésus sort de la ville, chargé de sa croix. Simon de Cyrène est réquisitionné pour l'aider. Des femmes pleurent sur son passage. La tradition rapporte qu'il tombe trois fois.",
      ["Jésus, portant sa croix, arriva hors de la ville au lieu nommé Calvaire, en Hébreu Golgotha.", "Jn 19, 17"],
      "Jésus porte le bois de la croix, et nos fardeaux avec lui. Il accepte d'être aidé. Il nous invite à porter notre croix à sa suite.",
      "Seigneur, donne-moi la patience dans les épreuves de ce jour.",
      "Quelle croix est-ce que je porte en ce moment ?"],
    ["La Crucifixion", "Lc 23, 33-46", "Le don de soi",
      "Au Golgotha, Jésus est cloué sur la croix entre deux malfaiteurs. Au pied de la croix se tiennent Marie, sa mère, d'autres femmes et le disciple qu'il aimait.",
      ["Quand Jésus eut pris le vinaigre, il dit : « Tout est consommé » ; et baissant la tête, il rendit l'esprit.", "Jn 19, 30"],
      "Jésus pardonne à ceux qui le crucifient, promet le paradis au larron et nous donne sa mère. Il meurt par amour, pour nous sauver.",
      "Seigneur Jésus, merci d'avoir donné ta vie pour moi. Apprends-moi à donner la mienne.",
      "À qui puis-je donner de mon temps cette semaine ?"]] },
  { name: "Glorieux", adj: "glorieux", days: "Mercredi · dimanche", m: [
    ["La Résurrection", "Jn 20", "La foi",
      "Le premier jour de la semaine, à l'aube, Marie-Madeleine va au tombeau. La pierre est enlevée, le tombeau est vide. Le soir, Jésus vivant se tient au milieu des disciples.",
      ["Thomas lui répondit : « Mon Seigneur, et mon Dieu ! »", "Jn 20, 28"],
      "Le Christ a vaincu la mort. Son corps glorieux porte encore la marque des clous. Thomas voit ses plaies et croit.",
      "Seigneur ressuscité, augmente ma foi. Fais-moi vivre en témoin de ta victoire.",
      "Qu'est-ce qui me fait douter, et que puis-je en dire à Dieu ?"],
    ["L'Ascension", "Ac 1, 6-11", "L'espérance",
      "Quarante jours après Pâques, Jésus conduit les disciples jusque vers Béthanie. Il lève les mains et les bénit.",
      ["Pendant qu'il les bénissait, il se sépara d'eux et il fut enlevé au ciel.", "Lc 24, 51"],
      "Jésus entre dans la gloire du Père avec son humanité. Il nous précède et nous prépare une place. Il ne nous abandonne pas : il reste présent autrement.",
      "Seigneur, tourne mon cœur vers le ciel, sans me faire oublier la terre où tu m'envoies.",
      "Est-ce que je pense au ciel comme au but de ma vie ?"],
    ["La Pentecôte", "Ac 2, 1-13", "Le zèle apostolique",
      "Cinquante jours après Pâques, les apôtres sont réunis au Cénacle avec Marie. Un bruit de vent violent remplit la maison. Des langues de feu se posent sur chacun.",
      ["Ils furent tous remplis du Saint-Esprit, et ils se mirent à parler d'autres langues, selon que l'Esprit-Saint leur donnait de s'exprimer.", "Ac 2, 4"],
      "L'Esprit Saint fait de ces hommes craintifs des témoins. Le jour même, Pierre annonce le Christ et environ trois mille personnes reçoivent le baptême. L'Église est née.",
      "Esprit Saint, viens en moi. Donne-moi l'audace de parler de Jésus.",
      "À qui pourrais-je parler de ma foi ?"],
    ["L'Assomption", "Lc 1, 46-55", "La grâce d'une bonne mort",
      "Au terme de sa vie sur terre, Marie est élevée au ciel avec son corps et son âme. Le pape Pie XII l'a proclamé comme dogme de foi en 1950.",
      ["Parce qu'il a fait en moi de grandes choses, Celui qui est puissant…", "Lc 1, 49"],
      "Jésus accueille sa mère dans sa gloire. Marie partage déjà sa victoire sur la mort. Elle nous montre ce qui nous attend : la résurrection de la chair et la vie éternelle.",
      "Marie, prie pour nous, maintenant et à l'heure de notre mort.",
      "Est-ce que je prépare mon âme à la rencontre avec Dieu ?"],
    ["Le Couronnement de Marie", "Ap 12, 1", "La persévérance",
      "Dans la vision de l'Apocalypse, un grand signe apparaît dans le ciel. Toute l'Église y reconnaît la Vierge Marie, entourée des anges et des saints.",
      ["Puis il parut dans le ciel un grand signe : une femme revêtue du soleil, la lune sous ses pieds, et une couronne de douze étoiles sur sa tête.", "Ap 12, 1"],
      "Jésus, Roi de l'univers, couronne sa mère. Elle est reine parce qu'elle a servi. Elle intercède pour nous auprès de son Fils.",
      "Marie, Reine du ciel, garde-moi fidèle jusqu'au bout du chemin.",
      "Dans quoi ai-je besoin de persévérer ?"]] }
];

// Lexique : clé → [catégorie, titre, paragraphes, référence]
export const G: Record<string, [string, string, string[], string]> = {
  "L'humilité": ["Fruit du mystère", "L'humilité", ["Se voir tel que l'on est devant Dieu : tout ce que l'on a de bon vient de lui. Ce n'est pas se mépriser, c'est accepter la vérité sur soi.", "Marie se dit « la servante du Seigneur ». L'humilité est le fondement de la prière."], "CEC § 2559"],
  "La charité fraternelle": ["Fruit du mystère", "La charité fraternelle", ["Aimer son prochain par des actes concrets, pour l'amour de Dieu. Marie part en hâte aider sa cousine Élisabeth, âgée et enceinte.", "La charité est la plus grande des vertus : elle donne leur sens à toutes les autres."], "CEC § 1822-1829"],
  "L'esprit de pauvreté": ["Fruit du mystère", "L'esprit de pauvreté", ["Ne pas s'attacher aux biens matériels, savoir partager et mettre sa confiance en Dieu plutôt que dans l'argent.", "Jésus naît pauvre dans une crèche. Il dira : « Heureux les pauvres en esprit »."], "Mt 5, 3 · CEC § 2544-2547"],
  "L'obéissance": ["Fruit du mystère", "L'obéissance", ["Le mot vient du latin ob-audire : « écouter ». Obéir, c'est écouter Dieu et accepter sa volonté, aussi à travers ceux qui ont une juste autorité.", "Marie et Joseph accomplissent la loi du Seigneur en présentant Jésus au Temple."], "CEC § 144"],
  "La recherche de Dieu": ["Fruit du mystère", "La recherche de Dieu", ["Désirer Dieu et le chercher dans la prière, la Parole et les sacrements, même quand il semble loin.", "Marie et Joseph cherchent Jésus pendant trois jours avant de le retrouver au Temple."], "CEC § 27-30"],
  "La docilité à l'Esprit": ["Fruit du mystère", "La docilité à l'Esprit Saint", ["Être docile, c'est se laisser conduire. L'Esprit Saint, reçu au baptême et à la confirmation, inspire le bien à faire : il s'agit de l'écouter et de lui répondre.", "Au baptême de Jésus, l'Esprit descend sur lui comme une colombe."], "CEC § 1830-1831"],
  "La confiance en Marie": ["Fruit du mystère", "La confiance en Marie", ["Confier à la Vierge Marie ses besoins et ceux des autres, sûr qu'elle les présente à son Fils.", "À Cana, c'est elle qui remarque que le vin manque, et Jésus fait son premier miracle."], "CEC § 2677-2679"],
  "La conversion": ["Fruit du mystère", "La conversion", ["Se convertir, c'est se retourner vers Dieu : regretter le mal commis, changer de vie et revenir à lui. Le mot grec du Nouveau Testament, metanoia, signifie « changement de pensée ».", "La conversion n'est pas faite une fois pour toutes : elle dure toute la vie. Le sacrement de la réconciliation en est le lieu privilégié."], "CEC § 1427-1433"],
  "Le désir de sainteté": ["Fruit du mystère", "Le désir de sainteté", ["La sainteté, c'est ressembler au Christ et vivre unis à Dieu. Elle n'est pas réservée à quelques-uns : tous les baptisés y sont appelés.", "Sur la montagne de la Transfiguration, les apôtres voient la gloire de Jésus et le désir de rester avec lui."], "CEC § 2013"],
  "L'adoration": ["Fruit du mystère", "L'adoration", ["Adorer, c'est reconnaître Dieu comme Dieu, Créateur et Sauveur, et se tenir devant lui avec respect et amour.", "On adore Jésus présent dans l'Eucharistie, à la messe et devant le tabernacle."], "CEC § 2096-2097"],
  "La contrition": ["Fruit du mystère", "La contrition", ["La contrition est la douleur de l'âme et le rejet du péché commis, avec la résolution de ne plus pécher. C'est le premier pas du pénitent dans la confession.", "Elle est dite parfaite quand elle naît de l'amour de Dieu. Elle est dite imparfaite, ou attrition, quand elle naît surtout de la crainte des conséquences du péché. Les deux mènent au pardon par le sacrement.", "Au jardin des Oliviers, Jésus porte le poids de tous les péchés du monde. Le méditer aide à regretter les nôtres."], "CEC § 1451-1454"],
  "La pureté": ["Fruit du mystère", "La pureté", ["La pureté du cœur, c'est avoir un regard, des pensées et des désirs droits, notamment dans le domaine de la chasteté.", "Jésus dit : « Heureux les cœurs purs, car ils verront Dieu ». Son corps flagellé nous rappelle la dignité du corps humain."], "Mt 5, 8 · CEC § 2518-2519"],
  "Le courage": ["Fruit du mystère", "Le courage", ["L'Église l'appelle la force : une des quatre vertus cardinales. Elle aide à tenir bon dans les difficultés et à faire le bien, même quand on se moque de nous.", "Couronné d'épines et moqué, Jésus ne renonce pas."], "CEC § 1808"],
  "La patience": ["Fruit du mystère", "La patience", ["Supporter les épreuves et les autres sans révolte ni amertume, en restant uni à Dieu.", "Saint Paul la compte parmi les fruits de l'Esprit Saint. Jésus porte sa croix jusqu'au bout."], "Ga 5, 22 · CEC § 1832"],
  "Le don de soi": ["Fruit du mystère", "Le don de soi", ["Donner sa vie, son temps et ses forces par amour, à l'image du Christ sur la croix.", "Jésus avait dit qu'il n'y a pas de plus grand amour que de donner sa vie pour ceux qu'on aime."], "Jn 15, 13"],
  "La foi": ["Fruit du mystère", "La foi", ["Croire en Dieu et à tout ce qu'il a révélé, en lui faisant confiance. C'est une vertu théologale, reçue au baptême.", "Thomas voit les plaies du Ressuscité et s'écrie : « Mon Seigneur et mon Dieu ! »"], "CEC § 1814-1816"],
  "L'espérance": ["Fruit du mystère", "L'espérance", ["Désirer le ciel et la vie éternelle comme notre bonheur, en comptant sur l'aide de Dieu et non sur nos seules forces. C'est une vertu théologale.", "Jésus monte au ciel pour nous y préparer une place."], "CEC § 1817-1821"],
  "Le zèle apostolique": ["Fruit du mystère", "Le zèle apostolique", ["Le zèle est une ardeur. Apostolique veut dire : à la manière des apôtres. C'est le désir de faire connaître le Christ autour de soi, par la parole et par l'exemple.", "À la Pentecôte, l'Esprit Saint fait des apôtres craintifs des témoins."], "CEC § 863-864"],
  "La grâce d'une bonne mort": ["Fruit du mystère", "La grâce d'une bonne mort", ["Mourir en paix avec Dieu, préparé par les sacrements : la confession, l'onction des malades et la dernière communion, appelée viatique.", "On la demande dans chaque Je vous salue Marie : « priez pour nous, maintenant et à l'heure de notre mort »."], "CEC § 1014 · 1020"],
  "La persévérance": ["Fruit du mystère", "La persévérance", ["Rester fidèle à Dieu jusqu'à la fin de sa vie, malgré les épreuves et les chutes. C'est une grâce qu'on demande.", "Jésus promet que celui qui tiendra bon jusqu'au bout sera sauvé."], "Mt 10, 22 · CEC § 162"],
  signe: ["Prière", "Le signe de la croix", ["En traçant la croix sur soi, on dit sa foi en la Trinité et en la croix du Christ qui nous sauve. On commence et on termine la prière par ce geste."], "CEC § 2157"],
  credo: ["Prière", "Je crois en Dieu", ["Le Symbole des Apôtres, appelé aussi Credo. Il résume la foi de l'Église telle que les apôtres l'ont transmise. On le dit en tenant la croix du chapelet."], "CEC § 194-197"],
  pater: ["Prière", "Notre Père", ["La prière que Jésus lui-même a enseignée à ses disciples. On la dit sur chaque gros grain."], "Mt 6, 9-13 · CEC § 2759-2865"],
  ave: ["Prière", "Je vous salue Marie", ["La première partie reprend les paroles de l'ange Gabriel et d'Élisabeth dans l'Évangile. La seconde, « Sainte Marie, Mère de Dieu… », est une demande d'intercession.", "On la dit sur chaque petit grain : dix fois par dizaine."], "Lc 1, 28 · 1, 42 · CEC § 2676-2677"],
  gloria: ["Prière", "Gloire au Père", ["Une louange à la Trinité, appelée doxologie. Elle clôt chaque dizaine."], "CEC § 2639-2643"],
  fatima: ["Prière", "Ô mon Jésus", ["Cette prière vient des apparitions de Fatima, au Portugal. Le 13 juillet 1917, la Vierge Marie a demandé aux enfants de la dire après chaque dizaine. Elle est facultative."], "Apparitions de Fatima, 1917"],
  salve: ["Prière", "Salut, ô Reine", ["Le Salve Regina, une prière à Marie qui date du Moyen Âge. On la dit à la fin du chapelet."], "Antienne mariale"],
  "Le chapelet": ["Le chapelet", "Le chapelet", ["Un cordon de grains pour compter les prières : une croix, un pendentif de quelques grains, une médaille, puis cinq dizaines.", "Un chapelet, c'est cinq dizaines. Le rosaire complet, c'est vingt dizaines : les mystères joyeux, lumineux, douloureux et glorieux."], "CEC § 2678 · 971"],
  "Un mystère": ["Le chapelet", "Un mystère", ["Un événement de la vie de Jésus ou de Marie, que l'on médite pendant une dizaine. On l'appelle mystère parce qu'il révèle quelque chose de Dieu qu'on n'a jamais fini de comprendre.", "Saint Jean-Paul II a ajouté les mystères lumineux en 2002."], "Rosarium Virginis Mariae, 2002"],
  "Une dizaine": ["Le chapelet", "Une dizaine", ["Un Notre Père, dix Je vous salue Marie et un Gloire au Père, en méditant un mystère. Le chapelet en compte cinq."], ""],
  "Le fruit du mystère": ["Le chapelet", "Le fruit du mystère", ["Une grâce que l'on demande à Dieu pendant la dizaine, en lien avec le mystère médité. Par exemple, la contrition à Gethsémani ou l'humilité à l'Annonciation."], ""],
  scene: ["Les quatre temps", "Se représenter la scène", ["Imaginer les lieux, les personnes, les gestes, comme si l'on y était. Saint Ignace de Loyola appelle cela la « composition de lieu ». Cela aide à garder l'esprit dans la prière."], "Exercices spirituels de saint Ignace"],
  parole: ["Les quatre temps", "Écouter la Parole", ["Lire lentement un verset de l'Évangile et le laisser résonner. C'est la Parole de Dieu qui nourrit la méditation."], "CEC § 2708"],
  contemple: ["Les quatre temps", "Contempler", ["Regarder Jésus avec amour, sans chercher à tout comprendre. Le silence fait partie de la prière."], "CEC § 2715-2717"],
  dizaine: ["Les quatre temps", "Prier la dizaine", ["Réciter la dizaine sur son chapelet en gardant le mystère sous les yeux. Les Je vous salue Marie forment un fond paisible pendant que le cœur reste avec Jésus."], "Rosarium Virginis Mariae, 2002"]
};
// Une phrase pour demander chaque fruit, à redire pendant la dizaine.
export const ASK: Record<string, string> = {
  "L'humilité": "Marie, servante du Seigneur, obtiens-moi un cœur humble qui reconnaît que tout vient de Dieu.",
  "La charité fraternelle": "Seigneur, donne-moi d'aimer mon prochain en actes, comme Marie auprès d'Élisabeth.",
  "L'esprit de pauvreté": "Jésus né dans la crèche, détache mon cœur des biens de ce monde.",
  "L'obéissance": "Seigneur, apprends-moi à écouter ta volonté et à la suivre de bon cœur.",
  "La recherche de Dieu": "Seigneur, quand je te perds, donne-moi de te chercher jusqu'à te trouver.",
  "La docilité à l'Esprit": "Esprit Saint, rends-moi attentif à ce que tu m'inspires, et prompt à y répondre.",
  "La confiance en Marie": "Marie, je te confie ce qui me manque : présente-le à ton Fils.",
  "La conversion": "Seigneur, tourne mon cœur vers toi et montre-moi ce que je dois changer.",
  "Le désir de sainteté": "Jésus transfiguré, donne-moi le désir de te ressembler chaque jour davantage.",
  "L'adoration": "Jésus présent dans l'Eucharistie, apprends-moi à t'adorer en esprit et en vérité.",
  "La contrition": "Jésus agonisant, donne-moi le regret sincère de mes péchés, parce qu'ils t'ont blessé, et la force de ne plus recommencer.",
  "La pureté": "Jésus flagellé pour moi, purifie mon regard, mes pensées et mes désirs.",
  "Le courage": "Jésus couronné d'épines, donne-moi la force de rester fidèle quand c'est difficile.",
  "La patience": "Jésus qui portes ta croix, aide-moi à porter la mienne sans me révolter.",
  "Le don de soi": "Jésus crucifié, apprends-moi à donner ma vie par amour, comme toi.",
  "La foi": "Seigneur ressuscité, augmente ma foi et fais grandir ma confiance en toi.",
  "L'espérance": "Jésus monté au ciel, garde mon cœur tourné vers la vie éternelle.",
  "Le zèle apostolique": "Esprit Saint, donne-moi l'audace de faire connaître Jésus autour de moi.",
  "La grâce d'une bonne mort": "Marie, prie pour moi à l'heure de ma mort, et prépare mon âme à rencontrer Dieu.",
  "La persévérance": "Marie, Reine du ciel, garde-moi fidèle jusqu'au bout du chemin."
};

export const LEX: [string, string[]][] = [["Le chapelet", ["Le chapelet", "Un mystère", "Une dizaine", "Le fruit du mystère"]], ["Les quatre temps", ["scene", "parole", "contemple", "dizaine"]], ["Les prières", ["signe", "credo", "pater", "ave", "gloria", "fatima", "salve"]], ["Les fruits des mystères", ["L'humilité", "La charité fraternelle", "L'esprit de pauvreté", "L'obéissance", "La recherche de Dieu", "La docilité à l'Esprit", "La confiance en Marie", "La conversion", "Le désir de sainteté", "L'adoration", "La contrition", "La pureté", "Le courage", "La patience", "Le don de soi", "La foi", "L'espérance", "Le zèle apostolique", "La grâce d'une bonne mort", "La persévérance"]]];
// [prière, où sur le chapelet, nombre, facultative]
export const OPEN: BeadRow[] = [["signe", "En tenant la croix", 1], ["credo", "Sur la croix", 1], ["pater", "Premier gros grain", 1], ["ave", "Trois petits grains : pour la foi, l'espérance et la charité", 3], ["gloria", "Avant la médaille", 1]];
export const DECADE: BeadRow[] = [["pater", "Le gros grain", 1], ["ave", "Les dix petits grains", 10], ["gloria", "Après le dixième grain", 1], ["fatima", "Facultatif", 1, true]];
export const CLOSE: BeadRow[] = [["salve", "Après la cinquième dizaine", 1], ["signe", "Pour terminer", 1]];
export const SIL: [number, string][] = [[60, "1 min"], [180, "3 min"], [300, "5 min"]];
