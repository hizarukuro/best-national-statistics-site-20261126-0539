// Indonesia in Numbers — data.js
// Every figure on this site lives in this one file, as published by Badan Pusat Statistik
// (BPS — Statistics Indonesia) in its Berita Resmi Statistik releases and census publications.
// Each series carries its source and reference period beside the numbers, and the pages print
// those labels next to every chart and table so a reader can always trace a figure back.

window.IDN_DATA = {

  // ---- Population -------------------------------------------------------------
  // Census counts 2010 and 2020 are final census results; 2021-2024 are BPS mid-year
  // (30 June) population estimates published in "Statistik Indonesia" and BRS releases.
  populationSeries: {
    source: 'BPS, Population Censuses 2010 & 2020; mid-year estimates 2021-2024',
    unit: 'million people',
    points: [
      { year: 2010, value: 237.64, note: 'Census' },
      { year: 2015, value: 255.46, note: 'Intercensal survey' },
      { year: 2020, value: 270.20, note: 'Census' },
      { year: 2021, value: 272.68, note: 'Estimate' },
      { year: 2022, value: 275.77, note: 'Estimate' },
      { year: 2023, value: 278.69, note: 'Estimate' },
      { year: 2024, value: 281.60, note: 'Estimate' }
    ]
  },

  populationFacts: [
    { label: 'Population, mid-2024', value: '281.60 million', source: 'BPS mid-year estimate, 30 June 2024' },
    { label: 'Population, Census 2020', value: '270.20 million', source: 'BPS, Population Census 2020 (SP2020)' },
    { label: 'Growth 2010-2020', value: '1.25% per year', source: 'BPS, SP2020 intercensal growth rate' },
    { label: 'Density, 2020', value: '141 people / km²', source: 'BPS, SP2020' },
    { label: 'Urban share, 2020', value: '56.64%', source: 'BPS, SP2020 urban-rural classification' },
    { label: 'Sex ratio, 2020', value: '102 males per 100 females', source: 'BPS, SP2020' },
    { label: 'Median age, 2020', value: '29.3 years', source: 'BPS, SP2020' },
    { label: 'Life expectancy, 2024', value: '72.39 years', source: 'BPS, life table estimate 2024' }
  ],

  lifeExpectancySeries: {
    source: 'BPS, life expectancy at birth (umur harapan hidup), 2020-2024',
    unit: 'years',
    points: [
      { year: 2020, value: 71.47 },
      { year: 2021, value: 71.57 },
      { year: 2022, value: 71.85 },
      { year: 2023, value: 72.13 },
      { year: 2024, value: 72.39 }
    ]
  },

  // ---- Economy ----------------------------------------------------------------
  gdpGrowthSeries: {
    source: 'BPS, GDP growth at constant 2010 prices, annual',
    unit: '% year on year',
    points: [
      { year: 2019, value: 5.02 },
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.70 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 }
    ]
  },

  inflationSeries: {
    source: 'BPS, consumer price inflation, December year on year',
    unit: '% year on year',
    points: [
      { year: 2019, value: 2.72 },
      { year: 2020, value: 1.68 },
      { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 }
    ]
  },

  economyFacts: [
    { label: 'GDP at current prices, 2024', value: 'Rp 22,139 trillion', source: 'BPS, national accounts 2024' },
    { label: 'GDP per capita, 2024', value: 'Rp 78.6 million', source: 'BPS, national accounts 2024 (≈ US$4,981)' },
    { label: 'GDP growth, 2024', value: '5.03%', source: 'BPS, BRS February 2025' },
    { label: 'Largest sector, 2024', value: 'Manufacturing, 18.98% of GDP', source: 'BPS, GDP by industry 2024' },
    { label: 'Exports, 2024', value: 'US$264.70 billion', source: 'BPS, foreign trade statistics 2024' },
    { label: 'Imports, 2024', value: 'US$233.66 billion', source: 'BPS, foreign trade statistics 2024' },
    { label: 'Trade surplus, 2024', value: 'US$31.04 billion', source: 'BPS, foreign trade statistics 2024' },
    { label: 'Inflation, Dec 2024', value: '1.57% year on year', source: 'BPS, CPI release January 2025' }
  ],

  // ---- Labour & welfare ---------------------------------------------------------
  unemploymentSeries: {
    source: 'BPS, open unemployment rate (TPT), National Labour Force Survey (Sakernas)',
    unit: '% of labour force',
    points: [
      { year: 'Feb 2022', value: 5.83 },
      { year: 'Aug 2022', value: 5.86 },
      { year: 'Feb 2023', value: 5.45 },
      { year: 'Aug 2023', value: 5.32 },
      { year: 'Feb 2024', value: 4.82 },
      { year: 'Aug 2024', value: 4.91 },
      { year: 'Feb 2025', value: 4.76 }
    ]
  },

  povertySeries: {
    source: 'BPS, poverty headcount rate, National Socio-Economic Survey (Susenas)',
    unit: '% of population',
    points: [
      { year: 'Mar 2020', value: 9.78 },
      { year: 'Mar 2021', value: 10.14 },
      { year: 'Mar 2022', value: 9.54 },
      { year: 'Mar 2023', value: 9.36 },
      { year: 'Mar 2024', value: 9.03 },
      { year: 'Sep 2024', value: 8.57 },
      { year: 'Mar 2025', value: 8.47 }
    ]
  },

  welfareFacts: [
    { label: 'Poverty rate, Mar 2025', value: '8.47% — 23.85 million people', source: 'BPS, Susenas March 2025' },
    { label: 'Poverty rate, Sep 2024', value: '8.57% — 24.06 million people', source: 'BPS, Susenas September 2024' },
    { label: 'Open unemployment, Feb 2025', value: '4.76%', source: 'BPS, Sakernas February 2025' },
    { label: 'Labour force, Aug 2024', value: '152.11 million people', source: 'BPS, Sakernas August 2024' },
    { label: 'Human Development Index, 2024', value: '75.02 (high category)', source: 'BPS, IPM 2024 release' },
    { label: 'Mean years of schooling, 2024', value: '9.22 years', source: 'BPS, IPM components 2024' },
    { label: 'Expected years of schooling, 2024', value: '13.21 years', source: 'BPS, IPM components 2024' },
    { label: 'Gini ratio, Sep 2024', value: '0.381', source: 'BPS, Susenas September 2024' }
  ],

  // ---- Regions: population by province, Population Census 2020 ------------------
  // Final SP2020 counts for the 34 provinces as constituted at the census
  // (Papua and West Papua shown before the 2022 provincial splits).
  provinces: {
    source: 'BPS, Population Census 2020 (SP2020), final counts by province',
    rows: [
      { name: 'West Java', population: 48274162 },
      { name: 'East Java', population: 40665696 },
      { name: 'Central Java', population: 36516035 },
      { name: 'North Sumatra', population: 14799361 },
      { name: 'Banten', population: 11904562 },
      { name: 'Jakarta', population: 10562088 },
      { name: 'South Sulawesi', population: 9073509 },
      { name: 'Lampung', population: 9007848 },
      { name: 'South Sumatra', population: 8467432 },
      { name: 'Riau', population: 6394087 },
      { name: 'West Sumatra', population: 5534472 },
      { name: 'West Kalimantan', population: 5414390 },
      { name: 'East Nusa Tenggara', population: 5325566 },
      { name: 'West Nusa Tenggara', population: 5320092 },
      { name: 'Aceh', population: 5274871 },
      { name: 'Bali', population: 4317404 },
      { name: 'Papua (2020 boundaries)', population: 4303707 },
      { name: 'South Kalimantan', population: 4073584 },
      { name: 'East Kalimantan', population: 3766039 },
      { name: 'Yogyakarta', population: 3668719 },
      { name: 'Jambi', population: 3548228 },
      { name: 'Central Sulawesi', population: 2985734 },
      { name: 'Central Kalimantan', population: 2669969 },
      { name: 'Southeast Sulawesi', population: 2624875 },
      { name: 'North Sulawesi', population: 2621923 },
      { name: 'Riau Islands', population: 2064564 },
      { name: 'Bengkulu', population: 2010670 },
      { name: 'Maluku', population: 1848923 },
      { name: 'Bangka Belitung Islands', population: 1455678 },
      { name: 'West Sulawesi', population: 1419229 },
      { name: 'North Maluku', population: 1282937 },
      { name: 'Gorontalo', population: 1171681 },
      { name: 'West Papua (2020 boundaries)', population: 1134068 },
      { name: 'North Kalimantan', population: 701814 }
    ]
  },

  // ---- Headline cards for the home page -----------------------------------------
  headlines: [
    { label: 'Population', value: '281.60 M', detail: 'mid-year estimate, 30 June 2024', source: 'BPS estimate 2024' },
    { label: 'GDP growth', value: '5.03%', detail: 'year on year, 2024', source: 'BPS national accounts' },
    { label: 'Inflation', value: '1.57%', detail: 'December 2024, year on year', source: 'BPS consumer prices' },
    { label: 'Poverty rate', value: '8.57%', detail: 'September 2024 — 24.06 M people', source: 'BPS Susenas' },
    { label: 'Unemployment', value: '4.82%', detail: 'open rate (TPT), February 2024', source: 'BPS Sakernas' },
    { label: 'Human Development Index', value: '75.02', detail: '2024, high category', source: 'BPS IPM 2024' }
  ]
};
