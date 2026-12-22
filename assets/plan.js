// Training plan data. The gym days come from PAGE in gym.js (edit them there), so the
// Plan and Gym pages always match. Only the Sunday swim entry is defined here.
function ytSearch(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

const SUBS = { mon: "Upper A", tue: "Legs A", thu: "Upper B", fri: "Legs B", sat: "Upper C" };
const COMPOUND = /press|row|pulldown|thrust/i;

const PLAN = PAGE.days.map((d, i) => ({
  dayNum: i + 1,
  tabLabel: d.tab,
  tabSub: SUBS[d.key],
  kicker: d.kicker,
  title: d.heading,
  note: PAGE.intro,
  exercises: d.exercises.map((e) => ({
    name: e.name,
    setsReps: `${e.setsLabel || e.sets} × ${e.reps}`,
    rir: COMPOUND.test(e.name) ? "1–2" : "0–1",
    muscle: e.muscle,
    diagram: e.diagram,
    cues: e.cues,
    tutorialQuery: e.tutorialQuery,
    shortsQuery: e.shortsQuery,
  })),
}));

PLAN.push({
  dayNum: 6,
  tabLabel: "Sun",
  tabSub: "Off / Swim",
  kicker: "Day 6 · Sunday",
  title: "Off — Swim Only If Cleared",
  intensity: "easy",
  note: "Wednesday and Sunday are off. Swim only once your doctor okays it: careful walk to the pool.",
  exercises: [
    {
      name: "Pull-Buoy Swim (only if doctor okays)",
      setsReps: "8–10 × 50 yd",
      muscle: "Back & Shoulders",
      diagram: "latPulldown",
      cues: [
        "Pull buoy between thighs, no kicking, no wall push-offs or flip turns.",
        "Hand paddles optional; ease in over the first week. 20–30 sec rest.",
      ],
      tutorialQuery: "pull buoy swim drill form",
      shortsQuery: "pull buoy swim shorts",
    },
  ],
});
