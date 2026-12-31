# RENGI S.A.S. website

Static site served by GitHub Pages at https://rengisas.com.

- `index.html`: company site (Spanish + English). Fonts: Unbounded and Manrope, SIL Open Font License (`fonts/OFL-*.txt`).
- `img/beatit-*.jpg`: Beat It screenshots, scaled from `docs/store-screenshots/ios/` in the BeatIt repo.
- `img/hookazo/`: Hookazo icon, demo loops, posters and product photos, copied from `apps/web/public/` in the
  estudio-ugc repo.
- `img/winnr/icon.svg`: Winnr icon (the app's favicon). The Winnr panel's dashboard is a mock with sample data.
- `img/naboris/`: Naboris icon and its weigh-and-sell demo loop (sample farm data), from https://naboris.win/.
- `site.js`: home page motion (scroll reveals, demo videos that play only while on screen).
- `beatit/`: Beat It site, support and privacy policy (the App Store privacy and support URLs), in the app's
  "Medianoche" look. Font: Bricolage Grotesque, SIL Open Font License (`beatit/fonts/OFL-BricolageGrotesque.txt`).
- `lang.js`: Spanish/English switch for every page. Each page has a `data-lang="es"` and a `data-lang="en"` part and shows one; `#en` (or a link to an anchor in the English part) opens it in English.
