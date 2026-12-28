import type { ArticleTranslation } from "../../types";

// French and Arabic mirror this structure (same heading ids, one figure, one fee box, two tables).
export const en: ArticleTranslation = {
  slug: "convert-tunisian-driving-licence-italy",
  title: "How to Convert a Tunisian Driving Licence in Italy",
  subtitle: "Who qualifies, the 1-year and 6-year limits, the documents and the official fee",
  seoTitle: "Convert a Tunisian Driving Licence in Italy: No Exam",
  metaDescription:
    "Convert a Tunisian driving licence in Italy without an exam: who qualifies, the 1-year and 6-year limits after residenza, the documents and the EUR 42.20 fee.",
  imageAlt: "The Colosseum in Rome with a giant Italian flag hanging from its side and crowds in front",
  keywords: ["convert Tunisian driving licence in Italy", "Tunisian driving licence Italy", "conversione patente tunisina", "drive in Italy with a Tunisian licence", "Italy Tunisia driving licence agreement", "TT 2112 form"],
  summary:
    "You can convert a valid Tunisian driving licence into an Italian one without a theory or practical exam if you got it before registering your residenza in Italy and you have been resident for less than 6 years. You apply at an Ufficio della Motorizzazione Civile with form TT 2112, a medical certificate and EUR 42.20 in fees, and your Tunisian licence stops being valid for driving in Italy one year after you become resident.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Important notice",
      text: "This guide is for information only and is not legal advice. It follows the Italy-Tunisia agreement and the ministry pages as read in December 2026. Offices can ask for extra papers, so confirm the list with your Motorizzazione before you pay for anything.",
    },
    { type: "p", text: "**You have a Tunisian licence and you live in Italy. Can you drive with it, and can you swap it for an Italian one without sitting the exam again?**" },
    {
      type: "p",
      text: "The short answer: yes to both, within two time limits. You can drive on the Tunisian licence for **one year** after you become resident, and you can convert it without an exam while you have been resident for **less than six years**.",
    },
    {
      type: "p",
      text: "The rules come from an [agreement between Italy and Tunisia](https://www.mit.gov.it/normativa/circolare-protocollo-18606-del-3062025) in force since 20 July 2025. It replaced the 2004 agreement and runs until 20 July 2030. Both limits count from your residenza, so it helps to know [how to apply for residenza in Rome](article:residenza-rome) first.",
    },

    { type: "h2", id: "who-can-convert", text: "1. Who can convert a Tunisian driving licence in Italy?" },
    {
      type: "p",
      text: "You can convert a Tunisian licence in Italy if you are registered as a resident, have been resident for less than 6 years when you apply, and got the licence before you became resident. The full list of conditions in the agreement is:",
    },
    {
      type: "ul",
      items: [
        "**You are resident in Italy.** The office needs your *residenza anagrafica*, not only an address.",
        "**Less than 6 years of residence** on the day you hand in the request.",
        "**The licence is still valid.** An expired licence is refused.",
        "**The licence was issued before your residenza.** A provisional licence counts only if it became permanent before that date.",
        "**It was not swapped from another country's licence** that Italy does not convert.",
        "**You have reached the Italian minimum age** for the category you ask for.",
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not take the Tunisian test after you register in Italy",
      text: "A licence obtained in Tunisia after you became resident in Italy cannot be converted. If you plan to pass the test during a summer at home, check the date of your residenza first.",
    },
    { type: "h3", id: "categories", text: "Which licence categories are converted?" },
    {
      type: "p",
      text: "The Motorizzazione decides the Italian category from official equivalence tables attached to the agreement. The ministry sends these tables to its offices, and we did not find them published. Websites contradict each other about lorry categories, so if you hold more than a car licence, ask the office before you book the medical visit.",
    },

    { type: "h2", id: "drive-before-converting", text: "2. Can you drive in Italy with a Tunisian licence?" },
    {
      type: "p",
      text: "Yes, a valid Tunisian licence lets you drive in Italy until one year after you become resident, as long as you also carry an international permit or an official Italian translation. This is article 135 of the [Italian road code](https://aci.gov.it/codice-della-strada/art-135/).",
    },
    {
      type: "table",
      caption: "Driving in Italy with a Tunisian licence (road code, art. 135, and agreement, art. 2).",
      head: ["Your situation", "Can you drive?"],
      rows: [
        ["Not resident yet, or resident for less than 1 year", "Yes, with the valid licence plus an international permit or an official Italian translation"],
        ["Same, but without the permit or translation", "Fine of EUR 408 to 1,634"],
        ["Resident for more than 1 year", "No. The licence is no longer valid for driving in Italy, and the police can fine you and take it"],
      ],
    },
    {
      type: "p",
      text: "The international permit must come from the country that issued the licence, so get it in Tunisia before you travel.",
    },
    {
      type: "figure",
      src: "/blog/anagrafe-rome.webp",
      width: 1375,
      height: 898,
      alt: "The Roman Temple of Portunus in front of the large brick anagrafe building on Via Luigi Petroselli in Rome",
      caption: "Rome's central anagrafe office. The date you become resident starts both the 1-year driving limit and the 6-year conversion limit.",
      credit: {
        text: "Photo: Indeciso42, Public domain, via Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Anagrafe_Roma.jpg",
      },
    },

    { type: "h2", id: "documents", text: "3. Which documents do you need for the conversion?" },
    {
      type: "p",
      text: "To convert a Tunisian licence you need form TT 2112, the original licence with a full copy, a recent medical certificate, the payment receipt, your ID, codice fiscale and residence permit, and a signed statement of when you became resident.",
    },
    {
      type: "table",
      caption: "Papers listed by the ministry and by the Motorizzazione offices of north-west Italy for Tunisian licences.",
      head: ["Document", "Notes"],
      rows: [
        ["Form TT 2112", "At the counter or online on the Portale dell'automobilista."],
        ["Tunisian licence", "Original to show, plus a full copy, front and back."],
        ["Medical certificate", "From an authorised doctor, dated within the last 3 months (6 months if a medical commission issues it)."],
        ["pagoPA receipt", "Tariff N003 for non-EU licences."],
        ["ID and codice fiscale", "Bring the originals and copies."],
        ["Residence permit", "The north-west offices also accept the post office receipt of a first request or renewal. They ask for it again when you collect the licence."],
        ["Residence statement", "A self-declaration with the date and place where you first became resident in Italy."],
        ["Signed privacy form", "Attached to the ministry circular. The office must keep it."],
      ],
    },
    { type: "h3", id: "translation", text: "Do you need a translation of the licence?" },
    {
      type: "p",
      text: "Not always. Under article 8 of the agreement the office **can** ask for an official translation, but it does not have to. The [north-west offices](https://www.dgtno.it/tunisia-documenti-necessari-per-richiedere-la-conversione-della-patente-di-guida-estera/) say it is not due unless they request it.",
    },
    { type: "h3", id: "rome-papers", text: "What does the Rome Motorizzazione ask for?" },
    {
      type: "p",
      text: "The [Rome office](https://motorizzazioneroma.eu/item.php?catid=2&itemid=4633) asks Tunisian licence holders for two things that some other offices do not: a consular certificate that your licence is authentic, stamped by the Prefettura, and 2 photos. This is its list as updated on 29 October 2026, on top of the papers above.",
    },
    {
      type: "table",
      caption: "Extra papers for a Tunisian licence at the Motorizzazione in Rome (page updated 29 October 2026).",
      head: ["Paper", "How to get it"],
      rows: [
        ["Consular certificate of authenticity", "From the Tunisian consulate or embassy in Italy. If it is not in Italian, have it translated."],
        ["Prefettura stamp on that certificate", "Take the signed original and a EUR 16 tax stamp to the [Prefettura of Rome](https://prefettura.interno.gov.it/it/prefetture/roma/legalizzazione-documenti), Via Stendhal 1. Appointment only, booked on prenotazioni.utgroma.it. It only stamps papers from consulates in the province of Rome."],
        ["2 recent photos", "Passport size, white background, head uncovered, not on thermal paper."],
        ["Sworn translation of the licence", "Rome requires it for Albania, Algeria, Andorra, Brazil and Ukraine. Tunisia is not on that list, but the page also names a translation among the general papers, so confirm it at the counter."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Show your licence at the counter first",
      text: "Rome accepts only the licence models named in the agreement and advises you to have the original checked before you apply. Do this before you pay for the certificate. The offices are at Via Salaria 1045 (Roma Nord) and Via del Fosso dell'Acqua Acetosa Ostiense 9 (Roma Sud).",
    },

    { type: "h2", id: "cost", text: "4. How much does the conversion cost?" },
    {
      type: "p",
      text: "The official fee to convert a non-EU licence is EUR 42.20, paid through pagoPA. The medical visit is extra: the doctor sets the price, and you also pay [EUR 16 through pagoPA](https://motorizzazioneroma.eu/item.php?catid=2&itemid=564) (code N019) for the certificate. In Rome, add EUR 16 for the Prefettura stamp. A driving school or agency costs more. Sicily, Valle d'Aosta, Trentino-Alto Adige and Friuli Venezia Giulia have their own tariffs.",
    },
    {
      type: "fees",
      title: "Licence conversion fee, tariff N003 (December 2026)",
      feeIds: ["licence-conversion-rights", "licence-conversion-stamps"],
      total: true,
      tnd: true,
    },

    { type: "h2", id: "steps", text: "5. How do you convert the licence step by step?" },
    {
      type: "steps",
      items: [
        { title: "Check your two dates", text: "Compare the date you became resident with the issue date of the licence. The licence must be older, and you must be under 6 years of residence." },
        { title: "Ask your office for its list", text: "Contact the Ufficio della Motorizzazione Civile (UMC) of your area. Ask about translation, photos, categories and appointments. In Rome, get the consular certificate and the Prefettura stamp at this point." },
        { title: "Do the medical visit", text: "Book an authorised doctor and keep the receipt of the visit. Do it close to your appointment, because it is only accepted for 3 months." },
        { title: "Pay and fill in form TT 2112", text: "Pay tariff N003 through pagoPA and print the receipt." },
        { title: "Hand in the request", text: "The office looks at your original licence and copies it. You keep the original while you wait." },
        { title: "Collect the Italian licence", text: "The office takes the Tunisian licence only when it gives you the Italian one, then returns it to the Tunisian consulate." },
      ],
    },
    {
      type: "p",
      text: "Keeping the Tunisian licence while you wait does not extend the one-year limit. If you became resident more than a year ago, do not drive until you hold the Italian licence.",
    },

    { type: "h2", id: "after-six-years", text: "6. What happens after 6 years of residence?" },
    {
      type: "p",
      text: "After 6 years of residence in Italy, a Tunisian licence can no longer be converted. The [ministry](https://www.mit.gov.it/conversione-patente-estera) says the request is refused, without even the option of a check exam, so you would have to pass the Italian licence exams like a new driver.",
    },

    {
      type: "faq",
      id: "faq",
      title: "Frequently asked questions",
      items: [
        {
          q: "Do I have to retake the driving test in Italy?",
          a: "No. Under article 4 of the agreement, Tunisian licence holders convert without a theory or practical exam. The exception is drivers with special needs who use a prosthesis or an adapted vehicle, who may have to show that they can drive it. You still need the medical certificate.",
        },
        {
          q: "Can an international student convert a Tunisian licence?",
          a: "Yes, if the student is registered as a resident in Italy. The agreement makes no difference between students and workers. Without residenza you cannot convert, but you can still drive on a valid Tunisian licence with an international permit or an official Italian translation.",
        },
        {
          q: "Do I lose my Tunisian licence?",
          a: "Yes, but only at the end. The office takes the original when it hands you the Italian licence, not before, and sends it back to the Tunisian authorities through the consulate.",
        },
        {
          q: "Am I a new driver again after the conversion?",
          a: "No. The agreement says that limits linked to how long you have held a licence are counted from the issue date of your original Tunisian licence, not from the date of the Italian one.",
        },
        {
          q: "Can I convert an expired Tunisian licence?",
          a: "No. The Tunisian licence must be valid when you apply. Check its expiry date well before the end of your first year in Italy.",
        },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Official sources",
      items: [
        { label: "Ministry of Infrastructure and Transport: converting a foreign licence", url: "https://www.mit.gov.it/conversione-patente-estera" },
        { label: "Ministry circular 18606 of 30 June 2025 on the Tunisia agreement, with its attachments", url: "https://www.mit.gov.it/normativa/circolare-protocollo-18606-del-3062025" },
        { label: "Italy-Tunisia agreement of 16 January 2025, Italian text (PDF)", url: "https://www.mit.gov.it/nfsmitgov/files/media/normativa/2025-07/TUNISIA_Accordo_versione_italiana.pdf" },
        { label: "Traffic police circular of 16 July 2025 on the agreement (PDF)", url: "https://prefettura.interno.gov.it/sites/default/files/27/2025-07/300_21650_17_07_2025.pdf" },
        { label: "Road code, art. 135 (ACI)", url: "https://aci.gov.it/codice-della-strada/art-135/" },
        { label: "Motorizzazione, north-west Italy: documents for a Tunisian licence", url: "https://www.dgtno.it/tunisia-documenti-necessari-per-richiedere-la-conversione-della-patente-di-guida-estera/" },
        { label: "Motorizzazione Roma: converting a non-EU licence", url: "https://motorizzazioneroma.eu/item.php?catid=2&itemid=4633" },
        { label: "Motorizzazione Roma: medical certificate for licences", url: "https://motorizzazioneroma.eu/item.php?catid=2&itemid=564" },
        { label: "Prefettura of Rome: legalisation of consular documents", url: "https://prefettura.interno.gov.it/it/prefetture/roma/legalizzazione-documenti" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Update note",
      text: "Written in December 2026 from the sources above. Fees, fines and office lists change. The agreement ends on 20 July 2030 unless it is renewed.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Exam", value: "None, except for adapted vehicles or prostheses" },
        { label: "Driving on the Tunisian licence", value: "Until 1 year after residenza, with permit or translation" },
        { label: "Deadline to convert", value: "Less than 6 years of residence" },
        { label: "Official fee", value: "EUR 42.20, medical visit not included" },
        { label: "Agreement", value: "20 July 2025 to 20 July 2030" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "The conversion in brief" },
    {
      type: "ol",
      items: [
        "[Register your residenza](article:residenza-rome)",
        "Check that the licence is valid and older than your residenza",
        "Ask your Motorizzazione for its list of papers",
        "Do the medical visit and pay EUR 42.20",
        "Hand in form TT 2112 with your documents",
        "Swap the Tunisian licence for the Italian one",
      ],
    },
  ],
};
