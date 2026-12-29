import type { ArticleTranslation } from "../../types";

export const en: ArticleTranslation = {
  slug: "is-crypto-legal-in-tunisia",
  title: "Is crypto legal in Tunisia?",
  subtitle: "What the law says for residents and for Tunisians in Europe",
  seoTitle: "Is Crypto Legal in Tunisia? What the Law Says",
  metaDescription:
    "No Tunisian law names or authorises crypto, but the exchange law still applies to residents. See the articles, the penalties and the rules in Europe.",
  imageAlt: "Share card of Wassim Gatri's guides",
  keywords: ["is crypto legal in Tunisia", "bitcoin Tunisia law", "crypto Tunisia penalties", "law 76-18 crypto", "crypto rules for Tunisians in Italy"],
  summary:
    "No Tunisian law or Central Bank circular that names or authorises crypto could be found, and the 1976 exchange law still applies to anyone who lives in Tunisia. Tunisians who live in the EU fall under European rules, where only authorised providers may serve clients since 1 July 2026.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Important notice",
      text: "This guide is for information only. It is not legal, tax or investment advice, and it does not encourage you to buy crypto. Prices can fall to zero, and you can lose everything you put in. Before you act, read the official texts linked here and ask a lawyer or the Central Bank of Tunisia.",
    },
    { type: "p", text: "**I live in Tunisia. Am I breaking the law if I buy bitcoin?**" },
    {
      type: "p",
      text: "You will find people who say crypto is banned in Tunisia, and others who say it is allowed because no law forbids it. Both answers are too simple. No text bans crypto by name, but the exchange law decides what a resident may do with money abroad, and it carries prison sentences.",
    },
    { type: "p", text: "I read the law itself, article by article. Here is what it says, what it leaves open and what changes if you live in Italy or elsewhere in the EU." },

    { type: "h2", id: "what-the-law-says", text: "1. What does Tunisian law say about crypto?" },
    {
      type: "p",
      text: "Nothing by name. The Central Bank of Tunisia (BCT) publishes all the exchange rules in [one official collection](https://www.bct.gov.tn/bct/siteprod/documents/2024_Reglementation_des_Changes.pdf). I searched the 2024 edition and found neither the word crypto nor bitcoin nor virtual currency.",
    },
    {
      type: "p",
      text: "That silence is not a permission. The exchange system starts from the opposite idea: operations with foreign countries need an authorisation, general or specific, and they go through approved intermediaries. No text that gives this authorisation for buying crypto could be found.",
    },
    {
      type: "p",
      text: "The BCT has said in a [press statement](https://www.bct.gov.tn/bct/siteprod/actualites.jsp?id=638) that it was studying a digital currency issued by a central bank, and not cryptocurrency. These are two different things. A central bank digital currency is official money. Bitcoin is issued by no state.",
    },
    {
      type: "figure",
      src: "/blog/central-bank-tunisia.webp",
      width: 1600,
      height: 890,
      alt: "The headquarters of the Central Bank of Tunisia in Tunis, a large modern building behind palm trees",
      caption: "The Central Bank of Tunisia (BCT) in Tunis. It applies the exchange rules.",
      credit: {
        text: "Photo: DrFO.Jr.Tn, CC BY-SA 3.0, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:BCT_-_Tunis.jpg",
      },
    },

    { type: "h2", id: "exchange-law", text: "2. Which articles apply to people who live in Tunisia?" },
    { type: "p", text: "The main text is [law 76-18 of 21 January 1976](https://www.finances.gov.tn/sites/default/files/17.pdf). Four of its rules matter here:" },
    {
      type: "ul",
      items: [
        "**Article 3**: authorised exchange operations must go through the BCT or an approved intermediary, such as a bank.",
        "**Article 16**: Tunisians who usually live in Tunisia must declare their assets abroad to the BCT within six months of acquiring them. A decree sets the threshold.",
        "**Article 17**: the owner of assets that must be declared cannot dispose of them without an authorisation.",
        "**Article 20**: residents must bring back to Tunisia the income and proceeds they receive from abroad.",
      ],
    },
    {
      type: "p",
      text: "The law was written in 1976, so it does not say whether a balance on a foreign platform counts as an asset abroad. It is a reasonable reading, and no official text rules it out. That is the real risk: a judge or the administration may apply these articles to you, and nothing in writing protects you.",
    },
    { type: "p", text: "The same question comes up with crypto cards. My guide to [RedotPay in Tunisia](article:redotpay-tunisia#legal-status) explains it for that case." },

    { type: "h2", id: "penalties", text: "3. What are the penalties?" },
    {
      type: "p",
      text: "Article 35 punishes breaches of the exchange rules, and attempts, with **one month to five years in prison** and a fine of **150 to 300,000 dinars**. The fine cannot be less than five times the amount involved. For a repeat offence, prison can go up to ten years. Article 36 adds confiscation.",
    },
    {
      type: "p",
      text: "These are the penalties for breaking the exchange law in general. No article sets a penalty for owning crypto as such.",
    },

    { type: "h2", id: "resident-or-abroad", text: "4. Do you count as a resident if you live in Italy?" },
    {
      type: "p",
      text: "Article 5 looks at where you usually live. A person who usually lives in Tunisia is a resident. A person who usually lives abroad is a non-resident. Your passport alone does not decide it.",
    },
    {
      type: "table",
      caption: "Which rules to look at first, by where you usually live",
      head: ["Your situation", "Rules to look at first", "Who can answer you"],
      rows: [
        ["You live in Tunisia", "Exchange law 76-18", "The BCT, your bank or a lawyer"],
        ["You live and work in Italy or another EU country", "EU rules on crypto-assets and the tax rules of that country", "The financial authority there (Consob in Italy) and a tax adviser"],
        ["You are a student abroad or you moved recently", "Your status may not be clear, so check both", "The BCT or your Tunisian bank, in writing"],
      ],
    },
    {
      type: "p",
      text: "Do not guess your status from a forum. If you still have accounts, income or a home in Tunisia, ask before you act.",
    },

    { type: "h2", id: "rules-in-europe", text: "5. What are the rules for Tunisians who live in the EU?" },
    {
      type: "p",
      text: "Crypto is regulated in the EU by a law called **MiCA**. The transition period ended on **1 July 2026**. Since then, only authorised providers may offer crypto services to clients in the EU, as [ESMA, the European markets authority, and Consob](https://www.consob.it/web/consob-and-its-activities/w/crypto-assets-mica-transitional-period-to-expire-on-1-july-esma-clarifies-obligations-for-operators-and-warns-investors-) explain.",
    },
    { type: "p", text: "Before you give a platform your documents or your money, check it like this:" },
    {
      type: "steps",
      items: [
        { title: "Find the exact company name", text: "Read the terms of use. The brand and the company that signs your contract often have different names." },
        { title: "Look it up in the ESMA register", text: "Open the [MiCA page of ESMA](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) and search the list of authorised providers for that company." },
        { title: "Compare the website address", text: "Scammers copy the names of real companies. The address you use must belong to the authorised company." },
        { title: "Stop if something does not match", text: "A group can have one authorised company and others that are not. If yours is not on the list, do not send money." },
      ],
    },
    {
      type: "p",
      text: "An authorisation does not make crypto safe. It means the company is supervised, not that the price will hold. Tax is a separate question, so ask a CAF or an accountant what you must declare in Italy.",
    },

    { type: "h2", id: "reform", text: "6. Is Tunisian law about to change?" },
    {
      type: "p",
      text: "A new exchange code is under discussion. Members of parliament filed bill 115/2025 in October 2025. In April 2026, [African Manager](https://africanmanager.com/nouveau-code-des-changes-ce-que-propose-le-bardo-a-la-kasbah/) reported that the finance commission had finished examining it, and that the text mentions crypto-assets with a duty to declare them above a threshold.",
    },
    {
      type: "p",
      text: "This is a press report on a bill, not a law. I found no sign that it had been adopted by 28 December 2026. Until a new law is published in the Official Gazette (JORT), law 76-18 applies.",
    },

    { type: "h2", id: "warning-signs", text: "7. Which promises should make you walk away?" },
    {
      type: "ul",
      items: [
        "**A guaranteed return.** Nobody can guarantee the price of a crypto-asset.",
        "**“It is legal in Tunisia, no problem.”** Ask for the text of the law and its number. I could not find one.",
        "**A stranger who offers to manage your account.** Never share your password, your codes or your recovery phrase.",
        "**A way around the rules.** Someone who sells you a trick to avoid exchange controls leaves you alone with the penalty.",
      ],
    },
    {
      type: "p",
      text: "If you only need to pay for a course or a subscription abroad, look at the legal options first: the [technology card](article:technology-card-tunisia) and the other [international cards for Tunisians](article:international-card-tunisia).",
    },

    {
      type: "faq",
      id: "faq",
      title: "Frequently asked questions",
      items: [
        { q: "Is bitcoin banned in Tunisia?", a: "No text that bans bitcoin by name could be found. No text authorises it either, and the exchange law can apply to a resident who buys it through a foreign platform." },
        { q: "Can I go to prison for buying crypto in Tunisia?", a: "Article 35 of law 76-18 allows one month to five years in prison for breaches of the exchange rules. Whether a given purchase is a breach is for a judge to decide, so ask a lawyer before you act." },
        { q: "Can my Tunisian bank buy crypto for me?", a: "No rule that authorises Tunisian banks to do so could be found. Ask your bank for a written answer." },
        { q: "I am Tunisian and I live in Italy. Can I buy crypto there?", a: "EU rules allow authorised providers to serve clients in Italy. Check the company in the ESMA register, and ask a tax adviser what you must declare." },
        { q: "Is the digital dinar a cryptocurrency?", a: "No. A digital currency issued by a central bank is official money. The BCT said it was studying this subject, not cryptocurrency." },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Official sources",
      items: [
        { label: "Law 76-18 of 21 January 1976, exchange code (Ministry of Finance, in French)", url: "https://www.finances.gov.tn/sites/default/files/17.pdf" },
        { label: "Collection of exchange rules, 2024 (Central Bank of Tunisia, in French)", url: "https://www.bct.gov.tn/bct/siteprod/documents/2024_Reglementation_des_Changes.pdf" },
        { label: "Press statement on digital currency (Central Bank of Tunisia, in French)", url: "https://www.bct.gov.tn/bct/siteprod/actualites.jsp?id=638" },
        { label: "Markets in Crypto-Assets Regulation and register (ESMA)", url: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica" },
        { label: "End of the MiCA transition period (Consob)", url: "https://www.consob.it/web/consob-and-its-activities/w/crypto-assets-mica-transitional-period-to-expire-on-1-july-esma-clarifies-obligations-for-operators-and-warns-investors-" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Update note",
      text: "I read these texts on 28 December 2026. A new exchange code is under discussion, so check the Official Gazette and the BCT website for changes before you act.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Law that names crypto", value: "None found" },
        { label: "Text that applies to residents", value: "Law 76-18 of 1976" },
        { label: "Prison (article 35)", value: "1 month to 5 years" },
        { label: "Fine (article 35)", value: "150 to 300,000 dinars, at least 5 times the amount" },
        { label: "In the EU", value: "Authorised providers only since 1 July 2026" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "The full path in brief" },
    {
      type: "ol",
      items: [
        "Find out whether you count as a resident of Tunisia.",
        "If you do, read articles 3, 16, 17, 20 and 35, then ask the BCT or a lawyer.",
        "If you live in the EU, check the company in the ESMA register.",
        "Ask a tax adviser what you must declare.",
        "Refuse any guaranteed return and any trick around the rules.",
      ],
    },
  ],
};
