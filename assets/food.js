// Food log data. Add a new object to LOG for each day (newest last or first, order doesn't matter).
// Totals are computed from items; edit TARGETS to change the progress bars.
const TARGETS = { kcal: 3500, protein: [210, 250] };

const LOG = [
  {
    date: "2026-12-09",
    label: "",
    items: [
      { name: "Plain Non-Fat Greek Yogurt (Whole Foods)", portion: "16 oz (\u00bd of 32 oz tub)", kcal: 267, p: 45, c: 16, sugar: 0, f: 0 },
      { name: "Honey", portion: "2 Tbsp", kcal: 128, p: 0, c: 34, sugar: 34, f: 0 },
      { name: "Espresso + Whole Milk", portion: "1 shot + 1 cup (8 oz) whole milk", kcal: 155, p: 8, c: 12, sugar: 0, f: 8 }
    ],
    notes: []
  },
  {
    date: "2026-12-08",
    label: "Post-lift day",
    items: [
      { name: "Lifeway Black Cherry Kefir", portion: "32 oz (full bottle)", kcal: 560, p: 40, c: 80, sugar: 48, f: 8 },
      { name: "Whole Foods Classic Egg Salad", portion: "~0.28 lb (½ container)", kcal: 305, p: 12, c: 3, sugar: 0, f: 27 },
      { name: "Espresso + Fat-Free Milk", portion: "1 shot + ~10 oz milk", kcal: 110, p: 10.5, c: 15, sugar: 0, f: 0 },
      { name: "Double Chicken Bowl", portion: "1 full bowl · brown rice, black beans, veggies, corn, pineapple, queso", kcal: 1040, p: 82, c: 108, sugar: 5, f: 33 },
      { name: "Chicken Tenders", portion: "3 pieces", kcal: 360, p: 26, c: 22, sugar: 1, f: 18 },
      { name: "2 Athletic Brewing NA Beers + ½ Southern Tier Bourbon Beer + Diet Coke", portion: "2 cans + 6 oz + 1 glass", kcal: 290, p: 3, c: 40, sugar: 2, f: 0 },
      { name: "Casein Protein Powder + Plain Oats + Vanilla Extract", portion: "1.5–2 scoops + 1 cup dry oats", kcal: 510, p: 52, c: 59, sugar: 0, f: 6.5 },
      { name: "2% Reduced-Fat Milk (Fairlife 2%)", portion: "14 oz bottle", kcal: 210, p: 23, c: 10.5, sugar: 0, f: 8 },
      { name: "Pure Maple Syrup", portion: "1 Tbsp", kcal: 52, p: 0, c: 13, sugar: 12, f: 0 }
    ],
    notes: [
      "Calories (~3,437 kcal) land right on the ~3,500 kcal target, with big overnight amino acid coverage from the casein and milk.",
      "Added sugar (~68 g) runs high today because of the full bottle of flavored kefir plus tonight's maple syrup. The syrup after lifting is fine; aim for ~20–30 g tomorrow.",
      "Maple syrup math: 1 Tbsp ≈ 52 kcal, 13 g carbs, 12 g added sugar. A 2 Tbsp pour doubles that."
    ]
  }
];
