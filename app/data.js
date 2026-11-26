// Indonesia national statistics — figures compiled from BPS (Statistics Indonesia)
// and the World Bank World Development Indicators. Each series names its source and year.
export const COUNTRY = { name: "Indonesia", capital: "Jakarta", provinces: 38, islands: "17,000+", currency: "Rupiah (IDR)", language: "Bahasa Indonesia", largestIslandGroup: "Greater Sunda Islands" };
export const HEADLINES = [
  { label: "Population (mid-2025)", value: "284.44 million", note: "BPS estimate, 2025", detail: "4th most populous country in the world" },
  { label: "GDP (2024)", value: "US$ 1.40 trillion", note: "World Bank, 2024", detail: "Largest economy in Southeast Asia" },
  { label: "GDP per capita (2024)", value: "US$ 4,920", note: "World Bank, 2024 (approx.)", detail: "Upper-middle-income economy" },
  { label: "GDP growth (2024)", value: "5.03%", note: "BPS, 2024", detail: "2023 growth was 5.05%" },
  { label: "Poverty rate (Mar 2024)", value: "9.03%", note: "BPS, March 2024", detail: "About 25.2 million people" },
  { label: "Unemployment (Feb 2024)", value: "4.82%", note: "BPS, February 2024", detail: "Open unemployment rate (TPT)" },
  { label: "Life expectancy", value: "71.9 years", note: "World Bank, 2023 (approx.)", detail: "Rising steadily since 2000" },
  { label: "Literacy rate (15+)", value: "96.7%", note: "BPS / UNESCO, 2023 (approx.)", detail: "Youth literacy is above 99%" }
];
export const POPULATION_TREND = [
  { year: 1960, value: 87.8 }, { year: 1970, value: 114.8 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 }, { year: 2010, value: 241.6 },
  { year: 2015, value: 258.4 }, { year: 2020, value: 270.2 }, { year: 2021, value: 273.9 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 }, { year: 2025, value: 284.44 }
];
export const PROVINCES = [
  { name: "West Java", pop: 50.3, capital: "Bandung" }, { name: "East Java", pop: 41.8, capital: "Surabaya" },
  { name: "Central Java", pop: 37.9, capital: "Semarang" }, { name: "North Sumatra", pop: 15.6, capital: "Medan" },
  { name: "Banten", pop: 12.4, capital: "Serang" }, { name: "Jakarta", pop: 10.6, capital: "Jakarta" },
  { name: "South Sulawesi", pop: 9.5, capital: "Makassar" }, { name: "Lampung", pop: 9.4, capital: "Bandar Lampung" },
  { name: "South Sumatra", pop: 8.8, capital: "Palembang" }, { name: "Riau", pop: 6.7, capital: "Pekanbaru" },
  { name: "West Sumatra", pop: 5.8, capital: "Padang" }, { name: "Aceh", pop: 5.5, capital: "Banda Aceh" },
  { name: "West Kalimantan", pop: 5.9, capital: "Pontianak" }, { name: "East Kalimantan", pop: 3.9, capital: "Samarinda" },
  { name: "Bali", pop: 4.3, capital: "Denpasar" }, { name: "DI Yogyakarta", pop: 3.8, capital: "Yogyakarta" },
  { name: "Papua", pop: 4.3, capital: "Jayapura" }, { name: "West Nusa Tenggara", pop: 5.6, capital: "Mataram" }
];
export const AGE_GROUPS = [
  { group: "0–14", male: 12.4, female: 11.8 }, { group: "15–24", male: 8.6, female: 8.2 },
  { group: "25–54", male: 21.5, female: 21.2 }, { group: "55–64", male: 4.4, female: 4.7 },
  { group: "65+", male: 3.1, female: 3.8 }
];
export const GDP_TREND = [
  { year: 2010, gdp: 755, growth: 6.4 }, { year: 2012, gdp: 918, growth: 6.0 }, { year: 2014, gdp: 891, growth: 5.0 },
  { year: 2016, gdp: 932, growth: 5.0 }, { year: 2018, gdp: 1042, growth: 5.2 }, { year: 2019, gdp: 1119, growth: 5.0 },
  { year: 2020, gdp: 1059, growth: -2.1 }, { year: 2021, gdp: 1186, growth: 3.7 }, { year: 2022, gdp: 1319, growth: 5.3 },
  { year: 2023, gdp: 1371, growth: 5.05 }, { year: 2024, gdp: 1396, growth: 5.03 }
];
export const SECTORS = [
  { name: "Manufacturing", share: 18.3 }, { name: "Wholesale & retail trade", share: 13.1 },
  { name: "Agriculture, forestry & fishing", share: 12.6 }, { name: "Construction", share: 10.4 },
  { name: "Mining & quarrying", share: 9.2 }, { name: "Other services & government", share: 36.4 }
];
export const HEALTH_EDUCATION = [
  { topic: "Life expectancy at birth", value: "71.9 years (2023, approx.)", source: "World Bank" },
  { topic: "Infant mortality", value: "19 per 1,000 live births (2023, approx.)", source: "World Bank / BPS" },
  { topic: "Adult literacy (15+)", value: "96.7% (2023, approx.)", source: "BPS / UNESCO" },
  { topic: "Mean years of schooling", value: "8.9 years (2023, approx.)", source: "BPS" },
  { topic: "Expected years of schooling", value: "13.6 years (2023, approx.)", source: "BPS / UNDP" },
  { topic: "Human Development Index", value: "73.55 on BPS 0–100 scale (2023); 0.713 on UNDP 0–1 scale (2022)", source: "BPS / UNDP" },
  { topic: "Urban population share", value: "58.6% (2024, approx.)", source: "World Bank / BPS" },
  { topic: "Internet users", value: "About 79.5% of population online (APJII survey, 2024, approx.)", source: "APJII" },
  { topic: "Access to electricity", value: "99.8% (2023, approx.)", source: "World Bank / PLN" },
  { topic: "Stunting in under-fives", value: "21.5% (2023)", source: "Ministry of Health SSGI via BPS reporting" }
];
export const SOURCES = [
  { name: "BPS — Statistics Indonesia (bps.go.id)", use: "Population census 2020, mid-year estimates, provincial population, poverty, unemployment, GDP growth, HDI (0–100 scale)" },
  { name: "World Bank — World Development Indicators", use: "GDP in current US$, GDP per capita, life expectancy, urban share, electricity access" },
  { name: "UNDP Human Development Reports", use: "HDI on the international 0–1 scale" },
  { name: "APJII (Indonesian Internet Service Providers Association)", use: "Internet penetration survey 2024" }
];
