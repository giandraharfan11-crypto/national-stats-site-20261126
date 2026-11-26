// Router and interactive controls for Nusantara in Numbers.
// Hash routes: #/ overview, #/population, #/economy, #/health, #/about.
import { GDP_TREND } from "./data.js";
import { overviewView, populationView, economyView, healthView, aboutView, lineChart } from "./views.js";

const app = document.getElementById("app");
const ROUTES = { "": overviewView, "population": populationView, "economy": economyView, "health": healthView, "about": aboutView };

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return Object.prototype.hasOwnProperty.call(ROUTES, hash) ? hash : "";
}

function wirePopulation() {
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const body = document.getElementById("prov-body");
  if (!search || !sort || !body) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const rows = Array.from(body.querySelectorAll("tr"));
    rows.forEach((r) => { r.style.display = r.dataset.name.includes(q) ? "" : "none"; });
    const visible = rows.filter((r) => r.style.display !== "none");
    visible.sort((a, b) => sort.value === "asc" ? Number(a.dataset.pop) - Number(b.dataset.pop) : sort.value === "name" ? a.dataset.name.localeCompare(b.dataset.name) : Number(b.dataset.pop) - Number(a.dataset.pop));
    visible.forEach((r) => body.appendChild(r));
  };
  search.addEventListener("input", apply);
  sort.addEventListener("change", apply);
}

function wireEconomy() {
  const from = document.getElementById("gdp-from");
  const mode = document.getElementById("gdp-mode");
  const chartBox = document.getElementById("gdp-chart");
  const body = document.getElementById("gdp-body");
  if (!from || !mode || !chartBox || !body) return;
  const apply = () => {
    const start = Number(from.value);
    const rows = GDP_TREND.filter((p) => p.year >= start);
    chartBox.innerHTML = mode.value === "growth"
      ? lineChart(rows.map((p) => ({ x: p.year, y: p.growth })), { title: "GDP growth, % per year", unit: "%" })
      : lineChart(rows.map((p) => ({ x: p.year, y: p.gdp })), { title: "GDP, current US$ billions", unit: "bn US$" });
    body.querySelectorAll("tr").forEach((r) => { r.style.display = Number(r.dataset.year) >= start ? "" : "none"; });
  };
  from.addEventListener("change", apply);
  mode.addEventListener("change", apply);
}

function render() {
  const route = currentRoute();
  app.innerHTML = ROUTES[route]();
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (route || "overview")));
  if (route === "population") wirePopulation();
  if (route === "economy") wireEconomy();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
// Initial render: also handles a first visit with no hash at all.
render();
