"use strict";
// Content in this file is shipped with the site. Use approved public-safe material only.
const contact = {
  email: "garciae2000@myyahoo.com",
  linkedin: "https://www.linkedin.com/in/edgar-garcia-224281370",
};

const sections = {
  home: "Home",
  work: "Selected work",
  about: "About me",
  osfr: "OSFR research",
  npc: "NPC database",
  quests: "Quest research",
  qa: "QA testing",
  ps3: "PS3 restoration",
  skills: "Skills",
  resume: "Resume",
  contact: "Contact",
  media: "Media gallery",
};

// Deliberately fictional training fixtures. Do not combine these with archival records.
const exampleNpcs = [
  [
    "Guide",
    "EX-01",
    "FIG-A",
    "Practice hall",
    "On entry",
    "Welcome to the practice hall.",
    "Check that the greeting appears on first interaction.",
  ],
  [
    "Archivist",
    "EX-02",
    "FIG-B",
    "Reading room",
    "Stationary",
    "The index is on the desk.",
    "Compare the display name with the name in the journal.",
  ],
  [
    "Courier",
    "EX-03",
    "FIG-C",
    "Courtyard",
    "Patrol",
    "I took the long route today.",
    "Follow the return trip before recording the endpoint.",
  ],
  [
    "Caretaker",
    "EX-04",
    "FIG-D",
    "Practice hall",
    "Stationary",
    "The hall is ready.",
    "Check placement relative to the doorway.",
  ],
  [
    "Map reader",
    "EX-05",
    "FIG-B",
    "Courtyard",
    "On entry",
    "Which path did you take?",
    "Compare the model with the archivist fixture.",
  ],
  [
    "Bookbinder",
    "EX-06",
    "FIG-E",
    "Reading room",
    "Stationary",
    "This copy is ready.",
    "Check the return dialogue after the objective changes.",
  ],
  [
    "Observer",
    "EX-07",
    "FIG-F",
    "Courtyard",
    "Patrol",
    "I will wait by the gate.",
    "Record the idle position after the patrol.",
  ],
  [
    "Attendant",
    "EX-08",
    "FIG-A",
    "Practice hall",
    "On entry",
    "You can begin here.",
    "Keep the model identifier separate from the NPC identifier.",
  ],
];

const reports = [
  {
    id: "dialogue",
    title: "A blank greeting in the NPC dialogue window",
    category: "Dialogue",
    status: "Verified",
    scope: "Test Visitor greeting",
    environment: "Free Realms PS3 client in RPCS3, local dialogue test.",
    pre: "Load the test world with Test Visitor present.",
    steps: [
      "Approach Test Visitor and press Square.",
      "Choose Inspect, press X, and read the greeting.",
    ],
    expected: "The dialogue window opens and displays a localized greeting.",
    actual:
      "The 49-byte configuration reached the dialogue window with a blank greeting. A subsequent 61-byte experiment stopped before the window opened.",
    evidence:
      "The investigation compared both configurations and recorded where each stopped. The patch report and subsequent gameplay confirmation cover separate parts of the retest.",
    retest:
      "The working 49-byte configuration was restored. With the text reference corrected, all 21 automated checks passed. I then confirmed the greeting appeared in RPCS3.",
    limit: "Verified for this opening interaction.",
  },
  {
    id: "reward",
    title: "Quest reward missing from the equipment list",
    category: "Inventory",
    status: "Verified",
    scope: "Saved quest reward",
    environment: "Local RPCS3 quest and equipment test.",
    pre: "Own the starter shirt and complete the test quest.",
    steps: [
      "Turn in the quest to receive the reward.",
      "Reconnect and inspect the chest slot in My Jobs and Equipment.",
    ],
    expected: "The player can identify and equip the earned item.",
    actual:
      "The reward was saved, but it looked identical to the starter shirt. A distinct Hoodie made it possible to check whether the reward was actually listed.",
    evidence:
      "The inventory diagnostic compared the saved reward, its appearance and the equipment list.",
    retest:
      "After the equipment filter was corrected and the local service reloaded, I could see both the Hoodie and the Rolled-Sleeve Shirt.",
    limit: "Verified for the saved test reward.",
  },
  {
    id: "journal",
    title: "Completed quest displayed 10000% progress",
    category: "Quests",
    status: "Verified",
    scope: "Journal display",
    environment: "RPCS3, independent Meet Merigold demo quest.",
    pre: "Start the demo quest with its visit objective active.",
    steps: [
      "Complete the visit objective.",
      "Open the quest journal, then check it again after a restart.",
    ],
    expected:
      "The completed objective displays a green check and 100% progress.",
    actual: "The green check appeared, but the journal read 10000%.",
    evidence:
      "The completion and restart recordings documented the journal value before and after the correction.",
    retest:
      "The restart recording showed 100% and the green check. A separate HUD retest still showed an empty Goals heading.",
    limit: "Journal display verified. HUD cleanup remains open.",
  },
  {
    id: "save",
    title: "Restart returned the player to character creation",
    category: "Persistence",
    status: "Verified",
    scope: "Single character",
    environment: "RPCS3 with a local test character.",
    pre: "Start with a new character slot.",
    steps: [
      "Create and customize a character.",
      "Exit the game and local service, restart both, and select the character.",
    ],
    expected: "The character retains its name and appearance.",
    actual:
      "The creation choices were held in memory. Restarting returned the player to character creation.",
    evidence:
      "Character-saving findings and the integrated verification record tracked the restart result.",
    retest:
      "I verified the saved name and customization after restart. In a separate Crossroads test, the character also retained position and facing and could walk normally.",
    limit: "Verified in the tested single-character setup.",
  },
  {
    id: "mount",
    title: "Mount selector showed pink thumbnails",
    category: "Interface",
    status: "Workaround",
    scope: "Names-only selector",
    environment: "RPCS3, GameDock Rides selector.",
    pre: "Have both test tiger entries available.",
    steps: [
      "Open GameDock and select Rides.",
      "Highlight each tiger and inspect its name and thumbnail.",
    ],
    expected: "Each selector entry is identifiable.",
    actual:
      "Both entries showed pink squares. The intended thumbnail art was missing from the resources inspected.",
    evidence:
      "The Rides follow-up records the November 12 gameplay check against the earlier selector.",
    retest:
      "I verified that the names-only version kept both tiger names and removed the pink squares.",
    limit: "The thumbnail artwork and riding behavior remain unresolved.",
  },
  {
    id: "store",
    title: "Store stopped at the loading indicator",
    category: "Inventory",
    status: "Verified",
    scope: "Single test purchase",
    environment: "RPCS3 with Test Visitor and a local test wallet.",
    pre: "Load the test world with a funded test wallet.",
    steps: [
      "Approach Test Visitor and press Square.",
      "Choose Store, press X, and attempt to purchase the test item.",
    ],
    expected:
      "The test item opens for purchase and the resulting balance persists.",
    actual: "An earlier trial stalled at the orange loading indicator.",
    evidence:
      "The coordinated gameplay test, purchase record and restart check tracked the same test purchase.",
    retest:
      "The local Coins UI test supported a Striped Shirt purchase. The receipt and saved balance were confirmed across the test.",
    limit:
      "Verified for one purchase. Full vendor behavior remains unverified.",
  },
  {
    id: "housing",
    title: "Terrain showed through the housing floor",
    category: "World",
    status: "Open",
    scope: "Interior collision and camera",
    environment: "RPCS3, isolated condo interior trial.",
    pre: "Load the staged interior and its furniture.",
    steps: [
      "Enter the room and inspect the floor from above.",
      "Repeat in the raised-room configuration and inspect the entry view.",
    ],
    expected:
      "The room has a continuous floor and an unobstructed interior view.",
    actual:
      "The original overhead view showed exposed terrain alongside furniture. In the raised-room retest, a dark wall filled the camera.",
    evidence:
      "The original test notes, a sampled retest frame and movement records distinguish the two trials.",
    retest:
      "Movement records placed the character below the intended floor before the room objects appeared. Usable entry, floor support and camera clearance remain open.",
    limit: "Open as of the December 6, 2026 status review.",
  },
];

const questStages = [
  {
    title: "Accept",
    label: "Quest offered",
    body: "Record who offers the quest, the opening conversation, and the objective that appears in the journal.",
    check: "Does the journal match what the NPC asked the player to do?",
  },
  {
    title: "Progress",
    label: "Objective active",
    body: "Follow the objective and revisit the NPC while the quest is active. Compare the tracker with the journal and the current dialogue.",
    check: "Does returning early preserve the active objective?",
  },
  {
    title: "Return",
    label: "Ready to turn in",
    body: "Return after satisfying the objective. Record the hand-in dialogue and any change in the marker or tracker.",
    check: "Does the conversation reflect the completed objective?",
  },
  {
    title: "Verify",
    label: "Quest completed",
    body: "Compare the journal, visible reward and next available step. Reopen the relevant screens to check the player-facing result.",
    check: "Can the player find the reward and identify what comes next?",
  },
];
