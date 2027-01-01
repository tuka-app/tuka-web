# tuka.app

The website for Tuka: a landing page, the privacy policy and where the app's data comes from, in Bulgarian (`/`, `/privacy/`, `/data/`) and English (`/en/`, `/en/privacy/`, `/en/data/`). Built with [Astro](https://astro.build) into static pages: no JavaScript in the browser, no cookies, no analytics, nothing loaded from other domains.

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
| `public/` | Copied as they are: `CNAME`, `.nojekyll`, `icon.svg`, `apple-touch-icon.png`, `turtle.svg`, the link previews (`og-*.png`), `robots.txt`, the fonts, and later `.well-known/` |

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

- The privacy policy here is the one in force, and the app opens `/privacy/` and `/en/privacy/`: keep those addresses. Keep the Bulgarian and English pages saying the same thing, change "в сила от" / "Effective" when the content changes, and keep it in step with what the app sends (`docs/analytics.md` in tuka-app/tuka). If the app starts collecting something new, it asks again (`TelemetryConsent.currentVersion`).
- Never put anything here that isn't meant to be public: the repository is public.
- Colours: the icon's teal (`#0F4C4A`), with its coral for "Тука!" (`#C43E1A`), on a pale mint. The app itself stays green. The landing page is light only; the privacy, data and 404 pages follow the device's light or dark setting.
- Font: Sofia Sans (SIL Open Font License, `public/fonts/OFL.txt`), served from this site, weights 400 to 900, Latin and Cyrillic. With `lang="bg"` it draws the Bulgarian letterforms.
- `icon.svg` (the favicon and the logo in each page's header) is the app's prod icon, `design/icon/svg/prod-icon.svg` in the app repository, with rounded corners. `apple-touch-icon.png` is its 180 px iOS export. Change them with the app's icon.
- The screens on the landing page are drawings with sample trains, and the note under them says so; keep it until real screenshots replace them.
