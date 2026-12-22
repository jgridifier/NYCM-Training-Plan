// Gym arms & legs, foot-safe: everything seated or lying. Uses helpers from diagrams.js / home.js.
// New diagrams (side view unless noted); existing DIAGRAMS are reused where they fit.

const Seat = (x = 40, y = 100, w = 62) => Pad(x, y, w, 8) + `<line class="eq thin" x1="${x + w / 2}" y1="${y + 8}" x2="${x + w / 2}" y2="136"/>`;

Object.assign(DIAGRAMS, {
  gymThrust: {
    cap: "Upper back on bench · lower legs rest on a second bench · load on the hips",
    body: `
      ${Floor()}${Pad(12, 94, 56, 8)}<line class="eq thin" x1="40" y1="102" x2="40" y2="136"/>
      ${Pad(158, 98, 56, 8)}<line class="eq thin" x1="186" y1="106" x2="186" y2="136"/>
      ${G(P("68,92 112,114", "bd tr") + P("112,114 190,96"))}
      ${P("68,92 120,86", "bd tr")}
      ${P("120,86 190,94")}
      <line class="hi" x1="112" y1="87" x2="136" y2="88" stroke-width="7"/>
      ${Plate(120, 72, 12)}
      ${Hd(54, 82)}${Dot(120, 86, 6)}
      ${Arw(150, 128, 150, 104)}`,
  },
  gymExt: {
    cap: "Pad on the shins · extend to full lockout · left foot relaxed",
    body: `
      ${Floor()}${Seat(36, 96, 60)}${Pad(30, 44, 8, 56)}
      ${G(P("112,94 118,130"))}
      ${P("52,90 48,50", "bd tr")}
      ${P("52,94 112,94", "bd tr")}
      <line class="hi" x1="60" y1="94" x2="108" y2="94" stroke-width="11"/>
      ${P("112,94 154,68", "hi")}
      <rect class="eqf" x="148" y="58" width="14" height="14" rx="4" transform="rotate(-30 155 65)"/>
      ${Hd(50, 34)}${Crv(130, 122, 168, 110, 164, 74)}`,
  },
  gymAbduct: {
    cap: "Front view · machine pads on the outer knees · push apart · feet rest on the pads",
    body: `
      ${Floor()}${Pad(86, 100, 68, 8)}<line class="eq thin" x1="120" y1="108" x2="120" y2="136"/>
      ${G(P("112,98 102,104 100,122") + P("128,98 138,104 140,122"))}
      ${FTorso(120, 44, 96, 18, 12)}
      <line class="hi" x1="112" y1="98" x2="84" y2="104" stroke-width="7"/><line class="hi" x1="128" y1="98" x2="156" y2="104" stroke-width="7"/>
      ${P("84,104 84,124")}${P("156,104 156,124")}
      <rect class="pad" x="68" y="94" width="12" height="22" rx="4"/><rect class="pad" x="160" y="94" width="12" height="22" rx="4"/>
      ${Hd(120, 28)}${Arw(64, 122, 44, 122)}${Arw(176, 122, 196, 122)}`,
  },
  gymAdduct: {
    cap: "Front view · pads on the inner knees · squeeze together under control",
    body: `
      ${Floor()}${Pad(86, 100, 68, 8)}<line class="eq thin" x1="120" y1="108" x2="120" y2="136"/>
      ${G(P("112,98 84,104 84,124") + P("128,98 156,104 156,124"))}
      ${FTorso(120, 44, 96, 18, 12)}
      <line class="hi" x1="112" y1="98" x2="102" y2="104" stroke-width="7"/><line class="hi" x1="128" y1="98" x2="138" y2="104" stroke-width="7"/>
      ${P("102,104 102,124")}${P("138,104 138,124")}
      <rect class="pad" x="88" y="94" width="10" height="22" rx="4"/><rect class="pad" x="142" y="94" width="10" height="22" rx="4"/>
      ${Hd(120, 28)}${Arw(70, 122, 90, 122)}${Arw(170, 122, 150, 122)}`,
  },
  gymCrunch: {
    cap: "Flat bench · hold the top edge · curl knees to chest, no swing",
    body: `
      ${Floor()}${Pad(14, 100, 158, 8)}<line class="eq thin" x1="40" y1="108" x2="40" y2="136"/><line class="eq thin" x1="146" y1="108" x2="146" y2="136"/>
      ${G(P("112,96 112,66 142,66"))}
      ${P("44,94 106,94", "bd tr")}
      ${P("106,92 94,64 124,58", "hi")}
      ${P("44,92 24,86")}${Hd(34, 90)}${Dot(106, 94, 6)}
      ${Crv(128, 84, 142, 72, 132, 62)}`,
  },
  gymRow: {
    cap: "Chest on the pad · feet rest on the footplate, off the floor · row and squeeze",
    body: `
      ${Floor()}${Seat(26, 100, 52)}
      <rect class="pad" x="116" y="42" width="11" height="54" rx="5"/><line class="eq thin" x1="121" y1="96" x2="121" y2="136"/>
      ${Pad(120, 114, 64, 8)}<line class="eq thin" x1="152" y1="122" x2="152" y2="136"/>
      ${G(P("106,58 148,64") + `<line class="eq" x1="148" y1="56" x2="148" y2="72"/>`)}
      ${P("78,98 106,54", "bd tr")}
      <line class="hi" x1="84" y1="86" x2="102" y2="62" stroke-width="11"/>
      ${P("78,100 122,102")}${P("122,102 130,114 150,112")}
      ${P("106,58 96,72 122,76")}
      ${Hd(112, 40)}${Dot(100, 68, 6)}
      ${Arw(176, 60, 154, 60)}`,
  },
  gymBench: {
    cap: "Flat bench · right foot planted, left boot rests · lower to chest, press up",
    body: `
      ${Floor()}${Pad(14, 100, 158, 8)}<line class="eq thin" x1="40" y1="108" x2="40" y2="136"/><line class="eq thin" x1="146" y1="108" x2="146" y2="136"/>
      <line class="eq thin" x1="66" y1="46" x2="66" y2="100"/>
      ${G(P("84,92 84,76") + Plate(84, 72, 10))}
      ${P("44,94 112,94", "bd tr")}
      ${P("112,94 140,80 150,134")}${P("112,94 134,84 160,90", "bd far")}
      <line class="hi" x1="76" y1="94" x2="90" y2="94" stroke-width="11"/>
      ${P("84,92 84,50", "hi")}${Plate(84, 44, 12)}
      ${Hd(32, 90)}${Dot(84, 92, 6)}
      ${Arw(110, 70, 110, 40)}`,
  },
  gymEzCurl: {
    cap: "Seated, back supported · elbows pinned · curl and squeeze",
    body: `
      ${Floor()}${Seat(36, 100, 62)}${Pad(30, 50, 8, 54)}
      ${G(P("70,84 74,110") + `<rect class="eqf" x="68" y="108" width="12" height="8" rx="3"/>`)}
      ${P("56,96 58,52", "bd tr")}
      ${P("58,98 108,98")}${P("108,98 110,134")}
      ${P("62,58 66,84")}
      ${P("66,84 102,64", "hi")}<rect class="eqf" x="98" y="56" width="12" height="14" rx="4"/>
      ${Hd(60, 36)}${Crv(84, 112, 118, 98, 110, 70)}`,
  },
  gymDbCurl: {
    cap: "Seated upright · alternate arms · no swaying",
    body: `
      ${Floor()}${Seat(36, 100, 62)}${Pad(30, 50, 8, 54)}
      ${G(P("70,84 74,110") + Db(74, 114, true))}
      ${P("56,96 58,52", "bd tr")}
      ${P("58,98 108,98")}${P("108,98 110,134")}
      ${P("62,58 66,84")}
      ${P("66,84 100,62", "hi")}${Db(104,60,true)}
      ${Hd(60, 36)}${Crv(84, 112, 118, 98, 110, 68)}`,
  },
  gymPreacher: {
    cap: "Seated, arms resting on the pad · full stretch down, squeeze at the top",
    body: `
      ${Floor()}${Seat(30, 100, 50)}
      <polygon class="pad" points="84,52 126,104 114,112 76,60"/><line class="eq thin" x1="118" y1="108" x2="118" y2="136"/>
      ${G(P("102,82 124,112") + Db(126, 116))}
      ${P("52,96 56,54", "bd tr")}
      ${P("52,98 98,98")}${P("98,98 100,134")}
      ${P("60,62 102,82")}
      ${P("102,82 100,48", "hi")}${Db(100, 44, true)}
      ${Hd(60, 38)}${Crv(130, 104, 138, 64, 112, 48)}`,
  },
  gymLateral: {
    cap: "Seated on a bench · ~30° forward · lead with elbows to shoulder height",
    body: `
      ${Floor()}${Pad(92, 100, 56, 8)}<line class="eq thin" x1="120" y1="108" x2="120" y2="136"/>
      ${G(P("102,46 96,70 95,92") + P("138,46 144,70 145,92") + Db(95, 96, true) + Db(145, 96, true))}
      ${FTorso(120, 42, 94)}
      ${P("112,96 108,134")}${P("128,96 132,134")}
      ${P("102,46 79,50 57,54")}${P("138,46 161,50 183,54")}
      ${Db(55, 54, true)}${Db(185, 54, true)}
      ${Dot(103, 46)}${Dot(137, 46)}
      ${Hd(120, 27)}
      ${Crv(90, 100, 58, 94, 54, 68)}${Crv(150, 100, 182, 94, 186, 68)}`,
  },
});

const ex = (name, muscle, group, sets, reps, diagram, cues, tut, short, o = {}) =>
  ({ name, muscle, group, sets, reps, rest: "60–90s", diagram, cues, tutorialQuery: tut, shortsQuery: short, ...o });

const THRUST_CUES = [
  "Single-leg: right foot flat, left leg straight in the air.",
  "Shins-up: wrap a thick barbell pad or folded mat under the shins/knees so the bench doesn't dig into the upper boot.",
];

const PAGE = {
  title: "Foot-Safe Gym",
  heading: "",
  subPrefix: "Boot on · seated or lying",
  kicker: "",
  chips: [
    { k: "Compounds", v: "1–2 reps in reserve" },
    { k: "Arms & isolation", v: "0–1 reps in reserve", accent: true },
    { k: "Rest", v: "2 min after the thrust · 60–90s after the rest" },
  ],
  intro: "Boot on for all gym sessions. Lying or seated setups only. The left foot rests and never pushes or braces. Stop immediately if the outer edge of your left foot throbs or pulls.",
  rules: [
    { tone: "foot", title: "Boot on, lying or seated", body: "Boot on for all gym sessions. No standing work, no carrying weights while walking." },
    { tone: "foot", title: "Left foot stays out of it", body: "It rests and never pushes or braces. Both legs work equally." },
    { tone: "effort", title: "Reps in reserve", body: "Compounds (presses, rows, pulldowns, thrusts): 1–2. Arms, delts and isolation: 0–1." },
    { tone: "stop", title: "Stop immediately", body: "If the outer edge of the left foot throbs or pulls." },
  ],
  groups: {
    legs: { label: "Legs & core", color: "var(--g-glutes)" },
    back: { label: "Back", color: "var(--g-abd)" },
    chest: { label: "Chest", color: "var(--g-chest)" },
    arms: { label: "Arms & shoulders", color: "var(--g-core)" },
  },
  week: [
    { d: "Mon", t: "Upper A", key: "mon" },
    { d: "Tue", t: "Legs A", key: "tue" },
    { d: "Wed", t: "Off" },
    { d: "Thu", t: "Upper B", key: "thu" },
    { d: "Fri", t: "Legs B", key: "fri" },
    { d: "Sat", t: "Upper C", key: "sat" },
    { d: "Sun", t: "Off" },
  ],
  days: [
    {
      key: "mon", tab: "Mon", kicker: "Day 1 · Monday", heading: "Upper A: Chest, Back, Triceps",
      exercises: [
        ex("Flat Bench Press (Rack With Spotter, or DB)", "Chest", "chest", 3, "6–10", "gymBench",
          ["Plant the right foot; let the left boot rest unloaded on the floor or bench.", "Use the rack with a spotter, or dumbbells."], "flat bench press proper form", "bench press form shorts"),
        ex("Incline Dumbbell Press", "Upper chest", "chest", 4, "6–10", "inclinePress",
          ["30° bench; keep the left foot relaxed."], "incline dumbbell press proper form", "incline dumbbell press form shorts"),
        ex("Lat Pulldown", "Lats", "back", 4, "6–10", "latPulldown",
          ["The thigh pad holds you down; zero foot drive needed."], "lat pulldown proper form", "lat pulldown form shorts"),
        ex("Chest-Supported Row (Machine)", "Upper back", "back", 3, "8–12", "gymRow",
          ["Replaces any bracing through the feet.", "Machine version: chest on the pad, feet resting on the footplate, off the floor."], "chest supported row machine proper form", "chest supported row machine form shorts"),
        ex("Seated Pec Deck or Cable Fly", "Chest", "chest", 3, "10–12", "cableFly",
          ["Controlled stretch, 1-second squeeze."], "seated pec deck proper form", "pec deck form shorts"),
        ex("Seated Overhead Cable Triceps Extension", "Triceps", "arms", 3, "8–12", "overheadTri",
          ["Keep the torso braced against the backrest."], "seated overhead cable triceps extension form", "overhead cable triceps extension form shorts"),
        ex("Seated Dumbbell Lateral Raise", "Side delts", "arms", 4, "12–15", "gymLateral",
          ["Slight lean forward, zero momentum."], "seated dumbbell lateral raise form", "seated lateral raise form shorts"),
      ],
    },
    {
      key: "tue", tab: "Tue", kicker: "Day 2 · Tuesday", heading: "Legs A: Glutes, Quads & Delts",
      exercises: [
        ex("Single-Leg Hip Thrust (Right Leg) or Padded Shins-Up Thrust", "Glutes", "legs", 5, "6–10", "gymThrust", THRUST_CUES,
          "hip thrust shins up bench machine form", "single leg hip thrust form shorts", { rest: "2 min" }),
        ex("Seated Hip Abduction Machine", "Glute medius", "legs", 4, "15–20", "gymAbduct",
          ["Boots rest unloaded on the pegs.", "Lean forward ~20° to bias the upper glutes."], "seated hip abduction machine form", "hip abduction machine form shorts"),
        ex("Seated Leg Extension (Test Light First)", "Quads", "legs", 3, "10–15", "gymExt",
          ["If the pad presses against your boot or triggers outer-foot tightness, run it single-leg on your right leg only, with the left foot on the floor."],
          "seated leg extension proper form", "leg extension form shorts"),
        ex("Reverse Crunch", "Core", "legs", 3, "12–15", "gymCrunch",
          ["Curl the pelvis off the floor or bench without swinging."], "reverse crunch flat bench form", "reverse crunch form shorts"),
        ex("Seated Cable or Machine Lateral Raise", "Side delts", "arms", 2, "15–20", "gymLateral",
          ["Seated only, so no dumbbells to move around in the boot."], "seated cable lateral raise form", "seated lateral raise machine form shorts"),
        ex("Seated Reverse Pec Deck", "Rear delts", "arms", 2, "15", "rearDelt",
          ["Chest on the pad, boot resting on the floor."], "reverse pec deck rear delt form", "reverse pec deck form shorts"),
      ],
    },
    {
      key: "thu", tab: "Thu", kicker: "Day 3 · Thursday", heading: "Upper B: Arms, Shoulders, Back",
      exercises: [
        ex("Seated EZ-Bar Curl", "Biceps", "arms", 4, "8–12", "gymEzCurl",
          ["Replaces the standing curl; removes the hip-height imbalance from the boot sole."], "seated ez bar curl form", "seated ez bar curl form shorts"),
        ex("Skull Crusher (Lying on Flat Bench)", "Triceps", "arms", 4, "8–12", "skullCrusher",
          ["Keep the feet resting relaxed."], "ez bar skull crusher proper form", "skull crusher form shorts"),
        ex("Seated Dumbbell Overhead Press", "Shoulders", "arms", 3, "6–10", "ohp",
          ["Use a high-back bench for torso stability."], "seated dumbbell overhead press form", "seated dumbbell shoulder press form shorts"),
        ex("Underhand Lat Pulldown", "Lats & biceps", "back", 3, "8–10", "latPulldown",
          ["Shoulder-width grip; drive the elbows down."], "underhand lat pulldown proper form", "underhand lat pulldown form shorts"),
        ex("Chest-Supported Row (Machine)", "Upper back", "back", 3, "8–12", "gymRow",
          ["Full scapular retraction at the top.", "Machine version: chest on the pad, feet resting on the footplate, off the floor."], "chest supported row machine proper form", "chest supported row machine form shorts"),
        ex("Preacher Curl", "Biceps", "arms", 3, "10–12", "gymPreacher",
          ["Strict tempo, 2–3 second lowering."], "preacher curl proper form", "preacher curl form shorts"),
        ex("Seated Dumbbell Lateral Raise", "Side delts", "arms", 3, "12–15", "gymLateral",
          ["Control the eccentric."], "seated dumbbell lateral raise form", "seated lateral raise form shorts"),
        ex("Seated Reverse Pec Deck", "Rear delts", "arms", 3, "15", "rearDelt",
          ["Balances out the shoulder cap with zero foot load."], "reverse pec deck rear delt form", "reverse pec deck form shorts"),
      ],
    },
    {
      key: "fri", tab: "Fri", kicker: "Day 4 · Friday", heading: "Legs B: Glutes, Adductors & Core",
      exercises: [
        ex("Single-Leg Hip Thrust (Right Leg) or Padded Shins-Up Thrust", "Glutes", "legs", 4, "10–15", "gymThrust",
          ["Higher reps, 2-second pause at peak contraction."].concat(THRUST_CUES), "hip thrust shins up bench machine form", "single leg hip thrust form shorts", { rest: "2 min" }),
        ex("Seated Leg Extension", "Quads", "legs", 4, "10–15", "gymExt",
          ["Right leg only if the pad interferes with the boot."], "seated leg extension proper form", "leg extension form shorts"),
        ex("Seated Hip Adduction Machine", "Inner thigh", "legs", 3, "12–15", "gymAdduct",
          ["Keep the boots relaxed on the pegs."], "seated hip adduction machine form", "hip adduction machine form shorts"),
        ex("Seated Hip Abduction Machine", "Glute medius", "legs", 3, "15–20", "gymAbduct",
          ["Controlled tempo, push out hard."], "seated hip abduction machine form", "hip abduction machine form shorts"),
        ex("Reverse Crunch + Dead Bug Superset", "Core", "legs", 3, "12 each", "gymCrunch",
          ["Keep the lower back pinned flat during the dead bugs."], "reverse crunch dead bug superset form", "reverse crunch dead bug form shorts", { setsLabel: "2–3" }),
        ex("Seated Cable or Machine Lateral Raise", "Side delts", "arms", 2, "15–20", "gymLateral",
          ["Seated only, so no dumbbells to move around in the boot."], "seated cable lateral raise form", "seated lateral raise machine form shorts"),
      ],
    },
    {
      key: "sat", tab: "Sat", kicker: "Day 5 · Saturday", heading: "Upper C: Heavy Upper",
      exercises: [
        ex("Lat Pulldown, Heavy", "Lats", "back", 4, "6–10", "latPulldown",
          ["Neutral or wide grip."], "lat pulldown proper form", "lat pulldown form shorts"),
        ex("Incline Dumbbell or Smith Press", "Upper chest", "chest", 4, "6–10", "inclinePress",
          ["Primary pressing overload."], "incline smith machine press proper form", "incline press form shorts"),
        ex("Chest-Supported Row (Machine)", "Upper back", "back", 3, "8–12", "gymRow",
          ["Replaces the seated cable row, so there is no pushing through a metal footplate with the left boot.", "Machine version: chest on the pad, feet resting on the footplate, off the floor."],
          "chest supported row machine proper form", "chest supported row machine form shorts"),
        ex("Seated Alternating Dumbbell Curl", "Biceps", "arms", 3, "8–12", "gymDbCurl",
          ["Replaces the standing EZ-bar curl; upright bench, zero swaying."], "seated alternating dumbbell curl form", "seated alternating dumbbell curl form shorts"),
        ex("Seated Overhead Cable Triceps Extension", "Triceps", "arms", 3, "10–12", "overheadTri",
          ["Full stretch overhead."], "seated overhead cable triceps extension form", "overhead cable triceps extension form shorts"),
        ex("Seated Dumbbell Lateral Raise", "Side delts", "arms", 4, "12–15", "gymLateral",
          ["Finish strong, 0–1 reps left."], "seated dumbbell lateral raise form", "seated lateral raise form shorts"),
      ],
    },
  ],
  extras: [
    { title: "Rest days", items: ["Wednesday and Sunday are off, or swim once cleared."] },
    { title: "Getting there", items: ["Cab or car to the door, boot on. Set up each station before loading it, and don't carry weights while walking."] },
    { title: "Still on hold until cleared", items: ["Pull-ups.", "Squats.", "Leg press.", "Lunges.", "Calf raises.", "Standing cable work on one foot.", "Carrying weights while walking.", "Leg curls (check with your doctor at your next visit)."] },
  ],
};
