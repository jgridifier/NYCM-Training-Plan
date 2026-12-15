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
    "title": "Lower A — Hinge, Unilateral Glutes & Calves",
    "intensity": "hard",
    "note": "Hip-opening warm-up (~4–5 min, before both lower days): 90/90 hip switches 6–8/side · World's Greatest Stretch + reach 4/side · goblet squat pry 1 hold × 3–5 breaths (20–25 lb DB, elbows into inner knees) · optional glute activation 1 × 15 banded lateral walks or seated hip abduction. Hinge, unilateral glutes & calves. Keep the day-before run easy (Zone 2) so hips/hamstrings aren't pre-fatigued.",
    "exercises": [
        {
          "name": "Dumbbell RDLs (Two-Legged or Kickstand)",
          "setsReps": "3–4 × 8–10",
          "rir": "1–2",
          "muscle": "Hamstrings & Glutes",
          "diagram": "rdl",
          "cues": [
            "Hinge hips straight back, pause 1–2 seconds at max hamstring/glute stretch just below the knees, then drive hips forward.",
            "Use a kickstand stance (back toe lightly down) if single-leg balance limits how heavy you can go."
          ],
          "tutorialQuery": "dumbbell romanian deadlift kickstand proper form",
          "shortsQuery": "dumbbell romanian deadlift kickstand proper form #shorts"
        },
        {
          "name": "Glute-Biased Bulgarian Split Squats",
          "setsReps": "3 × 8–10 / leg",
          "rir": "1–2",
          "muscle": "Glutes & Quads",
          "diagram": "splitSquat",
          "cues": [
            "Take a slightly longer stride out from the bench, lean torso forward ~15–20°, drive through the mid-foot/heel.",
            "Primary benchmark: track load/reps; at 10 clean reps across all sets, add 5–10 lb next session."
          ],
          "tutorialQuery": "bulgarian split squat glute bias proper form",
          "shortsQuery": "bulgarian split squat glute bias proper form #shorts"
        },
        {
          "name": "Lying or Seated Leg Curl",
          "setsReps": "3 × 10–12",
          "rir": "1",
          "muscle": "Hamstrings",
          "diagram": "legCurl",
          "cues": [
            "Control the eccentric for 2 seconds; keep hips pressed down into the pad."
          ],
          "tutorialQuery": "seated leg curl proper form",
          "shortsQuery": "seated leg curl proper form #shorts"
        },
        {
          "name": "Standing or Seated Calf Raises",
          "setsReps": "3–4 × 12–15",
          "rir": "1",
          "muscle": "Calves",
          "diagram": "calfRaise",
          "cues": [
            "Full 2-second pause in the deep bottom stretch on every rep — especially helpful for running tendon resilience."
          ],
          "tutorialQuery": "standing calf raise proper form",
          "shortsQuery": "standing calf raise proper form #shorts"
        },
        {
          "name": "Glute Shelf Finisher — Seated Hip Abduction (or Banded Kickbacks)",
          "setsReps": "3 × 15–20",
          "rir": "1",
          "muscle": "Glute Medius",
          "diagram": "hipThrust",
          "cues": [
            "Machine: hinge slightly forward at the hips, pause 1 second at full spread.",
            "Band: keep hips square, kick back at a ~30° diagonal angle."
          ],
          "tutorialQuery": "seated hip abduction machine proper form",
          "shortsQuery": "seated hip abduction machine proper form #shorts"
        },
        {
          "name": "Hanging Leg Raises / Core Matrix",
          "setsReps": "3 × 10–15",
          "muscle": "Core",
          "diagram": "hangingLegRaise",
          "cues": [
            "Curl your pelvis upward toward your ribs rather than swinging your legs.",
            "Lower under control to eliminate momentum between reps."
          ],
          "tutorialQuery": "hanging leg raise proper form abs",
          "shortsQuery": "hanging leg raise proper form abs #shorts"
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
    "title": "Lower B — Heavy Lockout, Squat & Upper-Body Maintenance",
    "intensity": "hard",
    "note": "Hip-opening warm-up (~4–5 min, before both lower days): 90/90 hip switches 6–8/side · World's Greatest Stretch + reach 4/side · goblet squat pry 1 hold × 3–5 breaths (20–25 lb DB, elbows into inner knees) · optional glute activation 1 × 15 banded lateral walks or seated hip abduction. Heavy lockout, squat & upper-body maintenance. Keep the day-before run easy (Zone 2) so hips/hamstrings aren't pre-fatigued.",
    "exercises": [
        {
          "name": "Barbell or Smith Machine Hip Thrusts",
          "setsReps": "4 × 8–10",
          "rir": "1–2",
          "muscle": "Glutes",
          "diagram": "hipThrust",
          "cues": [
            "Smith machine if the gym is busy, for quick setup. Ribs tucked, shin vertical at the top, hard 1-second glute squeeze at lockout without arching your lower back.",
            "Primary benchmark: track load/reps; at 10 clean reps across all sets, add 5–10 lb next session."
          ],
          "tutorialQuery": "barbell hip thrust proper form",
          "shortsQuery": "barbell hip thrust proper form #shorts"
        },
        {
          "name": "Back Squats (Small Heel Elevation if Needed)",
          "setsReps": "3 × 6–8",
          "rir": "2",
          "muscle": "Quads & Glutes",
          "diagram": "squat",
          "cues": [
            "Stance just outside shoulder-width, toes out ~20–30°; 2.5 or 5 lb plates under heels if hips feel tight.",
            "Control a 2-second descent."
          ],
          "tutorialQuery": "barbell back squat heel elevation proper form",
          "shortsQuery": "barbell back squat heel elevation proper form #shorts"
        },
        {
          "name": "Glute-Biased Walking Lunges",
          "setsReps": "3 × 10–12 strides / leg",
          "rir": "2",
          "muscle": "Glutes & Quads",
          "diagram": "walkingLunge",
          "cues": [
            "Slight forward torso lean; push up out of the front heel rather than springing off the back toes."
          ],
          "tutorialQuery": "dumbbell walking lunges glute bias proper form",
          "shortsQuery": "dumbbell walking lunges glute bias proper form #shorts"
        },
        {
          "name": "Finisher — Glute-Biased 45° Back Extensions",
          "setsReps": "3 × 12–15",
          "rir": "1–2",
          "muscle": "Glutes",
          "diagram": "rdl",
          "cues": [
            "Pad just below hip crease, toes out ~30°, upper back slightly rounded, pull up strictly by squeezing glutes until torso aligns with legs.",
            "Swap for banded/cable glute kickbacks if the Roman chair is taken."
          ],
          "tutorialQuery": "45 degree back extension glute bias proper form",
          "shortsQuery": "45 degree back extension glute bias proper form #shorts"
        },
        {
          "name": "Rear Delt Flyes + Lateral Raises (Superset)",
          "setsReps": "3 × 12–15 each",
          "rir": "0–1",
          "muscle": "Rear & Side Delts",
          "diagram": "rearDelt",
          "cues": [
            "Superset from your existing split: rear delt flyes straight into lateral raises, 12–15 reps each."
          ],
          "tutorialQuery": "rear delt cable flyes lateral raises superset form",
          "shortsQuery": "rear delt cable flyes lateral raises superset form #shorts"
        }
    ]
  },
  {
    "dayNum": 5,
    "tabLabel": "Sat",
    "tabSub": "Upper C · V-Taper",
    "kicker": "Day 5 · Saturday",
    "title": "Heavy Upper V-Taper + Arms",
    "intensity": "hard",
    "note": "~18 working sets · fully rested upper body (Upper Wednesday, Thu/Fri off lifting) and you already ran this morning, so zero wasted sets: heavy, strict mechanical tension on upper back, shoulder caps and upper chest first, then the arm finisher. Warm up fast — the run already raised core temp, just 2–3 ramp-up sets on pull-ups/pulldowns and incline press. Beat Wednesday: +1 rep per set or +2.5–5 lb on the main pull and incline press. Post-lift: leftover Carrot Express wrap plus a lean protein/carb add-on (Fairlife, Greek yogurt, or rice/fruit).",
    "exercises": [
      {
        "name": "Weighted Neutral-Grip Pull-Ups or Heavy Lat Pulldowns",
        "setsReps": "4 × 6–10",
        "subNote": "Rest 2.5–3 min · first 1–2 sets unweighted/light if pull-ups",
        "rir": "1–2",
        "muscle": "Lats & Width",
        "diagram": "neutralPullup",
        "cues": [
          "Drive your elbows down toward your hips rather than pulling with your biceps.",
          "Full stretch at the bottom of every rep — arms straight, shoulders elevated slightly.",
          "Pull your chest toward the bar/handles; add weight or push close to failure on the 4 working sets."
        ],
        "tutorialQuery": "neutral grip pull up weighted proper form",
        "shortsQuery": "neutral grip pull up form #shorts"
      },
      {
        "name": "30° Incline Dumbbell or Barbell/Smith Press",
        "setsReps": "4 × 6–10",
        "subNote": "Rest 2.5–3 min · set 4 to 0–1 RIR",
        "rir": "1–2",
        "muscle": "Upper Chest",
        "diagram": "inclinePress",
        "cues": [
          "Bench one or two notches up (~30°, not 45° — that shifts load to front delts).",
          "Control the negative 2–3 seconds to your upper chest, brief pause, no bounce, press hard.",
          "Stop 1–2 reps shy of failure on sets 1–3; take set 4 to 0–1 RIR."
        ],
        "tutorialQuery": "proper form incline dumbbell press jeff nippard",
        "shortsQuery": "incline dumbbell press form #shorts"
      },
      {
        "name": "Chest-Supported Row or Seated Cable Row",
        "setsReps": "3 × 8–12",
        "subNote": "Rest 2 min",
        "rir": "1",
        "muscle": "Mid-Back Thickness",
        "diagram": "chestRow",
        "cues": [
          "Chest-supported machine or incline-bench dumbbell row so your lower back isn't fatigued after this morning's run.",
          "Let shoulder blades protract (stretch forward) at the bottom.",
          "Pull elbows back and squeeze for a full second."
        ],
        "tutorialQuery": "chest supported row proper form",
        "shortsQuery": "chest supported row form #shorts"
      },
      {
        "name": "Cable Lateral Raises",
        "setsReps": "4 × 12–15",
        "subNote": "Rest 60–90 sec",
        "rir": "0–1",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Pulley around wrist/mid-thigh height, grab handle or cuff across your body, step out so there's tension from the start.",
          "Sweep your arm out toward the wall rather than shrugging up.",
          "Stop just above shoulder height and control the lower."
        ],
        "tutorialQuery": "cable lateral raise proper form",
        "shortsQuery": "cable lateral raise form #shorts"
      },
      {
        "name": "2-Hand Low Cable Curls (\"Cave Curls\")",
        "setsReps": "3–4 × 10–12",
        "subNote": "Arm finisher superset 5A",
        "rir": "0–1",
        "superset": "Superset · 3–4 rounds (1/2)",
        "muscle": "Biceps",
        "diagram": "hammerCurl",
        "cues": [
          "EZ-curl or straight bar on the low pulley; one small step forward so the cable pulls slightly behind your torso at the bottom for a deep stretch.",
          "Pin elbows slightly in front of your ribs.",
          "Squeeze hard for 1 second at the top, then straight into overhead extensions."
        ],
        "tutorialQuery": "low cable curl proper form stretch",
        "shortsQuery": "cable curl form #shorts"
      },
      {
        "name": "Overhead Cable Triceps Extensions (Rope or EZ-Bar)",
        "setsReps": "3–4 × 10–12",
        "subNote": "Rest 90 sec after both moves, then repeat",
        "rir": "0–1",
        "superset": "Superset · 3–4 rounds (2/2)",
        "muscle": "Triceps (Long Head)",
        "diagram": "overheadTri",
        "cues": [
          "Pulley around hip/waist height, face away, lean forward slightly.",
          "Let elbows bend fully behind your head for a deep long-head stretch.",
          "Lock out smoothly; rest 90 seconds after the pair, then repeat."
        ],
        "tutorialQuery": "cable overhead triceps extension proper form",
        "shortsQuery": "overhead cable triceps extension form #shorts"
      },
      {
        "name": "Rope Hammer Curls (Optional Burnout)",
        "setsReps": "2 × 12–15",
        "subNote": "Only if you still have gas · 30 sec rest",
        "rir": "0",
        "technique": "Optional burnout",
        "muscle": "Brachialis & Forearms",
        "diagram": "hammerCurl",
        "cues": [
          "Neutral thumbs-up grip, elbows pinned to ribs.",
          "Top off forearm/brachialis fullness; skip it if the superset already emptied the tank."
        ],
        "tutorialQuery": "cable rope hammer curls proper form",
        "shortsQuery": "rope hammer curls form #shorts"
      }
    ]
  },
  {
    "dayNum": 6,
    "tabLabel": "Sun",
    "tabSub": "Lower B+A",
    "kicker": "Day 6 · Sunday, Dec 13",
    "title": "Heavy Glute & Legs — Lower B + Lower A Hybrid",
    "intensity": "hard",
    "note": "Make-up session for missed Friday Lower B. Focus: glute hypertrophy, heavy posterior chain, V-taper shoulder volume. RPE 8.5–9 on top sets (1–2 RIR). Warm-up (8–10 min): push-ups 2–3 × 15–20 easy, bodyweight deep squats 1 × 10 (2-sec pause), reverse lunges 1 × 10/leg, glute bridges 1 × 15. Next lower lift in 48–72 hrs (Wed/Thu); tomorrow's run easy/conversational.",
    "exercises": [
      {
        "name": "Barbell Back Squat (High-Bar or Safety Bar)",
        "setsReps": "4 × 5–7",
        "rir": "1–2",
        "muscle": "Quads & Glutes",
        "diagram": "squat",
        "cues": [
          "2–3 ramp-up sets first.",
          "Controlled 2-sec eccentric, hard brace.",
          "Rest 3 min."
        ],
        "tutorialQuery": "Barbell Back Squat (High-Bar or Safety Bar) proper form",
        "shortsQuery": "Barbell Back Squat (High-Bar or Safety Bar) form #shorts",
        "subNote": "3 min rest"
      },
      {
        "name": "Barbell Hip Thrust",
        "setsReps": "4 × 8–10",
        "rir": "1–2",
        "muscle": "Glutes",
        "diagram": "hipThrust",
        "cues": [
          "Ribs down, chin tucked.",
          "1-sec pause at full lockout.",
          "Rest 2.5 min."
        ],
        "tutorialQuery": "Barbell Hip Thrust proper form",
        "shortsQuery": "Barbell Hip Thrust form #shorts",
        "subNote": "2.5 min rest"
      },
      {
        "name": "Romanian Deadlift (RDL)",
        "setsReps": "3 × 8–10",
        "rir": "1–2",
        "muscle": "Hamstrings & Glutes",
        "diagram": "rdl",
        "cues": [
          "Hinge until hips stop moving back (mid-shin).",
          "Deep hamstring/glute stretch.",
          "Rest 2.5 min."
        ],
        "tutorialQuery": "Romanian Deadlift (RDL) proper form",
        "shortsQuery": "Romanian Deadlift (RDL) form #shorts",
        "subNote": "2.5 min rest"
      },
      {
        "name": "Bulgarian Split Squat (or Heavy Walking Lunges)",
        "setsReps": "3 × 8–10 / leg",
        "rir": "1–2",
        "muscle": "Glutes & Quads",
        "diagram": "splitSquat",
        "cues": [
          "Long stance + slight forward torso lean to bias glutes.",
          "Rest 90 sec."
        ],
        "tutorialQuery": "Bulgarian Split Squat (or Heavy Walking Lunges) proper form",
        "shortsQuery": "Bulgarian Split Squat (or Heavy Walking Lunges) form #shorts",
        "subNote": "90 sec rest"
      },
      {
        "name": "Seated or Lying Leg Curl",
        "setsReps": "3 × 10–12 + drop set",
        "rir": "0–1",
        "muscle": "Hamstrings",
        "diagram": "legCurl",
        "cues": [
          "Drop weight ~25% on the final set and rep to near-failure.",
          "Rest 90 sec."
        ],
        "tutorialQuery": "Seated or Lying Leg Curl proper form",
        "shortsQuery": "Seated or Lying Leg Curl form #shorts",
        "subNote": "90 sec rest",
        "technique": "Drop set"
      },
      {
        "name": "Standing Calf Raises",
        "setsReps": "4 × 10–15",
        "rir": "1–2",
        "muscle": "Calves",
        "diagram": "calfRaise",
        "cues": [
          "Heavy load.",
          "2-sec pause in full bottom stretch.",
          "Rest 60 sec."
        ],
        "tutorialQuery": "Standing Calf Raises proper form",
        "shortsQuery": "Standing Calf Raises form #shorts",
        "subNote": "60 sec rest"
      },
      {
        "name": "Cable Lateral Raises",
        "setsReps": "4 × 12–15",
        "rir": "0–1",
        "muscle": "Side Delts",
        "diagram": "lateralRaise",
        "cues": [
          "Strict form, lead with elbows.",
          "Straight into rear delt flyes."
        ],
        "tutorialQuery": "Cable Lateral Raises proper form",
        "shortsQuery": "Cable Lateral Raises form #shorts",
        "superset": "Superset 7a"
      },
      {
        "name": "Rear Delt Flyes",
        "setsReps": "4 × 12–15",
        "rir": "0–1",
        "muscle": "Rear Delts",
        "diagram": "rearDelt",
        "cues": [
          "Pair directly after lateral raises.",
          "Rest 60 sec after the pair."
        ],
        "tutorialQuery": "Rear Delt Flyes proper form",
        "shortsQuery": "Rear Delt Flyes form #shorts",
        "subNote": "60 sec rest after pair",
        "superset": "Superset 7b"
      }
    ]
  }
];
