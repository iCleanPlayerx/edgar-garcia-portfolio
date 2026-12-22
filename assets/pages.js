"use strict";
const pages = {
  home() {
    const verified = restorationMilestones.filter((m) => /confirmed/i.test(m.verification)).length;
    const stats = [
      [reports.length, "QA case reports with steps, evidence and retests"],
      [approvedResearch.npcs.length, "NPC records in the searchable research database"],
      [restorationMilestones.length, "restoration milestones logged, " + verified + " confirmed by me in game"],
    ];
    return `<div class="hero-band">${heroScene()}
      <div class="wrap home-hero">
      <div class="dialog-box">
      <div class="win-bar" aria-hidden="true"><i></i><i></i><i></i><span>dialog — speaker: edgar_garcia</span><b>● online</b></div>
      <p class="name-tag">Game research · QA</p>
      <h1>Hi, I'm Edgar.<span class="cursor" aria-hidden="true"></span></h1>
      <p class="profession">Game research <b>·</b> Quality assurance <b>·</b> Psychological science</p>
      <p class="intro">I like finding out why a game does what it does. I've documented NPCs and questlines for a volunteer Free Realms project, and I test a local PS3 restoration in RPCS3: I reproduce the bug, write it up, and check every fix with a controller in hand.</p>
      <nav class="choices" aria-label="Where to start">
      <a class="choice" href="#work"><span class="pad x" aria-hidden="true">✕</span>Show me your work</a>
      <a class="choice" href="#qa"><span class="pad sq" aria-hidden="true">□</span>Open your QA reports</a>
      <a class="choice" href="#contact"><span class="pad ci" aria-hidden="true">○</span>Let's talk about a role</a>
      </nav>
      <div class="hero-contact"><a href="#resume">${icon("file")}Resume</a><a href="${contact.linkedin}">${icon("link")}LinkedIn</a><a href="${contact.reddit}">${icon("link")}Reddit</a></div>
      </div>
      <div id="hero-exhibit">${byteExhibit()}</div>
      </div>
      </div>
      <div class="wrap">
      <div class="stats">${stats.map(([n, label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`).join("")}</div>
      <section class="work-block">
      <div class="ruled-heading">
      <h2>Two quests so far</h2>
      <span></span>
      <a href="#qa">Browse QA reports</a>
      </div>${workCards()}</section>
      <div class="home-bottom">
      <div>${eyebrow("Why psychology helps")}<h2>I test what the player actually sees</h2>
      <p>Psychology taught me to keep an observation separate from its explanation. When a quest reward seems to be missing, I want to know what was on screen, where the player looked, and what changed after the inventory was reopened.</p>
      </div>${btn("More about me", "#about", true)}</div>
      </div>`;
  },
  work() {
    return page(
      "work",
      `${pageHead("Project archive", "Selected work", "My work on Free Realms spans two projects. The first focused on researching original content with OSFR. The second focuses on testing a local PS3 restoration in RPCS3.")}${workCards()}<h2 class="section-title">Explore the evidence</h2>${workLinks(["npc", "quests", "qa", "media"])}`,
    );
  },
  about() {
    return page(
      "about",
      `${pageHead("Background", "About me", "I’m Edgar Garcia. I’m interested in game preservation, player behavior, and the details that make a game feel consistent.")}<div class="editorial-grid">
      <section class="reading">
      <h2>From psychology to game research</h2>
      <p>Studying psychology has made me pay attention to the difference between an observation and an explanation. If a quest reward seems to be missing, I want to know what the player saw, where they looked, and what happened after they reopened the inventory.</p>
      <p>That habit carries over to research. I organize observations in spreadsheets, compare records, and return to the game when two accounts disagree. Learning to work with survey data also taught me to check what a field actually measures before drawing a conclusion from it.</p>
      <p>I’m looking for an entry-level role where I can keep doing that kind of hands-on work in game QA, research, or technology.</p>
      </section>
      <aside class="aside-panel">
      <p class="kicker">EDUCATION</p>
      <h3>California State University San Marcos</h3>
      <p>Bachelor’s degree in Psychological Science</p>
      <small>Expected December 2026</small>
      <hr>
      <h3>MiraCosta College</h3>
      <p>Associate degree in Psychology</p>
      <small>Attended August 2018–2024</small>
      </aside>
      </div>${workLinks(["skills", "resume", "contact"])}`,
    );
  },
  osfr() {
    return page(
      "osfr",
      `${pageHead("Volunteer research", "Open Source Free Realms", "I researched original Free Realms content and tested how NPCs behaved in the volunteer project. My work brought together spreadsheet records, in-game observations, and questions for developers.")}<dl class="facts-strip">${fact("Organization", "Open Source Free Realms (OSFR)")}${fact("Role", "Volunteer Game Researcher and QA Tester")}${fact("Dates", "December 2024–April 2025")}</dl>
      <div class="editorial-grid">
      <section class="reading">
      <h2>Following a character through the world</h2>
      <p>A character’s display name was only one part of the record. I researched NPC and model IDs, checked spawn locations and schedules, and looked at how characters behaved when approached. Keeping a precise location alongside the town helped distinguish similar observations.</p>
      <p>I checked dialogue and interactions against the quest state, recorded gameplay, and organized my findings in spreadsheets. When behavior appeared inconsistent, I documented what I saw and shared the finding with developers.</p>
      <h2>Seasonal event research</h2>
      <p>For the Valentine’s Day material, I compared character identifiers and model names with the displayed NPC name and event dialogue. Keeping those fields separate made it possible to ask two different questions. Was this the intended character model? Was the character saying the expected line?</p>
      <p class="annotation">The underlying event notes and NPC workbook are collaborative research. This account describes my role and the fields I worked with.</p>
      </section>
      <aside class="aside-panel">
      <p class="kicker">RESEARCH COLLECTION</p>
      <h3>NPC database</h3>
      <p>Explore how names, models, locations, and observations fit together in a searchable record.</p>
      <a class="text-link" href="#npc">Open the NPC database</a>
      <hr>
      <h3>Quest research</h3>
      <p>Follow the evidence from the first conversation to the final reward.</p>
      <a class="text-link" href="#quests">Explore quest progression</a>
      </aside>
      </div>
      ${communityOutreach()}${portraitLibrary()}${workLinks(["media", "qa", "work"])}`,
    );
  },
  npc() {
    const locations = [
      ...new Set(approvedResearch.npcs.map((n) => n.town)),
    ].sort();
    return page(
      "npc",
      pageHead(
        "OSFR research collection",
        "NPC database",
        "Explore Free Realms character records from Snowhill and Seaside. Select a name to inspect its identifiers, documented placement, and research observations.",
      ) +
        `<div class="note-band"><span class="sample-label">OSFR research</span><p>These are excerpts from a collaborative worksheet. My volunteer work included researching NPCs and checking interactions. The individual rows carry a shared OSFR credit.</p></div>
    <section class="database" aria-label="NPC record explorer"><div class="controls">
    ${searchField("npc-query", "Search records", "Name, ID, place, or note")}
    ${selectField("npc-location", "Location", [["", "All locations"], ...locations.map((l) => [l, l])])}
    ${selectField("npc-sort", "Sort records", [
      ["name", "Name · A to Z"],
      ["reverse", "Name · Z to A"],
      ["id", "Name ID · ascending"],
    ])}</div>
    <div id="npc-results"></div></section>
    <p class="annotation">Name IDs identify display names. The worksheet records town and placement separately. A blank field appears as “Unrecorded.” Dialogue summaries for Spritzy and Cole come from the quest documentation.</p>
    ${workLinks(["media", "quests", "osfr"])}`,
    );
  },
  quests() {
    const original = approvedResearch.quests[0];
    return page(
      "quests",
      pageHead(
        "OSFR research collection",
        "Quest research",
        "I follow the same quest through its conversations, objectives, and rewards. The Seaside introduction below comes from OSFR’s collaborative documentation of the original game.",
      ) +
        `<section class="flow-panel"><div class="panel-heading"><p class="kicker">PROGRESSION DIAGRAM</p><h2 id="quest-title">${esc(original.name)}</h2></div>
    <div class="tabs" role="group" aria-label="Progression diagram"><button data-flow="approved" aria-pressed="true">Original quest</button><button data-flow="method" aria-pressed="false">Research method</button><button data-flow="demo" aria-pressed="false">PS3 test quest</button></div>
    ${originalQuestSelect()}<div id="quest-flow"></div></section>
    <div class="editorial-grid"><section class="reading"><h2>What changes on the return visit?</h2>
    <p>On the first visit, Spritzy points the player toward the gazebo. When the player returns, the conversation asks for an impression of the view and directs them to Cole. The change in dialogue helps identify where the player is in the quest.</p>
    <p>The notes record multiple responses at the gazebo follow-up. They document a single route to Cole and a reward of 30 Gold. No separate level or item requirement is listed for this introduction.</p>
    <p class="annotation">Quest sequence and dialogue paraphrases are credited to OSFR. My volunteer role included investigating questlines and checking NPC interactions. The PS3 test quest belongs to my later independent work.</p></section>
    <aside class="aside-panel"><p class="kicker">QUEST PARTICIPANTS</p><h3>Spritzy</h3><p>The first conversation and the return conversation both take place at the entrance to Seaside.</p>
    <a class="text-link" href="#npc/spritzy">Inspect Spritzy’s record</a><hr><h3>Cole</h3><p>The last conversation takes place at the Information Center.</p><a class="text-link" href="#npc/cole">Inspect Cole’s record</a></aside></div>
    ${workLinks(["osfr", "npc", "qa"])}`,
    );
  },
  qa() {
    const cats = [...new Set(reports.map((r) => r.category))].sort();
    return page(
      "qa",
      `${pageHead("Test reports", "QA testing", "Seven cases from my independent PS3 testing. Open a report to see the setup, reproduction steps, observations, evidence, and the scope of the retest.")}<div class="qa-legend">${status("Verified")}<span>Tested outcome</span>${status("Workaround")}<span>Partial resolution</span>${status("Open")}<span>Issue remains</span>
      </div>
      <section class="report-browser" aria-label="Bug report explorer">
      <div class="controls">${searchField("qa-query", "Search reports", "Issue, symptom, or evidence")}${selectField("qa-category", "Category", [["", "All categories"], ...cats.map((c) => [c, c])])}${selectField("qa-status", "Status", [["", "All statuses"], ...["Verified", "Workaround", "Open"].map((s) => [s, s])])}</div>
      <div id="qa-results">
      </div>
      </section>${workLinks(["ps3", "quests", "media"])}`,
    );
  },
  ps3() {
    return page(
      "ps3",
      `${pageHead("Independent project", "Free Realms PS3 restoration", "Beginning in November 2026, I tested an independent, local restoration in RPCS3. I reproduced issues, recorded the player-facing behavior, and returned to the same interactions after changes.")}<dl class="facts-strip">${fact("Environment", "Free Realms PS3 · RPCS3")}${fact("My role", "Hands-on gameplay testing and reporting")}${fact("Technical assistance", "Codex- and Claude-assisted investigation and checks")}</dl>
      <div class="editorial-grid case-layout">
      <section class="reading">
      <p class="kicker">TECHNICAL CASE STUDY</p>
      <h2>The blank NPC greeting</h2>
      <p>The interaction was easy to repeat. I approached Test Visitor, pressed Square, chose Inspect, and pressed X. The dialogue window appeared, but the greeting was blank.</p>
      <h3>Two symptoms, two checks</h3>
      <p>The original 49-byte ShowDialog configuration reached the dialogue UI. In a 61-byte experiment the client stopped reading the interaction before the window could appear. The new regression obscured the text issue I had started with.</p>
      <h3>Restoring the baseline</h3>
      <p>The investigation returned to the working 49-byte configuration. Once the window could open again, correcting the localization reference addressed the missing greeting.</p>
      <h3>What I verified in game</h3>
      <p>Codex assisted with implementation and automated checks. All 21 checks passed on the corrected setup. I repeated the Inspect interaction in RPCS3 and confirmed the greeting appeared.</p>
      </section>
      <aside>
      <div id="hero-exhibit">${byteExhibit()}</div>
      <p class="annotation">The diagram compares payload lengths. The greeting also depended on a correct text reference.</p>
      </aside>
      </div>
      <h2 class="section-title">Other gameplay checks</h2>
      <div class="text-columns">
      <div>
      <h3>Travel &amp; movement</h3>
      <p>I verified travel to Crossroads, a controller-triggered return, and walking after restoring a saved position.</p>
      </div>
      <div>
      <h3>Jobs &amp; persistence</h3>
      <p>I checked Adventurer, Ninja, and Miner selection. The Miner outfit appeared, and the active job survived a restart.</p>
      </div>
      <div>
      <h3>Quests &amp; inventory</h3>
      <p>I tested the local demo quest, its journal state, and whether a saved reward appeared in equipment.</p>
      </div>
      </div>${workshopShowcase()}${restorationTimeline()}${workLinks(["qa", "quests", "media"])}`,
    );
  },
  skills() {
    const groups = [
      [
        "Research",
        "Game research",
        "Comparing original content descriptions with recorded behavior.",
        "NPC research",
        "Following identities, models, spawn behavior, and dialogue.",
        "Quest documentation",
        "Recording objectives, progression, and return conversations.",
      ],
      [
        "Testing",
        "Manual QA testing",
        "Checking the result a player can actually see.",
        "Bug reproduction & regression testing",
        "Repeating a controlled sequence before and after a change.",
        "Gameplay recording",
        "Capturing interaction steps and retest evidence.",
      ],
      [
        "Analysis & documentation",
        "Microsoft Excel & Google Sheets",
        "Organizing observations and comparing structured records.",
        "Microsoft Word",
        "Writing up procedures and findings.",
        "SPSS & Qualtrics",
        "Psychological science coursework in data analysis and survey research.",
      ],
      [
        "Technical tools",
        "RPCS3",
        "Hands-on testing of a local PS3 restoration.",
        "Ghidra-assisted research",
        "Following technical investigations alongside observed gameplay behavior.",
        "Codex & Claude",
        "AI assistance with implementation, technical investigation, and automated checks, which I direct and verify in game.",
      ],
    ];
    return page(
      "skills",
      `${pageHead("Methods & tools", "Skills", "The tools I use to take a gameplay observation from a first report to a repeatable check.")}<div class="skill-grid">${groups.map((g) => "<section><h2>" + g[0] + "</h2><dl>" + [1, 3, 5].map((i) => fact(g[i], g[i + 1])).join("") + "</dl></section>").join("")}</div>${workLinks(["qa", "about", "resume"])}`,
    );
  },
  resume() {
    return page(
      "resume",
      `${pageHead("Application materials", "Resume", "My education, volunteer research experience, and independent testing work in two printable documents.")}<div class="document-grid">
      <article class="doc-card">${icon("file")}<p class="kicker">CAREER SUMMARY · PDF</p>
      <h2>Edgar Garcia’s resume</h2>
      <p>Education, experience, research methods, and tools. Prepared from my updated application resume.</p>
      <div class="actions">${btn("View Resume", "files/resume.pdf", true, "file")}<a class="btn" href="files/resume.pdf" download="Edgar-Garcia-Resume.pdf">${icon("down")}Download Resume PDF</a>
      </div>
      </article>
      <article class="doc-card">${icon("book")}<p class="kicker">SELECTED WORK · PDF</p>
      <h2>QA portfolio</h2>
      <p>A companion to this website, with selected testing evidence and the limits of each retest.</p>${btn("View QA Portfolio PDF", "files/qa-portfolio.pdf", false, "book")}</article>
      </div>${workLinks(["about", "qa", "contact"])}`,
    );
  },
  contact() {
    return page(
      "contact",
      `${pageHead("Get in touch", "Contact", "I’m looking to begin my professional career in game quality assurance, research, or technology. You can reach me directly about a role or a question about my work.")}<div class="contact-list">
      <div>${icon("mail")}<div>
      <h2>Email</h2>
      <a class="text-link" href="mailto:${contact.email}">${contact.email}</a>
      </div>
      </div>
      <div>${icon("link")}<div>
      <h2>LinkedIn</h2>
      <a class="text-link" href="${contact.linkedin}">Edgar Garcia on LinkedIn</a>
      </div>
      </div>
      <div>${icon("link")}<div>
      <h2>Reddit</h2>
      <a class="text-link" href="${contact.reddit}">u/eddie3002 · Free Realms community posts</a>
      </div>
      </div>
      </div>${workLinks(["resume", "work"])}`,
    );
  },
  media() {
    return page(
      "media",
      pageHead(
        "Research collection",
        "Media gallery",
        "Watch how I find an open issue, review the evidence, and check the retest result in my QA reports.",
      ) +
        '<div id="media-gallery"></div>' +
        workLinks(["npc", "quests", "qa"]),
    );
  },
};
