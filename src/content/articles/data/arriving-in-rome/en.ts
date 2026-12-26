import type { ArticleTranslation } from "../../types";

// Part 6 of the study-in-Rome series. French and Arabic mirror this structure (same heading ids, one figure, one table).
export const en: ArticleTranslation = {
  slug: "arriving-in-rome-as-a-student",
  title: "Residence Permit for Study in Italy: Arriving in Rome",
  shortTitle: "Residence Permit for Study",
  subtitle: "Your first 30 days as a Tunisian student: the permit kit, codice fiscale, enrolment, DiSCo and a first budget",
  seoTitle: "Residence Permit for Study in Italy: First 30 Days in Rome",
  metaDescription:
    "Apply for a residence permit for study in Italy within 8 working days: the EUR 116.46 post office kit, Questura fingerprints, codice fiscale and DiSCo steps.",
  imageAlt: "The Colosseum in Rome with a giant Italian flag hanging from its side and crowds in front",
  keywords: ["residence permit for study in Italy", "permesso di soggiorno per studio", "Italy student residence permit", "residence permit kit at the post office", "codice fiscale for students in Italy", "arriving in Rome as a student"],
  summary:
    "You apply for a residence permit for study in Italy within 8 working days of arrival, by sending the yellow-band kit from a post office with a Sportello Amico desk (about EUR 116.46 in 2026), and the codice fiscale is assigned with that application. With the post office receipt you then open an account, finalise enrolment at your university, send the enrolment papers to your bank in Tunisia and complete your DiSCo steps.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Important notice",
      text: "This guide is for information only and is not legal advice. Residence rules, fees and university procedures can change, so always check the official sources linked below before you pay or sign anything.",
    },
    { type: "p", text: "**You have landed in Rome with your study visa. What do you have to do, and in what order, during your first month?**" },
    {
      type: "p",
      text: "The short answer: within 8 working days of arrival, request your residence permit for study (permesso di soggiorno per studio) at a post office. Your codice fiscale comes with that application, and the post office receipt lets you open an account, finalise enrolment and complete your DiSCo steps.",
    },
    {
      type: "p",
      text: "This is part 6 of our [guide to studying in Italy for Tunisian students](article:study-in-italy). It starts where [the Italy student visa guide for Tunisian students](article:italy-student-visa) ends: your first 30 days in Rome, step by step.",
    },

    { type: "h2", id: "first-30-days", text: "1. What should you do in your first 30 days in Rome?" },
    {
      type: "p",
      text: "In your first 30 days in Rome, the residence permit for study comes first: send the post office kit within 8 working days, then open an account, finalise enrolment and complete your DiSCo steps, in this order:",
    },
    {
      type: "ol",
      items: [
        "Within 8 working days: send the residence permit kit from a post office.",
        "Only if a landlord or bank needs it sooner: get your codice fiscale at the Agenzia delle Entrate.",
        "Open a Postepay Evolution card or a bank account.",
        "Finalise enrolment at your university.",
        "Send the enrolment papers to your bank in Tunisia.",
        "DiSCo: upload the permit receipt, book a partner CAF, sign the ISEEUP, add your IBAN and PEC.",
        "Choose your health cover, then look for student work.",
      ],
    },

    { type: "h2", id: "residence-permit", text: "2. How do you apply for a residence permit for study in Italy?" },
    {
      type: "p",
      text: "You apply for the residence permit for study (permesso di soggiorno per studio) at a post office with a Sportello Amico desk, within **8 working days** of entering Italy ([Polizia di Stato](https://www.poliziadistato.it/articolo/225)). The application takes four steps: the kit, the documents, the payment and the Questura appointment.",
    },
    {
      type: "figure",
      src: "/blog/post-office-rome.webp",
      width: 1600,
      height: 1187,
      alt: "The central post office on Piazza di San Silvestro in Rome under a blue sky",
      caption: "Rome's central post office on Piazza di San Silvestro. The residence permit kit is handed in at a post office with a Sportello Amico desk.",
      credit: {
        text: "Photo: Frank C. Müller, Baden-Baden, CC BY-SA 3.0, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Rom_2013_014_Piazza_di_San_Silvestro_Ufficio_Postale_(fcm).jpg",
      },
    },
    { type: "h3", id: "step-postal-kit", text: "Step 1: get the yellow-band kit" },
    {
      type: "p",
      text: "Go to a post office with a **Sportello Amico** desk and ask for the residence permit kit, the envelope with a yellow band. [Poste Italiane](https://www.poste.it/guida-rilascio-e-rinnovo-permesso-di-soggiorno) explains how to fill it in. Write your name exactly as in your passport.",
    },
    { type: "h3", id: "step-kit-contents", text: "Step 2: put the right documents in the envelope" },
    {
      type: "ul",
      items: [
        "The completed application form from the kit.",
        "A copy of your passport, including the page with your visa.",
        "A copy of your health insurance, valid for the whole length of the permit, and proof of your means (your international office can confirm the full list).",
        "A EUR 16 revenue stamp (marca da bollo), bought at a tobacconist.",
      ],
    },
    { type: "h3", id: "step-pay-receipt", text: "Step 3: pay and keep the receipt" },
    {
      type: "fees",
      title: "What the residence permit application costs at the post office",
      text: "For a permit of more than 1 year and up to 2 years the contribution is EUR 50, so the total becomes EUR 126.46. Ask at the counter which payment methods are accepted.",
      feeIds: ["permit-stamp", "permit-postal", "permit-card", "permit-contribution-1y"],
      total: true,
      hub: true,
    },
    {
      type: "p",
      text: "The post office clerk gives you a **receipt** with a username and password. Keep the receipt with your passport: your university, the bank and DiSCo will ask for it.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Carry the receipt everywhere",
      text: "From now on, show the **receipt (ricevuta)** together with your passport whenever you ask for a service: opening a bank account, a SIM contract, the codice fiscale, a job contract, DiSCo. Until the permit card arrives, the receipt is what proves you applied. Keep the original safe and carry a copy as well.",
    },
    { type: "h3", id: "step-questura", text: "Step 4: go to the Questura for fingerprints" },
    {
      type: "p",
      text: "At the post office you also receive a convocation letter with your appointment at the Questura, where your fingerprints are taken. Check the status of your permit on the [Polizia di Stato permit portal](https://questure.poliziadistato.it/stranieri/) with your receipt details. The Polizia di Stato gives about 60 days for processing. Sapienza warns it can take about 90.",
    },
    {
      type: "figure",
      src: "/blog/questura-verbania.webp",
      width: 1600,
      height: 1067,
      alt: "The Questura building in Verbania, Italy, with the Italian and European flags at the entrance",
      caption: "A Questura (provincial police headquarters), the office that handles residence permits.",
      credit: {
        text: "Photo: Francoerbi, CC0, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Verbania_Questura_del_VCO.jpg",
      },
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not leave Italy before you have the permit",
      text: "The Italian Embassy in Tunis advises students not to leave Italy until the residence permit is issued.",
    },
    {
      type: "p",
      text: "Sapienza students can get help on campus: its [residence permit page](https://www.uniroma1.it/en/pagina/residence-permit-study-purposes) lists the campus police desk and the Questura immigration office (Via Teofilo Patini 23).",
    },

    {
      type: "p",
      text: "Once you have a lease and your permit receipt, you can also register your residence at the Rome anagrafe, a separate step explained in [how to apply for residenza in Rome](article:residenza-rome). For the form itself, follow [the box-by-box guide to the dichiarazione di residenza](article:residence-form-rome).",
    },

    { type: "h2", id: "codice-fiscale", text: "3. How do you get a codice fiscale as a student in Italy?" },
    {
      type: "p",
      text: "Usually you do not request the codice fiscale: the Questura assigns it with your residence permit application. The codice fiscale is your Italian tax code, needed for a lease, a bank or a phone contract.",
    },
    {
      type: "p",
      text: "If you need it earlier, go to any **Agenzia delle Entrate** office with form AA4/8 and your passport with the visa. The [Agenzia delle Entrate leaflet for foreign citizens](https://www.agenziaentrate.gov.it/portale/documents/20143/233505/Folder_CodiceFiscaleStranieri_08+03+23.pdf/218dc638-ced1-3b2d-f5f2-912686b1f7fe?t=1682082253716) explains the procedure. At Sapienza, the HELLO desk can help you with the forms.",
    },

    { type: "h2", id: "bank-account", text: "4. Why do you need an IBAN in your first weeks?" },
    {
      type: "p",
      text: "You need an Italian IBAN in your first weeks because DiSCo, your rent and any salary all go through it.",
    },
    {
      type: "p",
      text: "Your options are a bank (Intesa Sanpaolo and others), an online account (Revolut, Wise) or the Postepay Evolution prepaid card with an IBAN. Banks ask for your codice fiscale. The documents, the order to try them in and what to do if a branch refuses are in [how to open a bank account in Italy as a student](article:bank-account-italy-student).",
    },
    {
      type: "fees",
      title: "Postepay Evolution costs",
      feeIds: ["postepay-issue", "postepay-year"],
    },
    {
      type: "p",
      text: "According to the [Banca d'Italia](https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/il-conto-di-base/index.html), anyone legally staying in the EU has the right to a basic account (conto di base), and its August 2026 guidance tells banks to accept the residence permit receipt for this account.",
    },

    { type: "h2", id: "finalise-enrolment", text: "5. How do you finalise enrolment and your DiSCo file after arrival?" },
    {
      type: "p",
      text: "Enrolment at a Rome university is complete only once the university has checked your original documents, and Sapienza, Tor Vergata and Roma Tre each organise that check differently:",
    },
    {
      type: "callout",
      tone: "note",
      title: "Enrolment and the receipt",
      text: "To finalise enrolment, bring the receipt if you already have it: it helps, but in my experience the university does not require it.",
    },
    {
      type: "ul",
      items: [
        "**Sapienza**: send your permit receipt to the [International Student Office](https://www.uniroma1.it/en/pagina/international-student-office), then book the check of your original documents.",
        "**Tor Vergata**: show your visa, originals and permit (or receipt) at the International Students Office, then pay the first instalment ([documents required](https://www-2023.studenti.uniroma2.it/en/documenti-richiesti-per-liscrizione-con-titolo-estero/)).",
        "**Roma Tre**: book an appointment at the foreign-qualifications office, Via Ostiense 129, and bring your originals ([non-EU enrolment](https://portalestudente.uniroma3.it/en/enrollment/enrollment-with-a-foreign-qualification/non-eu-citizens/)).",
      ],
    },
    { type: "h3", id: "unlock-transfers", text: "Unlock the monthly transfers from Tunisia" },
    {
      type: "p",
      text: "Once you are enrolled, send the enrolment papers to your bank in Tunisia. The bank can then let your parents transfer up to **4,000 TND a month** (about EUR 1,188 at the BCT rate of 7 October 2026), as explained in the [blocked account section](article:italy-student-visa#blocked-account).",
    },
    { type: "h3", id: "disco-after-arrival", text: "Complete your DiSCo steps" },
    {
      type: "ul",
      items: [
        "Upload your residence permit or the post office receipt in your DiSCo Profile by about 1 December if you requested housing, otherwise by about 10 February (check the 2027/28 call).",
        "Book an appointment at a [DiSCo partner CAF](https://laziodisco.it/wp-content/uploads/2025/06/CAF-convenzionati-nel-Lazio-1.pdf) and sign your ISEEUP by about 10 December (check the 2027/28 call).",
        "Add your IBAN and a PEC (certified email) address in your Profile.",
      ],
    },
    {
      type: "p",
      text: "If the ISEEUP is done correctly, the first payments follow. See [when DiSCo pays the scholarship](article:lazio-disco-scholarship#payments).",
    },
    { type: "h3", id: "health-cover", text: "Choose your health cover" },
    {
      type: "p",
      text: "You do not have to register with the national health service (SSN), which costs about EUR 700 a year ([Tor Vergata, 2024](https://web.uniroma2.it/en/contenuto/health-insurance)): private health insurance valid in Italy for the whole length of your permit is accepted instead. In my experience, a health insurance policy taken in Tunisia, for example through your Tunisian bank when you open your study file, replaces the EUR 700 SSN registration. Check that it covers Italy for the whole permit period. Check the current SSN amount with your ASL or university.",
    },
    {
      type: "fees",
      title: "SSN registration fee (only if you choose it)",
      feeIds: ["ssn-voluntary"],
    },

    { type: "h2", id: "first-month-budget", text: "6. How much money do you need for your first month in Rome?" },
    {
      type: "p",
      text: "Your first month in Rome runs on the installation allowance: your bank in Tunisia can send up to **6,000 TND** per academic year (about EUR 1,782 at the BCT rate of 7 October 2026). The monthly transfers only start after your enrolment papers reach the bank, so the installation allowance must last until then.",
    },
    {
      type: "figure",
      src: "/blog/tram-rome.webp",
      width: 1600,
      height: 1067,
      alt: "A green and silver line 8 tram at Largo di Torre Argentina in Rome",
      caption: "A line 8 tram at Largo di Torre Argentina. Check ATAC's current price for a monthly pass before you plan your budget.",
      credit: {
        text: "Photo: Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Roma_ATAC_tram_04_2016_6386.JPG",
      },
    },
    {
      type: "table",
      caption: "How to spend the 6,000 TND installation allowance carefully (only the first three amounts are confirmed).",
      head: ["Item", "Cost", "Tip"],
      rows: [
        ["Residence permit kit", "About EUR 116 (confirmed)", "Pay it first, in your first week."],
        ["Postepay Evolution", "EUR 5 + EUR 19 a year (confirmed)", "Gives you an IBAN for DiSCo and rent."],
        ["Public transport pass", "EUR 35 a month or EUR 250 a year (confirmed)", "Check student offers on the ATAC website."],
        ["SIM card and first month", "Check current prices", "Compare offers before you buy."],
        ["Food for the month", "Check current prices", "Cook at home. DiSCo meals start only once the grant is assigned."],
        ["Room: first rent and deposit", "Check current prices", "Budget the first rent and the deposit together."],
        ["Emergency reserve", "10 to 15% of the allowance", "Do not touch it unless you have to."],
      ],
    },
    {
      type: "fees",
      title: "Rome public transport passes (ATAC)",
      feeIds: ["atac-monthly", "atac-annual"],
    },
    {
      type: "p",
      text: "Buy second-hand on [Subito](https://www.subito.it): furniture, a bike, books. And never pay a room deposit before you have seen the room. Read [how to avoid student housing scams in Rome](article:student-housing-rome#avoid-scams).",
    },

    { type: "h2", id: "student-work", text: "7. Can you work with a student residence permit in Italy?" },
    {
      type: "p",
      text: "Yes, within limits: a residence permit for study allows up to **20 hours a week**, for a maximum of **1,040 hours a year** ([DPR 394/1999, art. 14](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1999-08-31;394~art14)). You can start working with the permit receipt (ricevuta) while you wait for the card.",
    },
    {
      type: "p",
      text: "Where to look (Subito, Indeed, temp agencies, university job offices), how to post your profile and how to spot fake offers: see [how to find student jobs in Rome](article:student-jobs-rome).",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Avoid undeclared work",
      text: "Undeclared work (lavoro nero) leaves you without insurance or legal protection. Read the [Ministry of Labour page on labour exploitation](https://www.lavoro.gov.it/temi-e-priorita/immigrazione/focus-on/contrasto-allo-sfruttamento-lavorativo-e-al-caporalato/pagine/default) and ask for a written contract.",
    },

    {
      type: "faq",
      id: "faq",
      title: "Frequently asked questions",
      items: [
        {
          q: "How many days do I have to apply for the permesso di soggiorno?",
          a: "8 working days from your arrival in Italy, according to the Polizia di Stato. You apply by sending the yellow-band residence permit kit from a post office with a Sportello Amico desk, with a copy of your passport and visa, your health insurance, proof of your means and a EUR 16 revenue stamp. The post office receipt then proves you applied until the permit card arrives.",
        },
        {
          q: "How much does the residence permit for study cost?",
          a: "About EUR 116.46 at the post office for a permit of 3 to 12 months: a EUR 16 revenue stamp, a EUR 30 postal fee and a EUR 70.46 bollettino (amounts checked October 2026). For a permit of more than 1 year and up to 2 years, the contribution is EUR 50, so the total becomes EUR 126.46. Ask at the counter which payment methods are accepted.",
        },
        {
          q: "How do I get a codice fiscale in Rome?",
          a: "Usually you do not request it: the Questura assigns the codice fiscale with your residence permit application. If a landlord or a bank needs the codice fiscale earlier, go to any Agenzia delle Entrate office with form AA4/8 and your passport with the visa. At Sapienza, the HELLO desk can help you fill in the forms.",
        },
        {
          q: "What can I do with the residence permit receipt?",
          a: "The residence permit receipt (ricevuta) proves you applied for the permit until the card arrives. Show the receipt together with your passport to open a bank account, sign a SIM contract, get the codice fiscale, sign a job contract and complete your DiSCo steps. Keep the original receipt safe and carry a copy with you.",
        },
        {
          q: "Can I travel back to Tunisia while I wait for my permit?",
          a: "It is not advised: the Italian Embassy in Tunis advises students not to leave Italy until the residence permit is issued. The Polizia di Stato gives about 60 days for processing and Sapienza warns it can take about 90, so plan trips home for after you collect your permit.",
        },
        {
          q: "How long does it take to get the student residence permit?",
          a: "About 60 days according to the Polizia di Stato, although Sapienza warns it can take about 90 days. After you send the kit, you go to the Questura appointment in your convocation letter to give your fingerprints, and you can follow the status on the Polizia di Stato permit portal with your receipt details.",
        },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Official sources",
      items: [
        { label: "Polizia di Stato: residence permit for study", url: "https://www.poliziadistato.it/articolo/225" },
        { label: "Polizia di Stato: residence permit status check", url: "https://questure.poliziadistato.it/stranieri/" },
        { label: "Poste Italiane: issuing and renewing a residence permit", url: "https://www.poste.it/guida-rilascio-e-rinnovo-permesso-di-soggiorno" },
        { label: "Sapienza: residence permit for study purposes", url: "https://www.uniroma1.it/en/pagina/residence-permit-study-purposes" },
        {
          label: "Agenzia delle Entrate: codice fiscale for foreign citizens (leaflet)",
          url: "https://www.agenziaentrate.gov.it/portale/documents/20143/233505/Folder_CodiceFiscaleStranieri_08+03+23.pdf/218dc638-ced1-3b2d-f5f2-912686b1f7fe?t=1682082253716",
        },
        { label: "Banca d'Italia: the basic account (conto di base)", url: "https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/il-conto-di-base/index.html" },
        { label: "Poste Italiane: Postepay Evolution", url: "https://www.poste.it/carte-postepay/postepay-evolution" },
        { label: "Sapienza: International Student Office", url: "https://www.uniroma1.it/en/pagina/international-student-office" },
        { label: "Tor Vergata: documents required for enrolment with a foreign qualification", url: "https://www-2023.studenti.uniroma2.it/en/documenti-richiesti-per-liscrizione-con-titolo-estero/" },
        { label: "Roma Tre: enrolment for non-EU citizens", url: "https://portalestudente.uniroma3.it/en/enrollment/enrollment-with-a-foreign-qualification/non-eu-citizens/" },
        { label: "Tor Vergata: health insurance", url: "https://web.uniroma2.it/en/contenuto/health-insurance" },
        { label: "DiSCo Lazio: FAQ for international students (2026/27)", url: "https://laziodisco.it/bando-diritto-allo-studio-2026-2027/faq-studenti-internazionali/" },
        { label: "Banque Centrale de Tunisie: circular 2025-10", url: "https://www.bct.gov.tn/bct/siteprod/documents/Cir_2025_10_fr.pdf" },
        { label: "Normattiva: DPR 394/1999, art. 14 (student work)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1999-08-31;394~art14" },
        {
          label: "Italian Ministry of Labour: fighting labour exploitation",
          url: "https://www.lavoro.gov.it/temi-e-priorita/immigrazione/focus-on/contrasto-allo-sfruttamento-lavorativo-e-al-caporalato/pagine/default",
        },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Update note",
      text: "Last verified: October 2026. Amounts are those published in 2026. DiSCo dates are projected for 2027/28 and must be confirmed in the new call. Check the official pages before you pay or travel.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Residence permit", value: "Apply within 8 working days of arrival, at a post office" },
        { label: "Cost of the kit", value: "About EUR 116.46 (2026)" },
        { label: "Codice fiscale", value: "Assigned with the permit application, or earlier at the Agenzia delle Entrate" },
        { label: "Student work", value: "Up to 20 hours a week, 1,040 hours a year" },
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
        "Arrival in Rome",
        "[Accommodation](article:student-housing-rome)",
      ],
    },
  ],
};
