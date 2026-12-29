/* User-facing copy for both languages. One translation source per string.
 * Trusted markup markers inside copy:
 *   [[phrase]]  -> highlighter-marked phrase (never used inside ink sections)
 *   (built pages escape structured data separately)
 * Official identifiers (pharmacy name, holder, address, licence and registration
 * numbers, pharmacist names, manufacturer/brand/generic names, URL, phone, email)
 * are never translated; they live in assets/js/data.js.
 */

export const T = {
  en: {
    skip: "Skip to main content",
    langLabel: "Language",
    langEn: "EN",
    langHi: "हिंदी",
    langSwitchAria: "Choose a language",
    navAria: "Primary",
    nav: {
      licence: "Licence",
      pharmacists: "Pharmacists",
      stock: "Weekly stock",
      prices: "Price list",
      poster: "Poster",
      order: "The order"
    },
    headerCall: "Call to confirm",
    menuToggle: "Sections",
    menuClose: "Close",
    menuTitle: "All sections",
    menuNote: "Public record · no login · no app",
    menuCallLabel: "Corrections & stock confirmation",
    menuOrderNote: "Reference transcript · the signed original prevails.",
    brandNote: "public record",

    /* Hero + licence identity (R2) */
    heroKicker: "public pharmacy record",
    heroNoLogin: "No login required",
    heroLede:
      "Licence, pharmacists, weekly stock and medicine prices — kept in the open under the Uttar Pradesh FDA order dated 1 October 2026.",
    demoBadge: "Demonstration record · sample data",
    heroNote: "Fictional pharmacy. Sample data throughout.",
    licenceTitle: "Licence details",
    licenceTag: "As on the licence · Forms 20, 21, 20F",
    formLabels: {
      "Form 20": "Retail sale licence",
      "Form 21": "Wholesale licence",
      "Form 20F": "Hospital pharmacy licence"
    },
    holderLabel: "Licence holder",
    numbersLabel: "Licence numbers",
    premisesLabel: "Licensed premises",
    idFoot: "Public record · no login required",
    demoTag: "Demo",
    heroHand: "the year it was asked for",
    heroOrderNote: "Order dated 1 Oct 2026 · DPCO, paragraph 25",
    heroPhotoAlt:
      "Illustrative view of a pharmacy interior with medicine shelves and a counter",

    /* Dark statement scene */
    statementKicker: "why this page exists",
    statementTitlePre: "Your medicines, your records, ",
    statementTitleAccent: "in the open.",
    statementLede:
      "On 1 October 2026, the Food Safety and Drug Administration, Uttar Pradesh directed every pharmacy to publish its licence, pharmacist and weekly stock details — and hospital pharmacies to publish their price list. This is Awadh Hospital Pharmacy’s record, kept up to date in public.",
    statementQuote:
      "“Every retailer and dealer shall display the price list, as furnished by the manufacturer or importer, at a conspicuous place on the premises where he carries on business, so that it is easily accessible to any person wishing to see or know it.”",
    statementQuoteCite: "DPCO, 2013 · Paragraph 25",
    statementCta: "Read the order transcript",
    statementHand: "self-disclosure, in the public interest",
    statForms: "Licence forms",
    statFormsSub: "Forms 20, 21 and 20F",
    statPharmacists: "Appointed pharmacists",
    statPharmacistsSub: "Every pharmacist, listed inside",
    statStock: "Weekly stock lines",
    statStockSub: "{in} in stock · {low} low · {out} out",
    statPrices: "Price-list rows",
    statPricesSub: "Effective {date}",

    /* Method paragraph */
    methodKicker: "how to read this page",
    methodTitlePre: "A working record, kept ",
    methodTitleHl: "in the open",
    methodLead:
      "We publish what the order asks for: who holds the licence, who stands at the counter, [[what is on the shelves this week]], and [[what each medicine costs]]. When something changes, we correct it here and date it.",
    methodSign: "— the dispensary team, Gomti Nagar",

    /* Pharmacists (R3) */
    tutorKicker: "appointed pharmacists",
    tutorTitlePre: "Who is ",
    tutorTitleHl: "at the counter",
    tutorIntro:
      "Every pharmacist appointed by the pharmacy, with a State Pharmacy Council registration number and a photograph published with recorded consent.",
    tutorHand: "both registrations, printed in full",
    roleLabel: "Role",
    regLabel: "State Pharmacy Council registration no.",
    consentLabel: "Photo consent recorded",
    photoNote: "Stock photograph · illustrative only, demo mode",

    /* Weekly stock (R4, R5) */
    stockKicker: "weekly stock",
    stockTitlePre: "What is on the shelves, ",
    stockTitleHl: "this week",
    stockIntro:
      "A weekly sheet of what is on the shelves. Quantities move daily, so treat this list as a guide and call before you travel.",
    stockHand: "counted every Monday",
    lastUpdated: "Last updated",
    nextRefresh: "Next refresh",
    cadence: "Refreshed every Monday.",
    stockSearchLabel: "Search stock",
    stockSearchPlaceholder: "Search medicine, pack or category…",
    filterAll: "All",
    statusIn: "In stock",
    statusLow: "Low stock",
    statusOut: "Out of stock",
    colMedicine: "Medicine",
    colCategory: "Category",
    colStatus: "Status",
    stockCountTpl: "{shown} of {total} items shown",
    stockEmpty: "No medicines match your search and filters.",
    clear: "Clear search and filters",
    indicativeLead: "Stock is",
    indicativeStrong: "indicative — please call to confirm",
    indicativeTail: "before travelling. Stock moves daily.",
    stockDemo: "Sample stock data for demonstration, dated {date}.",

    /* Hospital price list (R6) */
    priceKicker: "hospital price list",
    priceTitlePre: "Every price, ",
    priceTitleHl: "on the page",
    priceTitlePost: ".",
    priceIntro:
      "Prices per pack in Indian Rupees. This pharmacy operates inside Awadh Multispeciality Hospital, so it publishes its price list in the format the order prescribes.",
    priceHand: "priced per pack",
    effectiveLabel: "Effective date",
    ptrTerm: "PTR — Price to Retail (Hospital)",
    ptrDef:
      "The rate at which the hospital pharmacy purchases medicines from the manufacturer or marketer.",
    ptrHand: "what the hospital pays",
    ptcTerm: "PTC — Price to Consumer",
    ptcDef: "The price fixed by the hospital pharmacy for sale to the patient.",
    ptcHand: "what you pay",
    priceSearchLabel: "Search price list",
    priceSearchPlaceholder: "Search manufacturer, brand or generic name…",
    colManufacturer: "Manufacturer name",
    colBrand: "Brand name",
    colGeneric: "Generic drug name",
    colPtr: "PTR: Price to Retail (Hospital)",
    colPtc: "PTC: Price to Consumer",
    priceCountTpl: "{shown} of {total} rows shown",
    priceEmpty: "No price-list rows match your search.",
    priceCaption: "Hospital price list, effective {date}",
    priceNote: "Prices are per pack, in Indian Rupees (INR), with two decimals.",
    priceDemo:
      "Fictional sample data — not an offer. The effective date is illustrative.",
    priceScrollLabel: "Hospital price list table, scrollable on narrower screens",
    priceScrollHint: "Scroll sideways to see all five columns.",

    /* Four words (Path) */
    fourKicker: "the whole record, in four words",
    fourTitleSr: "The public record in four words",
    fourNote: "follow a word back to its sheet",
    fourWords: [
      { label: "Licence", href: "#licence" },
      { label: "Pharmacists", href: "#pharmacists" },
      { label: "Stock", href: "#stock" },
      { label: "Prices", href: "#prices" }
    ],

    /* Counter poster / kit (R7) */
    posterKicker: "at the counter",
    posterTitlePre: "Print it. ",
    posterTitleHl: "Pin it up.",
    posterIntro:
      "A printable A4 poster for the counter. It carries the website URL, a QR code for this record, all licence numbers, the full address and the corrections line — in English and Hindi.",
    kitNotes: [
      "prints on one A4 sheet at 100%",
      "English and हिंदी on one poster",
      "carries all three licence numbers",
      "a URL anyone can type",
      "a QR that opens this record",
      "the corrections line and hours"
    ],
    posterOpen: "Open print view",
    posterBtnPrint: "Print poster",
    posterBtnPdf: "Download PDF (A4)",
    posterQrPng: "QR code · PNG",
    posterQrSvg: "QR code · SVG",
    posterCaption: "Counter poster preview · bilingual · A4 portrait",
    posterAlt:
      "Preview of the bilingual A4 counter poster for Awadh Hospital Pharmacy, with the public record URL and QR code.",

    /* Corrections (R8) */
    corrKicker: "spotted a slip?",
    corrTitlePre: "Corrections, straight ",
    corrTitleAccent: "from the counter.",
    corrIntro:
      "Call to report a wrong licence number, pharmacist detail, stock status or price — or to confirm stock before travelling.",
    corrPhoneLabel: "Corrections & stock confirmation",
    corrHoursLabel: "Hours",
    corrCall: "Call corrections",
    corrEmailLabel: "Written corrections",
    corrDemo:
      "Demo placeholder number — replace with the pharmacy’s own corrections line before going live.",
    corrEmailNote: "Placeholder address for records requests.",
    detailCallLabel: "Call or WhatsApp",
    detailCallSub: "Demo placeholder number.",
    detailHoursLabel: "Hours",
    detailHoursValue: "Monday–Saturday · 9:00 am – 6:00 pm",
    detailHoursSub: "Closed on Sundays.",
    detailWrittenLabel: "Written corrections",
    detailWrittenSub: "Placeholder address for records requests.",
    detailTravelLabel: "Before you travel",
    detailTravelValue: "Call to confirm stock",
    detailTravelSub: "Stock levels are indicative — please call to confirm.",

    /* Order promo */
    orderKicker: "why this record exists",
    orderTitle: "The UP FDA order, explained",
    orderIntro:
      "On 1 October 2026, the Food Safety and Drug Administration, Uttar Pradesh directed every pharmacy to publish its licence, pharmacist and weekly stock details online, and hospital pharmacies to publish their price list. Read the full order transcript with a map of where each direction is answered on this site.",
    orderBtn: "Read the order transcript",
    orderNote: "Reference transcript · the signed original prevails.",
    orderQuote:
      "“Every retailer and dealer shall display the price list … at a conspicuous place on the premises where he carries on business.”",
    orderQuoteCite: "DPCO, 2013 · Paragraph 25",

    /* Footer */
    footerTagline:
      "Public record for Awadh Hospital Pharmacy, Gomti Nagar, Lucknow.",
    footerColRecord: "This record",
    footerColResources: "Resources",
    footerColContact: "Contact",
    footerTrust: "No login · No cookies · No tracking",
    footerDisclosure:
      "Fictional pharmacy and fictional data. Not affiliated with the Government of Uttar Pradesh; not an official publication.",
    footerCopyright:
      "Awadh Hospital Pharmacy · Demo site · Updated {date}",
    footerLangLink: "Read this record in Hindi",
    footerOrder: "Order transcript",
    footerCorrections: "Corrections & stock confirmation",
    footerNote: "Kept like a tutor’s table: paper, ink, a highlighter and a red pen.",

    /* Order page */
    orderPageTitle:
      "Order dated 1 October 2026 — Reference transcript | Awadh Hospital Pharmacy",
    orderPageDesc:
      "Reference transcript of the Uttar Pradesh Food Safety and Drug Administration order dated 1 October 2026, with a map of where each direction is answered on the public record.",
    orderPageKicker: "reference document · UP FDA",
    orderPageH1Pre: "Order dated 1 ",
    orderPageH1Hl: "October 2026",
    orderPageSub:
      "Food Safety and Drug Administration, Uttar Pradesh · Letter No. F.S.D.A./A.K./2026-27/838",
    orderRefNote:
      "Reference transcript, not a facsimile. This page reproduces the order wording as supplied; formatting is adapted. Verify against the signed original — if anything differs, the signed original prevails. This is not an official Government of Uttar Pradesh publication and implies no government affiliation.",
    orderPrint: "Print this page",
    orderMapKicker: "from the order to this site",
    orderMapTitle: "Where each direction is answered",
    orderMapIntro:
      "Each direction in the order has an owner section on the public record. The order text itself is reproduced verbatim in English below.",
    orderMapColOrder: "Provision of the order",
    orderMapColWhere: "Where to find it on the public record",
    orderMapRows: [
      {
        provision: "DPCO, 2013, paragraph 25 — price list displayed at a conspicuous place",
        where: "Hospital price list",
        href: "pharmacy/#prices"
      },
      {
        provision: "Direction 1 — public website: licence details, appointed pharmacists, weekly stock",
        where: "Licence details · Appointed pharmacists · Weekly stock",
        href: "pharmacy/#licence"
      },
      {
        provision: "Direction 2 — information to be updated regularly",
        where: "Dated weekly stock and price list",
        href: "pharmacy/#stock"
      },
      {
        provision: "Direction 3 — hospital price list in the prescribed format, with PTR and PTC",
        where: "Hospital price list and definitions",
        href: "pharmacy/#prices"
      },
      {
        provision: "Direction 4 — website URL at the counter, app or QR code",
        where: "Counter poster & QR",
        href: "pharmacy/#poster"
      }
    ],
    orderTocTitle: "On this sheet",
    orderToc: [
      "DPCO, 2013 · Paragraph 25",
      "Direction 1 · Licence, pharmacists, stock",
      "Direction 2 · Regular updates",
      "Direction 3 · Price list",
      "Direction 4 · Counter URL and QR"
    ],
    orderTranscriptLabel: "the order, verbatim",
    orderTranscriptNote:
      "Official order wording, reproduced in English exactly as supplied. Formatting is adapted; this transcript is not a facsimile.",
    orderBack: "Back to the public record",
    orderFooterNote:
      "Reference transcript · Not an official Government of Uttar Pradesh publication.",
    orderPrintHeader: "Reference transcript · Order dated 1 October 2026 · UP FDA",
    orderNoteTitle: "Reference transcript, not a facsimile.",

    /* Poster page chrome */
    posterPageTitle: "Counter poster (A4, bilingual) — Awadh Hospital Pharmacy",
    posterPageDesc:
      "Printable bilingual A4 counter poster for Awadh Hospital Pharmacy with the public record URL, QR code, licence numbers, address and corrections phone.",
    posterToolbarKicker: "counter poster · A4 portrait",
    posterToolbarTitlePre: "Pin the record ",
    posterToolbarTitleHl: "at the counter",
    posterToolbarNote:
      "Print at 100% on A4. The poster is bilingual (English and Hindi) and carries the QR code and URL for the live public record. The language switch changes the surrounding page only.",
    posterToolbarHand: "one sheet, English and हिंदी",
    posterFootnoteEn:
      "Bilingual poster · A4 portrait (210 × 297 mm) · one page · QR verified against the canonical record URL.",
    posterFootnoteHi:
      "द्विभाषी पोस्टर · A4 पोर्ट्रेट (210 × 297 मिमी) · एक पृष्ठ · QR कैनोनिकल रिकॉर्ड URL से सत्यापित।",

    /* 404 */
    notFoundTitle: "Page not found",
    notFoundText: "This page does not exist on the public record.",
    notFoundBtn: "Go to the public record",
    notFoundHand: "this sheet is missing"
  },

  hi: {
    skip: "मुख्य सामग्री पर जाएँ",
    langLabel: "भाषा",
    langEn: "EN",
    langHi: "हिंदी",
    langSwitchAria: "भाषा चुनें",
    navAria: "मुख्य मेनू",
    nav: {
      licence: "लाइसेंस",
      pharmacists: "फार्मासिस्ट",
      stock: "साप्ताहिक स्टॉक",
      prices: "मूल्य सूची",
      poster: "पोस्टर",
      order: "आदेश"
    },
    headerCall: "पुष्टि के लिए कॉल करें",
    menuToggle: "अनुभाग",
    menuClose: "बंद करें",
    menuTitle: "सभी अनुभाग",
    menuNote: "सार्वजनिक रिकॉर्ड · लॉगिन नहीं · ऐप नहीं",
    menuCallLabel: "सुधार और स्टॉक की पुष्टि",
    menuOrderNote: "संदर्भ प्रतिलेख · हस्ताक्षरित मूल प्रति ही अंतिम है।",
    brandNote: "सार्वजनिक रिकॉर्ड",

    heroKicker: "सार्वजनिक फार्मेसी रिकॉर्ड",
    heroNoLogin: "लॉगिन की आवश्यकता नहीं",
    heroLede:
      "लाइसेंस, फार्मासिस्ट, साप्ताहिक स्टॉक और दवाओं की कीमतें — उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन के 1 अक्टूबर 2026 के आदेश के अंतर्गत जनहित में प्रकाशित।",
    demoBadge: "प्रदर्शन रिकॉर्ड · नमूना डेटा",
    heroNote: "काल्पनिक फार्मेसी। सभी विवरण नमूना डेटा हैं।",
    licenceTitle: "लाइसेंस विवरण",
    licenceTag: "लाइसेंस के अनुसार · फॉर्म 20, 21, 20F",
    formLabels: {
      "Form 20": "खुदरा विक्रय लाइसेंस",
      "Form 21": "थोक लाइसेंस",
      "Form 20F": "अस्पताल फार्मेसी लाइसेंस"
    },
    holderLabel: "लाइसेंस धारक",
    numbersLabel: "लाइसेंस नंबर",
    premisesLabel: "लाइसेंस प्राप्त परिसर",
    idFoot: "सार्वजनिक रिकॉर्ड · लॉगिन आवश्यक नहीं",
    demoTag: "डेमो",
    heroHand: "जिस साल यह आदेश आया",
    heroOrderNote: "आदेश दिनांक 1 अक्टूबर 2026 · DPCO, अनुच्छेद 25",
    heroPhotoAlt:
      "दवा की अलमारियों और काउंटर वाले फार्मेसी के भीतरी हिस्से का उदाहरण चित्र",

    statementKicker: "यह पृष्ठ क्यों है",
    statementTitlePre: "आपकी दवाइयाँ, आपका रिकॉर्ड, ",
    statementTitleAccent: "सबके सामने।",
    statementLede:
      "1 अक्टूबर 2026 को उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन ने सभी फार्मेसियों को लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक की जानकारी सार्वजनिक करने तथा अस्पताल फार्मेसियों को अपनी मूल्य सूची प्रकाशित करने का निदेश दिया। यह अवध हॉस्पिटल फार्मेसी का रिकॉर्ड है, जो सबके सामने अद्यतन रहता है।",
    statementQuote:
      "“Every retailer and dealer shall display the price list, as furnished by the manufacturer or importer, at a conspicuous place on the premises where he carries on business, so that it is easily accessible to any person wishing to see or know it.”",
    statementQuoteCite: "DPCO, 2013 · अनुच्छेद 25 · मूल पाठ अंग्रेज़ी में",
    statementCta: "आदेश का प्रतिलेख पढ़ें",
    statementHand: "सार्वजनिक हित में स्वयं प्रकटीकरण",
    statForms: "लाइसेंस फॉर्म",
    statFormsSub: "फॉर्म 20, 21 और 20F",
    statPharmacists: "नियुक्त फार्मासिस्ट",
    statPharmacistsSub: "प्रत्येक फार्मासिस्ट, भीतर सूचीबद्ध",
    statStock: "साप्ताहिक स्टॉक पंक्तियाँ",
    statStockSub: "{in} उपलब्ध · {low} सीमित · {out} अनुपलब्ध",
    statPrices: "मूल्य सूची पंक्तियाँ",
    statPricesSub: "प्रभावी {date}",

    methodKicker: "इस पृष्ठ को कैसे पढ़ें",
    methodTitlePre: "एक कामकाजी रिकॉर्ड, ",
    methodTitleHl: "सबके सामने",
    methodLead:
      "हम वही प्रकाशित करते हैं जो आदेश माँगता है: लाइसेंस किसके नाम पर है, काउंटर पर कौन है, [[इस सप्ताह अलमारियों में क्या है]], और [[हर दवा की कीमत क्या है]]। जब कुछ बदलता है, हम उसे यहीं सुधारते हैं और तारीख़ लिखते हैं।",
    methodSign: "— फार्मेसी टीम, गोमती नगर",

    tutorKicker: "नियुक्त फार्मासिस्ट",
    tutorTitlePre: "काउंटर पर ",
    tutorTitleHl: "फार्मासिस्ट",
    tutorIntro:
      "फार्मेसी द्वारा नियुक्त प्रत्येक फार्मासिस्ट — राज्य फार्मेसी परिषद पंजीकरण संख्या और दर्ज सहमति के साथ प्रकाशित तस्वीर के साथ।",
    tutorHand: "दोनों पंजीकरण, पूरे अंकित",
    roleLabel: "पद",
    regLabel: "राज्य फार्मेसी परिषद पंजीकरण संख्या",
    consentLabel: "तस्वीर के लिए सहमति दर्ज",
    photoNote: "स्टॉक तस्वीर · केवल उदाहरण हेतु, डेमो मोड",

    stockKicker: "साप्ताहिक स्टॉक",
    stockTitlePre: "इस सप्ताह अलमारियों में ",
    stockTitleHl: "क्या है",
    stockIntro:
      "इस सप्ताह उपलब्ध दवाइयों की सूची। मात्रा प्रतिदिन बदलती है, इसलिए इस सूची को केवल मार्गदर्शक मानें और यात्रा से पहले फोन करके पुष्टि करें।",
    stockHand: "हर सोमवार की गिनती",
    lastUpdated: "अंतिम बार अपडेट",
    nextRefresh: "अगला अपडेट",
    cadence: "हर सोमवार को अद्यतन किया जाता है।",
    stockSearchLabel: "स्टॉक खोजें",
    stockSearchPlaceholder: "दवा, पैक या श्रेणी खोजें…",
    filterAll: "सभी",
    statusIn: "स्टॉक में उपलब्ध",
    statusLow: "सीमित स्टॉक",
    statusOut: "स्टॉक में नहीं",
    colMedicine: "दवा",
    colCategory: "श्रेणी",
    colStatus: "स्थिति",
    stockCountTpl: "{total} में से {shown} पंक्तियाँ दिखाई गईं",
    stockEmpty: "आपकी खोज और फ़िल्टर से मेल खाती कोई दवा नहीं मिली।",
    clear: "खोज और फ़िल्टर हटाएँ",
    indicativeLead: "स्टॉक",
    indicativeStrong: "सांकेतिक है — पुष्टि के लिए कृपया फोन करें",
    indicativeTail: "और यात्रा से पहले पुष्टि कर लें। मात्रा प्रतिदिन बदलती है।",
    stockDemo: "प्रदर्शन के लिए नमूना स्टॉक डेटा, दिनांक {date}।",

    priceKicker: "अस्पताल मूल्य सूची",
    priceTitlePre: "हर कीमत, ",
    priceTitleHl: "सबके सामने",
    priceTitlePost: "।",
    priceIntro:
      "मूल्य प्रति पैक, भारतीय रुपयों में। यह फार्मेसी अवध मल्टीस्पेशलिटी हॉस्पिटल के परिसर में संचालित होती है, इसलिए आदेश में निर्धारित प्रारूप में अपनी मूल्य सूची प्रकाशित करती है।",
    priceHand: "मूल्य प्रति पैक",
    effectiveLabel: "प्रभावी तिथि",
    ptrTerm: "PTR — खुदरा विक्रेता मूल्य (अस्पताल)",
    ptrDef:
      "वह दर जिस पर अस्पताल फार्मेसी निर्माता/विपणक से दवाइयाँ खरीदती है।",
    ptrHand: "अस्पताल क्या चुकाता है",
    ptcTerm: "PTC — उपभोक्ता मूल्य",
    ptcDef: "वह मूल्य जो अस्पताल फार्मेसी रोगी को बिक्री के लिए तय करती है।",
    ptcHand: "आप क्या चुकाते हैं",
    priceSearchLabel: "मूल्य सूची खोजें",
    priceSearchPlaceholder: "निर्माता, ब्रांड या जेनेरिक नाम खोजें…",
    colManufacturer: "निर्माता का नाम",
    colBrand: "ब्रांड का नाम",
    colGeneric: "जेनेरिक दवा का नाम",
    colPtr: "PTR: खुदरा विक्रेता मूल्य (अस्पताल)",
    colPtc: "PTC: उपभोक्ता मूल्य",
    priceCountTpl: "{total} में से {shown} पंक्तियाँ दिखाई गईं",
    priceEmpty: "आपकी खोज से मेल खाती कोई मूल्य पंक्ति नहीं मिली।",
    priceCaption: "अस्पताल मूल्य सूची, प्रभावी {date}",
    priceNote: "मूल्य प्रति पैक, भारतीय रुपयों (INR) में, दो दशमलव स्थानों के साथ।",
    priceDemo:
      "काल्पनिक नमूना डेटा — यह कोई प्रस्ताव नहीं है। प्रभावी तिथि केवल उदाहरण के लिए है।",
    priceScrollLabel: "अस्पताल मूल्य सूची तालिका, संकरी स्क्रीन पर स्क्रॉल करने योग्य",
    priceScrollHint: "सभी पाँच कॉलम देखने के लिए बगल में स्क्रॉल करें।",

    fourKicker: "पूरा रिकॉर्ड, चार शब्दों में",
    fourTitleSr: "सार्वजनिक रिकॉर्ड, चार शब्दों में",
    fourNote: "किसी शब्द पर जाकर उसका अनुभाग खोलें",
    fourWords: [
      { label: "लाइसेंस", href: "#licence" },
      { label: "फार्मासिस्ट", href: "#pharmacists" },
      { label: "स्टॉक", href: "#stock" },
      { label: "मूल्य सूची", href: "#prices" }
    ],

    posterKicker: "काउंटर पर",
    posterTitlePre: "प्रिंट कीजिए, ",
    posterTitleHl: "दीवार पर लगाइए।",
    posterIntro:
      "काउंटर के लिए मुद्रण योग्य A4 पोस्टर। इसमें वेबसाइट URL, इस रिकॉर्ड का QR कोड, सभी लाइसेंस नंबर, पूरा पता और सुधार नंबर अंग्रेज़ी और हिंदी दोनों में दिए गए हैं।",
    kitNotes: [
      "एक ही A4 पन्ने पर, 100% पर प्रिंट",
      "एक ही पोस्टर पर अंग्रेज़ी और हिंदी",
      "तीनों लाइसेंस नंबर साथ",
      "आसानी से टाइप होने वाला URL",
      "QR सीधे यह रिकॉर्ड खोलता है",
      "सुधार नंबर और समय"
    ],
    posterOpen: "प्रिंट दृश्य खोलें",
    posterBtnPrint: "पोस्टर प्रिंट करें",
    posterBtnPdf: "PDF डाउनलोड करें (A4)",
    posterQrPng: "QR कोड · PNG",
    posterQrSvg: "QR कोड · SVG",
    posterCaption: "काउंटर पोस्टर पूर्वावलोकन · द्विभाषी · A4 पोर्ट्रेट",
    posterAlt:
      "अवध हॉस्पिटल फार्मेसी के द्विभाषी A4 काउंटर पोस्टर का पूर्वावलोकन, जिसमें सार्वजनिक रिकॉर्ड का URL और QR कोड है।",

    corrKicker: "कोई गलती दिखी?",
    corrTitlePre: "सुधार की बात, सीधे ",
    corrTitleAccent: "काउंटर से।",
    corrIntro:
      "गलत लाइसेंस नंबर, फार्मासिस्ट विवरण, स्टॉक स्थिति या मूल्य की सूचना देने के लिए — या यात्रा से पहले स्टॉक की पुष्टि के लिए — कॉल करें।",
    corrPhoneLabel: "सुधार और स्टॉक की पुष्टि",
    corrHoursLabel: "समय",
    corrCall: "सुधार के लिए कॉल करें",
    corrEmailLabel: "लिखित सुधार",
    corrDemo:
      "डेमो के लिए प्लेसहोल्डर नंबर — लाइव करने से पहले फार्मेसी का अपना सुधार नंबर लगाएँ।",
    corrEmailNote: "रिकॉर्ड संबंधी अनुरोधों के लिए प्लेसहोल्डर पता।",
    detailCallLabel: "कॉल या WhatsApp",
    detailCallSub: "डेमो प्लेसहोल्डर नंबर।",
    detailHoursLabel: "समय",
    detailHoursValue: "सोमवार–शनिवार · सुबह 9:00 – शाम 6:00",
    detailHoursSub: "रविवार बंद।",
    detailWrittenLabel: "लिखित सुधार",
    detailWrittenSub: "रिकॉर्ड संबंधी अनुरोधों के लिए प्लेसहोल्डर पता।",
    detailTravelLabel: "यात्रा से पहले",
    detailTravelValue: "स्टॉक की पुष्टि के लिए कॉल करें",
    detailTravelSub: "स्टॉक सांकेतिक है — पुष्टि के लिए कृपया फोन करें।",

    orderKicker: "यह रिकॉर्ड क्यों मौजूद है",
    orderTitle: "यूपी एफडीए आदेश, सरल भाषा में",
    orderIntro:
      "1 अक्टूबर 2026 को उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन ने सभी फार्मेसियों को लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक की जानकारी ऑनलाइन प्रकाशित करने तथा अस्पताल फार्मेसियों को मूल्य सूची प्रकाशित करने का निदेश दिया। पूरा आदेश पढ़ें और देखें कि इस साइट पर हर निदेश का उत्तर कहाँ है।",
    orderBtn: "आदेश का प्रतिलेख पढ़ें",
    orderNote: "संदर्भ प्रतिलेख · हस्ताक्षरित मूल प्रति ही अंतिम है।",
    orderQuote:
      "“Every retailer and dealer shall display the price list … at a conspicuous place on the premises where he carries on business.”",
    orderQuoteCite: "DPCO, 2013 · अनुच्छेद 25 · मूल पाठ अंग्रेज़ी में",

    footerTagline:
      "अवध हॉस्पिटल फार्मेसी, गोमती नगर, लखनऊ का सार्वजनिक रिकॉर्ड।",
    footerColRecord: "यह रिकॉर्ड",
    footerColResources: "संसाधन",
    footerColContact: "संपर्क",
    footerTrust: "लॉगिन नहीं · कुकीज़ नहीं · ट्रैकिंग नहीं",
    footerDisclosure:
      "काल्पनिक फार्मेसी और काल्पनिक डेटा। उत्तर प्रदेश सरकार से कोई संबंध नहीं; यह कोई आधिकारिक प्रकाशन नहीं है।",
    footerCopyright: "अवध हॉस्पिटल फार्मेसी · डेमो साइट · अद्यतन {date}",
    footerLangLink: "Read this record in English",
    footerOrder: "आदेश का प्रतिलेख",
    footerCorrections: "सुधार और स्टॉक की पुष्टि",
    footerNote: "एक अध्यापक की मेज़ की तरह: काग़ज़, स्याही, हाइलाइटर और लाल कलम।",

    orderPageTitle: "1 अक्टूबर 2026 का आदेश — संदर्भ प्रतिलेख | अवध हॉस्पिटल फार्मेसी",
    orderPageDesc:
      "उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन के 1 अक्टूबर 2026 के आदेश का संदर्भ प्रतिलेख, और इस साइट पर हर निदेश का उत्तर कहाँ है, इसकी तालिका।",
    orderPageKicker: "संदर्भ दस्तावेज़ · यूपी एफडीए",
    orderPageH1Pre: "आदेश दिनांक 1 ",
    orderPageH1Hl: "अक्टूबर 2026",
    orderPageSub:
      "खाद्य सुरक्षा एवं औषधि प्रशासन, उत्तर प्रदेश · पत्र संख्या F.S.D.A./A.K./2026-27/838",
    orderRefNote:
      "संदर्भ प्रतिलेख, प्रतिलिपि नहीं। यह पृष्ठ आदेश के शब्दों को प्राप्त रूप में दोहराता है; स्वरूपण अनुकूलित है। हस्ताक्षरित मूल प्रति से मिलान करें — किसी भी अंतर की स्थिति में हस्ताक्षरित मूल प्रति ही अंतिम होगी। यह उत्तर प्रदेश सरकार का आधिकारिक प्रकाशन नहीं है और सरकार से किसी संबंध का दावा नहीं करता।",
    orderPrint: "यह पृष्ठ प्रिंट करें",
    orderMapKicker: "आदेश से इस साइट तक",
    orderMapTitle: "हर निदेश का उत्तर कहाँ है",
    orderMapIntro:
      "आदेश के प्रत्येक निदेश के लिए सार्वजनिक रिकॉर्ड पर एक समर्पित अनुभाग है। आदेश का मूल पाठ नीचे अंग्रेज़ी में जैसा प्राप्त हुआ वैसा ही दिया गया है।",
    orderMapColOrder: "आदेश का प्रावधान",
    orderMapColWhere: "सार्वजनिक रिकॉर्ड पर कहाँ देखें",
    orderMapRows: [
      {
        provision: "DPCO, 2013, अनुच्छेद 25 — मूल्य सूची व्यवसाय के परिसर में दृश्य स्थान पर प्रदर्शित",
        where: "अस्पताल मूल्य सूची",
        href: "pharmacy/#prices"
      },
      {
        provision: "निदेश 1 — सार्वजनिक वेबसाइट: लाइसेंस विवरण, नियुक्त फार्मासिस्ट, साप्ताहिक स्टॉक",
        where: "लाइसेंस विवरण · नियुक्त फार्मासिस्ट · साप्ताहिक स्टॉक",
        href: "pharmacy/#licence"
      },
      {
        provision: "निदेश 2 — जानकारी नियमित रूप से अद्यतन की जाए",
        where: "तिथि सहित साप्ताहिक स्टॉक और मूल्य सूची",
        href: "pharmacy/#stock"
      },
      {
        provision: "निदेश 3 — निर्धारित प्रारूप में अस्पताल मूल्य सूची, PTR और PTC के साथ",
        where: "अस्पताल मूल्य सूची और परिभाषाएँ",
        href: "pharmacy/#prices"
      },
      {
        provision: "निदेश 4 — काउंटर पर वेबसाइट URL, ऐप या QR कोड",
        where: "काउंटर पोस्टर और QR",
        href: "pharmacy/#poster"
      }
    ],
    orderTocTitle: "इस पन्ने पर",
    orderToc: [
      "DPCO, 2013 · अनुच्छेद 25",
      "निदेश 1 · लाइसेंस, फार्मासिस्ट, स्टॉक",
      "निदेश 2 · नियमित अद्यतन",
      "निदेश 3 · मूल्य सूची",
      "निदेश 4 · काउंटर URL और QR"
    ],
    orderTranscriptLabel: "मूल आदेश (अंग्रेज़ी में, जैसा प्राप्त हुआ)",
    orderTranscriptNote:
      "आदेश का आधिकारिक पाठ केवल अंग्रेज़ी में, जैसा प्राप्त हुआ वैसा ही दिया गया है। स्वरूपण अनुकूलित है; यह प्रतिलेख प्रतिलिपि नहीं है और किसी आधिकारिक हिंदी अनुवाद का दावा नहीं करता।",
    orderBack: "सार्वजनिक रिकॉर्ड पर लौटें",
    orderFooterNote:
      "संदर्भ प्रतिलेख · उत्तर प्रदेश सरकार का आधिकारिक प्रकाशन नहीं।",
    orderPrintHeader: "संदर्भ प्रतिलेख · आदेश दिनांक 1 अक्टूबर 2026 · यूपी एफडीए",
    orderNoteTitle: "संदर्भ प्रतिलेख, प्रतिलिपि नहीं।",

    posterPageTitle: "काउंटर पोस्टर (A4, द्विभाषी) — अवध हॉस्पिटल फार्मेसी",
    posterPageDesc:
      "अवध हॉस्पिटल फार्मेसी के लिए मुद्रण योग्य द्विभाषी A4 काउंटर पोस्टर, जिसमें सार्वजनिक रिकॉर्ड का URL, QR कोड, लाइसेंस नंबर, पता और सुधार फोन है।",
    posterToolbarKicker: "काउंटर पोस्टर · A4 पोर्ट्रेट",
    posterToolbarTitlePre: "रिकॉर्ड ",
    posterToolbarTitleHl: "काउंटर पर लगाइए",
    posterToolbarNote:
      "A4 पर 100% पर प्रिंट करें। पोस्टर द्विभाषी (अंग्रेज़ी और हिंदी) है और इसमें लाइव सार्वजनिक रिकॉर्ड का QR कोड और URL है। भाषा बदलने से केवल आसपास का पृष्ठ बदलता है।",
    posterToolbarHand: "एक पन्ना, अंग्रेज़ी और हिंदी",
    posterFootnoteEn:
      "Bilingual poster · A4 portrait (210 × 297 mm) · one page · QR verified against the canonical record URL.",
    posterFootnoteHi:
      "द्विभाषी पोस्टर · A4 पोर्ट्रेट (210 × 297 मिमी) · एक पृष्ठ · QR कैनोनिकल रिकॉर्ड URL से सत्यापित।",

    notFoundTitle: "पृष्ठ नहीं मिला",
    notFoundText: "यह पृष्ठ सार्वजनिक रिकॉर्ड पर मौजूद नहीं है।",
    notFoundBtn: "सार्वजनिक रिकॉर्ड पर जाएँ",
    notFoundHand: "यह पन्ना गायब है"
  }
};
