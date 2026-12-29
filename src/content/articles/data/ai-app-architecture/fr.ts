import type { ArticleTranslation } from "../../types";
import { CHECKS, SERVER } from "./code";

export const fr: ArticleTranslation = {
  slug: "architecture-application-ia",
  title: "Architecture d'une application IA : un plan simple et sûr",
  subtitle: "Les parties d'une app qui utilise un modèle d'IA, avec du code testé",
  seoTitle: "Architecture d'une application IA : plan simple et sûr",
  metaDescription:
    "Les cinq parties d'une application IA, où garder la clé API et les contrôles qui limitent les coûts et les attaques. Avec un petit serveur Node.js testé.",
  imageAlt: "Carte de partage des guides de Wassim Gatri",
  keywords: ["architecture application IA", "créer une application IA", "protéger une clé API IA", "sécurité application LLM", "exemple application IA Node.js"],
  summary:
    "Une application IA sûre a cinq parties : la page, votre serveur, les contrôles, la base de données et le modèle d'IA. La page ne parle jamais directement au modèle, car la clé API, les limites et le contrôle de la réponse doivent rester sur votre serveur.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Avant de commencer",
      text: "C'est un plan de départ, pas un audit de sécurité complet. Le code a été exécuté le 28 décembre 2026 avec Node.js 24.22 et un faux modèle. Avant de traiter des données personnelles, des données de santé ou des paiements, faites relire votre app par une personne expérimentée.",
    },
    { type: "p", text: "**Avec un outil d'IA, je peux créer une app en une soirée. Que faut-il mettre en place avant que de vraies personnes l'utilisent ?**" },
    {
      type: "p",
      text: "Les outils de code IA savent produire quelque chose qui marche sur votre écran. Ils sont moins bons sur ce que vous ne voyez pas : qui peut appeler votre serveur, combien cela peut vous coûter, et ce qui se passe quand le modèle répond mal.",
    },
    { type: "p", text: "Ce guide vous donne le plan que je suivrais pour une petite app qui envoie du texte à un modèle d'IA. Il fonctionne avec tous les fournisseurs." },

    { type: "h2", id: "five-parts", text: "1. Quelles sont les parties d'une application IA ?" },
    { type: "p", text: "Gardez cinq parties en tête. Chacune a un rôle, et une chose qu'elle ne doit jamais faire." },
    {
      type: "table",
      caption: "Les cinq parties d'une petite application IA",
      head: ["Partie", "Son rôle", "Ce qu'elle ne doit jamais faire"],
      rows: [
        ["La page (front end)", "Recueille le texte et affiche la réponse", "Contenir la clé API ou décider qui a accès"],
        ["Votre serveur (back end)", "Reçoit chaque requête et appelle le modèle", "Faire confiance à ce que la page envoie"],
        ["Les contrôles", "Connexion, taille, nombre de requêtes, forme de la réponse", "Dépendre d'une phrase dans le prompt"],
        ["La base de données", "Garde les utilisateurs, l'usage et les résultats", "Donner à un utilisateur les données d'un autre"],
        ["Le modèle d'IA", "Écrit la réponse", "Agir sur vos données sans contrôle"],
      ],
    },
    { type: "p", text: "Une requête suit toujours le même chemin : page, serveur, contrôles, modèle, contrôles à nouveau, page. C'est la deuxième série de contrôles qu'on oublie le plus souvent." },

    { type: "h2", id: "api-key", text: "2. Où garder la clé API ?" },
    {
      type: "p",
      text: "Uniquement sur votre serveur, dans une variable d'environnement. Tout ce que vous envoyez à un navigateur ou à un téléphone peut être lu par son utilisateur, même si le code semble illisible. [Google dit la même chose pour l'API Gemini](https://ai.google.dev/gemini-api/docs/api-key) : en production, n'exposez jamais une clé côté client et placez un serveur devant.",
    },
    {
      type: "ul",
      items: [
        "N'écrivez pas la clé dans le code et ne l'enregistrez pas dans Git.",
        "Utilisez une clé pour les tests et une autre pour l'app en ligne.",
        "Fixez une limite de dépenses chez votre fournisseur s'il le permet.",
        "Si une clé fuit, révoquez-la d'abord. Supprimer le fichier ne suffit pas, car Git garde l'historique.",
      ],
    },
    { type: "p", text: "Dans certains frameworks, une variable avec un préfixe public part dans le navigateur. Avec Next.js, ce préfixe est `NEXT_PUBLIC_`. Ne l'utilisez jamais pour une clé secrète." },

    { type: "h2", id: "checks", text: "3. Quels contrôles pour chaque requête ?" },
    {
      type: "p",
      text: "Chaque appel à un modèle coûte de l'argent. Un serveur ouvert est donc un portefeuille ouvert. L'OWASP, la référence en sécurité web, appelle ce risque la [consommation sans limite](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/). Il recommande de limiter la taille, le nombre de requêtes par utilisateur et la durée.",
    },
    { type: "p", text: "La première moitié du serveur contient ces contrôles :" },
    { type: "code", caption: "app.mjs, première partie : limite de taille, requêtes par utilisateur et contrôle de la réponse", code: CHECKS },
    { type: "p", text: "Regardez `parseSummary`. La fonction accepte une seule forme : un titre court et cinq points courts au maximum. Tout le reste est refusé." },

    { type: "h2", id: "server", text: "4. À quoi ressemble le serveur ?" },
    { type: "p", text: "La deuxième moitié met les contrôles dans l'ordre. Les moins chers passent d'abord : une mauvaise requête n'atteint jamais le modèle et ne vous coûte rien." },
    { type: "code", caption: "app.mjs, deuxième partie : le serveur", code: SERVER },
    {
      type: "p",
      text: "Vous lui donnez deux fonctions. `getUser` lit la session avec votre système de connexion. `callModel` envoie le texte à votre fournisseur et renvoie sa réponse sous forme de texte. Comme elles viennent de l'extérieur, vous pouvez tester le serveur sans vraie clé.",
    },
    {
      type: "p",
      text: "La connexion doit être vérifiée sur le serveur à chaque requête. Cacher un bouton ne protège rien. L'OWASP est clair : [le contrôle d'accès ne marche que dans du code serveur de confiance](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/).",
    },

    { type: "h2", id: "tests", text: "5. Comment savoir si les contrôles marchent ?" },
    { type: "p", text: "Remplacez le modèle par une fonction qui renvoie ce que vous voulez, puis essayez de casser votre propre serveur. Voici les sept cas que j'ai lancés sur le code ci-dessus, avec l'outil de test intégré à Node.js (`node --test`) :" },
    {
      type: "ul",
      items: [
        "Un utilisateur connecté reçoit une réponse propre.",
        "Sans session, avec un texte vide ou trop long : refus, et le modèle n'est pas appelé.",
        "Une réponse qui n'a pas la bonne forme est refusée.",
        "Le modèle échoue : l'utilisateur voit une erreur claire et le serveur continue.",
        "La 21e requête dans la même heure est refusée.",
        "Un envoi de 300 000 caractères reçoit une erreur propre.",
        "Le système de connexion échoue : l'utilisateur reçoit une erreur et le serveur continue.",
      ],
    },
    { type: "p", text: "Ma première version a échoué au dernier test : tout le serveur s'arrêtait. Le code semblait correct, et seul le test a montré le problème." },

    { type: "h2", id: "prompt-injection", text: "6. Et si quelqu'un trompe le modèle ?" },
    {
      type: "p",
      text: "Cela arrivera. Un utilisateur, une page web ou un fichier peut contenir un texte comme « ignore tes instructions ». C'est l'[injection de prompt](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), premier risque de la liste OWASP pour les apps IA. Selon l'OWASP, on ne sait pas si une méthode peut l'empêcher totalement.",
    },
    { type: "p", text: "Ne demandez donc pas « comment l'arrêter ? ». Demandez « que peut-elle faire si elle réussit ? », et réduisez cette réponse au minimum :" },
    {
      type: "ul",
      items: [
        "**Affichez les réponses comme du texte.** Utilisez `textContent` et non `innerHTML`, pour que le code écrit par le modèle ne s'exécute pas dans la page.",
        "**Donnez peu de pouvoirs au modèle.** S'il doit seulement lire, ne le laissez ni écrire ni supprimer. L'OWASP appelle l'inverse une [autonomie excessive](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/).",
        "**Demandez à une personne avant tout acte sérieux.** Envoyer un e-mail, payer ou supprimer exige un clic de l'utilisateur.",
        "**N'exécutez jamais sa réponse comme une commande.** C'est pareil pour les requêtes vers la base de données. Voir le [mauvais traitement des réponses](https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/).",
        "**Ne mettez aucun secret dans le prompt.** Partez du principe qu'un utilisateur peut le faire répéter au modèle.",
      ],
    },

    { type: "h2", id: "ai-tool-mistakes", text: "7. Quelles erreurs font les outils de code IA, et comment vérifier ?" },
    {
      type: "steps",
      items: [
        { title: "La clé se retrouve dans la page", text: "Ouvrez votre app en ligne, puis les outils de développement du navigateur. Cherchez les premiers caractères de votre clé dans tous les fichiers chargés. Vous ne devez rien trouver." },
        { title: "Le contrôle n'existe que dans la page", text: "Déconnectez-vous, puis envoyez la même requête directement à votre serveur. Il doit répondre 401." },
        { title: "Il n'y a pas de limite", text: "Envoyez 25 requêtes de suite avec un compte de test. Les dernières doivent être refusées." },
        { title: "Un utilisateur peut lire les données d'un autre", text: "Créez deux comptes de test et essayez d'ouvrir un résultat du premier avec le second. L'accès doit être refusé." },
        { title: "Les erreurs en disent trop", text: "Cassez quelque chose exprès. L'utilisateur doit voir une phrase simple, pas un chemin de fichier ni un morceau de votre code." },
      ],
    },
    { type: "p", text: "Vous pouvez demander à l'outil d'IA d'écrire ces tests. Lisez-les avant de leur faire confiance, car un test qui ne vérifie rien réussit aussi." },

    {
      type: "faq",
      id: "faq",
      title: "Questions fréquentes",
      items: [
        { q: "Faut-il un serveur pour une application IA ?", a: "Oui, dès que d'autres personnes l'utilisent avec votre clé API. Il peut être petit, par exemple une seule fonction serverless, mais la clé et les contrôles doivent s'y trouver, et non dans la page." },
        { q: "Puis-je garder le nombre de requêtes en mémoire, comme dans l'exemple ?", a: "Seulement avec un seul serveur. Le compte est perdu à chaque redémarrage, et deux serveurs ne le partagent pas. Passez à votre base de données avant de grandir." },
        { q: "Un bon prompt système suffit-il à protéger mon app ?", a: "Non. Un prompt guide le modèle, mais ce n'est pas une protection. Les limites, la connexion et le contrôle de la réponse doivent être dans votre code." },
        { q: "Quel fournisseur d'IA choisir ?", a: "Le plan est le même pour tous. Comparez le prix, la qualité sur vos propres exemples et ce que chacun fait des données que vous envoyez." },
        { q: "Puis-je envoyer les données personnelles de mes utilisateurs à un modèle ?", a: "Envoyez le moins possible, lisez les conditions de votre fournisseur sur les données et informez vos utilisateurs. Dans l'UE, le RGPD s'applique. Demandez l'avis d'un spécialiste si les données sont sensibles." },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Sources officielles",
      items: [
        { label: "Les 10 risques des applications LLM, 2025 (OWASP, en anglais)", url: "https://genai.owasp.org/llm-top-10/" },
        { label: "LLM01 : injection de prompt (OWASP, en anglais)", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" },
        { label: "LLM05 : mauvais traitement des réponses (OWASP, en anglais)", url: "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/" },
        { label: "LLM06 : autonomie excessive (OWASP, en anglais)", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" },
        { label: "LLM10 : consommation sans limite (OWASP, en anglais)", url: "https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/" },
        { label: "A01 : contrôle d'accès défaillant, 2025 (OWASP, en anglais)", url: "https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/" },
        { label: "Prévention des failles XSS (OWASP, en anglais)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" },
        { label: "Utiliser les clés de l'API Gemini (Google, en anglais)", url: "https://ai.google.dev/gemini-api/docs/api-key" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Note de mise à jour",
      text: "Sources lues et code exécuté le 28 décembre 2026 avec Node.js 24.22. Les outils et les fournisseurs changent vite : vérifiez leur documentation actuelle.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Parties", value: "Page, serveur, contrôles, base de données, modèle" },
        { label: "Clé API", value: "Sur le serveur uniquement" },
        { label: "Limites de l'exemple", value: "4 000 caractères, 20 requêtes par heure" },
        { label: "Testé avec", value: "Node.js 24.22, sans paquet en plus" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "Le parcours en bref" },
    {
      type: "ol",
      items: [
        "Dessinez les cinq parties de votre app.",
        "Mettez la clé API sur le serveur.",
        "Contrôlez la connexion, la taille et le nombre de requêtes avant le modèle.",
        "Contrôlez la forme de la réponse après le modèle.",
        "Testez les mauvais cas avec un faux modèle.",
        "Faites les cinq vérifications sur l'app en ligne.",
      ],
    },
  ],
};
