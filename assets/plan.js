// Training plan data
    function ytSearch(query) {
      return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    }

    const PLAN = [
      {
        dayNum: 1,
        tabLabel: "Day 1",
        tabSub: "Upper A",
        kicker: "Day 1 · Weekday",
        title: "Upper A — Chest & Outer Pull-Ups",
        optional: false,
        exercises: [
          {
            name: "Wide Overhand Pull-Ups",
            setsReps: "4–5 × 3–4",
            subNote: "Submaximal, crisp form, 90–120s rest",
            muscle: "Lats & Width",
            diagram: "widePullup",
            cues: [
              "Start every rep from a full dead-hang stretch to take advantage of your 6'5\" wingspan.",
              "Drive your elbows down toward your ribs instead of shrugging your shoulders up.",
              "Stop 1–2 reps before failure so all 4–5 cluster sets stay crisp and explosive."
            ],
            tutorialQuery: "proper form wide grip pull up jeff nippard",
            shortsQuery: "wide grip pull up form #shorts"
          },
          {
            name: "30° Incline Dumbbell or Barbell Press",
            setsReps: "4 × 8–10",
            muscle: "Upper Chest",
            diagram: "inclinePress",
            cues: [
              "Set the bench to 30° (two notches up) so the load hits your upper chest shelf instead of front delts.",
              "Tuck elbows ~45° from your torso and keep forearms stacked vertically under the weight.",
              "Lower for a controlled 2-second eccentric to a deep chest stretch before pressing."
            ],
            tutorialQuery: "proper form incline dumbbell press jeff nippard",
            shortsQuery: "incline dumbbell press form #shorts"
          },
          {
            name: "Close / Neutral-Grip Lat Pulldown",
            setsReps: "3 × 8–12",
            subNote: "Push stack weight up",
            muscle: "Lower Lats",
            diagram: "latPulldown",
            cues: [
              "Use a shoulder-width neutral handle (palms facing each other) and let your shoulders rise for a full top stretch.",
              "Keep a slight ~15° torso lean and pull the handle down to your upper chest.",
              "Control the stack on the way up—don't let momentum swing your torso."
            ],
            tutorialQuery: "neutral grip lat pulldown proper form",
            shortsQuery: "close neutral grip lat pulldown form #shorts"
          },
          {
            name: "Flat Machine Chest Press",
            setsReps: "3 × 8–12",
            muscle: "Mid Chest",
            diagram: "flatPress",
            cues: [
              "Adjust the seat so the handles align with your mid-chest rather than your shoulders.",
              "Pin your shoulder blades back into the pad and keep your chest tall throughout.",
              "Because the machine is stable, push these sets close to failure safely."
            ],
            tutorialQuery: "machine chest press proper form",
            shortsQuery: "machine chest press form #shorts"
          },
          {
            name: "Dumbbell Lateral Raises",
            setsReps: "4 × 12–15",
            muscle: "Side Delts",
            diagram: "lateralRaise",
            cues: [
              "Raise your arms slightly forward (~30° scapular plane) rather than dead out to the sides.",
              "Lead with your elbows and reach outward—think 'pushing the dumbbells to the side walls.'",
              "Lower slowly over 2 seconds; avoid using lower-back momentum."
            ],
            tutorialQuery: "dumbbell lateral raise proper form jeff nippard",
            shortsQuery: "dumbbell lateral raise form #shorts"
          },
          {
            name: "Cable Overhead Triceps Extension",
            setsReps: "3 × 10–12",
            muscle: "Triceps (Long Head)",
            diagram: "overheadTri",
            cues: [
              "Keep your upper arms angled up and slightly behind your ears for maximum long-head stretch.",
              "Let your forearms fold all the way back behind your head before extending.",
              "Keep your elbows locked in place—only the elbow joint should move."
            ],
            tutorialQuery: "cable overhead triceps extension proper form",
            shortsQuery: "overhead cable triceps extension form #shorts",
            reelUrl: "https://www.instagram.com/reel/DXAZuSOCsCT/"
          }
        ]
      },
      {
        dayNum: 2,
        tabLabel: "Day 2",
        tabSub: "Lower A",
        kicker: "Day 2 · Weekday",
        title: "Lower A — Glutes & Posterior Chain",
        optional: false,
        exercises: [
          {
            name: "Romanian Deadlift (RDL)",
            setsReps: "4 × 8–10",
            muscle: "Hamstrings & Glutes",
            diagram: "rdl",
            cues: [
              "Unlock your knees slightly and push your hips straight back toward the wall behind you.",
              "Keep the bar or dumbbells skimming your thighs and shins with a flat, braced back.",
              "Stop the descent as soon as your hips stop moving backward (usually mid-shin) and drive hips forward."
            ],
            tutorialQuery: "romanian deadlift proper form jeff nippard",
            shortsQuery: "romanian deadlift form #shorts"
          },
          {
            name: "Bulgarian Split Squat",
            setsReps: "3 × 10 / leg",
            muscle: "Glutes & Quads",
            diagram: "splitSquat",
            cues: [
              "Take a moderately long stride and hinge your torso slightly forward to bias your glutes.",
              "Drop your back knee down and slightly back while keeping your front shin mostly vertical.",
              "Drive through the whole front foot without bouncing off the bottom."
            ],
            tutorialQuery: "bulgarian split squat proper form glute bias",
            shortsQuery: "bulgarian split squat form #shorts"
          },
          {
            name: "Seated or Lying Leg Curl",
            setsReps: "3 × 10–12",
            muscle: "Hamstrings",
            diagram: "legCurl",
            cues: [
              "Align the machine's pivot point with your knee joint and lock the thigh pad down tight.",
              "Curl explosively to a full squeeze, then resist the weight for a 2–3 second lowering phase.",
              "Keep your hips glued to the seat/pad—don't lift your butt to finish a rep."
            ],
            tutorialQuery: "seated leg curl proper form",
            shortsQuery: "seated leg curl form #shorts"
          },
          {
            name: "Standing Calf Raises",
            setsReps: "4 × 12–15",
            muscle: "Calves",
            diagram: "calfRaise",
            cues: [
              "Drop your heels all the way into a deep bottom stretch and hold for a full 2-second pause.",
              "Press straight up onto the balls of your big toes without bouncing.",
              "Great for Achilles resilience alongside your 30–50 mpw running volume."
            ],
            tutorialQuery: "standing calf raise proper form",
            shortsQuery: "standing calf raise form #shorts"
          },
          {
            name: "Hanging Leg Raises / Core Circuit",
            setsReps: "3 rounds",
            muscle: "Core",
            diagram: "hangingLegRaise",
            cues: [
              "Actively curl your pelvis upward toward your ribs rather than just swinging your legs.",
              "Lower your legs under control to eliminate momentum between reps.",
              "Bend your knees slightly if needed to keep tension squarely on your abs."
            ],
            tutorialQuery: "hanging leg raise proper form abs",
            shortsQuery: "hanging leg raise form #shorts"
          }
        ]
      },
      {
        dayNum: 3,
        tabLabel: "Day 3",
        tabSub: "Upper B (Opt)",
        kicker: "Day 3 · Optional Weekday",
        title: "Upper B — Shoulders & Arms",
        optional: true,
        exercises: [
          {
            name: "Seated Overhead Dumbbell Press",
            setsReps: "4 × 8–10",
            muscle: "Shoulders",
            diagram: "ohp",
            cues: [
              "Set the bench one notch below vertical (~80°) so your shoulders press comfortably without lower-back arch.",
              "Keep your elbows slightly in front of your torso (scapular plane) rather than flared straight out.",
              "Lower the dumbbells to ear/chin level and press smoothly overhead."
            ],
            tutorialQuery: "seated overhead dumbbell press proper form",
            shortsQuery: "seated dumbbell shoulder press form #shorts"
          },
          {
            name: "Chest-Supported Row",
            setsReps: "3 × 10–12",
            muscle: "Upper Back",
            diagram: "chestRow",
            cues: [
              "Keep your sternum glued to the pad so your lower back gets zero fatigue.",
              "Let your shoulder blades protract forward at the bottom for a full upper-back stretch.",
              "Pull your elbows back and squeeze your shoulder blades together for a beat."
            ],
            tutorialQuery: "chest supported row proper form",
            shortsQuery: "chest supported row form #shorts"
          },
          {
            name: "Underhand (Supinated) Lat Pulldown",
            setsReps: "3 × 10–12",
            muscle: "Lats & Biceps",
            diagram: "latPulldown",
            cues: [
              "Take a shoulder-width palms-facing-you grip to recruit both lower lats and biceps.",
              "Drive your elbows straight down in front of your torso toward your hips.",
              "Reach all the way up at the top for a full lat stretch on every rep."
            ],
            tutorialQuery: "underhand supinated lat pulldown proper form",
            shortsQuery: "underhand lat pulldown form #shorts"
          },
          {
            name: "Incline Dumbbell Curls",
            setsReps: "3 × 10–12",
            muscle: "Biceps (Long Head)",
            diagram: "inclineCurl",
            cues: [
              "Set the bench to 45° and let your arms hang straight down behind your torso.",
              "Keep your elbows pinned back—don't let them swing forward as you curl up.",
              "Fully extend your arms at the bottom to maximize the long-head stretch."
            ],
            tutorialQuery: "incline dumbbell curl proper form jeff nippard",
            shortsQuery: "incline dumbbell curl form #shorts"
          },
          {
            name: "Rope Triceps Pushdowns",
            setsReps: "3 × 12–15",
            muscle: "Triceps",
            diagram: "ropePushdown",
            cues: [
              "Stand slightly back from the stack with a subtle forward lean and elbows pinned to your sides.",
              "Push down and flare the rope ends apart at the bottom for a hard triceps lockout.",
              "Control the return until your forearms are just past parallel to the floor."
            ],
            tutorialQuery: "rope triceps pushdown proper form",
            shortsQuery: "rope triceps pushdown form #shorts"
          }
        ]
      },
      {
        dayNum: 4,
        tabLabel: "Day 4",
        tabSub: "Lower B (Sat)",
        kicker: "Day 4 · Saturday",
        title: "Lower B — Quads, Glutes & Rear Delts",
        optional: false,
        exercises: [
          {
            name: "Barbell Back Squat or Hack Squat",
            setsReps: "3 × 8–10",
            muscle: "Quads & Glutes",
            diagram: "squat",
            cues: [
              "At 6'5\" with long femurs, a slight heel elevation (lifting shoes or small plates) or Hack Squat makes depth much cleaner.",
              "Brace your core before descending and keep the bar tracking over mid-foot.",
              "Control the descent smoothly and drive up without letting your knees cave in."
            ],
            tutorialQuery: "barbell squat hack squat proper form tall lifters",
            shortsQuery: "hack squat form #shorts"
          },
          {
            name: "Barbell Hip Thrust / Glute Bridge",
            setsReps: "4 × 8–12",
            muscle: "Glutes",
            diagram: "hipThrust",
            cues: [
              "Position your feet so your shins are vertical (90° knee angle) at the top of the lift.",
              "Keep your chin tucked and ribs down—extend through your hips, not your lower back.",
              "Hold a hard 1-second glute squeeze at full lockout on every rep."
            ],
            tutorialQuery: "barbell hip thrust proper form",
            shortsQuery: "barbell hip thrust form #shorts"
          },
          {
            name: "Walking Lunges",
            setsReps: "3 × 10 / leg",
            muscle: "Glutes & Quads",
            diagram: "walkingLunge",
            cues: [
              "Take long, steady strides to challenge single-leg stability and glute stretch.",
              "Gently kiss your back knee to the floor (or hover 1 inch above) on each step.",
              "Push through your front heel to step smoothly into the next rep."
            ],
            tutorialQuery: "dumbbell walking lunges proper form",
            shortsQuery: "walking lunges form #shorts"
          },
          {
            name: "Rear Delt Cable Flyes or Face Pulls",
            setsReps: "4 × 12–15",
            muscle: "Rear Delts & Posture",
            diagram: "rearDelt",
            cues: [
              "Set the cable at shoulder height and sweep your arms wide with a slight elbow bend.",
              "Keep your traps relaxed and down—focus on moving the weight with the backs of your shoulders.",
              "Pause briefly at peak contraction before returning slowly."
            ],
            tutorialQuery: "rear delt cable flyes face pulls proper form",
            shortsQuery: "cable rear delt fly form #shorts"
          },
          {
            name: "Dumbbell Lateral Raises",
            setsReps: "3 × 15–20",
            muscle: "Side Delts",
            diagram: "lateralRaise",
            cues: [
              "Use a slightly lighter weight than Day 1 and chase a clean, high-rep side-delt burn.",
              "Keep constant tension—stop just short of resting the dumbbells on your thighs at the bottom.",
              "Maintain a smooth tempo with zero body English."
            ],
            tutorialQuery: "dumbbell lateral raise proper form",
            shortsQuery: "lateral raises form #shorts"
          }
        ]
      },
      {
        dayNum: 5,
        tabLabel: "Day 5",
        tabSub: "Upper C (Sun)",
        kicker: "Day 5 · Sunday",
        title: "Upper C — Neutral Pull-Ups & Upper Chest",
        optional: false,
        exercises: [
          {
            name: "Neutral-Grip Pull-Ups (Palms Facing In)",
            setsReps: "4 × 6–10",
            muscle: "Lats & Brachialis",
            diagram: "neutralPullup",
            cues: [
              "Grip parallel handles with palms facing each other and pull your chest toward the bar.",
              "Control a full 2-second eccentric all the way to a dead hang on every rep.",
              "Once you hit 4×10–12 clean reps, add a 10–15 lb dumbbell between your feet."
            ],
            tutorialQuery: "neutral grip pull up proper form",
            shortsQuery: "neutral grip pull up form #shorts"
          },
          {
            name: "Incline Barbell or Smith Press",
            setsReps: "4 × 8–10",
            muscle: "Upper Chest",
            diagram: "inclinePress",
            cues: [
              "Lower the bar with control to your upper chest just below the collarbone.",
              "Keep your wrists stacked over your elbows and feet planted firmly for leg drive.",
              "Press smoothly without bouncing off your chest."
            ],
            tutorialQuery: "incline barbell press smith machine proper form",
            shortsQuery: "incline barbell press form #shorts"
          },
          {
            name: "Wide-Grip Lat Pulldown",
            setsReps: "3 × 8–12",
            subNote: "Full stretch at top",
            muscle: "Upper Lats",
            diagram: "latPulldown",
            cues: [
              "Take a grip ~1.5× shoulder width and allow a full overhead stretch at the top.",
              "Depress your shoulder blades first, then drive your elbows down toward your sides.",
              "Pull to your upper chest/clavicle without leaning excessively backward."
            ],
            tutorialQuery: "wide grip lat pulldown proper form jeff nippard",
            shortsQuery: "wide grip lat pulldown form #shorts"
          },
          {
            name: "Rope Hammer Curls",
            setsReps: "3 × 10–12",
            muscle: "Forearms & Brachialis",
            diagram: "hammerCurl",
            cues: [
              "Keep a neutral thumbs-up grip throughout to target forearm thickness and the brachialis.",
              "Pin your elbows to your ribs and curl smoothly toward your shoulders.",
              "Control the lowering phase all the way down for constant cable tension."
            ],
            tutorialQuery: "cable rope hammer curls proper form",
            shortsQuery: "rope hammer curls form #shorts"
          },
          {
            name: "Dumbbell Lateral Raises",
            setsReps: "3 × 12–15",
            muscle: "Side Delts",
            diagram: "lateralRaise",
            cues: [
              "Third side-delt touch of the week—keep form strict to round out your shoulder caps.",
              "Raise in the 30° scapular plane with soft elbows and level wrists.",
              "Pause briefly at shoulder height before lowering slowly."
            ],
            tutorialQuery: "dumbbell lateral raise proper form",
            shortsQuery: "dumbbell lateral raise form #shorts"
          }
        ]
      }
    ];
