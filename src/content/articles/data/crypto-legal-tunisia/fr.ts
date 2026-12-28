import type { ArticleTranslation } from "../../types";

export const fr: ArticleTranslation = {
  slug: "crypto-tunisie-legal",
  title: "Crypto en Tunisie : est-ce légal ?",
  subtitle: "Ce que dit la loi pour les résidents et pour les Tunisiens d'Europe",
  seoTitle: "Crypto en Tunisie : est-ce légal ? Ce que dit la loi",
  metaDescription:
    "Aucune loi tunisienne ne cite ni n'autorise la crypto, mais la loi des changes s'applique aux résidents. Les articles, les sanctions et les règles en Europe.",
  imageAlt: "Carte de partage des guides de Wassim Gatri",
  keywords: ["crypto Tunisie légal", "bitcoin Tunisie loi", "crypto Tunisie sanctions", "loi 76-18 crypto", "code des changes crypto", "crypto pour les Tunisiens en Italie"],
  summary:
    "Aucune loi tunisienne ni circulaire de la Banque centrale qui cite ou autorise la crypto n'a pu être trouvée, et la loi des changes de 1976 s'applique toujours à ceux qui vivent en Tunisie. Les Tunisiens qui vivent dans l'UE relèvent des règles européennes : depuis le 1er juillet 2026, seuls les prestataires agréés peuvent y servir des clients.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Avis important",
      text: "Ce guide est fourni à titre d'information. Ce n'est pas un conseil juridique, fiscal ou d'investissement, et il ne vous encourage pas à acheter de la crypto. Les prix peuvent tomber à zéro et vous pouvez perdre tout votre argent. Avant d'agir, lisez les textes officiels cités ici et demandez l'avis d'un avocat ou de la Banque centrale de Tunisie.",
    },
    { type: "p", text: "**Je vis en Tunisie. Est-ce que j'enfreins la loi si j'achète du bitcoin ?**" },
    {
      type: "p",
      text: "Certains disent que la crypto est interdite en Tunisie. D'autres disent qu'elle est permise, puisqu'aucune loi ne l'interdit. Les deux réponses sont trop simples. Aucun texte n'interdit la crypto par son nom, mais la loi des changes fixe ce qu'un résident peut faire de son argent à l'étranger, et elle prévoit des peines de prison.",
    },
    { type: "p", text: "J'ai lu la loi elle-même, article par article. Voici ce qu'elle dit, ce qu'elle laisse ouvert, et ce qui change si vous vivez en Italie ou ailleurs dans l'UE." },

    { type: "h2", id: "what-the-law-says", text: "1. Que dit la loi tunisienne sur la crypto ?" },
    {
      type: "p",
      text: "Rien sous ce nom. La Banque centrale de Tunisie (BCT) publie toutes les règles de change dans [un recueil officiel](https://www.bct.gov.tn/bct/siteprod/documents/2024_Reglementation_des_Changes.pdf). J'ai cherché dans l'édition 2024 : on n'y trouve ni le mot crypto, ni bitcoin, ni monnaie virtuelle.",
    },
    {
      type: "p",
      text: "Ce silence n'est pas une permission. Le système des changes part de l'idée inverse : les opérations avec l'étranger demandent une autorisation, générale ou particulière, et passent par des intermédiaires agréés. Aucun texte qui donne cette autorisation pour l'achat de crypto n'a pu être trouvé.",
    },
    {
      type: "p",
      text: "Dans un [communiqué](https://www.bct.gov.tn/bct/siteprod/actualites.jsp?id=638), la BCT a indiqué qu'elle étudiait la monnaie digitale de banque centrale, et non la crypto-monnaie. Ce sont deux choses différentes. La première est une monnaie officielle. Le bitcoin, lui, n'est émis par aucun État.",
    },
    {
      type: "figure",
      src: "/blog/central-bank-tunisia.webp",
      width: 1600,
      height: 890,
      alt: "Le siège de la Banque centrale de Tunisie à Tunis, un grand bâtiment moderne derrière des palmiers",
      caption: "La Banque centrale de Tunisie (BCT) à Tunis. C'est elle qui applique les règles de change.",
      credit: {
        text: "Photo : DrFO.Jr.Tn, CC BY-SA 3.0, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:BCT_-_Tunis.jpg",
      },
    },

    { type: "h2", id: "exchange-law", text: "2. Quels articles s'appliquent à ceux qui vivent en Tunisie ?" },
    { type: "p", text: "Le texte principal est la [loi 76-18 du 21 janvier 1976](https://www.finances.gov.tn/sites/default/files/17.pdf). Quatre de ses règles comptent ici :" },
    {
      type: "ul",
      items: [
        "**Article 3** : les opérations de change autorisées passent obligatoirement par la BCT ou par un intermédiaire agréé, comme une banque.",
        "**Article 16** : les Tunisiens qui résident habituellement en Tunisie doivent déclarer à la BCT leurs avoirs à l'étranger dans les six mois qui suivent leur acquisition. Un décret fixe le seuil.",
        "**Article 17** : le propriétaire d'avoirs soumis à déclaration ne peut pas en disposer sans autorisation.",
        "**Article 20** : les résidents doivent rapatrier en Tunisie les revenus et produits qu'ils reçoivent de l'étranger.",
      ],
    },
    {
      type: "p",
      text: "La loi date de 1976. Elle ne dit donc pas si un solde sur une plateforme étrangère est un avoir à l'étranger. C'est une lecture raisonnable, et aucun texte officiel ne l'écarte. Le vrai risque est là : un juge ou l'administration peut vous appliquer ces articles, et aucun écrit ne vous protège.",
    },
    { type: "p", text: "La même question se pose pour les cartes crypto. Mon guide sur [RedotPay en Tunisie](article:redotpay-tunisia#legal-status) l'explique dans ce cas précis." },

    { type: "h2", id: "penalties", text: "3. Quelles sont les sanctions ?" },
    {
      type: "p",
      text: "L'article 35 punit les infractions aux règles de change, et les tentatives, d'**un mois à cinq ans de prison** et d'une amende de **150 à 300 000 dinars**. L'amende ne peut pas être inférieure à cinq fois le montant en cause. En cas de récidive, la prison peut aller jusqu'à dix ans. L'article 36 ajoute la confiscation.",
    },
    {
      type: "p",
      text: "Ce sont les sanctions prévues pour toute infraction à la loi des changes. Aucun article ne fixe de peine pour la simple possession de crypto.",
    },

    { type: "h2", id: "resident-or-abroad", text: "4. Êtes-vous résident si vous vivez en Italie ?" },
    {
      type: "p",
      text: "L'article 5 regarde où vous vivez habituellement. Une personne qui vit habituellement en Tunisie est résidente. Une personne qui vit habituellement à l'étranger est non-résidente. Le passeport seul ne suffit pas à trancher.",
    },
    {
      type: "table",
      caption: "Les règles à regarder d'abord, selon votre lieu de vie habituel",
      head: ["Votre situation", "Règles à regarder d'abord", "Qui peut vous répondre"],
      rows: [
        ["Vous vivez en Tunisie", "Loi des changes 76-18", "La BCT, votre banque ou un avocat"],
        ["Vous vivez et travaillez en Italie ou dans un autre pays de l'UE", "Règles européennes sur les crypto-actifs et règles fiscales du pays", "L'autorité financière du pays (la Consob en Italie) et un conseiller fiscal"],
        ["Vous étudiez à l'étranger ou vous venez de déménager", "Votre statut peut être flou, vérifiez les deux", "La BCT ou votre banque tunisienne, par écrit"],
      ],
    },
    {
      type: "p",
      text: "Ne devinez pas votre statut à partir d'un forum. Si vous avez encore des comptes, des revenus ou un logement en Tunisie, posez la question avant d'agir.",
    },

    { type: "h2", id: "rules-in-europe", text: "5. Quelles règles pour les Tunisiens qui vivent dans l'UE ?" },
    {
      type: "p",
      text: "Dans l'UE, la crypto est encadrée par un règlement appelé **MiCA**. La période de transition a pris fin le **1er juillet 2026**. Depuis cette date, seuls les prestataires agréés peuvent proposer des services crypto aux clients de l'UE, comme l'expliquent [l'ESMA, l'autorité européenne des marchés, et la Consob](https://www.consob.it/web/consob-and-its-activities/w/crypto-assets-mica-transitional-period-to-expire-on-1-july-esma-clarifies-obligations-for-operators-and-warns-investors-).",
    },
    { type: "p", text: "Avant de confier vos documents ou votre argent à une plateforme, vérifiez-la ainsi :" },
    {
      type: "steps",
      items: [
        { title: "Trouvez le nom exact de la société", text: "Lisez les conditions d'utilisation. La marque et la société qui signe votre contrat portent souvent des noms différents." },
        { title: "Cherchez-la dans le registre de l'ESMA", text: "Ouvrez la [page MiCA de l'ESMA](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) et cherchez cette société dans la liste des prestataires agréés." },
        { title: "Comparez l'adresse du site", text: "Les escrocs copient le nom de vraies sociétés. L'adresse que vous utilisez doit appartenir à la société agréée." },
        { title: "Arrêtez-vous si quelque chose ne colle pas", text: "Un groupe peut avoir une société agréée et d'autres qui ne le sont pas. Si la vôtre n'est pas dans la liste, n'envoyez pas d'argent." },
      ],
    },
    {
      type: "p",
      text: "Un agrément ne rend pas la crypto sûre. Il signifie que la société est surveillée, pas que le prix va tenir. L'impôt est une autre question : demandez à un CAF ou à un comptable ce que vous devez déclarer en Italie.",
    },

    { type: "h2", id: "reform", text: "6. La loi tunisienne va-t-elle changer ?" },
    {
      type: "p",
      text: "Un nouveau code des changes est en discussion. Des députés ont déposé la proposition de loi 115/2025 en octobre 2025. En avril 2026, [African Manager](https://africanmanager.com/nouveau-code-des-changes-ce-que-propose-le-bardo-a-la-kasbah/) a écrit que la commission des finances avait terminé son examen, et que le texte parle d'actifs cryptographiés à déclarer au-dessus d'un seuil.",
    },
    {
      type: "p",
      text: "C'est un article de presse sur une proposition, pas une loi. Je n'ai trouvé aucune trace de son adoption au 28 décembre 2026. Tant qu'une nouvelle loi n'est pas publiée au Journal officiel (JORT), la loi 76-18 s'applique.",
    },

    { type: "h2", id: "warning-signs", text: "7. Quelles promesses doivent vous faire fuir ?" },
    {
      type: "ul",
      items: [
        "**Un gain garanti.** Personne ne peut garantir le prix d'un crypto-actif.",
        "**« C'est légal en Tunisie, pas de souci. »** Demandez le texte de la loi et son numéro. Je n'en ai pas trouvé.",
        "**Un inconnu qui propose de gérer votre compte.** Ne donnez jamais votre mot de passe, vos codes ou votre phrase de récupération.",
        "**Une astuce pour contourner les règles.** Celui qui vous vend un moyen d'éviter le contrôle des changes vous laisse seul face à la sanction.",
      ],
    },
    {
      type: "p",
      text: "Si vous voulez seulement payer une formation ou un abonnement à l'étranger, regardez d'abord les solutions légales : la [carte technologique](article:technology-card-tunisia) et les autres [cartes internationales pour les Tunisiens](article:international-card-tunisia).",
    },

    {
      type: "faq",
      id: "faq",
      title: "Questions fréquentes",
      items: [
        { q: "Le bitcoin est-il interdit en Tunisie ?", a: "Aucun texte qui interdit le bitcoin par son nom n'a pu être trouvé. Aucun texte ne l'autorise non plus, et la loi des changes peut s'appliquer à un résident qui en achète sur une plateforme étrangère." },
        { q: "Peut-on aller en prison pour un achat de crypto en Tunisie ?", a: "L'article 35 de la loi 76-18 prévoit un mois à cinq ans de prison pour les infractions aux règles de change. C'est à un juge de dire si un achat précis est une infraction. Demandez donc l'avis d'un avocat avant d'agir." },
        { q: "Ma banque tunisienne peut-elle acheter de la crypto pour moi ?", a: "Aucune règle qui autorise les banques tunisiennes à le faire n'a pu être trouvée. Demandez une réponse écrite à votre banque." },
        { q: "Je suis tunisien et je vis en Italie. Puis-je y acheter de la crypto ?", a: "Les règles européennes permettent aux prestataires agréés de servir des clients en Italie. Vérifiez la société dans le registre de l'ESMA et demandez à un conseiller fiscal ce que vous devez déclarer." },
        { q: "Le dinar digital est-il une crypto-monnaie ?", a: "Non. Une monnaie digitale émise par une banque centrale est une monnaie officielle. La BCT a dit étudier ce sujet, et non la crypto-monnaie." },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Sources officielles",
      items: [
        { label: "Loi 76-18 du 21 janvier 1976, code des changes (ministère des Finances)", url: "https://www.finances.gov.tn/sites/default/files/17.pdf" },
        { label: "Réglementation des changes, recueil de textes 2024 (Banque centrale de Tunisie)", url: "https://www.bct.gov.tn/bct/siteprod/documents/2024_Reglementation_des_Changes.pdf" },
        { label: "Communiqué sur la monnaie digitale (Banque centrale de Tunisie)", url: "https://www.bct.gov.tn/bct/siteprod/actualites.jsp?id=638" },
        { label: "Règlement sur les marchés de crypto-actifs et registre (ESMA, en anglais)", url: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica" },
        { label: "Fin de la période de transition MiCA (Consob, en anglais)", url: "https://www.consob.it/web/consob-and-its-activities/w/crypto-assets-mica-transitional-period-to-expire-on-1-july-esma-clarifies-obligations-for-operators-and-warns-investors-" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Note de mise à jour",
      text: "J'ai lu ces textes le 28 décembre 2026. Un nouveau code des changes est en discussion : vérifiez le Journal officiel et le site de la BCT avant d'agir.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Loi qui cite la crypto", value: "Aucune trouvée" },
        { label: "Texte qui s'applique aux résidents", value: "Loi 76-18 de 1976" },
        { label: "Prison (article 35)", value: "1 mois à 5 ans" },
        { label: "Amende (article 35)", value: "150 à 300 000 dinars, au moins 5 fois le montant" },
        { label: "Dans l'UE", value: "Prestataires agréés seulement depuis le 1er juillet 2026" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "Le parcours en bref" },
    {
      type: "ol",
      items: [
        "Vérifiez si vous êtes considéré comme résident en Tunisie.",
        "Si oui, lisez les articles 3, 16, 17, 20 et 35, puis interrogez la BCT ou un avocat.",
        "Si vous vivez dans l'UE, vérifiez la société dans le registre de l'ESMA.",
        "Demandez à un conseiller fiscal ce que vous devez déclarer.",
        "Refusez tout gain garanti et toute astuce pour contourner les règles.",
      ],
    },
  ],
};
