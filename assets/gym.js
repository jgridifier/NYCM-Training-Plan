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
  gymCableCurl: {
    cap: "Standing, both hands on the bar · elbows pinned · curl and squeeze",
    body: `
      ${Floor()}
      <circle class="ring" cx="196" cy="130" r="5"/>
      ${G(P("90,76 112,104") + `<line class="eq thin" x1="112" y1="104" x2="196" y2="130"/>`)}
      ${P("88,94 96,134 106,136", "bd far")}
      ${P("88,94 84,134 94,136")}
      ${P("88,42 88,94", "bd tr")}
      ${P("88,52 90,76")}
      ${P("90,76 122,56", "hi")}
      <line class="eq thin" x1="122" y1="56" x2="196" y2="130"/><line class="eq" x1="118" y1="50" x2="126" y2="62"/>
      ${Hd(90, 28)}${Crv(100, 112, 134, 98, 126, 66)}`,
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
  gymHammer: {
    cap: "Seated on a bench · thumbs up · elbows pinned to your ribs",
    body: `
      ${Floor()}${Seat(36, 100, 62)}
      ${G(P("72,84 74,110") + Db(74, 114, true))}
      ${P("64,96 66,48", "bd tr")}
      ${P("66,98 110,98")}${P("110,98 112,134")}
      ${P("66,56 70,84", "bd")}
      ${P("70,84 104,64", "hi")}${Db(108, 62, true)}
      ${Hd(68, 34)}${Crv(84, 112, 114, 98, 112, 70)}`,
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

const PAGE = {
  title: "Gym Arms and Legs (foot-safe)",
  heading: "Seated & Lying Session",
  subPrefix: "Seated or lying, plus one standing curl",
  kicker: "Gym workout",
  chips: [
    { k: "Legs", v: "1–2 reps in reserve" },
    { k: "Arms", v: "0–1 reps in reserve", accent: true },
    { k: "Rest", v: "2 min after the thrust · 60–90s after the rest" },
  ],
  intro: "Everything is seated or lying, except the standing cable curl. The left foot rests and never pushes or braces. Both legs work equally. Stop if the outer foot throbs.",
  rules: [
    { tone: "foot", title: "Left foot rests", body: "It never pushes or braces. Seated and lying only, except the standing cable curl." },
    { tone: "effort", title: "Both legs work equally", body: "Same load and reps on each side." },
    { tone: "effort", title: "Leave a rep or two", body: "Legs: 1–2 reps in reserve. Arms: 0–1." },
    { tone: "stop", title: "Stop if the outer foot throbs", body: "End the set and the exercise." },
  ],
  groups: {
    legs: { label: "Legs", color: "var(--g-glutes)" },
    back: { label: "Back", color: "var(--g-abd)" },
    arms: { label: "Arms & shoulders", color: "var(--g-core)" },
  },
  exercises: [
    { section: "Legs", name: "Shins-Up Hip Thrust", muscle: "Glutes", group: "legs", sets: 4, reps: "8–12", rest: "2 min", diagram: "gymThrust",
      cues: ["Upper back on a bench, lower legs resting on a second bench or box, barbell or machine load on the hips.", "Ask staff to load the bar, or use a hip thrust or Smith machine."],
      tutorialQuery: "hip thrust shins up bench machine form", shortsQuery: "hip thrust smith machine form shorts" },
    { section: "Legs", name: "Seated Leg Extension", muscle: "Quads", group: "legs", sets: 3, reps: "10–15", rest: "60–90s", diagram: "gymExt",
      cues: ["Pad on the shins, left foot relaxed."],
      tutorialQuery: "seated leg extension proper form", shortsQuery: "leg extension form shorts" },
    { section: "Legs", name: "Seated Hip Abduction", muscle: "Glute medius", group: "legs", sets: 3, reps: "15–20", rest: "60–90s", diagram: "gymAbduct",
      cues: ["Machine pushes the knees apart, feet rest on the pads."],
      tutorialQuery: "seated hip abduction machine form", shortsQuery: "hip abduction machine form shorts" },
    { section: "Legs", name: "Seated Hip Adduction", muscle: "Inner thigh", group: "legs", sets: 3, reps: "12–15", rest: "60–90s", diagram: "gymAdduct",
      cues: ["Machine squeezes the knees together."],
      tutorialQuery: "seated hip adduction machine form", shortsQuery: "hip adduction machine form shorts" },
    { section: "Legs", name: "Reverse Crunch", muscle: "Core", group: "legs", sets: 3, reps: "12–15", rest: "60–90s", diagram: "gymCrunch",
      cues: ["On a flat bench, hold the top edge and curl the knees to the chest."],
      tutorialQuery: "reverse crunch flat bench form", shortsQuery: "reverse crunch form shorts" },

    { section: "Back and arms", name: "Lat Pulldown", muscle: "Lats", group: "back", sets: 4, reps: "6–10", rest: "60–90s", diagram: "latPulldown",
      cues: ["Thighs under the pad, right foot planted, left foot resting."],
      tutorialQuery: "lat pulldown proper form", shortsQuery: "lat pulldown form shorts" },
    { section: "Back and arms", name: "Underhand Lat Pulldown", muscle: "Lats & Biceps", group: "back", sets: 3, reps: "8–10", rest: "60–90s", diagram: "latPulldown",
      cues: ["Same setup as the lat pulldown, palms facing you."],
      tutorialQuery: "underhand lat pulldown proper form", shortsQuery: "underhand lat pulldown form shorts" },
    { section: "Back and arms", name: "Chest-Supported Row (Machine)", muscle: "Upper back", group: "back", sets: 3, reps: "8–12", rest: "60–90s", diagram: "gymRow",
      cues: ["Use the chest-supported row machine: chest on the pad, feet resting on the footplate so neither foot is on the floor."],
      tutorialQuery: "chest supported row machine proper form", shortsQuery: "chest supported row machine form shorts" },
    { section: "Back and arms", name: "Standing Cable Curl (Two-Hand)", muscle: "Biceps", group: "arms", sets: 4, reps: "8–12", rest: "60–90s", diagram: "gymCableCurl",
      cues: ["The one standing exercise: face the low pulley, both hands on the bar, and keep your weight even on both feet.", "Elbows pinned to your sides; don't brace on the outer edge of the left foot.", "Set the station up before loading, and stop if the outer foot throbs."],
      tutorialQuery: "standing cable curl low pulley two hand form", shortsQuery: "standing cable curl form shorts" },
    { section: "Back and arms", name: "Seated Overhead Cable Triceps Extension", muscle: "Triceps", group: "arms", sets: 4, reps: "8–12", rest: "60–90s", diagram: "overheadTri",
      cues: ["Seated on a bench facing away from the cable."],
      tutorialQuery: "seated overhead cable triceps extension form", shortsQuery: "overhead cable triceps extension form shorts" },
    { section: "Back and arms", name: "Skull Crusher", muscle: "Triceps", group: "arms", sets: 3, reps: "8–12", rest: "60–90s", diagram: "skullCrusher",
      cues: ["Lying on a flat bench with an EZ-bar."],
      tutorialQuery: "ez bar skull crusher proper form", shortsQuery: "skull crusher form shorts" },
    { section: "Back and arms", name: "Preacher Curl", muscle: "Biceps", group: "arms", sets: 3, reps: "10–12", rest: "60–90s", diagram: "gymPreacher",
      cues: ["Seated, arms on the pad."],
      tutorialQuery: "preacher curl proper form", shortsQuery: "preacher curl form shorts" },
    { section: "Back and arms", name: "Seated Dumbbell Hammer Curl", muscle: "Brachialis", group: "arms", sets: 3, reps: "10–12", rest: "60–90s", diagram: "gymHammer",
      cues: ["Seated on a bench."],
      tutorialQuery: "seated dumbbell hammer curl form", shortsQuery: "seated hammer curl form shorts" },
    { section: "Back and arms", name: "Seated Dumbbell Lateral Raise", muscle: "Side delts", group: "arms", sets: 3, reps: "12–15", rest: "60–90s", diagram: "gymLateral",
      cues: ["Seated on a bench."],
      tutorialQuery: "seated dumbbell lateral raise form", shortsQuery: "seated lateral raise form shorts" },
  ],
  extras: [
    { title: "Getting there", items: ["Cab or car to the door, boot on. Set up each station before loading it, and don't carry weights while walking."] },
    { title: "Not doing", items: ["Leg press.", "Other standing cable work (the cable curl is the only exception).", "Squats and lunges.", "Leg curls (ask her).", "Calf raises."] },
  ],
};
