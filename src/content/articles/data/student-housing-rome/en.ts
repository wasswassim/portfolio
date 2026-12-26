import type { ArticleTranslation } from "../../types";

// Source text for part 7. French and Arabic mirror this structure (same ids, same table).
export const en: ArticleTranslation = {
  slug: "student-housing-rome",
  title: "Student Housing in Rome for Tunisian Students",
  shortTitle: "Student Housing in Rome",
  subtitle: "DiSCo residences, university housing services, rooms in shared flats and how to avoid rental scams",
  seoTitle: "Student Housing in Rome 2026/27: DiSCo, Rooms, Scams",
  metaDescription:
    "Find student housing in Rome as a Tunisian student: DiSCo residences at about EUR 200-298 a month, university housing desks, room platforms and scam checks.",
  imageAlt: "The Colosseum in Rome with a giant Italian flag hanging from its side and crowds in front",
  keywords: ["student housing in Rome", "student accommodation in Rome for Tunisians", "DiSCo residences Rome", "room in Rome for students", "shared flat in Rome", "rental scams in Rome"],
  summary:
    "Student housing in Rome comes through three routes, from cheapest to most expensive: a DiSCo residence (requested only in the yearly DiSCo scholarship application, about EUR 200-298 a month deducted from the grant in 2026/27), the housing services of Sapienza, Tor Vergata and Roma Tre, and a private room found on platforms such as HousingAnywhere, Uniplaces, Spotahome, Immobiliare.it, Idealista or Subito. Never pay before seeing the room, and make sure the lease is registered with the Agenzia delle Entrate within 30 days.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Important notice",
      text: "This guide is for information only and is not legal advice. Housing rules, prices and procedures can change, so always check the official sources before signing or paying anything.",
    },
    { type: "p", text: "**Where will you live when you arrive in Rome, and how do you find a room without being scammed?**" },
    {
      type: "p",
      text: "In short: the cheapest student housing in Rome is a DiSCo residence, which you can only request in the yearly DiSCo scholarship application. If you do not get one, use your university's housing service, then the rental platforms. Whatever you choose, see the room before paying, get a written contract and a receipt for every payment.",
    },
    {
      type: "p",
      text: "This is the last part of our [guide to studying in Italy for Tunisian students](article:study-in-italy). The earlier parts cover the application, the documents, the scholarship, the visa and your first steps in Rome. This part is about finding a place to live.",
    },

    { type: "h2", id: "disco-residences", text: "1. What are DiSCo residences and how much do they cost?" },
    {
      type: "p",
      text: "DiSCo residences are the cheapest student housing in Rome: in 2026/27 a place cost about EUR 200-298 a month, deducted from the DiSCo scholarship. DiSCo, the Lazio regional agency for the right to study, runs these residences. There is no separate application: you ask for a place in the same online application as the scholarship, and the same [DiSCo scholarship eligibility and income rules](article:lazio-disco-scholarship#eligibility) apply.",
    },
    {
      type: "ul",
      items: [
        "**Cost:** in 2026/27, about EUR 200-298 a month, deducted from your DiSCo scholarship (EUR 700 is taken from the first scholarship instalment).",
        "**When:** places usually start from around mid-October, for up to 10 months (check the bando for your year).",
        "**Where:** residences across Rome, for example Antonio Ruberti, Ezio Tarantelli, Falcone e Borsellino, Giulio Regeni, Valco San Paolo, Valleranello and Tor Vergata. The full list is on the [DiSCo residences page](https://laziodisco.it/servizi-attivi/residenze-universitarie/).",
        "**Timing:** the 2026/27 housing results are already out. Plan for 2027/28: the application is expected around June-July 2027, with housing rankings around mid-September (check the 2027/28 call).",
      ],
    },
    {
      type: "p",
      text: "If you win a place, DiSCo sends a message to your personal area with the residence. Answer in time: refusing or not replying means you lose the DiSCo residence place for that year. If you are eligible but not placed, the DiSCo housing ranking moves automatically, usually about every two weeks, so keep checking your messages.",
    },
    {
      type: "callout",
      tone: "note",
      title: "A residence is not proof for the visa",
      text: "Applying for a DiSCo residence is not valid proof of accommodation for the visa. You need a hotel booking or a hospitality declaration for your first period in Italy (see the [visa documents](article:italy-student-visa#visa-documents)).",
    },

    { type: "h2", id: "university-housing", text: "2. How can Sapienza, Tor Vergata and Roma Tre help you find housing?" },
    {
      type: "p",
      text: "Sapienza, Tor Vergata and Roma Tre, the three big public universities in Rome, do not guarantee you a room, but each one runs a housing service that helps you look. Contact your university's housing service as soon as you are admitted.",
    },
    { type: "h3", id: "step-sapienza-housing", text: "Sapienza" },
    {
      type: "p",
      text: "Open the [Sapienza student housing page](https://www.uniroma1.it/en/pagina/student-housing). It lists the housing options and the Sturent desk, a service that helps students find rooms. Read the page before writing, so your questions are specific.",
    },
    { type: "h3", id: "step-tor-vergata-housing", text: "Tor Vergata" },
    {
      type: "p",
      text: "Open the [Tor Vergata housing page](https://web.uniroma2.it/en/contenuto/housing), then write to **housing@uniroma2.it** with your name, course and arrival date. Check the Tor Vergata page for student discount codes on rental platforms.",
    },
    { type: "h3", id: "step-roma-tre-housing", text: "Roma Tre" },
    {
      type: "p",
      text: "Roma Tre has a free [accommodation service](https://www.uniroma3.it/en/services/services-for-students/daily-life/accommodation-service/). Write to **accommodation@uniroma3.it** to ask for help, and look on the page for platform discount codes.",
    },

    { type: "h2", id: "find-a-room", text: "3. How do you find a room or a shared flat in Rome?" },
    {
      type: "p",
      text: "Most students in Rome rent a room in a shared flat, found through a rental platform or a university housing desk. These are the usual places to look for a room in Rome:",
    },
    {
      type: "figure",
      src: "/blog/garbatella-rome.webp",
      width: 1600,
      height: 1200,
      alt: "Residential buildings with balconies and plants in the Garbatella district of Rome",
      caption: "Garbatella, a residential district next to Roma Tre's Ostiense area. Always see a room, in person or by video call, before you pay anything.",
      credit: {
        text: "Photo: Filadelfia, CC BY-SA 4.0, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Garbatella_2018.jpg",
      },
    },
    {
      type: "table",
      caption: "Where to look for a room in Rome, and what to watch out for.",
      head: ["Option", "Good for", "Watch out"],
      rows: [
        ["DiSCo residence", "Lowest cost, if you win the scholarship", "Only through the yearly call. Not proof for the visa"],
        ["University housing desk", "Advice and trusted contacts", "Help to search, not a guaranteed room"],
        ["[HousingAnywhere](https://housinganywhere.com), [Uniplaces](https://www.uniplaces.com), [Spotahome](https://www.spotahome.com)", "Booking from Tunisia before you arrive", "Read the cancellation rules and platform fees"],
        ["[Immobiliare.it](https://www.immobiliare.it), [Idealista](https://www.idealista.it)", "Many listings, rooms and whole flats", "Mostly in Italian. Check who the advertiser is"],
        ["[Subito](https://www.subito.it)", "Rooms from private owners", "Most scams happen on open classifieds: never pay before seeing"],
      ],
    },
    {
      type: "p",
      text: "Rents in Rome vary a lot by area and by month. Do not trust a figure you read online: check current listings for the neighbourhood near your faculty.",
    },
    { type: "h3", id: "before-signing", text: "What should you ask before signing a lease in Rome?" },
    {
      type: "ul",
      items: [
        "**Contract type:** is it a written lease, and for how long? Ask for a contract that matches your study period.",
        "**Deposit:** how much, and when exactly will it be returned?",
        "**Bills:** are electricity, gas, water, internet and building fees included, or split between flatmates?",
        "**Registration:** who registers the lease, and when? Either party can do it, and both are liable for the tax. You need a registered lease for many procedures, such as [registering your residenza in Rome](article:residenza-rome). The numbers on its registration receipt go on the form: see [how to fill out the dichiarazione di residenza](article:residence-form-rome).",
      ],
    },
    {
      type: "p",
      text: "A new lease must be [registered with the Agenzia delle Entrate](https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/registrazione-di-un-nuovo-contratto/schedainfo-regime-ordinario) within 30 days. Either the owner or the tenant can register it, and both are jointly liable for the tax. Usually the owner does it, so ask for proof of registration and keep a copy. To sign a lease you may need a codice fiscale: you can get one at any Agenzia delle Entrate office (see [how to get your codice fiscale](article:arriving-in-rome#codice-fiscale)).",
    },
    {
      type: "fees",
      title: "Lease registration tax",
      feeIds: ["lease-registration-min"],
    },
    { type: "h3", id: "first-weeks", text: "Where can you stay during your first weeks in Rome?" },
    {
      type: "p",
      text: "Many students book a hotel, a hostel or a short stay for their first weeks in Rome, then look for a room on the spot. A hotel booking also covers the visa: the student visa needs proof of accommodation for the first period, either a hotel booking or a hospitality declaration from someone who hosts you. Visiting rooms in person is the safest way to choose.",
    },

    { type: "h2", id: "avoid-scams", text: "4. How do you avoid rental scams in Rome?" },
    {
      type: "p",
      text: "To avoid rental scams in Rome, see the room, or go through an authorised agency, and never pay in advance without guarantees: that is the one rule in the Polizia Postale's [advice on rental scams](https://poliziadistato.it/articolo/pdf/201563bd3ae8aee9a742259146). Students who look from abroad are the easiest targets.",
    },
    {
      type: "ul",
      items: [
        "See the room in person, or ask for a live video call where the owner shows the room and an ID document.",
        "Never pay a deposit or rent before you have seen the room and the contract.",
        "Refuse payment by Western Union, money transfer services, gift cards or crypto.",
        "Get a written contract and a receipt for every payment.",
        "Be wary of a rent far below the others in the same area, or an owner who is \"abroad\" and in a hurry.",
        "Check that the owner's name matches the contract and the payment account.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "If you have already paid",
      text: "Stop all contact, keep every message and receipt, and report it to the police (Polizia Postale). Tell your university housing service too: it helps them warn other students.",
    },

    {
      type: "faq",
      id: "faq",
      title: "Frequently asked questions",
      items: [
        {
          q: "How do I find student housing in Rome?",
          a: "Start with a DiSCo residence, the cheapest option, which you request in the yearly DiSCo scholarship application. If you do not get a place, ask the housing service of Sapienza, Tor Vergata or Roma Tre, then search platforms such as HousingAnywhere, Uniplaces, Spotahome, Immobiliare.it, Idealista and Subito. Many students book a hotel or a short stay for the first weeks and visit rooms in person.",
        },
        {
          q: "How much does a DiSCo residence cost in Rome?",
          a: "About EUR 200-298 a month in 2026/27. DiSCo Lazio deducts the residence cost from your DiSCo scholarship, and EUR 700 is taken from the first scholarship instalment. DiSCo residence places usually start from around mid-October, for up to 10 months, so check the bando for your year.",
        },
        {
          q: "Can I apply for a DiSCo residence without the scholarship?",
          a: "No. DiSCo Lazio has no separate housing application: you request a residence place in the same online DiSCo application as the scholarship, with the same income rules and deadlines. For 2027/28, the DiSCo application is expected around June-July 2027, with housing rankings around mid-September. Confirm the dates in the 2027/28 call.",
        },
        {
          q: "Do I need a codice fiscale to rent a room in Rome?",
          a: "Usually yes. Owners in Rome need your codice fiscale for the lease and for registering it with the Agenzia delle Entrate. You can get a codice fiscale at any Agenzia delle Entrate office with your passport and visa, so get it before you sign a lease.",
        },
        {
          q: "Who registers a rental contract in Rome, and by when?",
          a: "Either the owner or the tenant can register a new lease with the Agenzia delle Entrate, and it must be registered within 30 days. Both parties are jointly liable for the registration tax. Usually the owner registers the lease, so ask for proof of registration and keep a copy: you need a registered lease for many procedures.",
        },
        {
          q: "How do I avoid rental scams in Rome?",
          a: "Never pay before you have seen the room, in person or in a live video call where the owner shows the room and an ID document. Refuse payment by Western Union, money transfer services, gift cards or crypto. Check that the owner's name matches the contract and the payment account, and get a written contract and a receipt for every payment.",
        },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Official sources",
      items: [
        { label: "DiSCo Lazio: university residences", url: "https://laziodisco.it/servizi-attivi/residenze-universitarie/" },
        { label: "DiSCo Lazio: right-to-study call 2026/27 (English)", url: "https://laziodisco.it/wp-content/uploads/2026/07/BANDO-DIRITTO-ALLO-STUDIO-ENG-26-27.pdf" },
        { label: "Sapienza: student housing", url: "https://www.uniroma1.it/en/pagina/student-housing" },
        { label: "Tor Vergata: housing", url: "https://web.uniroma2.it/en/contenuto/housing" },
        { label: "Roma Tre: accommodation service", url: "https://www.uniroma3.it/en/services/services-for-students/daily-life/accommodation-service/" },
        { label: "Agenzia delle Entrate: registering a new lease", url: "https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/registrazione-di-un-nuovo-contratto/schedainfo-regime-ordinario" },
        { label: "Polizia di Stato: advice on rental scams", url: "https://poliziadistato.it/articolo/pdf/201563bd3ae8aee9a742259146" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Update note",
      text: "Last verified: October 2026. Dates for 2027/28 are projected from the 2026/27 call and must be confirmed in the new DiSCo call. Prices and housing services can change, so check the official pages before you apply or sign.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "DiSCo residence", value: "About EUR 200-298/month in 2026/27, deducted from the scholarship" },
        { label: "How to request it", value: "Only in the yearly DiSCo application" },
        { label: "Lease registration", value: "Within 30 days, by either party. Ask for proof" },
        { label: "Golden rule", value: "Never pay before seeing the room" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "The full path in brief" },
    {
      type: "ol",
      items: [
        "[Plan and calendar](article:study-in-italy)",
        "[Choose a university and apply](article:apply-university-rome)",
        "[Prepare and translate documents](article:documents-for-italy)",
        "[DiSCo scholarship](article:lazio-disco-scholarship)",
        "[Visa and blocked account](article:italy-student-visa)",
        "[Arrival in Rome](article:arriving-in-rome)",
        "Accommodation",
      ],
    },
  ],
};
