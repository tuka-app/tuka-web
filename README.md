# tuka.app

The website for Tuka: a landing page, the privacy policy and where the app's data comes from, in Bulgarian (`/`, `/privacy/`, `/data/`) and English (`/en/`, `/en/privacy/`, `/en/data/`). Built with [Astro](https://astro.build) into static pages: no cookies and nothing loaded from other domains. The one script asks whether visits may be counted, and loads PostHog only after "Да" (see Statistics).

## Running and building

Needs Node 22.23.4 or later.

```sh
npm ci            # once
npm run dev       # http://localhost:4321, reloads on save
npm run build     # the site, in dist/
npm run preview   # serves dist/ as it will be published
```

## Where things are

| Path | What |
|---|---|
| `src/i18n/bg.ts`, `src/i18n/en.ts` | Every text of the pages, one file per language |
| `src/config.ts` | `launched`: false shows "Скоро за Android и iPhone"; true shows the store buttons, and the build fails until both store links are filled in |
| `src/components/` | The landing page (`Landing.astro`, used by both languages), its drawn screens and the walking turtle, and the text pages (`Prose.astro`) |
| `src/content/privacy-*.html` | The privacy policy in force, word for word |
| `src/content/data-*.html` | Where the app's data comes from. Keep ЦГМ's credit and the CC BY 4.0 link (the licence requires them); state no licence for BDZ's data, which publishes none |
| `src/layouts/Base.astro`, `src/styles/global.css` | Head (canonical, `hreflang`, Open Graph), header, footer, fonts and colours |
| `src/components/StatisticsStrip.astro`, `src/scripts/statistics.ts` | The question about counting visits, and the gate in front of PostHog |
| `public/` | Copied as they are: `CNAME`, `.nojekyll`, `icon.svg`, `apple-touch-icon.png`, `turtle.svg`, the link previews (`og-*.png`), `robots.txt`, the fonts, and later `.well-known/` |

## Statistics

Visits are counted with PostHog, only for people who agree (brief: `docs/website-analytics.md` in tuka-app/tuka-app, private).

- A strip at the bottom of `/` and `/en/` asks "Може ли да броим посещенията?". Until "Да", PostHog's code isn't downloaded and nothing is sent. "Не" is final: nobody is asked again. Global Privacy Control or Do Not Track count as "Не", and the strip doesn't show.
- The answer is the one thing kept in the browser: `localStorage` key `tuka-statistics`, `yes` or `no`. A "Статистика" / "Statistics" button in every page's footer reopens the strip; "Не" after "Да" reloads the page, so PostHog is gone at once.
- After "Да", `posthog-js` (pinned, the slim build without external scripts, bundled here) runs in cookieless mode: no cookies, no identifier, no person profiles, nothing from PostHog's CDN; events go to `eu.i.posthog.com`. PostHog's cookieless mode ignores its own opt-in and opt-out, so `statistics.ts` is the gate: no answer, no import and no `init`. Never call `identify()`.
- Events: `$pageview` on every page, and `store_clicked` (`store`: google_play or app_store; `place`: top or bottom) once the store buttons show. For links we post ourselves, add `?utm_source=…`; never a name or an email.
- The token is `PUBLIC_POSTHOG_TOKEN`, a repository variable (Settings > Secrets and variables > Actions > Variables) passed to the build in `deploy.yml`, project "Tuka Website" (cookieless tracking on in its settings, or PostHog drops the events). It is public by design. **Without it there is no strip, no footer button and no script**: the normal state for `npm run dev` and for a copy of this repository. The build warns when it is empty. To try it locally, `PUBLIC_POSTHOG_TOKEN=… npm run dev` with "Tuka Dev"'s token.
- The privacy policy's "Уебсайтът tuka.app" section describes this; change both together.

## Publishing

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main` (decided 30 Dec 2026; Settings > Pages > Source: GitHub Actions). There is no preview site: check a change locally with `npm run build` and `npm run preview` before merging. To go back to an earlier version, revert the change on `main`; the workflow publishes the result.

The custom domain is in `public/CNAME`. DNS is at Namecheap, beside the Proton Mail records:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www | tuka-app.github.io |

`.nojekyll` keeps the files as they are, including `.well-known/` once the app links need it (Android `assetlinks.json`, iOS `apple-app-site-association`).

## Changing it

- The privacy policy here is the one in force, and the app opens `/privacy/` and `/en/privacy/`: keep those addresses. Keep the Bulgarian and English pages saying the same thing, change "в сила от" / "Effective" when the content changes, and keep it in step with what the app sends (`docs/analytics.md` in tuka-app/tuka-app). If the app starts collecting something new, it asks again (`TelemetryConsent.currentVersion`).
- Never put anything here that isn't meant to be public: the repository is public.
- Colours: the icon's teal (`#0F4C4A`), with its coral for "Тука!" (`#C43E1A`), on a pale mint. The app itself stays green. The landing page is light only; the privacy, data and 404 pages follow the device's light or dark setting.
- Font: Sofia Sans (SIL Open Font License, `public/fonts/OFL.txt`), served from this site, weights 400 to 900, Latin and Cyrillic. With `lang="bg"` it draws the Bulgarian letterforms.
- `icon.svg` (the favicon and the logo in each page's header) is the app's prod icon, `design/icon/svg/prod-icon.svg` in the app repository, with rounded corners. `apple-touch-icon.png` is its 180 px iOS export. Change them with the app's icon.
- The screens on the landing page are drawings with sample trains, and the note under them says so; keep it until real screenshots replace them.
