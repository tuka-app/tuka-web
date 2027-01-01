// Every text of the English pages.
import type { Texts } from './texts';

export const en: Texts = {
  lang: 'en',
  locale: 'en_GB',
  home: '/en/',
  privacy: '/en/privacy/',
  data: '/en/data/',
  other: { label: 'Български', lang: 'bg', home: '/', privacy: '/privacy/', data: '/data/' },
  name: 'Tuka',
  title: 'Tuka – Bulgarian trains, live',
  description:
    '“Tuka” is Bulgarian for “here”. See BDZ trains and Sofia’s public transport live: where they are, how late they’re running and what leaves from your station.',
  ogImage: '/og-en.png',
  questionsLink: 'Questions',
  hero: {
    lines: ['When?', 'Where?'],
    answer: 'Tuka!',
    lead: '“Tuka” is Bulgarian for “here”. See BDZ trains and Sofia’s public transport live: where they are, how late they’re running and what leaves from your station.',
  },
  soon: 'Coming soon for Android and iPhone',
  stores: {
    googlePlay: 'Get it on Google Play',
    appStore: 'Download on the App Store',
    googlePlayShort: 'Google Play',
    appStoreShort: 'App Store',
  },
  map: {
    label: 'Map of Bulgaria with trains on the move',
    sofia: 'Sofia',
    plovdiv: 'Plovdiv',
    burgas: 'Burgas',
    varna: 'Varna',
    ruse: 'Ruse',
    late: '+7 min',
    from: 'From',
    to: 'To',
  },
  features: {
    title: 'From A to B, always in the know',
    board: {
      title: 'A board for every station',
      text: 'Which train leaves, where it’s going and how late it is. Save the stations and stops you travel from.',
      station: 'Plovdiv',
      live: 'Live',
      rows: [
        { time: '14:05', to: 'Sofia', kind: 'Fast', status: 'on time', late: false },
        { time: '14:20', to: 'Burgas', kind: 'Fast', status: '+7 min', late: true },
        { time: '14:42', to: 'Karlovo', kind: 'Passenger', status: 'on time', late: false },
        { time: '15:10', to: 'Svilengrad', kind: 'Passenger', status: '+12 min', late: true },
        { time: '15:30', to: 'Varna', kind: 'Fast', status: 'on time', late: false },
      ],
    },
    changes: {
      title: 'Trips with changes',
      text: 'Direct or with up to two changes. If a delay breaks your connection, the app shows it.',
      route: 'Sofia → Bansko',
      times: '08:10 – 15:05',
      changes: '2 changes',
      legs: [
        { station: 'Sofia', kind: 'Suburban' },
        { station: 'Iskar', kind: 'Fast' },
        { station: 'Septemvri', kind: 'Passenger' },
      ],
      end: 'Bansko',
    },
    city: {
      title: 'Sofia, live',
      text: 'Buses, trolleybuses and trams on the map. Tap a stop to see what’s on its way.',
      label: 'Map of Sofia with buses, trolleybuses and trams',
    },
    stops: {
      title: 'Your stops',
      text: 'Save the stops you use and see when the next buses, trolleybuses and trams arrive. Live.',
      heading: 'Saved',
      saved: [
        {
          name: 'bul. Cherni Vrah',
          detail: 'Stop 2763 · to zh.k. Mladost-1, Zooparka',
          rows: [
            { line: '83', colour: '#BE1E2D', to: 'to Zooparka', minutes: '3 min' },
            { line: '73', colour: '#27AAE1', to: 'to zh.k. Mladost-1', minutes: '9 min' },
            { line: '73', colour: '#27AAE1', to: 'to zh.k. Mladost-1', minutes: '26 min' },
          ],
        },
        {
          name: 'pl. Makedonia',
          detail: 'Stop 1282 · to kv. Manastirski Livadi - Zapad, zh.k. Ivan Vazov',
          rows: [
            { line: '7', colour: '#F7941D', to: 'to kv. Manastirski Livadi - Zapad', minutes: '2 min' },
            { line: '6', colour: '#F7941D', to: 'to zh.k. Ivan Vazov', minutes: '5 min' },
          ],
        },
      ],
    },
    note: 'The screens are illustrations with sample data.',
  },
  points: [
    { title: 'No ads', text: 'The free version has no ads. You watch the train, not banners.' },
    {
      title: 'Works offline',
      text: 'The timetable stays on your phone. Even in a tunnel, you know which station is next.',
    },
    {
      title: 'Asks first',
      text: 'We collect no statistics without your consent. We never send where you are or what you search for.',
    },
  ],
  faq: {
    title: 'Questions',
    items: [
      { q: 'When is it coming out?', a: 'There’s no date yet. When there is, you’ll see it here on tuka.app.' },
      {
        q: 'Is this the official BDZ app?',
        a: 'No. Tuka is an independent app that uses the public data on train running.',
      },
      {
        q: 'Can I buy a ticket?',
        a: 'No. Tuka shows when and where the train leaves from; you buy the ticket from the train operator.',
      },
      {
        q: 'Will there be other cities?',
        a: 'Version 1 covers trains and Sofia’s public transport. Over time we’ll add more cities and more ways to travel.',
      },
    ],
  },
  ask: {
    title: 'Ask Tuka.',
    text: 'When the train leaves, where it’s going and how late it is. No walking around the station looking for someone to ask.',
  },
  turtleAlt: 'The Tuka turtle',
  statistics: {
    label: 'Statistics',
    question: 'May we count visits?',
    note: 'No cookies, no ads.',
    privacy: 'Privacy',
    no: 'No',
    yes: 'Yes',
    footer: 'Statistics',
  },
  footer: {
    privacy: 'Privacy',
    data: 'Data',
  },
  privacyTitle: 'Privacy policy – Tuka',
  privacyDescription: 'What data the Tuka app uses, where it goes and what you can do about it.',
  dataTitle: 'Data – Tuka',
  dataDescription: 'Where the data in the Tuka app comes from.',
  notFound: { title: 'Page not found – Tuka', heading: 'Page not found', back: 'Home' },
};
