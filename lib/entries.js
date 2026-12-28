'use strict';

/*
 * Quarrynotes pages.
 *
 * A small read-only view of the group's block log: sections, lists
 * and notes. Edits arrive through the sync channel from the
 * club devices; browsing here is public.
 */

const SECTIONS = [
  {
    "name": "Tide table",
    "note": "Low water windows for the yards",
    "items": [
      {"title": "North cove crossing", "detail": "Low water 06:40, firm sand", "when": "Tue", "done": 14},
      {"title": "Harbour steps walk", "detail": "High water 12:15, upper path only", "when": "Fri", "done": 11},
      {"title": "Salt marsh loop", "detail": "Boardwalk dry after two calm days", "when": "Sat", "done": 9},
      {"title": "Lighthouse point", "detail": "Rock pools exposed at low tide", "when": "Sun", "done": 16}
    ]
  },
  {
    "name": "Shore path checks",
    "note": "Before every group walk",
    "items": [
      {"title": "Cliff path railing", "detail": "Two loose posts reported", "when": "North", "done": 8},
      {"title": "Causeway markers", "detail": "Repainted, visible from both ends", "when": "South", "done": 5},
      {"title": "Boardwalk boards", "detail": "Three replaced near the reed bed", "when": "Marsh", "done": 7},
      {"title": "Steps to the cove", "detail": "Algae brushed, handrail sound", "when": "Cove", "done": 4}
    ]
  },
  {
    "name": "Route shelf",
    "note": "Printed route cards in the club box",
    "items": [
      {"title": "Estuary circuit", "detail": "8 km, one steep climb", "when": "Shelf", "done": 10},
      {"title": "Dune ridge trail", "detail": "Soft sand, bring poles", "when": "Shelf", "done": 6},
      {"title": "Old ferry path", "detail": "Flat, benches every kilometre", "when": "Shelf", "done": 9},
      {"title": "Headland round", "detail": "Exposed in a west wind", "when": "Shelf", "done": 12}
    ]
  },
  {
    "name": "Walk notes",
    "note": "After each outing",
    "items": [
      {"title": "Seals below the point", "detail": "Six hauled out at low water", "when": "Jun", "done": 13},
      {"title": "Samphire picking spots", "detail": "Marked on the marsh card", "when": "Jul", "done": 15},
      {"title": "Sunset from the ridge", "detail": "Best in late August", "when": "Aug", "done": 8},
      {"title": "Winter walk plan", "detail": "Shortlist of twelve routes", "when": "Sep", "done": 11}
    ]
  }
];

const ROUTES = [
  {"name": "Tide table", "rows": 10, "updated": "2026-12-05"},
  {"name": "Shore path checks", "rows": 13, "updated": "2026-12-07"},
  {"name": "Route shelf", "rows": 16, "updated": "2026-12-09"},
  {"name": "Walk notes", "rows": 19, "updated": "2026-12-11"}
];

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function totalItems() {
  return SECTIONS.reduce((sum, section) => sum + section.items.length, 0);
}

function homePage() {
  const sectionCards = SECTIONS.map((section) => {
    const rows = section.items.map((item) => (
      `<tr data-search="${escapeHtml((item.title + ' ' + item.detail).toLowerCase())}">` +
      `<td>${escapeHtml(item.title)}</td><td>${escapeHtml(item.detail)}</td>` +
      `<td>${escapeHtml(item.when)}</td><td class="num">${item.done}</td></tr>`
    )).join('\n');
    return `<section class="entry">
      <h2>${escapeHtml(section.name)}</h2>
      <p class="note">${escapeHtml(section.note)}</p>
      <table>
        <thead><tr><th>Entry</th><th>Detail</th><th>When</th><th class="num">Ticks</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>`;
  }).join('\n');

  const routeItems = ROUTES.map((route) => (
    `<li><span>${escapeHtml(route.name)}</span>` +
    `<span class="meta">${route.rows} cards \u00b7 updated ${escapeHtml(route.updated)}</span></li>`
  )).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quarrynotes — stone yard block log</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Georgia, "Times New Roman", serif; color: #2b3128; background: #eef0ea; }
  header { background: #7a3b2e; color: #f3efe0; padding: 26px 28px 22px; }
  header .row { max-width: 920px; margin: 0 auto; display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
  header h1 { margin: 0; font-size: 30px; font-weight: 600; letter-spacing: .01em; }
  header span { opacity: .85; font-style: italic; }
  main { max-width: 920px; margin: 28px auto 10px; padding: 0 20px; }
  .intro { line-height: 1.6; color: #4c584c; }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin: 18px 0 6px; }
  .stat { background: #fffdf4; border: 1px solid #c9d4cf; border-radius: 10px; padding: 14px 16px; }
  .stat .label { font-size: 12px; text-transform: uppercase; letter-spacing: .07em; color: #64756e; font-family: Helvetica, Arial, sans-serif; }
  .stat .value { font-size: 24px; margin-top: 4px; }
  .search { margin: 20px 0 4px; }
  .search input { width: 100%; padding: 11px 14px; border: 1px solid #c4cba8; border-radius: 8px; font-size: 15px; background: #fffdf4; color: #2b3128; }
  section.entry { background: #fffdf4; border: 1px solid #c9d4cf; border-radius: 10px; padding: 18px 20px 10px; margin-top: 16px; }
  section.entry h2 { margin: 0; font-size: 20px; }
  section.entry .note { margin: 4px 0 10px; color: #64756e; font-style: italic; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th { text-align: left; font-family: Helvetica, Arial, sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #64756e; padding: 6px 8px; border-bottom: 1px solid #c9d4cf; }
  td { padding: 8px; border-bottom: 1px solid #e8ead6; }
  tr:last-child td { border-bottom: none; }
  .num { text-align: right; }
  ul.routes { list-style: none; margin: 6px 0 10px; padding: 0; }
  ul.routes li { display: flex; justify-content: space-between; gap: 12px; padding: 8px 2px; border-bottom: 1px solid #e8ead6; }
  ul.routes li:last-child { border-bottom: none; }
  ul.routes .meta { color: #64756e; font-size: 13px; white-space: nowrap; }
  footer { text-align: center; color: #64756e; font-size: 13px; padding: 26px 0 36px; font-style: italic; }
</style>
</head>
<body>
<header><div class="row"><h1>Quarrynotes</h1><span>cut lists and yard notes for the walking club</span></div></header>
<main>
  <p class="intro">A small public view of our walk notes: the tide table, yard checks and route shelf. Browsing is public; block log changes arrive from the club devices through the sync channel.</p>
  <div class="stats">
    <div class="stat"><div class="label">Sections</div><div class="value">${SECTIONS.length}</div></div>
    <div class="stat"><div class="label">Entries listed</div><div class="value">${totalItems()}</div></div>
    <div class="stat"><div class="label">Lists</div><div class="value">${ROUTES.length}</div></div>
    <div class="stat"><div class="label">Sync</div><div class="value">live</div></div>
  </div>
  <div class="search"><input id="q" type="search" placeholder="Search the notes..." aria-label="Search the notes"></div>
  ${sectionCards}
  <section class="entry">
    <h2>Lists</h2>
    <p class="note">Kept in sync across the club devices</p>
    <ul class="routes">${routeItems}</ul>
  </section>
</main>
<footer>Quarrynotes \u00b7 kept by the group \u00b7 status at /api/status</footer>
<script>
  var q = document.getElementById('q');
  q.addEventListener('input', function () {
    var needle = q.value.trim().toLowerCase();
    document.querySelectorAll('tr[data-search]').forEach(function (row) {
      row.style.display = !needle || row.dataset.search.indexOf(needle) >= 0 ? '' : 'none';
    });
  });
</script>
</body>
</html>`;
}

function routesJson() {
  return { routes: ROUTES };
}

function entriesJson() {
  return {
    sections: SECTIONS.map((section) => ({
      name: section.name,
      note: section.note,
      items: section.items.length,
    })),
  };
}

module.exports = { homePage, routesJson, entriesJson };
