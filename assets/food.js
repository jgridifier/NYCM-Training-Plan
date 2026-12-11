// Food log data. Add a new object to LOG for each day (newest last or first, order doesn't matter).
// Totals are computed from items; edit TARGETS to change the progress bars.
// Daily kcal target flexes by activity (3,400–3,500 is the weekly daily average):
// lift only ~3,150–3,350 · rest ~3,000–3,150 · run days ~3,500–3,750+.
// Protein 210g+ and fat ~85–95g hold steady; carbs are the sliding dial.
const TARGETS = { kcal: 3500, protein: [210, 250] };

const LOG = [
  {
    date: "2026-12-10",
    label: "Run day (~35 min morning run, target ~3,400–3,500 kcal)",
    items: [
      { name: "Plain Non-Fat Greek Yogurt", portion: "~9:50am post-run · 18 oz", kcal: 300, p: 51, c: 18, sugar: 0, f: 0, fiber: 0 },
      { name: "Cascadian Farm Fiber Cereal + Skim Milk", portion: "~9:50am · 1 cup cereal + 1 cup skim milk", kcal: 280, p: 13, c: 56, sugar: 8, f: 2, fiber: 9 },
      { name: "Espresso + Skim Milk", portion: "~10:00am · 1 shot + ~10 oz skim milk (standard)", kcal: 110, p: 10, c: 15, sugar: 0, f: 0, fiber: 0 },
      { name: "Double Chicken Bowl", portion: "~12:30pm lunch · brown rice, black beans, veggies, corn, pineapple, queso", kcal: 980, p: 82, c: 104, sugar: 5, f: 27, fiber: 12 },
      { name: "Plain Non-Fat Greek Yogurt (rest of tub)", portion: "~5:30pm pre-decorating · 14 oz", kcal: 233, p: 40, c: 14, sugar: 0, f: 0, fiber: 0 },
      { name: "Beer", portion: "1 regular beer", kcal: 150, p: 1, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Decorated Sugar Cookies", portion: "5 cookies (4 + 1 chocolate)", kcal: 875, p: 10, c: 140, sugar: 85, f: 35, fiber: 2 },
      { name: "Crackers", portion: "1 handful", kcal: 130, p: 2, c: 20, sugar: 0, f: 4, fiber: 1 },
      { name: "Prosciutto and Cheese", portion: "~2 oz prosciutto + ~1 oz cheese", kcal: 225, p: 19, c: 2, sugar: 0, f: 15, fiber: 0 },
      { name: "Grapes", portion: "a couple", kcal: 10, p: 0, c: 3, sugar: 0, f: 0, fiber: 0 },
      { name: "Fairlife 2% Milk", portion: "~11:30pm · ⅓ of 52 oz bottle (~17 oz)", kcal: 260, p: 28, c: 13, sugar: 0, f: 10, fiber: 0 }
    ],
    notes: [
      "Run day, Christmas cookie decorating after work. Final ~3,553 kcal / 256g protein — calories just over the run-day target, protein above range.",
      "Added sugar ~98g (cookies 85g + cereal 8g) — the cookie night was planned and absorbed by keeping the rest of the day clean; fat 93g inside cap.",
      "Fiber ~24g. Pretzels mentioned pre-decorating but never confirmed eaten — not logged."
    ]
  },
  {
    date: "2026-12-09",
    label: "Lift only · no run (target 3,150–3,350 kcal)",
    items: [
      { name: "Plain Non-Fat Greek Yogurt (Whole Foods)", portion: "16 oz (½ of 32 oz tub)", kcal: 267, p: 45, c: 16, sugar: 0, f: 0, fiber: 0 },
      { name: "Honey", portion: "2 Tbsp", kcal: 128, p: 0, c: 34, sugar: 34, f: 0, fiber: 0 },
      { name: "Espresso + Whole Milk", portion: "1 shot + 1 cup (8 oz) whole milk", kcal: 155, p: 8, c: 12, sugar: 0, f: 8, fiber: 0 },
      { name: "Single Chicken Bowl", portion: "1 bowl · brown rice, black beans, veggies, extra corn, pineapple, medium salsa, big scoop queso", kcal: 960, p: 52, c: 112, sugar: 6, f: 31, fiber: 13 },
      { name: "Meatballs (holiday party)", portion: "5 cocktail meatballs in sauce", kcal: 400, p: 25, c: 15, sugar: 10, f: 30, fiber: 1 },
      { name: "Caprese Skewers (holiday party)", portion: "2 skewers · cherry tomato, mozzarella, basil, balsamic glaze", kcal: 180, p: 10, c: 8, sugar: 6, f: 10, fiber: 1 },
      { name: "Chips with Guacamole", portion: "2 chips with guac", kcal: 80, p: 1, c: 6, sugar: 0, f: 6, fiber: 2 },
      { name: "NA IPA", portion: "2 cans", kcal: 130, p: 1, c: 26, sugar: 0, f: 0, fiber: 0 },
      { name: "Diet Coke", portion: "1 can", kcal: 0, p: 0, c: 0, sugar: 0, f: 0, fiber: 0 },
      { name: "Fairlife 2% Milk", portion: "⅓ of 52 oz bottle (~17 oz)", kcal: 260, p: 28, c: 13, sugar: 0, f: 10, fiber: 0 },
      { name: "Greek Yogurt (other half of tub)", portion: "16 oz plain non-fat Greek yogurt", kcal: 267, p: 45, c: 16, sugar: 0, f: 0, fiber: 0 },
      { name: "Oatmeal + Protein Powder", portion: "1 cup dry oats + 1 scoop protein powder", kcal: 420, p: 34, c: 57, sugar: 0, f: 6, fiber: 8 }
    ],
    notes: [
      "Lift-only day, no run (also no run Dec 8): adjusted target 3,150–3,350 kcal. Final ~3,247 kcal / 249g protein — in range, protein at top of target.",
      "Fat ~101g and added sugar ~56g both over cap: breakfast honey (34g sugar) plus holiday-party meatballs/caprese/queso did the damage. Evening close-out (yogurt + oatmeal) was kept lean on purpose; protein prioritized per plan.",
      "Fiber now tracked: ~25g today. Beans and oats carry it; ~40g/day floor under consideration."
    ]
  },
  {
    date: "2026-12-08",
    label: "Post-lift day",
    items: [
      { name: "Lifeway Black Cherry Kefir", portion: "32 oz (full bottle)", kcal: 560, p: 40, c: 80, sugar: 48, f: 8, fiber: 0 },
      { name: "Whole Foods Classic Egg Salad", portion: "~0.28 lb (½ container)", kcal: 305, p: 12, c: 3, sugar: 0, f: 27, fiber: 0 },
      { name: "Espresso + Fat-Free Milk", portion: "1 shot + ~10 oz milk", kcal: 110, p: 10.5, c: 15, sugar: 0, f: 0, fiber: 0 },
      { name: "Double Chicken Bowl", portion: "1 full bowl · brown rice, black beans, veggies, corn, pineapple, queso", kcal: 1040, p: 82, c: 108, sugar: 5, f: 33, fiber: 12 },
      { name: "Chicken Tenders", portion: "3 pieces", kcal: 360, p: 26, c: 22, sugar: 1, f: 18, fiber: 2 },
      { name: "2 Athletic Brewing NA Beers + ½ Southern Tier Bourbon Beer + Diet Coke", portion: "2 cans + 6 oz + 1 glass", kcal: 290, p: 3, c: 40, sugar: 2, f: 0, fiber: 2 },
      { name: "Casein Protein Powder + Plain Oats + Vanilla Extract", portion: "1.5–2 scoops + 1 cup dry oats", kcal: 510, p: 52, c: 59, sugar: 0, f: 6.5, fiber: 8 },
      { name: "2% Reduced-Fat Milk (Fairlife 2%)", portion: "14 oz bottle", kcal: 210, p: 23, c: 10.5, sugar: 0, f: 8, fiber: 0 },
      { name: "Pure Maple Syrup", portion: "1 Tbsp", kcal: 52, p: 0, c: 13, sugar: 12, f: 0, fiber: 0 }
    ],
    notes: [
      "Calories (~3,437 kcal) land right on the ~3,500 kcal target, with big overnight amino acid coverage from the casein and milk.",
      "Added sugar (~68 g) runs high today because of the full bottle of flavored kefir plus tonight's maple syrup. The syrup after lifting is fine; aim for ~20–30 g tomorrow.",
      "Maple syrup math: 1 Tbsp ≈ 52 kcal, 13 g carbs, 12 g added sugar. A 2 Tbsp pour doubles that."
    ]
  }
];
