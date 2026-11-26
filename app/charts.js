// Indonesia in Numbers — charts.js
// Small dependency-free SVG chart builders. Each function takes plain data and returns an
// SVG string the pages drop into their markup: line charts for trends, vertical bars for
// annual comparisons, horizontal bars for province rankings. All charts carry axis labels,
// value labels and a unit line, so a chart still reads on its own in a screenshot.

window.IDN_CHARTS = (function () {
  var INK = '#22303c';
  var GRID = '#ddd5c6';
  var ACCENT = '#a6192e';
  var SECOND = '#14635d';
  var GOLD = '#c8891b';

  function esc(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }

  function fmt(value, decimals) {
    return Number(value).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  // A trend line with dots, year labels and value labels on the first, last and extreme points.
  function lineChart(points, options) {
    var w = options.width || 720, h = options.height || 300;
    var padL = 52, padR = 18, padT = 26, padB = 34;
    var iw = w - padL - padR, ih = h - padT - padB;
    var values = points.map(function (p) { return p.value; });
    // Trend lines fit their axis to the data range (a population series of 238-282 million
    // drawn from zero would flatten the trend to a ruler line); the zero line below is
    // still drawn whenever the fitted range happens to span it.
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var span = (max - min) || 1;
    min -= span * 0.12; max += span * 0.18;
    function x(i) { return padL + (points.length === 1 ? iw / 2 : (i / (points.length - 1)) * iw); }
    function y(v) { return padT + ih - ((v - min) / (max - min)) * ih; }
    var out = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(options.title) + '" class="chart">'];
    for (var g = 0; g <= 3; g++) {
      var gv = min + ((max - min) * g) / 3, gy = y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy + '" x2="' + (w - padR) + '" y2="' + gy + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" class="chart-axis">' + fmt(gv, options.decimals || 0) + '</text>');
    }
    if (min < 0 && max > 0) {
      out.push('<line x1="' + padL + '" y1="' + y(0) + '" x2="' + (w - padR) + '" y2="' + y(0) + '" stroke="' + INK + '" stroke-width="1.2"/>');
    }
    var path = points.map(function (p, i) { return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ' ' + y(p.value).toFixed(1); }).join(' ');
    out.push('<path d="' + path + '" fill="none" stroke="' + (options.color || ACCENT) + '" stroke-width="2.6" stroke-linejoin="round"/>');
    points.forEach(function (p, i) {
      out.push('<circle cx="' + x(i) + '" cy="' + y(p.value) + '" r="4" fill="' + (options.color || ACCENT) + '"/>');
      out.push('<text x="' + x(i) + '" y="' + (h - 12) + '" text-anchor="middle" class="chart-axis">' + esc(p.year) + '</text>');
      var labelled = i === 0 || i === points.length - 1 || p.value === Math.max.apply(null, values) || p.value === Math.min.apply(null, values);
      if (labelled) {
        out.push('<text x="' + x(i) + '" y="' + (y(p.value) - 10) + '" text-anchor="middle" class="chart-value">' + fmt(p.value, options.decimals || 0) + '</text>');
      }
    });
    out.push('</svg>');
    return out.join('');
  }

  // Vertical bars for annual figures; negative bars drop below the zero line.
  function barChart(points, options) {
    var w = options.width || 720, h = options.height || 300;
    var padL = 52, padR = 18, padT = 26, padB = 34;
    var iw = w - padL - padR, ih = h - padT - padB;
    var values = points.map(function (p) { return p.value; });
    var min = Math.min(0, Math.min.apply(null, values));
    var max = Math.max.apply(null, values);
    var span = (max - min) || 1;
    min -= span * 0.1; max += span * 0.22;
    function y(v) { return padT + ih - ((v - min) / (max - min)) * ih; }
    var slot = iw / points.length, bw = Math.min(64, slot * 0.58);
    var out = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(options.title) + '" class="chart">'];
    for (var g = 0; g <= 3; g++) {
      var gv = min + ((max - min) * g) / 3, gy = y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy + '" x2="' + (w - padR) + '" y2="' + gy + '" stroke="' + GRID + '" stroke-width="1"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" class="chart-axis">' + fmt(gv, options.decimals || 0) + '</text>');
    }
    out.push('<line x1="' + padL + '" y1="' + y(0) + '" x2="' + (w - padR) + '" y2="' + y(0) + '" stroke="' + INK + '" stroke-width="1.2"/>');
    points.forEach(function (p, i) {
      var cx = padL + slot * i + slot / 2;
      var top = y(Math.max(0, p.value)), bottom = y(Math.min(0, p.value));
      var fill = p.value < 0 ? GOLD : (options.color || SECOND);
      out.push('<rect x="' + (cx - bw / 2) + '" y="' + top + '" width="' + bw + '" height="' + Math.max(2, bottom - top) + '" rx="3" fill="' + fill + '"/>');
      out.push('<text x="' + cx + '" y="' + (p.value < 0 ? bottom + 16 : top - 8) + '" text-anchor="middle" class="chart-value">' + fmt(p.value, options.decimals == null ? 2 : options.decimals) + '</text>');
      out.push('<text x="' + cx + '" y="' + (h - 12) + '" text-anchor="middle" class="chart-axis">' + esc(p.year) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  // Horizontal bars for rankings (provinces): name on the left, value at the bar's end.
  function hBarChart(rows, options) {
    var rowH = 30, padL = 168, padR = 86, padT = 8, padB = 8;
    var w = options.width || 720, h = padT + padB + rows.length * rowH;
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
    var iw = w - padL - padR;
    var out = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(options.title) + '" class="chart">'];
    rows.forEach(function (r, i) {
      var cy = padT + i * rowH;
      var bw = Math.max(3, (r.value / max) * iw);
      out.push('<text x="' + (padL - 10) + '" y="' + (cy + rowH / 2 + 4) + '" text-anchor="end" class="chart-axis chart-name">' + esc(r.name) + '</text>');
      out.push('<rect x="' + padL + '" y="' + (cy + 5) + '" width="' + bw + '" height="' + (rowH - 10) + '" rx="3" fill="' + (options.color || ACCENT) + '"/>');
      out.push('<text x="' + (padL + bw + 8) + '" y="' + (cy + rowH / 2 + 4) + '" class="chart-value">' + options.format(r.value) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  return { lineChart: lineChart, barChart: barChart, hBarChart: hBarChart, fmt: fmt };
})();
