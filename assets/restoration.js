"use strict";
const restorationMilestones = [
  {
    "date": "2026-11 (reported)",
    "title": "NPC conversations",
    "public_summary": "A blank greeting became a repeatable QA case. Edgar verified the restored greeting and later checked controller choices, responses and closing behavior.",
    "verification": "User-confirmed in RPCS3",
    "limitations": "Reggie uses a clearly labeled preview appearance. Not every original NPC or quest has been reconstructed."
  },
  {
    "date": "2026-11 (reported)",
    "title": "Quest feedback and reward visibility",
    "public_summary": "Edgar distinguished a successful quest from an incorrect failure notification, then checked journal completion, visible clothing rewards and persistence after restarting.",
    "verification": "User-confirmed in RPCS3",
    "limitations": "Demonstration quests are not recovered original quest definitions. The empty completed-quest HUD tracker remains unresolved."
  },
  {
    "date": "2026-11 (reported)",
    "title": "Character customization and saved jobs",
    "public_summary": "Edgar tested character naming and customization, switched jobs, and confirmed that Miner remained selected after a restart.",
    "verification": "User-confirmed in RPCS3",
    "limitations": "Job selection does not establish a playable Mining activity."
  },
  {
    "date": "2026-11 (reported)",
    "title": "Travel and return checks",
    "public_summary": "Edgar verified a World Map trip to Crossroads, a controller-triggered return, and normal walking after restoring a saved position.",
    "verification": "User-confirmed in RPCS3",
    "limitations": "No claim of unrestricted cross-region travel."
  },
  {
    "date": "2026-11 (reported)",
    "title": "Housing objects and obstruction isolation",
    "public_summary": "An empty-scene control and a single-object test isolated obstructing geometry. Native furniture and a compact condo shell later rendered in the disposable test area.",
    "verification": "Selected objects user-confirmed; housing incomplete",
    "limitations": "Collision, floor support and a functional condo entrance remain unverified. Native asset reuse is not PC-format conversion."
  },
  {
    "date": "2026-12-06",
    "title": "Asset compatibility inventory",
    "public_summary": "The project compares 133,309 resource names across three local clients. Object definitions are separated from meshes, textures and other resources so file counts are not mistaken for playable content.",
    "verification": "Offline catalog validation",
    "limitations": "The reference graph is bounded; catalog presence does not prove complete dependencies or runtime compatibility."
  },
  {
    "date": "2026-12-08",
    "title": "Converted furniture candidates",
    "public_summary": "A measured conversion pipeline produced static table, chair and sofa bundles. The candidates are packaged for isolated visual checks, with unsupported collision omitted.",
    "verification": "Offline validation; awaiting RPCS3 confirmation",
    "limitations": "No converted model is claimed to render correctly until Edgar verifies it. This is not original housing ownership."
  },
  {
    "date": "2026-12-08",
    "title": "Restoration Workshop 2.0",
    "public_summary": "The local Workshop now separates connection state, object inspection and scene requests. Browser testing covered refresh-safe authentication, real mesh previews, light and dark themes, and a durable offline conversion queue.",
    "verification": "Browser and offline checks; gameplay controls await user verification",
    "limitations": "Wireframes do not reproduce PS3 shaders or physics. The Workshop is an external development tool, not a recovered PS3 editor."
  },
  {
    "date": "2026-12-08",
    "title": "Converted furniture visible in RPCS3",
    "public_summary": "Edgar tested the disposable Workshop build and captured two Spooky Sofas, a Spooky Coffee Table and a native Condo Floor in the original PS3 world. The logs show two distinct sofa requests with separate actor IDs and positions.",
    "verification": "User-confirmed visibility, screenshot inspected and spawn logs matched",
    "limitations": "Two converted object types are visible. This does not verify chair rendering, exact PC visual parity, collision, animation, restart persistence or every editing operation."
  },
  {
    "date": "2026-12-09",
    "title": "Controlled collections and asset testing",
    "public_summary": "The compatibility database separates 133,309 resource names from 8,594 descriptor candidates. A diverse 225-object pass produced six additional complete offline visual bundles; three are staged for isolated testing. Workshop adds one-object-at-a-time testing, source texture inspection and reversible scene edits.",
    "verification": "Offline validation and browser inspection; new objects await RPCS3 verification",
    "limitations": "The database reference graph is bounded, not proof of complete engine dependencies. Unsupported shaders, skeletal models and missing resources remain blocked. No original world placement, mounts or minigames were enabled."
  },
  {
    "date": "2026-12-12",
    "title": "Scaling a visual regression test from one object to a collection",
    "public_summary": "Edgar used an empty scene and a single-object test to isolate a camera obstruction. A replacement shell was visible, but that left questions about textures, collision and camera clearance. Those observations shaped a tool for testing each object separately and linking a result to the exact version tested.",
    "verification": "The original 12-object setup can now load one of 17 additional batches. Offline checks covered 261 additional objects. A Windows file-sharing failure found during stress testing was reproduced and corrected.",
    "limitations": "The new batches still need hands-on testing. A successful file check or actor request cannot establish visual quality or prove that a surface supports walking."
  },
  {
    "date": "2026-12-12",
    "title": "Separating overlapping objects in a live test",
    "public_summary": "I tested Workshop 3.0 in RPCS3 and captured a bed, two cages, a balloon decoration and a chair. Comparing my screenshot with the scene log showed why other objects were hard to judge. A bathtub and one cage shared the same spot. The next build spaces displays using the measured edges of each model.",
    "verification": "Four distinct models were identifiable in this test. The revised gallery passed offline spacing checks and awaits my in-game review.",
    "limitations": "The Workshop 3.0 baseline covered 273 objects on 17 pages, 406 shared placements and 25 passing test suites. The larger library still needs visual checks."
  },
  {
    "date": "2026-12-12",
    "title": "Testing a larger cross-platform library",
    "public_summary": "I set the testing priorities for Workshop 3.1. With Codex assistance, the project expanded to 561 staged objects across 35 private pages. Cross-platform checks also identified 134 distinct PC conversion candidates that passed the current file checks. Many appeared in both PC sources, so each name counts once.",
    "verification": "Offline checks cover file dependencies, object spacing, layout reloads and selected skeleton and collision data.",
    "limitations": "A matching file does not establish animation, collision or safe gameplay. The new studio needs a hands-on test."
  },
  {
    "date": "2026-12-12",
    "title": "Furnished studio rendered in RPCS3",
    "public_summary": "I tested a furnished room in RPCS3 and captured an overhead view. The wood floor, walls, bed, sofa, table, bowl, chair and lit lamp were visible together. The screenshot also raised a question about where the character was standing.",
    "verification": "I confirmed the room rendered. Codex matched the screenshot to ten object requests and compared the reported player position with the floor mesh.",
    "limitations": "The reported position was about 0.89 units below the floor surface. A controlled walking test is needed to establish collision. An in-game restart test remains open."
  },
  {
    "date": "2026-12-13",
    "title": "Measuring the gap between a visible floor and a playable room",
    "public_summary": "After I photographed a furnished room running in RPCS3, I wanted to know whether the character could stand on the floor. With Codex assistance, I compared movement records with the model surface. The character returned to a position about 0.89 world units below the visible floor. We built a repeatable walking test with an empty scene for comparison and expanded the library from 561 to 1,226 staged objects.",
    "verification": "Earlier studio photographed in RPCS3. New scenes tested offline.",
    "limitations": "The earlier test recorded very little horizontal movement. Walking across the floor edge and testing the doorway still require a controller test."
  },
  {
    "date": "2026-12-13",
    "title": "Building a repeatable test for the furnished studio",
    "public_summary": "I tested a furnished studio and then walked through a scene with a raised floor and a ramp. I asked Codex to build a way to compare the same walk with and without the objects. Workshop 4.0 added an interactive 3D viewer and PhysicsLab movement recording. The asset review covered 1,226 staged objects across 77 private packs, 212 distinct PC conversion candidates, 20 static mesh previews and 46 regional comparisons.",
    "verification": "I confirmed the room rendered in RPCS3. The automated run passed 29 suites and checked the integrity of 12 protected databases and 23 monitored files.",
    "limitations": "The rendering result applies to the objects I saw. Collision, animation and item use each need their own test."
  },
  {
    "date": "2026-12-13",
    "title": "Why a visible floor can still fail a walking test",
    "public_summary": "I expected my character to rise onto the wood and stay there. After my RPCS3 test, Codex compared 182 movement samples with the original geometry. At 19 of 65 sampled positions over the floor, the reported character position was more than half a world unit below the surface. I asked for a control that could separate terrain height from object behavior.",
    "verification": "The visible floor and its collision mesh agreed at all 65 sample points. The original empty walk missed those positions. The new test repeats the same route over bare ground, the floor and a floor raised another 0.40 units. It also compares two versions of one object that differ only in their collision reference.",
    "limitations": "The reported position may differ from foot height. The cause remains open until I repeat the matched routes in RPCS3."
  },
  {
    "date": "2026-12-20",
    "title": "Playing and building in one session",
    "public_summary": "My restored character ran in one build and the testing workshop ran in another, with a throwaway character. I asked for both in one session without risking my saves. With Claude assistance (through Claude Code), the combined mode runs from an isolated copy of my character, refuses writes to anything outside that copy, and keeps the two original modes as recovery options. Demonstration quests can be replayed without duplicate rewards.",
    "verification": "User-confirmed in RPCS3: my character loaded with the right job and level, the NPCs stayed in place, and workshop objects appeared in the same session. 34 regression suites (856 checks) passed and 12 protected databases were unchanged.",
    "limitations": "The 77 large structures added as miniature previews have not all been reviewed in game. The completed-quest tracker still stays visible."
  },
  {
    "date": "2026-12-20",
    "title": "Fixing the pink dialogue buttons",
    "public_summary": "Since the first conversation tests, every dialogue choice button had drawn bright pink with scrambled graphics. I reported it with screenshots and tested each attempt. An emulator graphics setting was tried first and ruled out. With Claude assistance, the investigation followed the button through the game's interface, script and program code, and found that two values in each dialogue choice were in each other's slots, so the button requested an image that does not exist. A small, reversible correction swaps them as messages are sent; no original game file was changed.",
    "verification": "User-confirmed in RPCS3 in both the main mode and the combined mode: the buttons now show their beige design with an icon. 34 regression suites passed and saves were unchanged.",
    "limitations": "This corrects the button graphics only; it does not recover any original dialogue content."
  },
  {
    "date": "2026-12-21",
    "title": "Making the Goals box go away",
    "public_summary": "After I finished a demonstration quest, the Goals box stayed on screen, even after a restart. I reported it and retested each build. With Claude assistance (through Claude Code), we found two causes: the local server marked the goal as done but never told the game that the quest itself was over, and it listed finished quests again at every login.",
    "verification": "User-confirmed in RPCS3: the box closes when the quest ends and stays gone after a fresh login. The fix is in both the test build and my main game.",
    "limitations": "A finished demonstration quest also leaves the journal list, because the game uses the same list for both."
  },
  {
    "date": "2026-12-21",
    "title": "Bringing back two original quests",
    "public_summary": "We searched the PS3 game text for quests that could be rebuilt from real evidence, and I chose which ones to build. In the first, a racer at Wildwood Speedway sends the player to a possible sponsor. In the second, \"Call the Crew!\", Ricky Danger has crashed a kart and the player rounds up the pit crew, with several goals along the way. World Map travel to the Speedway and back was added so the quests can be reached.",
    "verification": "User-confirmed in RPCS3: I finished both quests, including both at once, first in the test build and then in my main game. After a restart, the second quest stayed finished and my coins and items were unchanged.",
    "limitations": "The dialogue is original, but the original quest numbers and rewards are unknown, so these versions give no reward. Ricky Danger's original spot is also unknown, so the character is labeled as a preview."
  },
  {
    "date": "2026-12-22",
    "title": "Snowhill has people again",
    "public_summary": "69 named characters are back in Snowhill, including Mayor Crystalline, and the World Map can take the player there and back. Every name, position and outfit comes from recordings of the original PC game and was checked against the PS3 files. 42 characters matched in two recordings. The other 27 were in one, so we first checked that each had appeared as the recording player walked up to it in town.",
    "verification": "User-confirmed in RPCS3: the town loads, the characters in the town center appear and talk, and travel works both ways, first in the test build and then in my main game. 34 regression suites (856 checks) passed, and my coins and items were unchanged.",
    "limitations": "They only say hello, because their original lines are not recovered. I have not yet visited 23 of them, mostly around the soccer field and the pasture. Nine more cannot be shown because the PS3 version has no model for them."
  }
];
function workshopShowcase() {
  const cards = approvedResearch.media
    .map((m, i) => (m.group === "workshop" ? mediaCard(m, i + interfaceMedia.length) : ""))
    .join("");
  return `<section class="workshop-showcase" aria-labelledby="workshop-heading">
    <div class="ruled-heading"><h2 id="workshop-heading">The Restoration Workshop</h2><span></span></div>
    <p class="workshop-lead">Testing more than a thousand objects by hand needed better tools. The Workshop is a pair of private pages that run on my computer next to the game. Version 4.1 is the toolbox for finding, placing and measuring objects. Version 5.0 is the dashboard I use while I play.</p>
    <div class="media-grid workshop-grid">${cards}</div>
    <p class="annotation">I decided what the tools needed to do, asked for the seen, broken or missing checklist and the new look, and test the results in RPCS3. Codex assisted with building version 4.1, and Claude (through Claude Code) with version 5.0 and the matching design. The pictures were taken outside a play session, so the connection status in them is not live. The review is still in progress. Free Realms models remain the property of their rights holders.</p>
  </section>`;
}
function restorationTimeline() {
      const safe = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      return `<section aria-labelledby="restoration-timeline"><h2 class="section-title" id="restoration-timeline">Quest log: restoration milestones</h2>
      <p class="annotation">Newest first. Updated December 2026; earlier gameplay reports are grouped by month. This independent project is not affiliated with the original developer or publisher.</p>
      <ol class="quest-log">${[...restorationMilestones].reverse().map(m => `<li class="${/confirmed/i.test(m.verification) ? 'verified' : ''}"><p class="kicker">${safe(m.date)}</p><h3>${safe(m.title)}</h3><p>${safe(m.public_summary)}</p><p class="proof">${safe(m.verification)}</p><p class="annotation">${safe(m.limitations)}</p></li>`).join('')}</ol>
      <h2 class="section-title">How the work is divided</h2><p>My role is to set priorities, reproduce player-facing issues, record results and verify changes inside RPCS3. Codex, and from December 2026 Claude (through Claude Code), assist with technical analysis, implementation and automated checks. An offline test passing is not the same as a feature working in the game.</p>
      <p>No game assets, private server code, network captures or save data are distributed with this case study. New features remain experimental until their gameplay checks are complete.</p></section>`;
    }
