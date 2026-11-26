// Indonesia in Numbers — pages.js
// One render function per page. Each returns the HTML for that page's route, built from
// data.js and charts.js: headline cards, chart cards with their source lines, fact grids,
// the provinces table and the sources page. Nothing here fetches anything — every figure
// was loaded with the page, from this site's own files.

window.IDN_PAGES = (function () {
  var D = window.IDN_DATA;
  var C = window.IDN_CHARTS;

  function chartCard(title, unit, svg, source) {
    return '<section class="card chart-card"><div class="chart-head"><h3>' + title + '</h3>' +
      '<span class="unit">' + unit + '</span></div>' + svg +
      '<p class="source">Source: ' + source + '</p></section>';
  }

  function factGrid(facts) {
    return '<div class="fact-grid">' + facts.map(function (f) {
      return '<div class="fact"><span class="fact-label">' + f.label + '</span>' +
        '<span class="fact-value">' + f.value + '</span>' +
        '<span class="fact-source">' + f.source + '</span></div>';
    }).join('') + '</div>';
  }

  function headlineCards() {
    return '<div class="headline-grid">' + D.headlines.map(function (h) {
      return '<div class="headline"><span class="headline-label">' + h.label + '</span>' +
        '<span class="headline-value">' + h.value + '</span>' +
        '<span class="headline-detail">' + h.detail + '</span>' +
        '<span class="headline-source">' + h.source + '</span></div>';
    }).join('') + '</div>';
  }

  function homePage() {
    return '' +
      '<section class="hero"><h2>Indonesia, counted.</h2>' +
      '<p>The headline figures of the Republic of Indonesia — people, economy and welfare — ' +
      'as published by Badan Pusat Statistik (BPS), the national statistics office. Every number ' +
      'on this site carries its source and reference period.</p></section>' +
      headlineCards() +
      '<div class="two-col">' +
      chartCard('Population, 2010-2024', D.populationSeries.unit,
        C.lineChart(D.populationSeries.points, { title: 'Population of Indonesia', decimals: 0 }),
        D.populationSeries.source) +
      chartCard('GDP growth, 2019-2024', D.gdpGrowthSeries.unit,
        C.barChart(D.gdpGrowthSeries.points, { title: 'GDP growth', decimals: 2 }),
        D.gdpGrowthSeries.source) +
      '</div>' +
      '<section class="card"><h3>Explore the statistics</h3><div class="link-cards">' +
      '<a href="#/population"><strong>Population</strong><span>Census results, estimates, life expectancy and the shape of 281.6 million people.</span></a>' +
      '<a href="#/economy"><strong>Economy</strong><span>GDP, growth, inflation and trade — the size and speed of the economy.</span></a>' +
      '<a href="#/welfare"><strong>Work &amp; Welfare</strong><span>Jobs, unemployment, poverty and human development.</span></a>' +
      '<a href="#/regions"><strong>Regions</strong><span>All 34 provinces ranked by population, from the 2020 census.</span></a>' +
      '</div></section>';
  }

  function populationPage() {
    return '' +
      '<section class="page-head"><h2>Population</h2>' +
      '<p>Indonesia is the world\'s fourth most populous country. BPS counts it two ways: a full ' +
      'census every ten years, and mid-year estimates in between.</p></section>' +
      chartCard('Population, 2010-2024', D.populationSeries.unit,
        C.lineChart(D.populationSeries.points, { title: 'Population of Indonesia', decimals: 0 }),
        D.populationSeries.source) +
      '<div class="two-col">' +
      chartCard('Life expectancy at birth, 2020-2024', D.lifeExpectancySeries.unit,
        C.lineChart(D.lifeExpectancySeries.points, { title: 'Life expectancy', decimals: 1, color: '#14635d' }),
        D.lifeExpectancySeries.source) +
      '<section class="card"><h3>How the count is made</h3>' +
      '<p>The 2020 census (SP2020) enumerated every resident between February and September 2020 ' +
      'and counted <strong>270,203,917 people</strong>. Between censuses BPS projects the count ' +
      'forward from births, deaths and migration, publishing a mid-year (30 June) estimate each year.</p>' +
      '<p>Growth has slowed for decades: the population grew 1.49% a year in 2000-2010 and ' +
      '1.25% a year in 2010-2020, and more than half of all Indonesians — 56.64% at the census — ' +
      'now live in urban areas.</p>' +
      '<p class="source">Source: BPS, Population Census 2020 results and intercensal estimates.</p></section>' +
      '</div>' +
      '<h3 class="section-title">Population in detail</h3>' + factGrid(D.populationFacts);
  }

  function economyPage() {
    return '' +
      '<section class="page-head"><h2>Economy</h2>' +
      '<p>An economy of Rp 22,139 trillion in 2024 that has grown near 5% a year since the ' +
      'pandemic rebound — with inflation back under 2% by the end of 2024.</p></section>' +
      '<section class="card chart-card"><div class="chart-head"><h3 id="econ-chart-title">GDP growth, 2019-2024</h3>' +
      '<div class="toggle" role="group" aria-label="Choose chart">' +
      '<button type="button" class="toggle-btn is-on" data-econ="growth">Growth</button>' +
      '<button type="button" class="toggle-btn" data-econ="inflation">Inflation</button></div></div>' +
      '<div id="econ-growth">' +
      C.barChart(D.gdpGrowthSeries.points, { title: 'GDP growth', decimals: 2 }) +
      '<p class="source">Unit: ' + D.gdpGrowthSeries.unit + ' · Source: ' + D.gdpGrowthSeries.source + '</p></div>' +
      '<div id="econ-inflation" hidden>' +
      C.lineChart(D.inflationSeries.points, { title: 'Inflation, December year on year', decimals: 1 }) +
      '<p class="source">Unit: ' + D.inflationSeries.unit + ' · Source: ' + D.inflationSeries.source + '</p></div>' +
      '<p class="hint">The toggle above switches the chart — growth fell to −2.07% in the 2020 ' +
      'pandemic year, while inflation spiked to 5.51% in December 2022 on fuel and food prices ' +
      'before easing to 1.57% by December 2024.</p></section>' +
      '<h3 class="section-title">Economy in detail</h3>' + factGrid(D.economyFacts) +
      '<section class="card"><h3>Reading the economy</h3>' +
      '<p>Manufacturing is still the largest industry at 18.98% of GDP in 2024, followed by ' +
      'wholesale and retail trade and by agriculture. Growth in 2024 was led by household ' +
      'consumption and investment, and the trade account stayed in surplus for a fifth ' +
      'straight year on coal, palm oil and nickel exports.</p>' +
      '<p class="source">Source: BPS, national accounts and foreign trade releases, 2024-2025.</p></section>';
  }

  function welfarePage() {
    return '' +
      '<section class="page-head"><h2>Work &amp; Welfare</h2>' +
      '<p>Unemployment is at its lowest in decades and poverty has resumed its long decline ' +
      'after the pandemic — the two series BPS reads from its labour force and household surveys.</p></section>' +
      '<section class="card chart-card"><div class="chart-head"><h3 id="welfare-chart-title">Poverty rate, 2020-2025</h3>' +
      '<div class="toggle" role="group" aria-label="Choose chart">' +
      '<button type="button" class="toggle-btn is-on" data-welfare="poverty">Poverty</button>' +
      '<button type="button" class="toggle-btn" data-welfare="jobs">Unemployment</button></div></div>' +
      '<div id="welfare-poverty">' +
      C.lineChart(D.povertySeries.points, { title: 'Poverty rate', decimals: 1, color: '#14635d' }) +
      '<p class="source">Unit: ' + D.povertySeries.unit + ' · Source: ' + D.povertySeries.source + '</p></div>' +
      '<div id="welfare-jobs" hidden>' +
      C.lineChart(D.unemploymentSeries.points, { title: 'Open unemployment rate', decimals: 1 }) +
      '<p class="source">Unit: ' + D.unemploymentSeries.unit + ' · Source: ' + D.unemploymentSeries.source + '</p></div>' +
      '<p class="hint">Poverty is measured each March and September against a basic-needs poverty ' +
      'line; the open unemployment rate (TPT) comes from the February and August rounds of the ' +
      'Sakernas labour force survey.</p></section>' +
      '<h3 class="section-title">Welfare in detail</h3>' + factGrid(D.welfareFacts);
  }

  function regionsPage() {
    var top = D.provinces.rows.slice(0, 10).map(function (r) {
      return { name: r.name, value: r.population };
    });
    return '' +
      '<section class="page-head"><h2>Regions</h2>' +
      '<p>Indonesia\'s 270.20 million census residents spread very unevenly: the three Javanese ' +
      'provinces alone hold 125.5 million people, more than the other 31 provinces combined.</p></section>' +
      chartCard('Ten largest provinces, Census 2020', 'people',
        C.hBarChart(top, { title: 'Largest provinces by population', format: function (v) { return C.fmt(v / 1000000, 1) + ' M'; } }),
        D.provinces.source) +
      '<section class="card"><div class="chart-head"><h3>All 34 provinces, Census 2020</h3>' +
      '<div class="region-tools">' +
      '<label>Find <input type="search" id="province-search" placeholder="Province name…" aria-label="Filter provinces by name"></label>' +
      '<label>Sort <select id="province-sort" aria-label="Sort provinces">' +
      '<option value="pop">Largest first</option><option value="name">Name A-Z</option>' +
      '<option value="small">Smallest first</option></select></label></div></div>' +
      '<div class="table-wrap"><table class="provinces"><thead><tr><th>#</th><th>Province</th>' +
      '<th class="num">Population</th><th class="num">Share</th></tr></thead>' +
      '<tbody id="province-body"></tbody></table></div>' +
      '<p class="source">Source: ' + D.provinces.source + '. Papua and West Papua are shown with ' +
      'their 2020 boundaries, before the 2022 creation of new provinces. Total: 270,203,917.</p></section>';
  }

  function provinceRows(rows) {
    var total = 270203917;
    return rows.map(function (r, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + r.name + '</td>' +
        '<td class="num">' + C.fmt(r.population, 0) + '</td>' +
        '<td class="num">' + ((r.population / total) * 100).toFixed(2) + '%</td></tr>';
    }).join('');
  }

  function aboutPage() {
    return '' +
      '<section class="page-head"><h2>About &amp; Sources</h2>' +
      '<p>Indonesia in Numbers is an independent reading of Indonesia\'s official statistics. ' +
      'It is not a BPS website — every figure is BPS\'s, republished here with its source and ' +
      'period so it can be checked against the original release.</p></section>' +
      '<section class="card"><h3>Where the figures come from</h3><ul class="sources">' +
      '<li><strong>Population Census 2020 (SP2020)</strong> — BPS. Total population 270,203,917; provincial counts; urban share; sex ratio; density.</li>' +
      '<li><strong>Mid-year population estimates</strong> — BPS, Statistik Indonesia 2025 and BRS releases. 281.60 million at 30 June 2024.</li>' +
      '<li><strong>National accounts</strong> — BPS, BRS February 2025. GDP at current prices Rp 22,139 trillion in 2024; growth 5.03%; GDP per capita Rp 78.6 million.</li>' +
      '<li><strong>Consumer prices</strong> — BPS, CPI releases. Inflation 1.57% year on year in December 2024; 5.51% in December 2022.</li>' +
      '<li><strong>Sakernas (National Labour Force Survey)</strong> — BPS, February and August rounds. Open unemployment (TPT) 4.82% in February 2024; labour force 152.11 million in August 2024.</li>' +
      '<li><strong>Susenas (National Socio-Economic Survey)</strong> — BPS, March and September rounds. Poverty 8.57% (24.06 million people) in September 2024 and 8.47% in March 2025; Gini ratio 0.381.</li>' +
      '<li><strong>Human Development Index (IPM)</strong> — BPS, 2024 release. IPM 75.02; life expectancy 72.39 years; mean years of schooling 9.22; expected years 13.21.</li>' +
      '<li><strong>Foreign trade statistics</strong> — BPS, 2024. Exports US$264.70 billion; imports US$233.66 billion.</li>' +
      '</ul></section>' +
      '<section class="card"><h3>How to read these numbers</h3>' +
      '<p><strong>Poverty</strong> is the share of people whose monthly spending falls below the ' +
      'BPS poverty line — the cost of a basic food basket (2,100 kcal a day) plus essential ' +
      'non-food needs. <strong>TPT</strong>, the open unemployment rate, counts people without ' +
      'work who are looking or preparing a business, as a share of the labour force. ' +
      '<strong>GDP growth</strong> is measured at constant 2010 prices; the GDP level is at ' +
      'current prices. Survey figures are estimates with sampling error, and BPS revises ' +
      'national accounts as fuller data arrives — the period beside each figure is the ' +
      'vintage this site used.</p>' +
      '<p class="source">Compiled November 2026 from BPS publications available at bps.go.id.</p></section>';
  }

  return {
    home: homePage,
    population: populationPage,
    economy: economyPage,
    welfare: welfarePage,
    regions: regionsPage,
    about: aboutPage,
    provinceRows: provinceRows
  };
})();
