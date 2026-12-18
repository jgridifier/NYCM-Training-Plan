// At-home, foot-safe glute session: data + diagrams (uses the shared helpers from diagrams.js).
// Dotted limb = left leg, unloaded. Orange = mini band. Solid = finish, faint = start.

const Band = (x, y, h = 14) => `<ellipse class="band" cx="${x}" cy="${y}" rx="3.5" ry="${h / 2}"/>`;
const BandLine = (x0, y0, x1, y1) => `<line class="bandl" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>`;
const Bag = (x, y, w = 22, h = 11) => `<rect class="bag" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3.5"/>`;
const Ul = (pts) => `<polyline class="ul" points="${pts}"/>`;
const Boot = (x, y) => `<rect class="boot" x="${x - 8}" y="${y - 4.5}" width="16" height="9" rx="3"/>`;

Object.assign(DIAGRAMS, {
  homeThrust: {
    cap: "Upper back on couch · right foot drives · left leg unloaded · bag on hip crease",
    body: `
      ${Floor()}${Pad(14, 96, 64, 40)}
      ${G(P("72,92 124,116", "bd tr") + P("124,116 158,98 158,134"))}
      ${P("72,92 130,88", "bd tr")}
      ${P("130,88 158,96 158,134")}
      <line class="hi" x1="124" y1="88" x2="146" y2="93" stroke-width="7"/>
      ${Ul("130,88 206,76")}${Boot(210, 75)}
      ${Hd(56, 80)}
      ${Bag(131, 77)}${Band(148, 93, 16)}${Dot(130, 88, 6)}
      ${Arw(186, 118, 186, 92)}`,
  },
  homeBridge: {
    cap: "Right heel on couch (knee ~100–110°) · left leg held in the air",
    body: `
      ${Floor()}${Pad(150, 104, 70, 32)}
      ${G(P("46,130 112,126", "bd tr") + P("112,126 146,100 160,102"))}
      ${P("46,130 112,110", "bd tr")}
      ${P("112,110 142,88 160,101")}
      <line class="hi" x1="106" y1="112" x2="130" y2="97" stroke-width="7"/>
      ${Ul("112,110 176,66")}${Boot(180, 63)}
      ${Hd(32, 126)}
      ${Bag(115, 101)}${Band(131, 98, 14)}${Dot(112, 110, 6)}
      ${Arw(84, 96, 84, 74)}`,
  },
  homeAbduct: {
    cap: "Side-lying, legs straight · toes turned slightly down · band above knees",
    body: `
      ${Floor()}
      ${G(P("104,116 204,124"))}
      ${P("40,122 104,120", "bd tr")}
      ${P("104,120 204,126")}
      ${P("104,116 198,78", "hi")}
      ${BandLine(150, 97, 150, 123)}${Band(150, 97, 13)}${Band(150, 123, 10)}
      ${Hd(28, 118)}${Dot(104, 118, 6)}
      ${Crv(190, 112, 212, 100, 204, 80)}`,
  },
  homeProne: {
    cap: "Face down across couch · left boot hangs free · heel drives to ceiling",
    body: `
      ${Floor()}${Pad(14, 88, 122, 48)}
      ${G(P("132,82 150,108 152,128"))}
      ${P("40,80 132,80", "bd tr")}
      ${Ul("128,84 122,126")}${Boot(122, 130)}
      <line class="hi" x1="126" y1="80" x2="172" y2="70" stroke-width="7"/>
      ${P("172,70 174,34", "hi")}
      ${Hd(28, 76)}${Dot(132, 80, 6)}${Band(158, 74, 13)}
      ${Crv(196, 108, 206, 72, 190, 44)}`,
  },
  homeSeated: {
    cap: "Front view · feet off the floor · hinge ~20° forward · open knees against band",
    body: `
      ${Floor()}${Pad(78, 98, 84, 38)}
      ${G(P("112,98 100,104 99,124") + P("128,98 140,104 141,124"))}
      ${FTorso(120, 44, 96, 18, 12)}
      ${P("112,98 84,104 82,124", "bd")}
      <line class="hi" x1="112" y1="98" x2="86" y2="104" stroke-width="7"/><line class="hi" x1="128" y1="98" x2="154" y2="104" stroke-width="7"/>
      ${P("128,98 156,104")}${Ul("156,104 158,124")}${Boot(158, 129)}
      ${BandLine(84, 104, 156, 104)}
      ${Hd(120, 28)}
      ${Arw(76, 114, 54, 114)}${Arw(164, 114, 186, 114)}`,
  },
  homeCore: {
    cap: "Reverse crunch: curl pelvis, no swing · dead bug: opposite arm + leg, back flat",
    body: `
      ${Floor()}
      ${G(P("104,128 104,92 136,92") + P("104,126 150,124 190,122"))}
      ${P("46,130 100,124", "bd tr")}
      ${P("100,122 90,88 120,84", "hi")}
      ${P("50,126 54,90")}
      ${Hd(32, 126)}${Dot(100, 124, 6)}
      ${Crv(118, 108, 130, 96, 124, 86)}`,
  },
});

const PAGE = {
  title: "Leg Day at Home, Foot-Safe",
  heading: "Foot-Safe Glute Session",
  subPrefix: "Glute focus · temporary page",
  kicker: "Today's workout",
  diagramLegend: true,
  chips: [
    { k: "Equipment", v: "couch · backpack 25–30 lb · mini band" },
    { k: "Effort", v: "0–1 RIR · 3-sec lowering", accent: true },
  ],
  rules: [
    { tone: "band", title: "Band above the knees", body: "Always strictly above the knees. Never on the ankles or feet." },
    { tone: "foot", title: "Left foot stays out of it", body: "Completely relaxed and unloaded. Never push off it or brace its outer edge on the couch or floor." },
    { tone: "effort", title: "Close to failure, slowly", body: "Working sets to 0–1 reps in reserve with a 3-second lowering." },
    { tone: "stop", title: "Stop immediately", body: "If the outer edge of the left foot throbs or pulls." },
  ],
  groups: {
    glutes: { label: "Glutes", color: "var(--g-glutes)" },
    abductors: { label: "Hip abductors", color: "var(--g-abd)" },
    core: { label: "Core", color: "var(--g-core)" },
  },
  intro: "Rest 90–120s between sets on exercises 1–2; 60s on exercises 3–6. Folded towel or hoodie under the backpack on your right hip crease.",
  exercises: [
    {
      name: "Single-Leg Hip Thrust (Right Leg)", muscle: "Glutes", group: "glutes", sets: 5, reps: "10–12", rest: "90–120s",
      diagram: "homeThrust",
      cues: [
        "Upper back braced against the couch edge, right foot flat on the floor, left leg extended straight in the air.",
        "Backpack on the right hip crease, band above the knees.",
        "Drive through the right heel, squeeze for 2 seconds at the top, lower over 3 seconds.",
      ],
      tutorialQuery: "single leg hip thrust couch form", shortsQuery: "single leg hip thrust couch form shorts",
    },
    {
      name: "Single-Leg Couch-Elevated Glute Bridge (Right Leg)", muscle: "Glute–ham tie-in", group: "glutes", sets: 4, reps: "10–12", rest: "90–120s",
      diagram: "homeBridge",
      cues: [
        "Upper back on the floor, right heel up on the couch cushion with the knee at about 100–110°.",
        "Hold the left leg unloaded in the air; backpack on the hip crease.",
        "Slow 3-second lowering on every rep.",
      ],
      tutorialQuery: "single leg elevated glute bridge couch form", shortsQuery: "single leg elevated glute bridge couch form shorts",
    },
    {
      name: "Side-Lying Hip Abduction (Toes Down)", muscle: "Glute medius", group: "abductors", sets: 3, reps: "15 / side", rest: "60s",
      diagram: "homeAbduct",
      cues: [
        "Lie on your side on the floor or couch, legs straight, band above the knees.",
        "Turn the top toes slightly toward the floor to isolate the glute medius.",
        "Equal sets on both sides; keep the left ankle relaxed inside the boot.",
      ],
      tutorialQuery: "side lying hip abduction toes down glute med form", shortsQuery: "side lying hip abduction toes down glute med form shorts",
    },
    {
      name: "Couch-Edge Prone Banded Hip Extension", muscle: "Glute max", group: "glutes", sets: 3, reps: "15 / side", rest: "60s",
      diagram: "homeProne",
      cues: [
        "Lie face down across the couch cushions with your hips near the edge and the left boot hanging completely free.",
        "Bend the working knee 90° and drive the heel toward the ceiling against the band above the knees.",
        "Pause for 1 second at the top.",
      ],
      tutorialQuery: "prone banded hip extension couch form", shortsQuery: "prone banded hip extension couch form shorts",
    },
    {
      name: "Seated Banded Hip Abduction (Lean-Forward)", muscle: "Upper glutes", group: "abductors", sets: 3, reps: "20–25", rest: "60s",
      diagram: "homeSeated",
      cues: [
        "Sit on the couch edge with both feet hanging off the floor, hinging the torso forward about 20° to hit the upper glutes.",
        "Push both knees apart at the same time against the band.",
        "Pause for 1 second at peak tension.",
      ],
      tutorialQuery: "seated banded hip abduction lean forward form", shortsQuery: "seated banded hip abduction lean forward form shorts",
    },
    {
      name: "Reverse Crunch + Dead Bug Superset", muscle: "Core", group: "core", sets: 3, reps: "12 each", rest: "60s",
      diagram: "homeCore",
      cues: [
        "On the floor, do slow reverse crunches: curl the pelvis off the floor without swinging the legs.",
        "Go straight into slow dead bugs with the feet in the air.",
      ],
      tutorialQuery: "reverse crunch dead bug superset form", shortsQuery: "reverse crunch dead bug superset form shorts",
    },
  ],
  swaps: [
    { from: "Barbell hip thrust, back squat", to: "Single-leg hip thrust (right leg)", keep: "Upper back on couch edge, backpack on right hip crease, band above knees, 2-sec squeeze, 3-sec lowering." },
    { from: "RDL", to: "Single-leg couch-elevated glute bridge (right leg)", keep: "Right heel on couch cushion (knee ~100–110°), backpack on hip crease, slow eccentric." },
    { from: "Bulgarian split squat, lunges", to: "Side-lying hip abduction (toes down)", keep: "Band above knees, toes slightly down for glute medius, equal sets both sides." },
    { from: "45° back extension, kickbacks", to: "Couch-edge prone banded hip extension", keep: "Face down, left boot hanging off the edge, knee bent 90°, 1-sec pause." },
    { from: "Seated hip abduction", to: "Seated banded hip abduction (lean-forward)", keep: "Feet off the floor, hinge ~20° forward, 1-sec pause at peak." },
    { from: "Leg curl", to: "Covered by the elevated bridge", keep: "The right-heel elevated bridge hits the glute–hamstring tie-in safely." },
    { from: "Calf raise", to: "Skip", keep: "Out until healed.", skip: true },
    { from: "Hanging leg raise", to: "Reverse crunch + dead bug superset", keep: "Curl the pelvis without swinging; feet stay in the air." },
  ],
  extras: [
    { title: "Notes & reminders", items: [
    "Zone 1 fifth-metatarsal guardrail: keep the left ankle neutral and relaxed in the boot. Avoid turning the foot outward (eversion), which pulls on the peroneus brevis attachment.",
    "Backpack comfort: put a folded towel or hoodie under the book-filled backpack so the corners don't dig in.",
    "Questions for the next doctor visit: cleared for seated leg curls if the pad sits high on the calf, clear of the boot? Timeline for kicking and wall push-offs in the pool?",
    ] },
  ],
};
