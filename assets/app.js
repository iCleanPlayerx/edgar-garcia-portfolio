"use strict";
const main = document.querySelector("main");
const indexButton = document.querySelector(".index-toggle");
const indexPanel = document.querySelector("#index-panel");
const lightbox = document.querySelector("#lightbox");
const pageSize = 4;
let route = "";
let recordPage = 0;
let activeRecord = "";
let questIndex = 0;
let flowMode = "method";
let flowStage = 0;

indexPanel.innerHTML =
  '<div class="wrap index-grid">' +
  Object.entries(sections)
    .map(([key, name]) => '<a href="#' + key + '">' + name + "</a>")
    .join("") +
  "</div>";
function setIndex(open) {
  indexButton.setAttribute("aria-expanded", String(open));
  indexPanel.hidden = !open;
}
indexButton.addEventListener("click", () => setIndex(indexPanel.hidden));
document.addEventListener("click", (event) => {
  if (
    !indexPanel.hidden &&
    (!event.target.closest(".masthead") || event.target.closest("a"))
  )
    setIndex(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !indexPanel.hidden) {
    setIndex(false);
    indexButton.focus();
  }
});
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView({ block: "start" });
});

function runRoute(first = false) {
  const [key, item] = location.hash.slice(1).split("/");
  route = Object.hasOwn(pages, key) ? key : "home";
  setIndex(false);
  if (lightbox.open) lightbox.close();
  recordPage = 0;
  activeRecord = "";
  questIndex = 0;
  flowMode = approvedResearch.quests.length ? "approved" : "method";
  flowStage = 0;
  if (route === "npc" && item) {
    const sorted = [...approvedResearch.npcs].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    const index = sorted.findIndex((n) => n.key === item);
    if (index >= 0) {
      activeRecord = item;
      recordPage = Math.floor(index / pageSize);
    }
  }
  main.innerHTML = pages[route]();
  if (route === "npc") renderNpcs();
  if (route === "qa") {
    renderReports();
    if (reports.some((r) => r.id === item))
      document.querySelector("#report-" + item).open = true;
  }
  if (route === "quests") renderFlow();
  if (route === "media") renderGallery();
  if (route === "ps3") setExhibitLink();
  document.title =
    (route === "home" ? "Game Research & QA" : sections[route]) +
    " — Edgar Garcia";
  for (const link of document.querySelectorAll("header a, footer a")) {
    if (link.hash === "#" + route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (!first) {
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}
function setExhibitLink() {
  const link = document.querySelector(".exhibit-foot a");
  link.href = "#qa/dialogue";
  link.textContent = "Open full report";
}
function noResults(label, action) {
  return (
    '<div class="empty"><p>' +
    label +
    '</p><button class="quiet-button" type="button" data-reset="' +
    action +
    '">Clear filters</button></div>'
  );
}
function renderNpcs() {
  const term = document
    .querySelector("#npc-query")
    .value.trim()
    .toLocaleLowerCase();
  const town = document.querySelector("#npc-location").value;
  const order = document.querySelector("#npc-sort").value;
  const rows = approvedResearch.npcs.filter((n) => {
    const fields = [
      n.name,
      n.nameId,
      n.modelId,
      n.town,
      n.placement,
      n.dialogue,
      n.note,
    ];
    return (
      (!town || n.town === town) &&
      fields.join(" ").toLocaleLowerCase().includes(term)
    );
  });
  rows.sort((a, b) => {
    if (order === "id") {
      const left = a.nameId == null ? Infinity : Number(a.nameId);
      const right = b.nameId == null ? Infinity : Number(b.nameId);
      if (left !== right) return left - right;
    }
    return order === "reverse"
      ? b.name.localeCompare(a.name)
      : a.name.localeCompare(b.name);
  });
  const pages = Math.ceil(rows.length / pageSize);
  recordPage = Math.min(recordPage, Math.max(0, pages - 1));
  const windowRows = rows.slice(
    recordPage * pageSize,
    (recordPage + 1) * pageSize,
  );
  const selected =
    windowRows.find((n) => n.key === activeRecord) || windowRows[0];
  activeRecord = selected?.key || "";
  let html = `<div class="results-meta" role="status">${rows.length} of ${approvedResearch.npcs.length} NPC records</div>`;
  if (!selected) {
    document.querySelector("#npc-results").innerHTML =
      html + noResults("No records match this search and location.", "npc");
    return;
  }
  html += `<div class="table-scroll" role="region" aria-label="Searchable NPC records" tabindex="0">
    <table><thead><tr><th scope="col">NPC name</th><th scope="col">Name ID</th><th scope="col">Model ID</th><th scope="col">Location</th></tr></thead>
    <tbody>${windowRows
      .map(
        (
          n,
        ) => `<tr class="${n === selected ? "selected" : ""}"><td><button type="button" data-record="${esc(n.key)}" aria-pressed="${n === selected}">${esc(n.name)}</button></td>
    <td>${esc(n.nameId ?? "Unrecorded")}</td><td>${esc(n.modelId ?? "Unrecorded")}</td><td>${esc(n.town)}</td></tr>`,
      )
      .join("")}</tbody></table></div>
    <div class="pager"><span>Page ${recordPage + 1} of ${pages}</span><button type="button" data-page="-1" ${recordPage === 0 ? "disabled" : ""}>Previous</button><button type="button" data-page="1" ${recordPage === pages - 1 ? "disabled" : ""}>Next</button></div>`;
  const fields = [
    ["Name ID", selected.nameId],
    ["Model ID", selected.modelId],
    ["Town or village", selected.town],
    ["Placement", selected.placement],
    ["Worksheet observation", selected.note],
  ];
  const dialogue = selected.dialogue
    ? fact(
        "Quest dialogue · paraphrase",
        esc(selected.dialogue) +
          ' <a class="text-link" href="#quests">Read the quest record</a>',
      )
    : "";
  const portraitIndex = approvedResearch.media.findIndex(
    (m) => m.npcKey === selected.key,
  );
  const portrait =
    portraitIndex < 0
      ? ""
      : `<button class="quiet-button" type="button" data-media="${interfaceMedia.length + portraitIndex}">Enlarge ${esc(selected.name)} portrait</button>`;
  const face = selected.portrait
    ? `<figure class="record-portrait"><img src="${esc(selected.portrait)}" alt="In-game portrait of ${esc(selected.name)}, model ${esc(selected.modelId)}" width="160" height="160"><figcaption>model ${esc(selected.modelId)}</figcaption></figure>`
    : "";
  html += `<section class="record-info${face ? " has-portrait" : ""}" aria-label="Selected NPC details">${face}<h3>${esc(selected.name)}</h3>
    <dl>${fields.map(([label, value]) => fact(label, esc(value ?? "Unrecorded"))).join("")}${dialogue}${fact("Research credit", "OSFR contributors")}</dl>${portrait}</section>`;
  document.querySelector("#npc-results").innerHTML = html;
}
function renderReports() {
  const term = document.querySelector("#qa-query").value.trim().toLowerCase();
  const category = document.querySelector("#qa-category").value;
  const state = document.querySelector("#qa-status").value;
  const matches = reports.filter(
    (r) =>
      (!category || r.category === category) &&
      (!state || r.status === state) &&
      Object.values(r).flat().join(" ").toLowerCase().includes(term),
  );
  document.querySelector("#qa-results").innerHTML =
    '<div class="results-meta" role="status">' +
    matches.length +
    " of " +
    reports.length +
    " reports</div>" +
    (matches.length
      ? matches.map(reportDetail).join("")
      : noResults("No reports match these filters.", "qa"));
}

const demoStages = [
  {
    title: "Accept",
    label: "Meet Merigold · accepted",
    body: "In the independent restoration, a local demo quest was used to test acceptance and the active journal entry.",
    check:
      "Evidence: the restoration status review records a successful acceptance check.",
  },
  {
    title: "Visit",
    label: "Visit objective",
    body: "Following the demo’s visit objective triggered completion. The completion clip showed the goal check, alongside an incorrect 10000% journal value.",
    check: "Observation: the objective and its displayed percentage disagreed.",
  },
  {
    title: "Complete",
    label: "Journal retest",
    body: "After a correction, the repeat test showed 100% and a green check in the journal.",
    check: "Scope: the verified outcome covers the journal percentage.",
  },
  {
    title: "Restart",
    label: "Restored quest state",
    body: "The completed demo quest persisted after restart. A separate retest exposed an empty Goals heading in the HUD tracker.",
    check: "Follow-up: the tracker was fixed, and I verified it in RPCS3 on December 21, 2026.",
  },
];
function originalQuestSelect() {
  if (approvedResearch.quests.length < 2) return "";
  return selectField(
    "approved-quest",
    "Original quest",
    approvedResearch.quests.map((q, i) => [String(i), q.name]),
  );
}
function renderFlow() {
  const method = flowMode === "method";
  const approved =
    flowMode === "approved" ? approvedResearch.quests[questIndex] : null;
  const stages = approved ? approved.stages : method ? questStages : demoStages;
  const stage = stages[flowStage];
  document.querySelector("#quest-title").textContent = approved
    ? approved.name
    : method
      ? "Research method"
      : "Meet Merigold · PS3 test quest";
  document
    .querySelectorAll("[data-flow]")
    .forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.flow === flowMode),
      ),
    );
  document.querySelector("#quest-flow").innerHTML =
    '<p class="flow-note">' +
    (approved
      ? esc(approved.name) + " · " + esc(approved.credit)
      : method
        ? "Documentation method · choose a step to see what I check."
        : "Verified restoration demo · separate from original OSFR quest research.") +
    '</p><ol class="flow-steps">' +
    stages
      .map(
        (s, i) =>
          '<li><button type="button" data-stage="' +
          i +
          '" aria-pressed="' +
          (i === flowStage) +
          '">' +
          esc(s.title) +
          "</button></li>",
      )
      .join("") +
    '</ol><div class="flow-copy" aria-live="polite"><h3>' +
    esc(stage.label) +
    "</h3><p>" +
    esc(stage.body) +
    '</p><p class="question">' +
    esc(stage.check) +
    "</p></div>";
}

const interfaceMedia = [
  {
    type: "video",
    category: "Silent walkthrough",
    src: "assets/report-walkthrough.webm",
    poster: "assets/report-poster.webp",
    captions: "assets/report-captions.vtt",
    title: "Finding a gameplay issue",
    description:
      "A short walkthrough of filtering for an open issue and inspecting its evidence and retest in the QA report browser.",
  },
];
function mediaCard(m, i) {
  const title = esc(m.title),
    description = esc(m.description);
  const body =
    m.type === "video"
      ? '<video controls playsinline preload="none" aria-label="' +
        title +
        '" poster="' +
        esc(m.poster) +
        '"><source src="' +
        esc(m.src) +
        '">' +
        (m.captions
          ? '<track kind="captions" src="' +
            esc(m.captions) +
            '" srclang="en" label="English">'
          : "") +
        '<a href="' +
        esc(m.src) +
        '">Open video</a></video>'
      : '<button type="button" data-media="' +
        i +
        '" aria-label="Enlarge ' +
        title +
        '"><img loading="lazy" src="' +
        esc(m.src) +
        '" alt="' +
        esc(m.alt || m.title) +
        '"><span class="media-chip">Enlarge still</span></button>';
  return (
    '<article class="media-card">' +
    body +
    '<div class="media-caption"><p class="kicker">' +
    esc(m.category) +
    "</p><h3>" +
    title +
    "</h3><p>" +
    description +
    "</p>" +
    (m.credit
      ? '<p class="media-credit">Credit · ' + esc(m.credit) + "</p>"
      : "") +
    "</div></article>"
  );
}
function researchCards(matches) {
  return (
    '<div class="media-grid">' +
    approvedResearch.media
      .map((item, index) =>
        matches(item) ? mediaCard(item, index + interfaceMedia.length) : "",
      )
      .join("") +
    "</div>"
  );
}
function renderGallery() {
  const target = document.querySelector("#media-gallery");
  target.innerHTML =
    '<h2 class="section-title">Portfolio walkthrough</h2><div class="media-grid">' +
    interfaceMedia.map(mediaCard).join("") +
    "</div>";
}
function showMedia(i) {
  const m = [...interfaceMedia, ...approvedResearch.media][i];
  document.querySelector("#lightbox-title").textContent = m.title;
  document.querySelector("#lightbox-content").innerHTML =
    '<img src="' +
    esc(m.src) +
    '" alt="' +
    esc(m.alt || m.title) +
    '"><p>' +
    esc(m.description) +
    "</p>" +
    (m.npcInfo ? "<p>" + esc(m.npcInfo) + "</p>" : "") +
    (m.credit ? "<p>Credit · " + esc(m.credit) + "</p>" : "");
  lightbox.showModal();
}
document
  .querySelector("#close-lightbox")
  .addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    const rect = lightbox.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      lightbox.close();
  }
});
main.addEventListener("input", (e) => {
  if (e.target.id === "npc-query") {
    recordPage = 0;
    renderNpcs();
  }
  if (e.target.id === "qa-query") renderReports();
});
main.addEventListener("change", (e) => {
  if (e.target.id === "approved-quest") {
    questIndex = Number(e.target.value);
    flowMode = "approved";
    flowStage = 0;
    renderFlow();
  }
  if (e.target.matches("#npc-location,#npc-sort")) {
    recordPage = 0;
    renderNpcs();
  }
  if (e.target.matches("#qa-category,#qa-status")) renderReports();
});
main.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.bytes) {
    const selected = b.dataset.bytes;
    document.querySelector("#hero-exhibit").innerHTML = byteExhibit(
      Number(selected),
    );
    if (route === "ps3") setExhibitLink();
    document
      .querySelector('[data-bytes="' + selected + '"]')
      .focus({ preventScroll: true });
  }
  if (b.dataset.record !== undefined) {
    activeRecord = b.dataset.record;
    renderNpcs();
    document
      .querySelector('[data-record="' + CSS.escape(activeRecord) + '"]')
      .focus({ preventScroll: true });
  }
  if (b.dataset.page) {
    recordPage += Number(b.dataset.page);
    renderNpcs();
    const next =
      document.querySelector('[data-page="' + b.dataset.page + '"]:enabled') ||
      document.querySelector("[data-page]:enabled");
    next?.focus({ preventScroll: true });
  }
  if (b.dataset.reset) {
    main.querySelectorAll(".controls input,.controls select").forEach((el) => {
      if (el.tagName === "SELECT") el.selectedIndex = 0;
      else el.value = "";
    });
    if (route === "npc") {
      recordPage = 0;
      renderNpcs();
    } else renderReports();
    main.querySelector("input").focus();
  }
  if (b.dataset.flow) {
    flowMode = b.dataset.flow;
    flowStage = 0;
    renderFlow();
  }
  if (b.dataset.stage !== undefined) {
    flowStage = Number(b.dataset.stage);
    renderFlow();
    document
      .querySelector('[data-stage="' + flowStage + '"]')
      .focus({ preventScroll: true });
  }
  if (b.dataset.media !== undefined) showMedia(Number(b.dataset.media));
});
window.addEventListener("hashchange", () => runRoute());
runRoute(true);
