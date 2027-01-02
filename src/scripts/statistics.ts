// Visit counting, only for people who agree (docs/website-analytics.md in
// tuka-app/tuka-app). Until the answer is "yes", PostHog's code isn't even
// downloaded and nothing is sent. After "yes", PostHog runs cookieless: no
// cookies and no identifier in the browser. The one thing kept is the
// answer, under `tuka-statistics`.
//
// PostHog's cookieless mode ignores its own opt-in and opt-out calls, so
// this file is the gate: no answer, no import and no init.

type Answer = 'yes' | 'no';
type Store = 'google_play' | 'app_store';
type Place = 'top' | 'bottom';

const key = 'tuka-statistics';

function readAnswer(): Answer | null {
  try {
    const value = localStorage.getItem(key);
    return value === 'yes' || value === 'no' ? value : null;
  } catch {
    return null;
  }
}

function saveAnswer(answer: Answer): void {
  try {
    localStorage.setItem(key, answer);
  } catch {
    // Storage is blocked: the answer holds for this page only.
  }
}

/** Global Privacy Control or Do Not Track: counts as "no", and nobody is asked. */
function declinedByBrowser(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  const win = window as Window & { doNotTrack?: string };
  return nav.globalPrivacyControl === true || nav.doNotTrack === '1' || win.doNotTrack === '1';
}

interface Counter {
  capture(event: string, properties: Record<string, string>, options: { transport: 'sendBeacon' }): void;
}

let counter: Promise<Counter> | undefined;

function startCounting(token: string): Promise<Counter> {
  counter ??= import('posthog-js/dist/module.slim.no-external').then(({ posthog }) => {
    posthog.init(token, {
      api_host: 'https://eu.i.posthog.com',
      cookieless_mode: 'always',
      person_profiles: 'never',
      capture_pageview: true,
      capture_pageleave: false,
      autocapture: false,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      capture_exceptions: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
    });
    return posthog;
  });
  return counter;
}

function setUp(): void {
  const strip = document.querySelector<HTMLElement>('[data-statistics-strip]');
  const token = strip?.dataset.token ?? '';
  if (!strip || token === '' || declinedByBrowser()) return;

  const footerButton = document.querySelector<HTMLButtonElement>('[data-statistics-open]');
  const buttons = strip.querySelectorAll<HTMLButtonElement>('[data-answer]');

  const show = (answer: Answer | null) => {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.answer === answer));
    }
    strip.hidden = false;
    // Room at the end of the page, so the strip never covers the footer.
    document.body.style.paddingBottom = `${strip.offsetHeight}px`;
  };
  const hide = () => {
    strip.hidden = true;
    document.body.style.paddingBottom = '';
  };

  let answer = readAnswer();
  // Opened from the footer: stays until answered.
  let asked = false;
  if (answer === 'yes') void startCounting(token);
  else if (answer === null && strip.dataset.ask === 'true') askOnceScrolled();

  // On the landing page the question waits until the hero's button has
  // scrolled away above, and steps aside whenever it is back in view, so it
  // never covers the heading or the store buttons.
  function askOnceScrolled(): void {
    const hero = document.querySelector('[data-statistics-after]');
    if (!hero || !('IntersectionObserver' in window)) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (answer !== null) {
        watch.disconnect();
        return;
      }
      if (asked) return;
      const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
      if (scrolledPast) show(null);
      else hide();
    });
    watch.observe(hero);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const chosen = button.dataset.answer === 'yes' ? 'yes' : 'no';
      saveAnswer(chosen);
      asked = false;
      hide();
      if (chosen === 'yes') {
        void startCounting(token);
      } else if (counter) {
        // "No" after "yes": reloading drops PostHog at once.
        location.reload();
      }
      answer = chosen;
    });
  }

  if (footerButton) {
    footerButton.hidden = false;
    footerButton.addEventListener('click', () => {
      asked = true;
      show(answer);
    });
  }

  // A press on a store button, counted only while counting.
  document.addEventListener('click', (event) => {
    if (!counter) return;
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-store]');
    if (!link) return;
    const store = link.dataset.store as Store;
    const place = link.dataset.place as Place;
    void counter.then((c) => c.capture('store_clicked', { store, place }, { transport: 'sendBeacon' }));
  });
}

setUp();
