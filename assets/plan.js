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
    "title": "Upper A — Pull, Chest & Triceps",
    "intensity": "hard",
    "note": HARD_NOTE + " Pull-ups first, then the arm and delt finishers.",
    "exercises": [
      {
        "name": "Wide Overhand Pull-Ups",
        "setsReps": "4–5 × 3–5",
        "subNote": "Add +5–10 lb once you hit 5s",
        "rir": "1–2",
        "muscle": "Lats & Width",
        "diagram": "widePullup",
        "cues": [
          "Start every rep from a full dead-hang stretch to take advantage of your 6'5\" wingspan.",
          "Drive your elbows down toward your ribs instead of shrugging your shoulders up.",
          "Once you hit 5 clean reps on every set, add a 5–10 lb belt or dumbbell between your feet."
        ],
        "tutorialQuery": "proper form wide grip pull up jeff nippard",
        "shortsQuery": "wide grip pull up form #shorts"
      },
      {
        "name": "30° Incline Dumbbell Press",
        "setsReps": "4 × 6–10",
        "subNote": "Heavier than before: 6–10 reps",
        "rir": "1–2",
        "muscle": "Upper Chest",
        "diagram": "inclinePress",
        "cues": [
          "Set the bench to 30° (two notches up) so the load hits your upper chest shelf instead of front delts.",
          "Tuck elbows ~45° from your torso and keep forearms stacked vertically under the weight.",
          "Lower for a controlled 2-second eccentric to a deep chest stretch before pressing."
        ],
        "tutorialQuery": "proper form incline dumbbell press jeff nippard",
        "shortsQuery": "incline dumbbell press form #shorts"
      },
      {
        "name": "Close / Neutral-Grip Lat Pulldown",
        "setsReps": "3 × 8–10",
        "rir": "1",
        "muscle": "Lower Lats",
        "diagram": "latPulldown",
        "cues": [
          "Use a shoulder-width neutral handle (palms facing each other) and let your shoulders rise for a full top stretch.",
          "Keep a slight ~15° torso lean and pull the handle down to your upper chest.",
          "Control the stack on the way up—don't let momentum swing your torso."
        ],
        "tutorialQuery": "neutral grip lat pulldown proper form",
        "shortsQuery": "close neutral grip lat pulldown form #shorts"
      },
      {
        "name": "Seated Cable Chest Fly",
        "setsReps": "3 × 10–12",
        "subNote": "2s pause in the stretch",
        "rir": "0–1",
        "muscle": "Chest (Stretch & Width)",
        "diagram": "cableFly",
        "cues": [
          "Set the handles at chest height, sit tall and keep a soft, fixed elbow bend throughout.",
          "Let the handles open until you feel a deep pec stretch and pause for 2 seconds.",
          "Hug forward and squeeze the chest—don't turn it into a press."
        ],
        "tutorialQuery": "seated cable chest fly proper form",
        "shortsQuery": "cable chest fly form #shorts"
      },
      {
        "name": "Cable Overhead Triceps Extension",
        "setsReps": "3 × 8–12",
        "rir": "0–1",
        "technique": "Drop set on set 3",
        "reelUrl": "https://www.instagram.com/reel/DXAZuSOCsCT/",
        "muscle": "Triceps (Long Head)",
        "diagram": "overheadTri",
        "cues": [
          "Keep your upper arms angled up and slightly behind your ears for maximum long-head stretch.",
          "Let your forearms fold all the way back behind your head before extending.",
          "Keep your elbows locked in place—only the elbow joint should move."
        ],
        "tutorialQuery": "cable overhead triceps extension proper form",
        "shortsQuery": "overhead cable triceps extension form #shorts"
      },
      {
        "name": "Cable Lateral Raise",
        "setsReps": "4 × 10–15",
        "rir": "0–1",
        "technique": "Myo-reps on set 4",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Set the pulley low and raise your arm in the ~30° scapular plane with a soft elbow.",
          "Lead with the elbow and stop at shoulder height—the cable keeps tension at the bottom, unlike dumbbells.",
          "Lower slowly over 2 seconds with no lower-back swing."
        ],
        "tutorialQuery": "cable lateral raise proper form",
        "shortsQuery": "cable lateral raise form #shorts"
      }
    ]
  },
  {
    "dayNum": 2,
    "tabLabel": "Tue",
    "tabSub": "Lower A",
    "kicker": "Day 2 · Tuesday",
    "title": "Lower A — Glutes & Posterior Chain",
    "intensity": "hard",
    "note": HARD_NOTE + " Heavy hip thrust first while you're fresh. Core stays to hanging leg raises only." + LOWER_RUN_NOTE,
    "exercises": [
      {
        "name": "Barbell Hip Thrust",
        "setsReps": "4 × 6–10",
        "subNote": "Heavy · 1–2s squeeze at lockout",
        "rir": "1–2",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Position your feet so your shins are vertical (90° knee angle) at the top of the lift.",
          "Keep your chin tucked and ribs down—extend through your hips, not your lower back.",
          "Hold a hard 1–2 second glute squeeze at full lockout on every rep."
        ],
        "tutorialQuery": "barbell hip thrust proper form",
        "shortsQuery": "barbell hip thrust form #shorts"
      },
      {
        "name": "Romanian Deadlift (RDL)",
        "setsReps": "3 × 6–10",
        "rir": "1–2",
        "muscle": "Hamstrings & Glutes",
        "diagram": "rdl",
        "cues": [
          "Unlock your knees slightly and push your hips straight back toward the wall behind you.",
          "Keep the bar or dumbbells skimming your thighs and shins with a flat, braced back.",
          "Stop the descent as soon as your hips stop moving backward (usually mid-shin) and drive hips forward."
        ],
        "tutorialQuery": "romanian deadlift proper form jeff nippard",
        "shortsQuery": "romanian deadlift form #shorts"
      },
      {
        "name": "Bulgarian Split Squat",
        "setsReps": "3 × 8–12 / leg",
        "rir": "1–2",
        "muscle": "Glutes & Quads",
        "diagram": "splitSquat",
        "cues": [
          "Take a moderately long stride and hinge your torso slightly forward to bias your glutes.",
          "Drop your back knee down and slightly back while keeping your front shin mostly vertical.",
          "Drive through the whole front foot without bouncing off the bottom."
        ],
        "tutorialQuery": "bulgarian split squat proper form glute bias",
        "shortsQuery": "bulgarian split squat form #shorts"
      },
      {
        "name": "Seated or Lying Leg Curl",
        "setsReps": "3 × 10–12",
        "rir": "0–1",
        "muscle": "Hamstrings",
        "diagram": "legCurl",
        "cues": [
          "Align the machine's pivot point with your knee joint and lock the thigh pad down tight.",
          "Curl explosively to a full squeeze, then resist the weight for a 2–3 second lowering phase.",
          "Keep your hips glued to the seat/pad—don't lift your butt to finish a rep."
        ],
        "tutorialQuery": "seated leg curl proper form",
        "shortsQuery": "seated leg curl form #shorts"
      },
      {
        "name": "Standing Calf Raises",
        "setsReps": "4 × 12–15",
        "rir": "0–1",
        "muscle": "Calves",
        "diagram": "calfRaise",
        "cues": [
          "Drop your heels all the way into a deep bottom stretch and hold for a full 2-second pause.",
          "Press straight up onto the balls of your big toes without bouncing.",
          "Great for Achilles resilience alongside your running volume."
        ],
        "tutorialQuery": "standing calf raise proper form",
        "shortsQuery": "standing calf raise form #shorts"
      },
      {
        "name": "Hanging Leg Raises",
        "setsReps": "3 × 10–15",
        "muscle": "Core",
        "diagram": "hangingLegRaise",
        "cues": [
          "Actively curl your pelvis upward toward your ribs rather than just swinging your legs.",
          "Lower your legs under control to eliminate momentum between reps.",
          "Bend your knees slightly if needed to keep tension squarely on your abs."
        ],
        "tutorialQuery": "hanging leg raise proper form abs",
        "shortsQuery": "hanging leg raise form #shorts"
      }
    ]
  },
  {
    "dayNum": 3,
    "tabLabel": "Thu",
    "tabSub": "Upper B · Arms",
    "kicker": "Day 3 · Thursday",
    "title": "Upper B — Arms First, Then Shoulders & Back",
    "intensity": "arms",
    "note": "Arm day · open with the arm superset while you're fresh. This is the lowest-fatigue day of the week (no heavy lower body, no big compounds taken to failure), but the arm and delt work still goes close to failure.",
    "exercises": [
      {
        "name": "Incline Dumbbell Curl",
        "setsReps": "4 × 8–12",
        "rir": "0–1",
        "superset": "Superset A1",
        "muscle": "Biceps (Long Head)",
        "diagram": "inclineCurl",
        "cues": [
          "Set the bench to 45° and let your arms hang straight down behind your torso.",
          "Keep your elbows pinned back—don't let them swing forward as you curl up.",
          "Fully extend your arms at the bottom to maximize the long-head stretch."
        ],
        "tutorialQuery": "incline dumbbell curl proper form jeff nippard",
        "shortsQuery": "incline dumbbell curl form #shorts"
      },
      {
        "name": "EZ-Bar Skull Crusher or Cable Pushdown",
        "setsReps": "4 × 8–12",
        "rir": "0–1",
        "superset": "Superset A2",
        "muscle": "Triceps",
        "diagram": "skullCrusher",
        "cues": [
          "Skull crusher: keep your upper arms vertical and lower the bar toward your forehead, then extend to lockout without flaring the elbows.",
          "Cable pushdown alternative: elbows pinned to your sides, push down and fully lock out.",
          "Go straight from the curl into this—rest only after both."
        ],
        "tutorialQuery": "ez bar skull crusher proper form",
        "shortsQuery": "skull crusher form #shorts"
      },
      {
        "name": "Seated Overhead Dumbbell Press",
        "setsReps": "3 × 6–10",
        "rir": "1–2",
        "muscle": "Shoulders",
        "diagram": "ohp",
        "cues": [
          "Set the bench one notch below vertical (~80°) so your shoulders press comfortably without lower-back arch.",
          "Keep your elbows slightly in front of your torso (scapular plane) rather than flared straight out.",
          "Lower the dumbbells to ear/chin level and press smoothly overhead."
        ],
        "tutorialQuery": "seated overhead dumbbell press proper form",
        "shortsQuery": "seated dumbbell shoulder press form #shorts"
      },
      {
        "name": "Chest-Supported Row",
        "setsReps": "3 × 8–12",
        "rir": "1",
        "muscle": "Upper Back",
        "diagram": "chestRow",
        "cues": [
          "Keep your sternum glued to the pad so your lower back gets zero fatigue.",
          "Let your shoulder blades protract forward at the bottom for a full upper-back stretch.",
          "Pull your elbows back and squeeze your shoulder blades together for a beat."
        ],
        "tutorialQuery": "chest supported row proper form",
        "shortsQuery": "chest supported row form #shorts"
      },
      {
        "name": "Underhand (Supinated) Lat Pulldown",
        "setsReps": "3 × 8–10",
        "rir": "1",
        "muscle": "Lats & Biceps",
        "diagram": "latPulldown",
        "cues": [
          "Take a shoulder-width palms-facing-you grip to recruit both lower lats and biceps.",
          "Drive your elbows straight down in front of your torso toward your hips.",
          "Reach all the way up at the top for a full lat stretch on every rep."
        ],
        "tutorialQuery": "underhand supinated lat pulldown proper form",
        "shortsQuery": "underhand lat pulldown form #shorts"
      },
      {
        "name": "Single-Arm Cable Lateral Raise",
        "setsReps": "3 × 12–15",
        "rir": "0",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Stand side-on to the low pulley and raise the far arm in the ~30° scapular plane.",
          "Lead with the elbow, keep the wrist level and stop at shoulder height.",
          "Take every set to true failure—the weight should slow to a crawl on the last reps."
        ],
        "tutorialQuery": "single arm cable lateral raise proper form",
        "shortsQuery": "single arm cable lateral raise form #shorts"
      }
    ]
  },
  {
    "dayNum": 4,
    "tabLabel": "Fri",
    "tabSub": "Lower B",
    "kicker": "Day 4 · Friday",
    "title": "Lower B — Glutes, Quads & Rear Delts",
    "intensity": "hard",
    "note": HARD_NOTE + " Second glute session of the week. Lean toward the hack squat to spare your lower back." + LOWER_RUN_NOTE,
    "exercises": [
      {
        "name": "Single-Leg or Pause Hip Thrust",
        "setsReps": "3 × 6–10",
        "subNote": "Single-leg: per leg · or 2s pause",
        "rir": "1–2",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Keep your shins vertical at the top and drive through the heel of the working foot.",
          "Tuck your chin and keep your ribs down so the work stays in your glutes, not your lower back.",
          "Pause 2 seconds at lockout and keep your hips level on single-leg reps."
        ],
        "tutorialQuery": "single leg hip thrust proper form",
        "shortsQuery": "single leg hip thrust form #shorts"
      },
      {
        "name": "Hack Squat (or Barbell Back Squat)",
        "setsReps": "3 × 8–10",
        "rir": "1–2",
        "muscle": "Quads & Glutes",
        "diagram": "squat",
        "cues": [
          "Hack squat is the default: it spares your lower back and core bracing while still loading your quads hard.",
          "At 6'5\" with long femurs, a slight heel elevation (lifting shoes or small plates) makes depth much cleaner.",
          "Control the descent smoothly and drive up without letting your knees cave in."
        ],
        "tutorialQuery": "hack squat proper form tall lifters",
        "shortsQuery": "hack squat form #shorts"
      },
      {
        "name": "Walking Lunges",
        "setsReps": "3 × 10 / leg",
        "rir": "1–2",
        "muscle": "Glutes & Quads",
        "diagram": "walkingLunge",
        "cues": [
          "Take long, steady strides to challenge single-leg stability and glute stretch.",
          "Gently kiss your back knee to the floor (or hover 1 inch above) on each step.",
          "Push through your front heel to step smoothly into the next rep."
        ],
        "tutorialQuery": "dumbbell walking lunges proper form",
        "shortsQuery": "walking lunges form #shorts"
      },
      {
        "name": "Rear Delt Cable Flyes or Face Pulls",
        "setsReps": "4 × 12–15",
        "rir": "0–1",
        "muscle": "Rear Delts & Posture",
        "diagram": "rearDelt",
        "cues": [
          "Set the cable at shoulder height and sweep your arms wide with a slight elbow bend.",
          "Keep your traps relaxed and down—focus on moving the weight with the backs of your shoulders.",
          "Pause briefly at peak contraction before returning slowly."
        ],
        "tutorialQuery": "rear delt cable flyes face pulls proper form",
        "shortsQuery": "cable rear delt fly form #shorts",
        "shortsUrl": "https://www.youtube.com/shorts/cGXBVOc5xIk"
      },
      {
        "name": "Dumbbell Lateral Raises",
        "setsReps": "3 × 15–20",
        "rir": "0–1",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Use a slightly lighter weight than Day 1 and chase a clean, high-rep side-delt burn.",
          "Keep constant tension—stop just short of resting the dumbbells on your thighs at the bottom.",
          "Maintain a smooth tempo with zero body English."
        ],
        "tutorialQuery": "dumbbell lateral raise proper form",
        "shortsQuery": "lateral raises form #shorts"
      }
    ]
  },
  {
    "dayNum": 5,
    "tabLabel": "Sat",
    "tabSub": "Upper C",
    "kicker": "Day 5 · Saturday",
    "title": "Upper C — Pull, Chest & Arm Supersets",
    "intensity": "hard",
    "note": HARD_NOTE + " Compounds first, then the arm superset and drop-set delts.",
    "exercises": [
      {
        "name": "Neutral-Grip Pull-Ups (Palms Facing In)",
        "setsReps": "4 × 6–10",
        "subNote": "Weighted once you hit 4×10",
        "rir": "1–2",
        "muscle": "Lats & Brachialis",
        "diagram": "neutralPullup",
        "cues": [
          "Grip parallel handles with palms facing each other and pull your chest toward the bar.",
          "Control a full 2-second eccentric all the way to a dead hang on every rep.",
          "Once you hit 4×10 clean reps, add a 10–15 lb dumbbell between your feet."
        ],
        "tutorialQuery": "neutral grip pull up proper form",
        "shortsQuery": "neutral grip pull up form #shorts"
      },
      {
        "name": "Incline Barbell or Smith Press",
        "setsReps": "4 × 6–10",
        "rir": "1–2",
        "muscle": "Upper Chest",
        "diagram": "inclinePress",
        "cues": [
          "Lower the bar with control to your upper chest just below the collarbone.",
          "Keep your wrists stacked over your elbows and feet planted firmly for leg drive.",
          "Press smoothly without bouncing off your chest."
        ],
        "tutorialQuery": "incline barbell press smith machine proper form",
        "shortsQuery": "incline barbell press form #shorts"
      },
      {
        "name": "Wide-Grip Lat Pulldown",
        "setsReps": "3 × 8–12",
        "subNote": "Full stretch at top",
        "rir": "1",
        "muscle": "Upper Lats",
        "diagram": "latPulldown",
        "cues": [
          "Take a grip ~1.5× shoulder width and allow a full overhead stretch at the top.",
          "Depress your shoulder blades first, then drive your elbows down toward your sides.",
          "Pull to your upper chest/clavicle without leaning excessively backward."
        ],
        "tutorialQuery": "wide grip lat pulldown proper form jeff nippard",
        "shortsQuery": "wide grip lat pulldown form #shorts"
      },
      {
        "name": "Preacher or Cable Curl",
        "setsReps": "3 × 8–12",
        "rir": "0–1",
        "superset": "Superset B · 3 rounds (1/3)",
        "muscle": "Biceps",
        "diagram": "hammerCurl",
        "cues": [
          "Use a supinated (palms-up) grip and keep your upper arms fixed against the pad or your sides.",
          "Curl to a hard squeeze at the top and lower over 2–3 seconds to a full stretch.",
          "Move straight into the hammer curl and triceps extension with no rest."
        ],
        "tutorialQuery": "preacher cable curl proper form",
        "shortsQuery": "preacher curl form #shorts"
      },
      {
        "name": "Rope Hammer Curl",
        "setsReps": "3 × 10–12",
        "rir": "0–1",
        "superset": "Superset B · 3 rounds (2/3)",
        "muscle": "Brachialis & Forearms",
        "diagram": "hammerCurl",
        "cues": [
          "Keep a neutral thumbs-up grip throughout to target forearm thickness and the brachialis.",
          "Pin your elbows to your ribs and curl smoothly toward your shoulders.",
          "Control the lowering phase all the way down for constant cable tension."
        ],
        "tutorialQuery": "cable rope hammer curls proper form",
        "shortsQuery": "rope hammer curls form #shorts"
      },
      {
        "name": "Single-Arm Cross-Body Cable Triceps Extension",
        "setsReps": "3 × 10–12",
        "rir": "0–1",
        "superset": "Superset B · 3 rounds (3/3)",
        "muscle": "Triceps",
        "diagram": "ropePushdown",
        "cues": [
          "Set the pulley high or mid-height, face across your body and keep your upper arm pinned.",
          "Extend the elbow fully, driving the handle down and slightly across your body.",
          "Rest only after this lift, then start the next round."
        ],
        "tutorialQuery": "single arm cross body cable triceps extension",
        "shortsQuery": "cross body cable triceps extension form #shorts"
      },
      {
        "name": "Dumbbell Lateral Raises",
        "setsReps": "3 × 12–15",
        "rir": "0–1",
        "technique": "Double drop set on set 3",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Keep form strict to round out your shoulder caps—this is the third side-delt touch of the week.",
          "Raise in the 30° scapular plane with soft elbows and level wrists.",
          "On set 3, hit failure, drop the weight and go again, then drop once more (double drop)."
        ],
        "tutorialQuery": "dumbbell lateral raise proper form",
        "shortsQuery": "dumbbell lateral raise form #shorts"
      }
    ]
  }
];
