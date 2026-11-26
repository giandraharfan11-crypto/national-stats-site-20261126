// View renderers for Nusantara in Numbers. Each function returns HTML for one route
// and builds its charts as inline SVG from the data in data.js — no external assets.
import { COUNTRY, HEADLINES, POPULATION_TREND, PROVINCES, AGE_GROUPS, GDP_TREND, SECTORS, HEALTH_EDUCATION, SOURCES } from "./data.js";

export function esc(text) { return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

export function lineChart(points, opts) {
  const w = 640, h = 260, pad = 44;
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const dataMin = Math.min(...ys), dataMax = Math.max(...ys);
  // Start the axis at zero unless every value is large and tightly clustered
  // (recent population, say), where a zero axis would hide the real change.
  const minY = dataMin > 0 && dataMax - dataMin < dataMin * 0.5 ? dataMin * 0.92 : Math.min(...ys, 0);
  const maxY = dataMax * 1.08;
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const sx = (x) => pad + ((x - minX) / (maxX - minX || 1)) * (w - pad * 2);
  const sy = (y) => h - pad - ((y - minY) / (maxY - minY || 1)) * (h - pad * 2);
  const path = points.map((p, i) => (i ? "L" : "M") + sx(p.x).toFixed(1) + " " + sy(p.y).toFixed(1)).join(" ");
  const dots = points.map((p) => `<circle cx="${sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="3.5"><title>${p.x}: ${p.y} ${opts.unit}</title></circle>`).join("");
  const labels = points.filter((_, i) => i % Math.ceil(points.length / 6) === 0 || i === points.length - 1).map((p) => `<text x="${sx(p.x).toFixed(1)}" y="${h - 14}" text-anchor="middle">${p.x}</text>`).join("");
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title)}"><path d="${path}" fill="none" stroke="#b91c1c" stroke-width="3"/>${dots}<text x="${pad}" y="20">${esc(opts.title)}</text>${labels}</svg>`;
}

export function barChart(items, opts) {
  const w = 640, rowH = 34, h = items.length * rowH + 30, max = Math.max(...items.map((i) => i.value));
  const rows = items.map((item, i) => {
    const y = 24 + i * rowH, bw = ((item.value / max) * (w - 230)).toFixed(1);
    return `<text x="0" y="${y + 16}">${esc(item.label)}</text><rect x="215" y="${y}" width="${bw}" height="20" rx="4" fill="#0f766e"></rect><text x="${220 + Number(bw)}" y="${y + 16}">${item.value}${opts.unit}</text>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title)}">${rows}</svg>`;
}

export function overviewView() {
  const cards = HEADLINES.map((s) => `<article class="stat-card"><h3>${esc(s.label)}</h3><p class="stat-value">${esc(s.value)}</p><p>${esc(s.detail)}</p><p class="source">${esc(s.note)}</p></article>`).join("");
  const trend = lineChart(POPULATION_TREND.map((p) => ({ x: p.year, y: p.value })), { title: "Population, millions", unit: "million" });
  return `<section><h1>Indonesia at a glance</h1><p class="lede">${esc(COUNTRY.name)} is an archipelago of ${esc(COUNTRY.islands)} islands with ${COUNTRY.provinces} provinces, capital ${esc(COUNTRY.capital)}, currency ${esc(COUNTRY.currency)}, official language ${esc(COUNTRY.language)}. Start with the headline figures, then explore each section in depth.</p><div class="card-grid">${cards}</div><h2>Population growth since 1960</h2>${trend}<p class="source">Source: BPS census and estimates; World Bank. 2020 figure is the census count of 270.20 million.</p><p><a class="cta" href="#/population">Explore population by province →</a> <a class="cta" href="#/economy">Explore the economy →</a></p></section>`;
}

export function populationView() {
  const rows = PROVINCES.map((p) => `<tr data-name="${esc(p.name.toLowerCase())}" data-pop="${p.pop}"><td>${esc(p.name)}</td><td>${p.pop.toFixed(1)}</td><td>${esc(p.capital)}</td></tr>`).join("");
  const pyramid = barChart(AGE_GROUPS.map((a) => ({ label: a.group + " years", value: a.male + a.female })), { title: "Age groups, share of population (%)", unit: "%" });
  const trend = lineChart(POPULATION_TREND.slice(-6).map((p) => ({ x: p.year, y: p.value })), { title: "Population 2020–2025, millions", unit: "million" });
  return `<section><h1>Population</h1><p class="lede">Indonesia counted 270.20 million people in the 2020 census (BPS). The mid-2024 estimate was 281.60 million and mid-2025 about 284.44 million. Java holds well over half the population.</p>${trend}<h2>Age structure (share of population, approx., BPS 2023)</h2>${pyramid}<p class="source">Age shares are approximate shares combining male and female percentages; see the table in Health &amp; Education context and BPS publications for exact single-year data.</p><h2>Population by province (millions, BPS mid-2024 estimates, approx.)</h2><label>Search provinces <input id="prov-search" type="search" placeholder="Type a province name"></label> <label>Sort <select id="prov-sort"><option value="desc">Largest first</option><option value="asc">Smallest first</option><option value="name">Name A–Z</option></select></label><table class="data-table"><thead><tr><th>Province</th><th>Population (m)</th><th>Capital</th></tr></thead><tbody id="prov-body">${rows}</tbody></table><p class="source">Showing ${PROVINCES.length} of 38 provinces (the largest and a regional spread). Full table: BPS, Population by Province 2024.</p></section>`;
}

export function economyView() {
  const gdp = lineChart(GDP_TREND.map((p) => ({ x: p.year, y: p.gdp })), { title: "GDP, current US$ billions", unit: "bn US$" });
  const sectors = barChart(SECTORS.map((s) => ({ label: s.name, value: s.share })), { title: "Share of GDP by sector, 2023 (%)", unit: "%" });
  const rows = GDP_TREND.map((p) => `<tr data-year="${p.year}"><td>${p.year}</td><td>${p.gdp}</td><td>${p.growth}</td></tr>`).join("");
  return `<section><h1>Economy</h1><p class="lede">GDP was about US$ 1.37 trillion in 2023 and US$ 1.40 trillion in 2024 (World Bank, current US$). Growth was 5.05% in 2023 and 5.03% in 2024 (BPS). GDP per capita was about US$ 4,920 in 2024.</p><div class="controls"><label>From year <select id="gdp-from">${GDP_TREND.map((p) => `<option>${p.year}</option>`).join("")}</select></label> <label>Chart shows <select id="gdp-mode"><option value="gdp">GDP level</option><option value="growth">Growth %</option></select></label></div><div id="gdp-chart">${gdp}</div>${sectors}<p class="source">Sector shares: BPS, share of GDP at current prices, 2023 (approx., rounded; 'other' aggregates the remaining industries).</p><h2>GDP table</h2><table class="data-table"><thead><tr><th>Year</th><th>GDP (bn US$)</th><th>Growth (%)</th></tr></thead><tbody id="gdp-body">${rows}</tbody></table><p class="source">Source: World Bank (GDP, current US$) and BPS (growth). The 2020 contraction of −2.1% reflects the COVID-19 pandemic.</p></section>`;
}

export function healthView() {
  const cards = HEALTH_EDUCATION.map((h) => `<article class="stat-card"><h3>${esc(h.topic)}</h3><p class="stat-value small">${esc(h.value)}</p><p class="source">Source: ${esc(h.source)}</p></article>`).join("");
  return `<section><h1>Health &amp; Education</h1><p class="lede">Indonesia's human development has risen for two decades: longer lives, near-universal literacy, and more years in school. Note the two HDI scales — BPS publishes 0–100, UNDP publishes 0–1 — they are the same idea on different scales, not a contradiction.</p><div class="card-grid">${cards}</div><h2>What to do with these numbers</h2><p>Planning study or work? Mean schooling of 8.9 years means many workers finished junior secondary school; expected schooling of 13.6 years means today's children are on track for more. Health planners watch stunting (21.5% in 2023) as the key child-health target.</p></section>`;
}

export function aboutView() {
  const rows = SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.use)}</td></tr>`).join("");
  return `<section><h1>Data &amp; Sources</h1><p class="lede">Every figure on this site is labelled with its source and year in place. Figures marked approx. are rounded published values or survey estimates; check the original publication before citing them in formal work.</p><table class="data-table"><thead><tr><th>Source</th><th>Used for</th></tr></thead><tbody>${rows}</tbody></table><h2>Honesty notes</h2><ul><li>Provincial populations are BPS mid-2024 estimates rounded to one decimal; the 18 provinces shown are the largest plus a regional spread, not all 38.</li><li>HDI appears on two scales: BPS 73.55 (0–100, 2023) and UNDP 0.713 (0–1). Both are shown with their scale named.</li><li>Internet penetration is a survey figure from APJII, not a census count.</li><li>No figure on this site is fetched live; the site works fully offline from its own files.</li></ul></section>`;
}
