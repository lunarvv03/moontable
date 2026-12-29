// moontable browser demo — thin DOM glue over the MoonBit JS module.
import { mt_query, mt_chart, mt_info, mt_export } from './moonbit-demo.js';

const $ = (id) => document.getElementById(id);

const SAMPLES = {
  employees: {
    csv: `name,dept,salary,score\nAda,eng,120000,95.5\nGrace,eng,130000,88.0\nLinus,eng,110000,91.5\nMargaret,ops,90000,99.0\nAlan,research,105000,85.0\nBarbara,eng,115000,93.0\nDennis,research,125000,90.0\nEdsger,ops,98000,87.5\nFrances,eng,122000,96.0\nGrace2,research,101000,84.0\n`,
    x: 'name', y: 'salary', chart: 'bar',
  },
  sales: {
    csv: `month,revenue,cost\nJan,42000,27000\nFeb,45000,28000\nMar,51000,30000\nApr,48000,29500\nMay,56000,32000\nJun,61000,34000\nJul,59000,33500\nAug,64000,35000\nSep,60000,33000\nOct,68000,36500\nNov,72000,37500\nDec,78000,39500\n`,
    x: 'month', y: 'revenue', chart: 'line',
  },
  studies: {
    csv: `id,field,participants,effect_size\nS1,tooling,120,0.42\nS2,reading,85,0.31\nS3,memory,60,0.55\nS4,tooling,150,0.38\nS5,reading,95,0.29\nS6,memory,70,0.48\n`,
    x: 'id', y: 'effect_size', chart: 'histogram',
  },
};

function loadSample(key) {
  const s = SAMPLES[key];
  $('csv').value = s.csv;
  $('xcol').value = s.x;
  $('ycol').value = s.y;
  $('chart').value = s.chart;
  runQuery();
  drawChart();
}

function runQuery() {
  const csv = $('csv').value;
  const html = mt_query(csv, $('cond').value, $('sort').value, $('head').value, $('group').value, $('agg').value);
  $('table').innerHTML = html;
  $('info').textContent = mt_info(csv);
}

function drawChart() {
  const svg = mt_chart($('csv').value, $('cond').value, $('chart').value, $('xcol').value, $('ycol').value);
  const box = $('chartbox');
  if (svg.startsWith('<svg')) {
    box.innerHTML = svg;
  } else {
    box.textContent = svg;
  }
}

function doExport() {
  const out = mt_export(
    $('csv').value, $('cond').value, $('sort').value, $('head').value, $('group').value, $('agg').value, $('fmt').value
  );
  const pre = $('exportout');
  pre.hidden = false;
  pre.textContent = out;
}

$('run').addEventListener('click', runQuery);
$('draw').addEventListener('click', drawChart);
$('export').addEventListener('click', doExport);

$('sample').addEventListener('change', (e) => {
  $('sample').value = e.target.value;
  loadSample(e.target.value);
});

$('file').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('csv').value = String(reader.result || '');
    runQuery();
    drawChart();
  };
  reader.readAsText(file);
});

// change the chart type → redraw automatically
$('chart').addEventListener('change', drawChart);

loadSample('employees');
