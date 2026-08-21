export type Locale = "de" | "nl" | "sv" | "en";

export const localeLabels: Record<Locale, string> = {
  de: "Deutsch",
  nl: "Nederlands",
  sv: "Svenska",
  en: "English",
};

export const translations: Record<Locale, Record<string, string>> = {
  de: {
    // Hero
    "hero.subtitle": "Ädelfors Stugor",
    "hero.title": "Wir bauen kurz die Website um und sind bald wieder für sie da !",
    "hero.cta": "Wenn Sie buchen möchten, oder eine Frage haben, können Sie gerne hier unten Ihre Anfrage starten ↓",
    "hero.imgAlt": "Schwedische Landschaft",

    // Intro
    "intro.text": "Unsere Stugas liegen nur 30 m vom Fluss Emån entfernt, direkt an einem Wasserfall und inmitten der Wälder und Seen eines historischen Anwesens bei Ädelfors. Genießen Sie die Natur auf dem Emån – unseren Gästen steht ein Ruderboot kostenlos zur Verfügung. Die gemütlichen Häuser sind mit einem Kaminofen und einer Holzterrasse mit Gartenmöbeln ausgestattet. Bequeme Betten sorgen für einen erholsamen Schlaf.",

    // Cabin
    "cabin.guests": "Gäste",
    "cabin.bedrooms": "Schlafzimmer",
    "cabin.beds": "Betten",
    "cabin.husarstuga.desc": "Das Husarstuga, auf dem traditionsreichen Grundstück der Direktorenvilla von 1750, ist ein renoviertes Soldatenhaus. Es bietet Platz für 4(+1) Personen und liegt am Waldrand, nur 100 m vom Fluss Emån.",
    "cabin.skogstuga.desc": "Das charmante Ferienhaus Skogstuga bietet Platz für bis zu 4 Personen und ist mit einem gemütlichen Kaminofen sowie einer großen Terrasse mit Gartenmöbeln ausgestattet. Genießen Sie den herrlichen Blick auf den Wald.",

    // Amenities
    "amenity.heating": "Heizung",
    "amenity.kitchen": "Küche",
    "amenity.wifi": "WLAN",
    "amenity.parking": "Freies Parken",
    "amenity.fireplace": "Kaminofen",
    "amenity.terrace": "Terrasse",
    "amenity.noSmoking": "Rauchen nicht gestattet",
    "amenity.wardrobe": "Garderobe",
    "amenity.coffee": "Kaffeemaschine",
    "amenity.kettle": "Wasserkocher",

    // Contact
    "contact.title": "Kontakt",
    "contact.subtitle": "Wir helfen gern bei Verfügbarkeit, Wegbeschreibung oder Sonderwünschen.",
    "contact.reachUs": "So erreichen Sie uns (dieselben Angaben finden Sie auch in der Fußzeile der Website).",
    "contact.firstName": "Vorname",
    "contact.lastName": "Nachname",
    "contact.email": "E-Mail",
    "contact.message": "Ihre Nachricht",
    "contact.send": "Nachricht senden",
    "contact.or": "oder",
    "contact.inquiryFrom": "Anfrage von",

    // Footer
    "footer.company": "Ädelfors Consult AB · Malmvägen 1, 574 54 Holsbybrunn, Schweden",
  },
  nl: {
    "hero.subtitle": "Ädelfors Stugor",
    "hero.title": "We bouwen de website even om en zijn snel weer terug!",
    "hero.cta": "Wilt u boeken of heeft u een vraag? Start hieronder uw aanvraag ↓",
    "hero.imgAlt": "Zweeds landschap",

    "intro.text": "Onze stugas liggen slechts 30 m van de rivier Emån, direct bij een waterval en midden in de bossen en meren van een historisch landgoed bij Ädelfors. Geniet van de natuur op de Emån – onze gasten kunnen gratis gebruik maken van een roeiboot. De gezellige huisjes zijn uitgerust met een houtkachel en een houten terras met tuinmeubelen. Comfortabele bedden zorgen voor een heerlijke nachtrust.",

    "cabin.guests": "Gasten",
    "cabin.bedrooms": "Slaapkamers",
    "cabin.beds": "Bedden",
    "cabin.husarstuga.desc": "Het Husarstuga, op het historische terrein van de directeursvilla uit 1750, is een gerenoveerd soldatenhuis. Het biedt plaats aan 4(+1) personen en ligt aan de bosrand, slechts 100 m van de rivier Emån.",
    "cabin.skogstuga.desc": "Het charmante vakantiehuis Skogstuga biedt plaats aan maximaal 4 personen en is uitgerust met een gezellige houtkachel en een groot terras met tuinmeubelen. Geniet van het prachtige uitzicht op het bos.",

    "amenity.heating": "Verwarming",
    "amenity.kitchen": "Keuken",
    "amenity.wifi": "WiFi",
    "amenity.parking": "Gratis parkeren",
    "amenity.fireplace": "Houtkachel",
    "amenity.terrace": "Terras",
    "amenity.noSmoking": "Niet roken",
    "amenity.wardrobe": "Garderobe",
    "amenity.coffee": "Koffiezetapparaat",
    "amenity.kettle": "Waterkoker",

    "contact.title": "Contact",
    "contact.subtitle": "Wij helpen graag met beschikbaarheid, routebeschrijving of speciale wensen.",
    "contact.reachUs": "Zo bereikt u ons (dezelfde gegevens vindt u ook in de voettekst van de website).",
    "contact.firstName": "Voornaam",
    "contact.lastName": "Achternaam",
    "contact.email": "E-mail",
    "contact.message": "Uw bericht",
    "contact.send": "Bericht versturen",
    "contact.or": "of",
    "contact.inquiryFrom": "Aanvraag van",

    "footer.company": "Ädelfors Consult AB · Malmvägen 1, 574 54 Holsbybrunn, Zweden",
  },
  sv: {
    "hero.subtitle": "Ädelfors Stugor",
    "hero.title": "Vi bygger om webbplatsen och är snart tillbaka!",
    "hero.cta": "Vill du boka eller har du en fråga? Starta gärna din förfrågan här nedan ↓",
    "hero.imgAlt": "Svenskt landskap",

    "intro.text": "Våra stugor ligger bara 30 m från Emån, direkt vid ett vattenfall och mitt i skogarna och sjöarna på ett historiskt gods vid Ädelfors. Njut av naturen på Emån – våra gäster kan använda en roddbåt gratis. De mysiga stugorna är utrustade med kamin och en träaltan med trädgårdsmöbler. Bekväma sängar ger en god natts sömn.",

    "cabin.guests": "Gäster",
    "cabin.bedrooms": "Sovrum",
    "cabin.beds": "Sängar",
    "cabin.husarstuga.desc": "Husarstugan, på den anrika tomten till direktörsvillan från 1750, är ett renoverat soldattorp. Det rymmer 4(+1) personer och ligger vid skogsbrynet, bara 100 m från Emån.",
    "cabin.skogstuga.desc": "Den charmiga semesterstugan Skogstuga rymmer upp till 4 personer och har en mysig kamin samt en stor altan med trädgårdsmöbler. Njut av den härliga utsikten över skogen.",

    "amenity.heating": "Uppvärmning",
    "amenity.kitchen": "Kök",
    "amenity.wifi": "WiFi",
    "amenity.parking": "Gratis parkering",
    "amenity.fireplace": "Kamin",
    "amenity.terrace": "Altan",
    "amenity.noSmoking": "Rökning ej tillåten",
    "amenity.wardrobe": "Garderob",
    "amenity.coffee": "Kaffebryggare",
    "amenity.kettle": "Vattenkokare",

    "contact.title": "Kontakt",
    "contact.subtitle": "Vi hjälper gärna med tillgänglighet, vägbeskrivning eller speciella önskemål.",
    "contact.reachUs": "Så når du oss (samma uppgifter finns också i sidfoten på webbplatsen).",
    "contact.firstName": "Förnamn",
    "contact.lastName": "Efternamn",
    "contact.email": "E-post",
    "contact.message": "Ditt meddelande",
    "contact.send": "Skicka meddelande",
    "contact.or": "eller",
    "contact.inquiryFrom": "Förfrågan från",

    "footer.company": "Ädelfors Consult AB · Malmvägen 1, 574 54 Holsbybrunn, Sverige",
  },
  en: {
    "hero.subtitle": "Ädelfors Stugor",
    "hero.title": "We're briefly renovating the website and will be back soon!",
    "hero.cta": "Want to book or have a question? Feel free to start your inquiry below ↓",
    "hero.imgAlt": "Swedish landscape",

    "intro.text": "Our cabins are just 30 m from the Emån river, right next to a waterfall and surrounded by the forests and lakes of a historic estate near Ädelfors. Enjoy nature on the Emån – our guests can use a rowing boat free of charge. The cozy houses feature a wood-burning stove and a wooden terrace with garden furniture. Comfortable beds ensure a restful night's sleep.",

    "cabin.guests": "Guests",
    "cabin.bedrooms": "Bedrooms",
    "cabin.beds": "Beds",
    "cabin.husarstuga.desc": "The Husarstuga, on the historic grounds of the 1750 director's villa, is a renovated soldier's cottage. It accommodates 4(+1) guests and is located at the forest edge, just 100 m from the Emån river.",
    "cabin.skogstuga.desc": "The charming holiday home Skogstuga accommodates up to 4 guests and features a cozy wood-burning stove and a large terrace with garden furniture. Enjoy the wonderful forest views.",

    "amenity.heating": "Heating",
    "amenity.kitchen": "Kitchen",
    "amenity.wifi": "WiFi",
    "amenity.parking": "Free parking",
    "amenity.fireplace": "Wood stove",
    "amenity.terrace": "Terrace",
    "amenity.noSmoking": "No smoking",
    "amenity.wardrobe": "Wardrobe",
    "amenity.coffee": "Coffee maker",
    "amenity.kettle": "Kettle",

    "contact.title": "Contact",
    "contact.subtitle": "We're happy to help with availability, directions, or special requests.",
    "contact.reachUs": "How to reach us (the same details can be found in the website footer).",
    "contact.firstName": "First name",
    "contact.lastName": "Last name",
    "contact.email": "Email",
    "contact.message": "Your message",
    "contact.send": "Send message",
    "contact.or": "or",
    "contact.inquiryFrom": "Inquiry from",

    "footer.company": "Ädelfors Consult AB · Malmvägen 1, 574 54 Holsbybrunn, Sweden",
  },
};
