# tuka.app

The website for Tuka: a landing page and the privacy policy, in Bulgarian (`/`, `/privacy/`) and English (`/en/`, `/en/privacy/`). Plain HTML and one stylesheet; no build step, no scripts, no cookies, no analytics.

Hosted on GitHub Pages from `main` (decided 30 Dec 2026), with the custom domain in `CNAME`. DNS is at Namecheap, beside the Proton Mail records:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www | tuka-app.github.io |

`.nojekyll` makes Pages serve files as they are, including `.well-known/` once the app links need it (Android `assetlinks.json`, iOS `apple-app-site-association`).

## Changing it

- Check a change locally (`python3 -m http.server`, then http://localhost:8000) before merging: there is no preview site. Pushing to `main` publishes it.
- The privacy policy here is the one in force. Keep the Bulgarian and English pages saying the same thing, change "в сила от" / "Effective" when the content changes, and keep it in step with what the app sends (`docs/analytics.md` in tuka-app/tuka). If the app starts collecting something new, it asks again (`TelemetryConsent.currentVersion`).
- Never put anything here that isn't meant to be public: the repository is public.
- `icon.svg` (the favicon and the logo in each page's header; larger on the landing pages) is the app's prod icon, `design/icon/svg/prod-icon.svg` in the app repository, with rounded corners. `apple-touch-icon.png` is its 180 px iOS export. Change them with the app's icon. The site's colours stay the app's green; the turtle's colours are for the turtle only.
