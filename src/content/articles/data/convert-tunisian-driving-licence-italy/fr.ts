import type { ArticleTranslation } from "../../types";

// Traduction de en.ts : mêmes ids de titres, une image, un encadré de frais, deux tableaux.
export const fr: ArticleTranslation = {
  slug: "permis-de-conduire-tunisien-en-italie",
  title: "Permis de conduire tunisien en Italie : comment le convertir",
  subtitle: "Qui peut le faire, les limites de 1 an et de 6 ans, les documents et le tarif officiel",
  seoTitle: "Permis de conduire tunisien en Italie : le convertir",
  metaDescription:
    "Convertir un permis de conduire tunisien en Italie sans examen : conditions, limites de 1 an et 6 ans après la residenza, documents et tarif de 42,20 EUR.",
  imageAlt: "Le Colisée de Rome avec un immense drapeau italien suspendu sur son flanc et la foule devant",
  keywords: ["permis de conduire tunisien en Italie", "convertir permis tunisien en Italie", "conversion permis de conduire tunisien Italie", "conversione patente tunisina", "conduire en Italie avec un permis tunisien", "accord permis de conduire Italie Tunisie"],
  summary:
    "Vous pouvez convertir un permis de conduire tunisien valide en permis italien sans examen théorique ni pratique si vous l'avez obtenu avant d'inscrire votre residenza en Italie et si vous y résidez depuis moins de 6 ans. La demande se fait dans un Ufficio della Motorizzazione Civile avec le formulaire TT 2112, un certificat médical et 42,20 EUR de frais, et le permis tunisien n'est plus valable pour conduire en Italie un an après que vous êtes devenu résident.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Avertissement important",
      text: "Ce guide est purement informatif et ne constitue pas un conseil juridique. Il suit l'accord entre l'Italie et la Tunisie et les pages du ministère lues en décembre 2026. Les bureaux peuvent demander d'autres papiers : confirmez la liste avec votre Motorizzazione avant de payer quoi que ce soit.",
    },
    { type: "p", text: "**Vous avez un permis tunisien et vous vivez en Italie. Pouvez-vous conduire avec, et l'échanger contre un permis italien sans repasser l'examen ?**" },
    {
      type: "p",
      text: "La réponse courte : oui aux deux questions, dans deux délais. Vous pouvez conduire avec le permis tunisien pendant **un an** après être devenu résident, et le convertir sans examen tant que vous résidez en Italie depuis **moins de six ans**.",
    },
    {
      type: "p",
      text: "Les règles viennent d'un [accord entre l'Italie et la Tunisie](https://www.mit.gov.it/normativa/circolare-protocollo-18606-del-3062025) en vigueur depuis le 20 juillet 2025. Il a remplacé l'accord de 2004 et court jusqu'au 20 juillet 2030. Les deux délais partent de votre residenza : voyez donc d'abord [comment demander la residenza à Rome](article:residenza-rome).",
    },

    { type: "h2", id: "who-can-convert", text: "1. Qui peut convertir un permis de conduire tunisien en Italie ?" },
    {
      type: "p",
      text: "Vous pouvez convertir un permis tunisien en Italie si vous y êtes inscrit comme résident, depuis moins de 6 ans au moment de la demande, et si vous avez obtenu le permis avant de devenir résident. Voici toutes les conditions de l'accord :",
    },
    {
      type: "ul",
      items: [
        "**Vous êtes résident en Italie.** Le bureau exige la *residenza anagrafica*, pas seulement une adresse.",
        "**Moins de 6 ans de résidence** le jour où vous déposez la demande.",
        "**Le permis est encore valide.** Un permis expiré est refusé.",
        "**Le permis a été délivré avant votre residenza.** Un permis provisoire ne compte que s'il est devenu définitif avant cette date.",
        "**Il ne vient pas de l'échange du permis d'un autre pays** que l'Italie ne convertit pas.",
        "**Vous avez l'âge minimum italien** pour la catégorie demandée.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Ne passez pas le permis en Tunisie après votre inscription en Italie",
      text: "Un permis obtenu en Tunisie après que vous êtes devenu résident en Italie ne peut pas être converti. Si vous pensez passer l'examen pendant un été au pays, vérifiez d'abord la date de votre residenza.",
    },
    { type: "h3", id: "categories", text: "Quelles catégories de permis sont converties ?" },
    {
      type: "p",
      text: "La Motorizzazione fixe la catégorie italienne à partir de tableaux d'équivalence officiels annexés à l'accord. Le ministère envoie ces tableaux à ses bureaux, et nous ne les avons pas trouvés publiés. Les sites se contredisent sur les catégories poids lourd : si vous avez plus que le permis voiture, demandez au bureau avant de réserver la visite médicale.",
    },

    { type: "h2", id: "drive-before-converting", text: "2. Peut-on conduire en Italie avec un permis tunisien ?" },
    {
      type: "p",
      text: "Oui, un permis tunisien valide permet de conduire en Italie jusqu'à un an après être devenu résident, à condition d'avoir aussi un permis international ou une traduction officielle en italien. C'est l'article 135 du [code de la route italien](https://aci.gov.it/codice-della-strada/art-135/).",
    },
    {
      type: "table",
      caption: "Conduire en Italie avec un permis tunisien (code de la route, art. 135, et accord, art. 2).",
      head: ["Votre situation", "Pouvez-vous conduire ?"],
      rows: [
        ["Pas encore résident, ou résident depuis moins de 1 an", "Oui, avec le permis valide et un permis international ou une traduction officielle en italien"],
        ["Même cas, sans permis international ni traduction", "Amende de 408 à 1 634 EUR"],
        ["Résident depuis plus de 1 an", "Non. Le permis n'est plus valable pour conduire en Italie, et la police peut vous verbaliser et le retirer"],
      ],
    },
    {
      type: "p",
      text: "Le permis international doit venir du pays qui a délivré le permis : demandez-le en Tunisie avant de partir.",
    },
    {
      type: "figure",
      src: "/blog/anagrafe-rome.webp",
      width: 1375,
      height: 898,
      alt: "Le temple romain de Portunus devant le grand bâtiment en brique de l'anagrafe, via Luigi Petroselli à Rome",
      caption: "Le bureau central de l'anagrafe à Rome. La date à laquelle vous devenez résident lance le délai de 1 an pour conduire et celui de 6 ans pour convertir.",
      credit: {
        text: "Photo : Indeciso42, domaine public, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Anagrafe_Roma.jpg",
      },
    },

    { type: "h2", id: "documents", text: "3. Quels documents faut-il pour la conversion ?" },
    {
      type: "p",
      text: "Pour convertir un permis tunisien, il faut le formulaire TT 2112, le permis original avec une copie complète, un certificat médical récent, le reçu de paiement, votre pièce d'identité, le codice fiscale, le permis de séjour et une déclaration signée de la date à laquelle vous êtes devenu résident.",
    },
    {
      type: "table",
      caption: "Papiers indiqués par le ministère et par les bureaux de la Motorizzazione du nord-ouest de l'Italie pour les permis tunisiens.",
      head: ["Document", "À savoir"],
      rows: [
        ["Formulaire TT 2112", "Au guichet ou en ligne sur le Portale dell'automobilista."],
        ["Permis tunisien", "L'original à montrer, plus une copie complète recto verso."],
        ["Certificat médical", "D'un médecin habilité, daté de moins de 3 mois (6 mois s'il vient d'une commission médicale)."],
        ["Reçu pagoPA", "Tarif N003 pour les permis hors UE."],
        ["Pièce d'identité et codice fiscale", "Apportez les originaux et des copies."],
        ["Permis de séjour", "Les bureaux du nord-ouest acceptent aussi le reçu postal d'une première demande ou d'un renouvellement. Ils le redemandent au retrait du permis."],
        ["Déclaration de résidence", "Une autodéclaration avec la date et le lieu de votre première residenza en Italie."],
        ["Formulaire de confidentialité signé", "Joint à la circulaire du ministère. Le bureau doit le garder."],
      ],
    },
    { type: "h3", id: "translation", text: "Faut-il traduire le permis ?" },
    {
      type: "p",
      text: "Pas toujours. Selon l'article 8 de l'accord, le bureau **peut** demander une traduction officielle, mais il n'y est pas obligé. Les [bureaux du nord-ouest](https://www.dgtno.it/tunisia-documenti-necessari-per-richiedere-la-conversione-della-patente-di-guida-estera/) indiquent qu'elle n'est pas due, sauf s'ils la demandent.",
    },
    { type: "h3", id: "rome-papers", text: "Que demande la Motorizzazione de Rome ?" },
    {
      type: "p",
      text: "Le [bureau de Rome](https://motorizzazioneroma.eu/item.php?catid=2&itemid=4633) demande aux titulaires d'un permis tunisien deux choses que d'autres bureaux ne demandent pas : un certificat consulaire d'authenticité du permis, visé par la Prefettura, et 2 photos. Voici sa liste, mise à jour le 29 octobre 2026, en plus des papiers ci-dessus.",
    },
    {
      type: "table",
      caption: "Papiers supplémentaires pour un permis tunisien à la Motorizzazione de Rome (page mise à jour le 29 octobre 2026).",
      head: ["Papier", "Comment l'obtenir"],
      rows: [
        ["Certificat consulaire d'authenticité", "Auprès du consulat ou de l'ambassade de Tunisie en Italie. S'il n'est pas en italien, faites-le traduire."],
        ["Visa de la Prefettura sur ce certificat", "Apportez l'original signé et un timbre fiscal de 16 EUR à la [Prefettura de Rome](https://prefettura.interno.gov.it/it/prefetture/roma/legalizzazione-documenti), Via Stendhal 1. Uniquement sur rendez-vous, à prendre sur prenotazioni.utgroma.it. Elle ne vise que les papiers des consulats situés dans la province de Rome."],
        ["2 photos récentes", "Format passeport, fond blanc, tête nue, pas sur papier thermique."],
        ["Traduction assermentée du permis", "Rome l'exige pour l'Albanie, l'Algérie, Andorre, le Brésil et l'Ukraine. La Tunisie n'est pas dans cette liste, mais la page cite aussi une traduction parmi les papiers généraux : faites-le confirmer au guichet."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Montrez d'abord votre permis au guichet",
      text: "Rome n'accepte que les modèles de permis prévus par l'accord et conseille de faire vérifier l'original avant la demande. Faites-le avant de payer le certificat. Les bureaux sont Via Salaria 1045 (Roma Nord) et Via del Fosso dell'Acqua Acetosa Ostiense 9 (Roma Sud).",
    },

    { type: "h2", id: "cost", text: "4. Combien coûte la conversion ?" },
    {
      type: "p",
      text: "Le tarif officiel pour convertir un permis hors UE est de 42,20 EUR, payés par pagoPA. La visite médicale est en plus : le médecin fixe son prix, et vous payez aussi [16 EUR par pagoPA](https://motorizzazioneroma.eu/item.php?catid=2&itemid=564) (code N019) pour le certificat. À Rome, ajoutez 16 EUR pour le visa de la Prefettura. Une auto-école ou une agence coûte plus cher. La Sicile, la Vallée d'Aoste, le Trentin-Haut-Adige et le Frioul-Vénétie Julienne ont leurs propres tarifs.",
    },
    {
      type: "fees",
      title: "Frais de conversion du permis, tarif N003 (décembre 2026)",
      feeIds: ["licence-conversion-rights", "licence-conversion-stamps"],
      total: true,
      tnd: true,
    },

    { type: "h2", id: "steps", text: "5. Comment convertir le permis étape par étape ?" },
    {
      type: "steps",
      items: [
        { title: "Vérifier vos deux dates", text: "Comparez la date de votre residenza et la date de délivrance du permis. Le permis doit être plus ancien, et vous devez avoir moins de 6 ans de résidence." },
        { title: "Demander la liste à votre bureau", text: "Contactez l'Ufficio della Motorizzazione Civile (UMC) de votre zone. Posez la question de la traduction, des photos, des catégories et du rendez-vous. À Rome, demandez à ce moment le certificat consulaire et le visa de la Prefettura." },
        { title: "Passer la visite médicale", text: "Prenez rendez-vous avec un médecin habilité et gardez le reçu de la visite. Faites-la peu avant votre rendez-vous, car elle n'est acceptée que pendant 3 mois." },
        { title: "Payer et remplir le TT 2112", text: "Payez le tarif N003 par pagoPA et imprimez le reçu." },
        { title: "Déposer la demande", text: "Le bureau regarde l'original du permis et en fait une copie. Vous gardez l'original pendant l'attente." },
        { title: "Retirer le permis italien", text: "Le bureau prend le permis tunisien seulement au moment où il vous remet le permis italien, puis le rend au consulat de Tunisie." },
      ],
    },
    {
      type: "p",
      text: "Garder le permis tunisien pendant l'attente ne prolonge pas le délai d'un an. Si vous êtes résident depuis plus d'un an, ne conduisez pas avant d'avoir le permis italien.",
    },

    { type: "h2", id: "after-six-years", text: "6. Que se passe-t-il après 6 ans de résidence ?" },
    {
      type: "p",
      text: "Après 6 ans de résidence en Italie, un permis tunisien ne peut plus être converti. Le [ministère](https://www.mit.gov.it/conversione-patente-estera) précise que la demande est rejetée, sans même la possibilité d'un examen de contrôle. Il faut alors passer les examens du permis italien comme un nouveau conducteur.",
    },

    {
      type: "faq",
      id: "faq",
      title: "Questions fréquentes",
      items: [
        {
          q: "Faut-il repasser l'examen de conduite en Italie ?",
          a: "Non. L'article 4 de l'accord permet aux titulaires d'un permis tunisien de le convertir sans examen théorique ni pratique. L'exception concerne les conducteurs qui utilisent une prothèse ou un véhicule adapté : ils peuvent devoir montrer qu'ils savent le conduire. Le certificat médical reste nécessaire.",
        },
        {
          q: "Un étudiant étranger peut-il convertir son permis tunisien ?",
          a: "Oui, s'il est inscrit comme résident en Italie. L'accord ne fait pas de différence entre étudiants et travailleurs. Sans residenza, la conversion est impossible, mais vous pouvez conduire avec un permis tunisien valide et un permis international ou une traduction officielle en italien.",
        },
        {
          q: "Est-ce que je perds mon permis tunisien ?",
          a: "Oui, mais seulement à la fin. Le bureau prend l'original quand il vous remet le permis italien, pas avant, et le renvoie aux autorités tunisiennes par le consulat.",
        },
        {
          q: "Est-ce que je redeviens jeune conducteur après la conversion ?",
          a: "Non. L'accord prévoit que les limites liées à l'ancienneté du permis se comptent à partir de la date de délivrance de votre permis tunisien d'origine, et non de celle du permis italien.",
        },
        {
          q: "Peut-on convertir un permis tunisien expiré ?",
          a: "Non. Le permis tunisien doit être valide au moment de la demande. Vérifiez sa date d'expiration bien avant la fin de votre première année en Italie.",
        },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Sources officielles",
      items: [
        { label: "Ministère italien des Infrastructures et des Transports : conversion d'un permis étranger", url: "https://www.mit.gov.it/conversione-patente-estera" },
        { label: "Circulaire ministérielle 18606 du 30 juin 2025 sur l'accord avec la Tunisie, avec ses annexes", url: "https://www.mit.gov.it/normativa/circolare-protocollo-18606-del-3062025" },
        { label: "Accord Italie-Tunisie du 16 janvier 2025, texte italien (PDF)", url: "https://www.mit.gov.it/nfsmitgov/files/media/normativa/2025-07/TUNISIA_Accordo_versione_italiana.pdf" },
        { label: "Circulaire de la police de la route du 16 juillet 2025 sur l'accord (PDF)", url: "https://prefettura.interno.gov.it/sites/default/files/27/2025-07/300_21650_17_07_2025.pdf" },
        { label: "Code de la route italien, art. 135 (ACI)", url: "https://aci.gov.it/codice-della-strada/art-135/" },
        { label: "Motorizzazione du nord-ouest de l'Italie : documents pour un permis tunisien", url: "https://www.dgtno.it/tunisia-documenti-necessari-per-richiedere-la-conversione-della-patente-di-guida-estera/" },
        { label: "Motorizzazione de Rome : conversion d'un permis hors UE", url: "https://motorizzazioneroma.eu/item.php?catid=2&itemid=4633" },
        { label: "Motorizzazione de Rome : certificat médical pour le permis", url: "https://motorizzazioneroma.eu/item.php?catid=2&itemid=564" },
        { label: "Prefettura de Rome : légalisation des documents consulaires", url: "https://prefettura.interno.gov.it/it/prefetture/roma/legalizzazione-documenti" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Note de mise à jour",
      text: "Rédigé en décembre 2026 à partir des sources ci-dessus. Les tarifs, les amendes et les listes des bureaux changent. L'accord prend fin le 20 juillet 2030, sauf renouvellement.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Examen", value: "Aucun, sauf véhicule adapté ou prothèse" },
        { label: "Conduire avec le permis tunisien", value: "Jusqu'à 1 an après la residenza, avec permis international ou traduction" },
        { label: "Délai pour convertir", value: "Moins de 6 ans de résidence" },
        { label: "Tarif officiel", value: "42,20 EUR, visite médicale non comprise" },
        { label: "Accord", value: "Du 20 juillet 2025 au 20 juillet 2030" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "La conversion en bref" },
    {
      type: "ol",
      items: [
        "[Inscrire votre residenza](article:residenza-rome)",
        "Vérifier que le permis est valide et plus ancien que votre residenza",
        "Demander à votre Motorizzazione sa liste de papiers",
        "Passer la visite médicale et payer 42,20 EUR",
        "Déposer le formulaire TT 2112 avec vos documents",
        "Échanger le permis tunisien contre le permis italien",
      ],
    },
  ],
};
