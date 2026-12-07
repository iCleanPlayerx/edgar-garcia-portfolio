"use strict";
const iconPaths = {
  book: '<path d="M3 4.5c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5v14c-3-1-6-.5-9 1.5-3-2-6-2.5-9-1.5zM12 6v14"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
  stack: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="10" y="10" width="4" height="4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 6 8 7 8-7"/>',
  link: '<path d="m10 13 4-4m-6 2-2 2a4 4 0 005 6l3-3m-3-8 2-2a4 4 0 016 5l-3 3"/>',
  grid: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M9 10v10"/>',
  filter: '<path d="M3 6h18M6 12h12M9 18h6"/>',
  down: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3"/>',
};
function icon(name) {
  return (
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    iconPaths[name] +
    "</svg>"
  );
}
function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
function btn(label, route, primary = false, symbol = "") {
  return (
    '<a class="btn ' +
    (primary ? "primary" : "") +
    '" href="' +
    route +
    '">' +
    (symbol ? icon(symbol) : "") +
    label +
    "</a>"
  );
}
function eyebrow(text) {
  return '<p class="eyebrow"><span></span>' + text + "</p>";
}
function crumbs(title) {
  return (
    '<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a> <span>/</span> ' +
    title +
    "</nav>"
  );
}
function pageHead(group, title, description) {
  return (
    '<div class="page-head">' +
    eyebrow(group) +
    "<h1>" +
    title +
    '</h1><p class="lead">' +
    description +
    "</p></div>"
  );
}
function page(route, content) {
  return (
    '<div class="wrap interior">' + crumbs(sections[route]) + content + "</div>"
  );
}
function fact(label, value) {
  return "<div><dt>" + label + "</dt><dd>" + value + "</dd></div>";
}
function tag(text) {
  return '<span class="tag">' + text + "</span>";
}
function status(text) {
  return '<span class="status ' + text.toLowerCase() + '">' + text + "</span>";
}
function projectCard(kind) {
  const osfr = kind === "osfr";
  return (
    '<article class="project-card ' +
    (osfr ? "volunteer" : "independent") +
    '"><div class="card-cap"><span class="type-icon">' +
    icon(osfr ? "book" : "chip") +
    '</span><span class="mono">' +
    (osfr ? "DEC 2024 — APR 2025" : "NOV 2026 — PRESENT") +
    '</span></div><div class="card-copy"><p class="kicker">' +
    (osfr ? "VOLUNTEER RESEARCH" : "INDEPENDENT PROJECT") +
    '</p><h3><a href="#' +
    kind +
    '">' +
    (osfr ? "Open Source Free Realms" : "Free Realms PS3 restoration") +
    "</a></h3><p>" +
    (osfr
      ? "Tracing NPC identities, dialogue, and questlines for a collaborative restoration project."
      : "Reproducing bugs in RPCS3 and verifying what actually changes on screen after a fix.") +
    '</p></div><div class="card-tags">' +
    (osfr
      ? tag("NPC research") + tag("Quest documentation")
      : tag("Manual QA") + tag("Regression testing")) +
    "</div></article>"
  );
}
function workCards() {
  return (
    '<div class="project-grid">' +
    projectCard("osfr") +
    projectCard("ps3") +
    "</div>"
  );
}
function workLinks(routes) {
  return (
    '<nav class="related" aria-label="Related sections">' +
    routes.map((k) => '<a href="#' + k + '">' + sections[k] + "</a>").join("") +
    "</nav>"
  );
}

function byteDiagram(count) {
  // An eight-by-eight reference plane keeps both measured lengths on the same scale.
  const project = (x, y, z = 0) => [
    222 + (x - y) * 15.7,
    38 + (x + y) * 7.3 - z,
  ];
  const points = (vertices) =>
    vertices
      .map((v) =>
        project(...v)
          .map((n) => n.toFixed(1))
          .join(","),
      )
      .join(" ");
  const polygon = (v, fill, edge) =>
    '<polygon points="' +
    points(v) +
    '" fill="' +
    fill +
    '" stroke="' +
    edge +
    '" stroke-width=".8"/>';
  let faces = "";
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++)
      faces += polygon(
        [
          [c, r],
          [c + 1, r],
          [c + 1, r + 1],
          [c, r + 1],
        ],
        "#172833",
        "#405563",
      );
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      if (r * 8 + c >= count) continue;
      const x = c + 0.035,
        y = r + 0.035,
        X = c + 0.965,
        Y = r + 0.965,
        h = 9;
      faces += polygon(
        [
          [x, Y, h],
          [X, Y, h],
          [X, Y],
          [x, Y],
        ],
        "#40768e",
        "#233f4e",
      );
      faces += polygon(
        [
          [X, y, h],
          [X, Y, h],
          [X, Y],
          [X, y],
        ],
        "#33586d",
        "#233f4e",
      );
      faces += polygon(
        [
          [x, y, h],
          [X, y, h],
          [X, Y, h],
          [x, Y, h],
        ],
        (c + r) % 3 === 0 ? "#98c9d7" : "#80b6ca",
        "#29556c",
      );
    }
  return (
    '<svg class="byte-drawing" viewBox="0 0 444 185" role="img" aria-label="' +
    count +
    ' raised tiles on an eight-by-eight reference plane. Each raised tile represents one byte."><g fill="none" stroke="#526573" stroke-width=".8"><path d="M15 17h12m-6-6v12M418 17h12m-6-6v12M15 164h12m-6-6v12M418 164h12m-6-6v12"/><path d="m82 104 124 58m-126-60 4 7m119 49 5 7M247 157l111-52m-111 48v8m111-60v8" /></g>' +
    faces +
    '<g class="svg-note" fill="#90a5b2" font-family="Consolas, monospace" font-size="10" letter-spacing="1"><text x="35" y="49">LENGTH</text><text x="35" y="65" fill="#d0e6ee" font-size="13">' +
    count +
    ' B</text></g><path d="M35 73h38l28 13" stroke="#668191" fill="none"/></svg>'
  );
}
function byteExhibit(count = 49) {
  const base = count === 49;
  return (
    '<section class="exhibit" aria-label="Featured dialogue case study"><div class="exhibit-cap"><span class="mono"><i class="cross" aria-hidden="true"></i> TEST BENCH</span><span class="mono">PS3 / RPCS3</span></div><div class="exhibit-heading"><h2>Dialogue configuration</h2><p>ShowDialog payload comparison</p></div><div class="drawing-field">' +
    byteDiagram(count) +
    '<p class="legend"><i></i>One tile = one byte</p></div><div class="exhibit-foot"><div class="switch" role="group" aria-label="Compare configuration lengths">' +
    [49, 61]
      .map(
        (n) =>
          '<button type="button" data-bytes="' +
          n +
          '" aria-pressed="' +
          (count === n) +
          '">' +
          n +
          " bytes</button>",
      )
      .join("") +
    '</div><a class="small-link" href="#ps3">Read case study</a></div><p class="exhibit-outcome" aria-live="polite">' +
    (base
      ? "Restored configuration · greeting verified"
      : "Experimental configuration · window failed to open") +
    "</p></section>"
  );
}
function reportEvidence(id) {
  const matches = approvedResearch.media
    .map((media, index) => ({ media, index }))
    .filter((entry) => entry.media.reportId === id);
  if (!matches.length) return "";
  return (
    '<section class="linked-media"><h3>Approved evidence</h3><div class="media-grid">' +
    matches
      .map(({ media, index }) =>
        mediaCard(media, index + interfaceMedia.length),
      )
      .join("") +
    "</div></section>"
  );
}
function reportDetail(item) {
  return (
    '<details class="report" id="report-' +
    item.id +
    '"><summary><span class="report-main"><small>' +
    item.category +
    "</small><strong>" +
    item.title +
    "</strong></span>" +
    status(item.status) +
    '<span class="expand-icon" aria-hidden="true"></span></summary><div class="report-details"><dl>' +
    fact("Testing environment", item.environment) +
    fact("Preconditions", item.pre) +
    fact(
      "Steps to reproduce",
      "<ol>" + item.steps.map((s) => "<li>" + s + "</li>").join("") + "</ol>",
    ) +
    fact("Expected result", item.expected) +
    fact("Actual result", item.actual) +
    fact("Evidence", item.evidence) +
    fact("Retest results", item.retest) +
    fact("Current status", item.limit) +
    "</dl>" +
    reportEvidence(item.id) +
    "</div></details>"
  );
}
function searchField(id, label, placeholder) {
  return (
    '<label class="field" for="' +
    id +
    '"><span>' +
    label +
    '</span><span class="input-icon">' +
    icon("search") +
    '<input type="search" id="' +
    id +
    '" placeholder="' +
    placeholder +
    '"></span></label>'
  );
}
function selectField(id, label, options) {
  return (
    '<label class="field" for="' +
    id +
    '"><span>' +
    label +
    '</span><select id="' +
    id +
    '">' +
    options
      .map(
        (o) => '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function sampleLabel() {
  return '<span class="sample-label">Illustrative sample</span>';
}
