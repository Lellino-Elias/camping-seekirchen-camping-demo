import type { CampsiteConfig } from "../types";

/**
 * Strandbad & Camping Seekirchen am Wallersee — Inhalte zu 100 % aus der eigenen
 * Quelle (raw/digest) abgeleitet. Tagescamping direkt am Ufer des Wallersees,
 * Salzburger Seenland. Du-Anrede durchgehend. Bilder ausschließlich von diesem Platz.
 */
const IMG = "/campsites/camping-seekirchen";

const seekirchen: CampsiteConfig = {
  name: "Strandbad & Camping Seekirchen",
  shortName: "Seekirchen",
  slug: "camping-seekirchen",
  ort: "Seekirchen am Wallersee",
  region: "Salzburger Seenland",
  brandKind: "Strandbad & Camping",
  see: "Wallersee",
  regionLong: "Salzburger Seenland · Salzburg · Österreich",

  theme: "editorial",
  heroVariant: "center",

  claim: "Strandbad und Stellplatz am selben Ufer",
  claimEmphasis: "am selben Ufer",
  intro:
    "Tagescamping direkt am Ufer des Wallersees: ebene Stellplätze mit Strom, das Strandbad mit Wasserrutsche und Spielplatz gleich nebenan, und nach Salzburg sind es nur 14 Kilometer.",

  logo: { src: `${IMG}/logo-454e5030fa.png`, alt: "Logo Strandbad & Camping Seekirchen am Wallersee" },

  statement: {
    text: "Hier liegt das Strandbad gleich neben dem Stellplatz — der Wallersee wird zum Vorgarten.",
    emphasis: "der Wallersee",
  },

  pillars: [
    {
      title: "Direkt am Wallersee",
      text: "Der Platz liegt unmittelbar am Ufer — ein Steg führt ins Wasser, und bis in die Stadt Seekirchen sind es nur wenige Gehminuten.",
      image: { src: `${IMG}/activity-b6aaa72d05.webp`, alt: "Steg in den Wallersee beim Strandbad & Camping Seekirchen" },
    },
    {
      title: "Gepflegte Sanitäranlagen",
      text: "Zwei beheizte Sanitärgebäude mit Waschmaschine und Trockner — sauber gehalten, komfortabel und nah an jedem Stellplatz.",
      image: { src: `${IMG}/amenity-4ebc018bdd.webp`, alt: "Beheiztes Sanitärgebäude am Campingplatz Seekirchen" },
    },
    {
      title: "Seminarraum mit Seeblick",
      text: "120 m² mit Panoramafenstern und Balkon über dem See — Raum für Yoga, Workshops und Seminare, stunden- oder tageweise buchbar.",
      image: { src: `${IMG}/activity-aba61f6bb9.webp`, alt: "120 m² großer Seminarraum mit Seeblick am Wallersee" },
    },
  ],

  usps: [
    "Direkt am Wallersee",
    "Strandbad inklusive",
    "100% WLAN am Platz",
    "Beheizte Sanitäranlagen",
    "24-Stunden-Kiosk",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Was macht den Tag am Wallersee aus?",
    headingEmphasis: "am Wallersee",
    intro:
      "Ein Platz mitten im Salzburger Seenland: kurze Wege ins Strandbad, 100 % WLAN am ganzen Platz, beheizte Sanitäranlagen und ein 24-Stunden-Kiosk mit über 160 Produkten.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/activity-fc77990b7f.webp`, alt: "Luftaufnahme: Strandbad & Camping Seekirchen direkt am Wallersee" },
  },

  camping: {
    heading: "Stellplätze direkt am Wasser",
    intro:
      "Großzügige Stellplätze mit Strom, Wasseranschluss und WLAN, dazu beheizte Sanitärgebäude und ein 24-Stunden-Kiosk — vom Platz sind es nur Schritte ins Strandbad.",
    features: [
      {
        title: "Großzügige Stellplätze am See",
        text: "Ebene Plätze mit Strom, Wasseranschluss und WLAN am gesamten Areal — vom Stellplatz führt der Weg direkt ins Strandbad und an den See.",
        image: { src: `${IMG}/hero-ca66477299.webp`, alt: "Luftaufnahme der Stellplätze am Wallersee" },
      },
      {
        title: "Zwei Sanitärgebäude",
        text: "In beiden Sanitärgebäuden findest du Waschmaschine und Trockner; im unteren Haus steht zusätzlich eine Entsorgungsstation für Chemie-WC und Wohnmobil bereit.",
        image: { src: `${IMG}/amenity-8dfd9952c6.webp`, alt: "Waschbereich im Sanitärgebäude des Campingplatzes Seekirchen" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an den Wallersee",
    modes: [
      { title: "Mit dem Auto", text: "Über die A1 Westautobahn bis zur Abfahrt Wallersee, dann der Beschilderung nach Seekirchen und zur Seestraße folgen." },
      { title: "Mit der Bahn", text: "Bahnhof Seekirchen am Wallersee an der Westbahn — vom Bahnhof sind es nur wenige Minuten ans Strandbad." },
      { title: "Flughafen Salzburg", text: "Der Flughafen Salzburg liegt rund 20 Fahrminuten entfernt — die Stadt selbst erreichst du in 14 Kilometern." },
    ],
  },

  galerie: {
    heading: "Sommertage am Wallersee",
    headingEmphasis: "Wallersee",
    intro: "Vom Bummelzug in die Stadt bis zum entspannten Ausklang im Seecafé — ein paar Eindrücke rund um den Platz.",
    tag: "April bis Oktober",
    images: [
      { src: `${IMG}/gallery-5ce319370f.webp`, alt: "Terrasse des Seecafé Glashaus am Wallersee" },
      { src: `${IMG}/gallery-edd6b1059a.webp`, alt: "Bummelzug WallerseeXpress Richtung Stadt Seekirchen" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Wallersee",
    headingEmphasis: "am Wallersee",
    intro: "Wähle Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit am Strandbad.",
    pricesArePlaceholder: false,
    priceNote:
      "Gesamt für 2 Erwachsene inkl. Stellplatz · zzgl. Strom € 4,50/Tag und Hund € 3 · Kinder 8–13 J. € 8, 4–7 J. € 6, bis 3 J. gratis — Tagespreise lt. Website.",
    highlight: { title: "Strandbad inklusive", text: "Wasserrutsche, Beachvolleyball und Spielplatz liegen gleich neben dem Platz." },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 36, perExtraGuest: 12 },
      { id: "zeltplatz", label: "Zeltplatz klein", perNight: 32, perExtraGuest: 12 },
    ],
  },

  kontakt: {
    coords: { lat: 47.902638, lng: 13.142509 },
    tel: "+43 6212 4088",
    telHref: "tel:+4362124088",
    mail: "info@camping-seekirchen.at",
    facebook: "https://www.facebook.com/StrandbadohneEintritt",
    adresse: "Seestraße 2 · 5201 Seekirchen am Wallersee · Salzburg",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Sanitär", href: "#camping" },
    ]},
    { label: "Eindrücke", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default seekirchen;
