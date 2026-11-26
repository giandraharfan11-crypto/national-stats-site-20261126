# national-stats-site-20261126

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/giandraharfan11-crypto/national-stats-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/giandraharfan11-crypto/national-stats-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Nusantara in Numbers** is an interactive national statistics site for Indonesia. It shows headline stat cards (population 284.44 million in mid-2025, GDP about US$ 1.40 trillion in 2024, poverty 9.03% in March 2024, unemployment 4.82% in February 2024), a population section with a 1960–2025 trend chart, an age-structure chart and a searchable, sortable table of provinces, an economy section with a GDP trend chart whose year range and level/growth toggle actually work, sector shares of GDP, and a health & education section covering life expectancy, literacy, schooling, both HDI scales (BPS 0–100 and UNDP 0–1, each named), urbanisation, internet use and stunting. A Data & Sources page names every source.

Every figure is labelled in place with its source and year. Data sources: BPS (Statistics Indonesia) — census 2020, mid-year population estimates, provincial population, poverty, unemployment, GDP growth and HDI; the World Bank World Development Indicators — GDP and GDP per capita in current US$, life expectancy, urban share and electricity access; UNDP for the international HDI scale; and APJII for internet penetration. Figures that are rounded or survey estimates are marked approx.

The site is plain static files under `app/` (no build step, no network requests, works offline), drawn with inline SVG charts generated from `app/data.js`. It is responsive: the same pages work at desktop width and at phone width, as the screenshots in `screenshots/` show.

## Run it

```
node main.ts
```

That writes the site to `out/` (set `MAKEFUN_OUTPUT_DIR` to choose the output directory). Then open `out/app/index.html` in a browser, or serve `app/` locally with `node serve.ts` and visit http://localhost:8080.

<sub>Entered on [make.fun](https://make.fun/?ref=6neab42c&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
