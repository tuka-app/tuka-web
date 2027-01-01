// The shape of one language's texts (bg.ts, en.ts).

export interface Texts {
  lang: 'bg' | 'en';
  /** For Open Graph. */
  locale: string;
  /** This language's addresses. */
  home: string;
  privacy: string;
  data: string;
  /** The other language: the switch's label and its addresses. */
  other: { label: string; lang: 'bg' | 'en'; home: string; privacy: string; data: string };
  name: string;
  title: string;
  description: string;
  ogImage: string;
  questionsLink: string;
  hero: { lines: [string, string]; answer: string; lead: string };
  soon: string;
  stores: { googlePlay: string; appStore: string; googlePlayShort: string; appStoreShort: string };
  map: {
    label: string;
    sofia: string;
    plovdiv: string;
    burgas: string;
    varna: string;
    ruse: string;
    late: string;
    from: string;
    to: string;
  };
  features: {
    title: string;
    board: {
      title: string;
      text: string;
      station: string;
      live: string;
      rows: { time: string; to: string; kind: string; status: string; late: boolean }[];
    };
    changes: {
      title: string;
      text: string;
      route: string;
      times: string;
      changes: string;
      legs: [Leg, Leg, Leg];
      end: string;
    };
    city: { title: string; text: string; label: string };
    stops: {
      title: string;
      text: string;
      /** The app's "Запазени" list, with real stops and lines. */
      heading: string;
      saved: { name: string; detail: string; rows: { line: string; colour: string; to: string; minutes: string }[] }[];
    };
    note: string;
  };
  points: { title: string; text: string }[];
  faq: { title: string; items: { q: string; a: string }[] };
  ask: { title: string; text: string };
  turtleAlt: string;
  footer: { privacy: string; data: string };
  /** The question about counting visits, and the footer's button that reopens it. */
  statistics: { label: string; question: string; note: string; privacy: string; no: string; yes: string; footer: string };
  privacyTitle: string;
  privacyDescription: string;
  dataTitle: string;
  dataDescription: string;
  notFound: { title: string; heading: string; back: string };
}

interface Leg {
  station: string;
  kind: string;
}
