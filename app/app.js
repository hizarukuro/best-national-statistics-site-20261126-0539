// Indonesia in Numbers — app.js
// The router and the wiring. Pages are hash routes (#/, #/population, #/economy, #/welfare,
// #/regions, #/about) rendered by pages.js into the shell's <main>. After each render this
// file connects the page's own controls: the chart toggles on Economy and Welfare, and the
// search box and sort menu on Regions.

(function () {
  var ROUTES = {
    '/': 'home',
    '/population': 'population',
    '/economy': 'economy',
    '/welfare': 'welfare',
    '/regions': 'regions',
    '/about': 'about'
  };
  var TITLES = {
    home: 'Indonesia in Numbers — national statistics portal',
    population: 'Population — Indonesia in Numbers',
    economy: 'Economy — Indonesia in Numbers',
    welfare: 'Work & Welfare — Indonesia in Numbers',
    regions: 'Regions — Indonesia in Numbers',
    about: 'About & Sources — Indonesia in Numbers'
  };

  function currentRoute() {
    var hash = window.location.hash.replace(/^#/, '');
    return ROUTES[hash] ? hash : '/';
  }

  function wireToggle(prefix, titleEl, titles) {
    var buttons = document.querySelectorAll('[data-' + prefix + ']');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('is-on'); });
        btn.classList.add('is-on');
        var key = btn.getAttribute('data-' + prefix);
        Object.keys(titles).forEach(function (k) {
          document.getElementById(prefix + '-' + k).hidden = k !== key;
        });
        if (titleEl) document.getElementById(titleEl).textContent = titles[key];
      });
    });
  }

  function wireRegions() {
    var body = document.getElementById('province-body');
    var search = document.getElementById('province-search');
    var sort = document.getElementById('province-sort');
    if (!body) return;
    function draw() {
      var rows = window.IDN_DATA.provinces.rows.slice();
      var q = search.value.trim().toLowerCase();
      if (q) rows = rows.filter(function (r) { return r.name.toLowerCase().indexOf(q) !== -1; });
      if (sort.value === 'name') rows.sort(function (a, b) { return a.name.localeCompare(b.name); });
      else if (sort.value === 'small') rows.sort(function (a, b) { return a.population - b.population; });
      else rows.sort(function (a, b) { return b.population - a.population; });
      body.innerHTML = rows.length
        ? window.IDN_PAGES.provinceRows(rows)
        : '<tr><td colspan="4">No province matches that search.</td></tr>';
    }
    search.addEventListener('input', draw);
    sort.addEventListener('change', draw);
    draw();
  }

  function render() {
    var route = currentRoute();
    var page = ROUTES[route];
    document.getElementById('page').innerHTML = window.IDN_PAGES[page]();
    document.title = TITLES[page];
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.classList.toggle('is-on', a.getAttribute('href') === '#' + route);
    });
    if (page === 'economy') {
      wireToggle('econ', 'econ-chart-title', {
        growth: 'GDP growth, 2019-2024',
        inflation: 'Inflation, December year on year, 2019-2024'
      });
    }
    if (page === 'welfare') {
      wireToggle('welfare', 'welfare-chart-title', {
        poverty: 'Poverty rate, 2020-2025',
        jobs: 'Open unemployment rate (TPT), 2022-2025'
      });
    }
    if (page === 'regions') wireRegions();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  render();
})();
