# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hizarukuro/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hizarukuro/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Indonesia in Numbers** — a national statistics portal for the Republic of Indonesia. It presents the headline official statistics published by Badan Pusat Statistik (BPS — Statistics Indonesia), every figure labelled with its source and reference period: population (270.20 million at the 2020 census; 281.60 million estimated mid-2024), GDP and growth (5.03% in 2024), inflation, open unemployment (TPT), poverty, human development, and all 34 provinces ranked by population from the 2020 census.

The site is plain static files under `app/` — no build step, no network requests — with pages for Home, Population, Economy, Work & Welfare, Regions and About & Sources, inline SVG charts drawn from data held in the site's own files, working chart toggles, and a searchable, sortable provinces table. It runs on desktop and phone. `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `buildDossier`.

Built with make.fun — referral code c23ct4sn
