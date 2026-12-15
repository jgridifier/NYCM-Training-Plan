// Training plan data. 5 gym days (4 hard + 1 easier), rest Wed & Sun.
function ytSearch(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

const HARD_NOTE = "Hard day · compounds stop at 1–2 reps in reserve (RIR) with clean rep speed; cables, curls, triceps and lateral raises go to 0–1 RIR.";
const LOWER_RUN_NOTE = " Running tip: keep hard runs off the day before this session so your legs are fresh.";

const PLAN = [
  {
    "dayNum": 1,
    "tabLabel": "Mon",
    "tabSub": "Upper A",
    "kicker": "Day 1 · Monday",
    "title": "Upper A — Pull, Chest & Triceps (foot-safe)",
    "intensity": "hard",
    "note": "Foot-safe: nothing loads the left foot. Plant the right foot, let the left rest without pressing; don't brace through it on heavy presses. Stop if the outer foot throbs. This week: Tue/Wed off (optional bodyweight bed bridges 3 × 15) · Thu arms/shoulders/back · Fri seated & lying lower · Sat heavy upper · Sun off (swim only if doctor okays). Next week: Mon Upper A, Tue glutes/core, Wed swim or off, Thu arms, Fri lower, Sat heavy upper, Sun swim or off. Out for now: pull-ups, squats, RDLs, lunges, Bulgarian split squats, calf raises, back extensions, hanging leg raises. Leg curls: ask the doctor.",
    "exercises": [
      {
        "name": "Heavy Lat Pulldown (replaces pull-ups)",
        "setsReps": "4 × 6–10",
        "rir": "1–2",
        "muscle": "Lats & Width",
        "diagram": "latPulldown",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "heavy lat pulldown (replaces pull-ups) proper form",
        "shortsQuery": "heavy lat pulldown (replaces pull-ups) form #shorts"
      },
      {
        "name": "30° Incline Dumbbell Press",
        "setsReps": "4 × 6–10",
        "rir": "1–2",
        "muscle": "Upper Chest",
        "diagram": "inclinePress",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "30° incline dumbbell press proper form",
        "shortsQuery": "30° incline dumbbell press form #shorts"
      },
      {
        "name": "Close or Neutral-Grip Lat Pulldown",
        "setsReps": "3 × 8–10",
        "rir": "1",
        "muscle": "Lats",
        "diagram": "latPulldown",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "close or neutral-grip lat pulldown proper form",
        "shortsQuery": "close or neutral-grip lat pulldown form #shorts"
      },
      {
        "name": "Seated Cable Chest Fly",
        "setsReps": "3 × 10–12",
        "rir": "0–1",
        "muscle": "Chest",
        "diagram": "cableFly",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated cable chest fly proper form",
        "shortsQuery": "seated cable chest fly form #shorts"
      },
      {
        "name": "Seated Overhead Cable Triceps Extension",
        "setsReps": "3 × 8–12",
        "rir": "0–1",
        "muscle": "Triceps",
        "diagram": "overheadTri",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated overhead cable triceps extension proper form",
        "shortsQuery": "seated overhead cable triceps extension form #shorts"
      },
      {
        "name": "Seated Cable Lateral Raise",
        "setsReps": "4 × 10–15",
        "rir": "0–1",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated cable lateral raise proper form",
        "shortsQuery": "seated cable lateral raise form #shorts"
      }
    ]
  },
  {
    "dayNum": 2,
    "tabLabel": "Tue",
    "tabSub": "Glutes & Core",
    "kicker": "Day 2 · Tuesday",
    "title": "Glutes & Core (foot-safe)",
    "intensity": "hard",
    "note": "Foot-safe: nothing loads the left foot. Plant the right foot, let the left rest without pressing; don't brace through it on heavy presses. Stop if the outer foot throbs. Backpack hip thrusts: start ~25–30 lb, add a book or two (or water jug ~8 lb/gal) weekly; dense items wrapped in towel, bag zipped, folded towel under bag at hip crease. Harder without weight: 3-sec lowering, 1-sec pause at top. Mini band above knees only, never ankles/feet. Upper back on floor, lower legs on bed/bench — foot doesn't push into mattress. Out for now: pull-ups, squats, RDLs, lunges, Bulgarian split squats, calf raises, back extensions, hanging leg raises. Leg curls: ask the doctor.",
    "exercises": [
      {
        "name": "Weighted Shins-Up Hip Thrust (backpack)",
        "setsReps": "4 × 8–12",
        "rir": "1–2",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Upper back on floor, lower legs resting on bed/bench, hinge at hips.",
          "3-second lowering, 1-second pause at top to progress without more weight."
        ],
        "tutorialQuery": "weighted shins-up hip thrust (backpack) proper form",
        "shortsQuery": "weighted shins-up hip thrust (backpack) form #shorts"
      },
      {
        "name": "Banded Bridge (mini band above knees)",
        "setsReps": "3 × 15",
        "rir": "1",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Band above knees only, never ankles/feet. Press out as you lift."
        ],
        "tutorialQuery": "banded bridge (mini band above knees) proper form",
        "shortsQuery": "banded bridge (mini band above knees) form #shorts"
      },
      {
        "name": "Seated Hip Abduction",
        "setsReps": "3 × 15–20",
        "rir": "1",
        "muscle": "Glute Medius",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated hip abduction proper form",
        "shortsQuery": "seated hip abduction form #shorts"
      },
      {
        "name": "Side-Lying Leg Raises",
        "setsReps": "2 × 15 / side",
        "rir": "0–1",
        "muscle": "Glute Medius",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "side-lying leg raises proper form",
        "shortsQuery": "side-lying leg raises form #shorts"
      },
      {
        "name": "Banded Clamshells (band above knees)",
        "setsReps": "2 × 15 / side",
        "rir": "0–1",
        "muscle": "Glute Medius",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "banded clamshells (band above knees) proper form",
        "shortsQuery": "banded clamshells (band above knees) form #shorts"
      },
      {
        "name": "Reverse Crunches + Weighted Crunches",
        "setsReps": "3 rounds",
        "muscle": "Core",
        "diagram": "hangingLegRaise",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "reverse crunches + weighted crunches proper form",
        "shortsQuery": "reverse crunches + weighted crunches form #shorts"
      }
    ]
  },
  {
    "dayNum": 3,
    "tabLabel": "Thu",
    "tabSub": "Arms · Shoulders · Back",
    "kicker": "Day 3 · Thursday",
    "title": "Arms, Shoulders & Back (foot-safe)",
    "intensity": "hard",
    "note": "Foot-safe: nothing loads the left foot. Plant the right foot, let the left rest without pressing; don't brace through it on heavy presses. Stop if the outer foot throbs. Out for now: pull-ups, squats, RDLs, lunges, Bulgarian split squats, calf raises, back extensions, hanging leg raises. Leg curls: ask the doctor.",
    "exercises": [
      {
        "name": "Incline Dumbbell Curl",
        "setsReps": "4 × 8–12",
        "rir": "0–1",
        "muscle": "Biceps",
        "diagram": "inclineCurl",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "incline dumbbell curl proper form",
        "shortsQuery": "incline dumbbell curl form #shorts"
      },
      {
        "name": "Skull Crushers or Cable Pushdown",
        "setsReps": "4 × 8–12",
        "rir": "0–1",
        "muscle": "Triceps",
        "diagram": "skullCrusher",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "skull crushers or cable pushdown proper form",
        "shortsQuery": "skull crushers or cable pushdown form #shorts"
      },
      {
        "name": "Seated Overhead Dumbbell Press",
        "setsReps": "3 × 6–10",
        "rir": "1–2",
        "muscle": "Shoulders",
        "diagram": "ohp",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated overhead dumbbell press proper form",
        "shortsQuery": "seated overhead dumbbell press form #shorts"
      },
      {
        "name": "Chest-Supported Row",
        "setsReps": "3 × 8–12",
        "rir": "1",
        "muscle": "Upper Back",
        "diagram": "chestRow",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "chest-supported row proper form",
        "shortsQuery": "chest-supported row form #shorts"
      },
      {
        "name": "Underhand Lat Pulldown",
        "setsReps": "3 × 8–10",
        "rir": "1",
        "muscle": "Lats",
        "diagram": "latPulldown",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "underhand lat pulldown proper form",
        "shortsQuery": "underhand lat pulldown form #shorts"
      },
      {
        "name": "Single-Arm Cable Lateral Raise (seated)",
        "setsReps": "3 × 12–15",
        "rir": "0",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "single-arm cable lateral raise (seated) proper form",
        "shortsQuery": "single-arm cable lateral raise (seated) form #shorts"
      }
    ]
  },
  {
    "dayNum": 4,
    "tabLabel": "Fri",
    "tabSub": "Seated & Lying Lower",
    "kicker": "Day 4 · Friday",
    "title": "Seated & Lying Lower (foot-safe)",
    "intensity": "hard",
    "note": "Foot-safe: nothing loads the left foot. Plant the right foot, let the left rest without pressing; don't brace through it on heavy presses. Stop if the outer foot throbs. Backpack hip thrusts: start ~25–30 lb, add a book or two (or water jug ~8 lb/gal) weekly; dense items wrapped in towel, bag zipped, folded towel under bag at hip crease. Harder without weight: 3-sec lowering, 1-sec pause at top. Mini band above knees only, never ankles/feet. Upper back on floor, lower legs on bed/bench — foot doesn't push into mattress. Out for now: pull-ups, squats, RDLs, lunges, Bulgarian split squats, calf raises, back extensions, hanging leg raises. Leg curls: ask the doctor.",
    "exercises": [
      {
        "name": "Weighted Shins-Up Hip Thrust (backpack)",
        "setsReps": "4 × 8–12",
        "rir": "1–2",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Upper back on floor, lower legs resting on bed/bench, hinge at hips."
        ],
        "tutorialQuery": "weighted shins-up hip thrust (backpack) proper form",
        "shortsQuery": "weighted shins-up hip thrust (backpack) form #shorts"
      },
      {
        "name": "Seated Leg Extension (foot hangs)",
        "setsReps": "3 × 10–15",
        "rir": "1",
        "muscle": "Quads",
        "diagram": "legCurl",
        "cues": [
          "Foot hangs free — no pressing through the left foot."
        ],
        "tutorialQuery": "seated leg extension (foot hangs) proper form",
        "shortsQuery": "seated leg extension (foot hangs) form #shorts"
      },
      {
        "name": "Seated Hip Abduction",
        "setsReps": "3 × 15–20",
        "rir": "1",
        "muscle": "Glute Medius",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated hip abduction proper form",
        "shortsQuery": "seated hip abduction form #shorts"
      },
      {
        "name": "Seated Hip Adduction",
        "setsReps": "3 × 12–15",
        "rir": "1",
        "muscle": "Adductors",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated hip adduction proper form",
        "shortsQuery": "seated hip adduction form #shorts"
      },
      {
        "name": "Side-Lying Leg Raises",
        "setsReps": "2 × 15 / side",
        "rir": "0–1",
        "muscle": "Glute Medius",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "side-lying leg raises proper form",
        "shortsQuery": "side-lying leg raises form #shorts"
      },
      {
        "name": "Reverse Crunches + Weighted Crunches",
        "setsReps": "3 rounds",
        "muscle": "Core",
        "diagram": "hangingLegRaise",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "reverse crunches + weighted crunches proper form",
        "shortsQuery": "reverse crunches + weighted crunches form #shorts"
      }
    ]
  },
  {
    "dayNum": 5,
    "tabLabel": "Sat",
    "tabSub": "Heavy Upper",
    "kicker": "Day 5 · Saturday",
    "title": "Heavy Upper & Arms (foot-safe)",
    "intensity": "hard",
    "note": "Foot-safe: nothing loads the left foot. Plant the right foot, let the left rest without pressing; don't brace through it on heavy presses. Stop if the outer foot throbs. Out for now: pull-ups, squats, RDLs, lunges, Bulgarian split squats, calf raises, back extensions, hanging leg raises. Leg curls: ask the doctor.",
    "exercises": [
      {
        "name": "Heavy Lat Pulldown",
        "setsReps": "4 × 6–10",
        "rir": "1–2",
        "muscle": "Lats & Width",
        "diagram": "latPulldown",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "heavy lat pulldown proper form",
        "shortsQuery": "heavy lat pulldown form #shorts"
      },
      {
        "name": "30° Incline Dumbbell Press",
        "setsReps": "4 × 6–10",
        "rir": "1–2",
        "muscle": "Upper Chest",
        "diagram": "inclinePress",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "30° incline dumbbell press proper form",
        "shortsQuery": "30° incline dumbbell press form #shorts"
      },
      {
        "name": "Chest-Supported Row or Seated Cable Row",
        "setsReps": "3 × 8–12",
        "rir": "1",
        "muscle": "Upper Back",
        "diagram": "chestRow",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "chest-supported row or seated cable row proper form",
        "shortsQuery": "chest-supported row or seated cable row form #shorts"
      },
      {
        "name": "Seated Cable Lateral Raise",
        "setsReps": "4 × 12–15",
        "rir": "0–1",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated cable lateral raise proper form",
        "shortsQuery": "seated cable lateral raise form #shorts"
      },
      {
        "name": "Seated or Preacher Cable Curl",
        "setsReps": "3 × 10–12",
        "rir": "0–1",
        "muscle": "Biceps",
        "diagram": "inclineCurl",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated or preacher cable curl proper form",
        "shortsQuery": "seated or preacher cable curl form #shorts"
      },
      {
        "name": "Seated Overhead Cable Triceps Extension",
        "setsReps": "3 × 10–12",
        "rir": "0–1",
        "muscle": "Triceps",
        "diagram": "overheadTri",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "seated overhead cable triceps extension proper form",
        "shortsQuery": "seated overhead cable triceps extension form #shorts"
      }
    ]
  },
  {
    "dayNum": 6,
    "tabLabel": "Sun",
    "tabSub": "Off / Swim",
    "kicker": "Day 6 · Sunday",
    "title": "Off — Swim Only If Cleared",
    "intensity": "easy",
    "note": "Foot-safe: nothing loads the left foot. Plant the right foot, let the left rest without pressing; don't brace through it on heavy presses. Stop if the outer foot throbs. Swimming only once doctor okays: pull buoy between thighs, no kicking, no wall push-offs/flip turns, careful walk to pool. Hand paddles for pull sets 8–10 × 50 yd, 20–30 sec rest; ease into paddles first week. This week: Tue/Wed off (optional bodyweight bed bridges 3 × 15) · Thu arms/shoulders/back · Fri seated & lying lower · Sat heavy upper · Sun off (swim only if doctor okays). Next week: Mon Upper A, Tue glutes/core, Wed swim or off, Thu arms, Fri lower, Sat heavy upper, Sun swim or off. ",
    "exercises": [
      {
        "name": "Pull-Buoy Swim (only if doctor okays)",
        "setsReps": "8–10 × 50 yd",
        "muscle": "Back & Shoulders",
        "diagram": "latPulldown",
        "cues": [
          "Pull buoy between thighs, no kicking, no wall push-offs or flip turns.",
          "Hand paddles optional; ease in over the first week. 20–30 sec rest."
        ],
        "tutorialQuery": "pull-buoy swim (only if doctor okays) proper form",
        "shortsQuery": "pull-buoy swim (only if doctor okays) form #shorts"
      },
      {
        "name": "Bodyweight Bed Bridges (optional, Tue/Wed too)",
        "setsReps": "3 × 15",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Plant the right foot; left foot rests without pressing."
        ],
        "tutorialQuery": "bodyweight bed bridges (optional, tue/wed too) proper form",
        "shortsQuery": "bodyweight bed bridges (optional, tue/wed too) form #shorts"
      }
    ]
  }
];

