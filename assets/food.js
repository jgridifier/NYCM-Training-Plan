// Food log data. Add a new object to LOG for each day (newest last or first, order doesn't matter).
// Totals are computed from items; edit TARGETS to change the progress bars.
// Targets are dated: each day is judged by the first entry whose `from` is on or before it,
// so older days keep the ranges they were logged against. Goals are described in README.md.
// From 2026-12-22 (boot, no running, ~185 lb): one daily range, no per-day "(target …)" needed in labels.
// When cleared to run, add a new entry on top; roughly +100 kcal per mile run that day.
const TARGETS = [
  { from: "2026-12-22", kcal: [2900, 3100], protein: [185, 200], fatCap: 85, carbs: [330, 400], sugarCap: 45, fiberFloor: 35 },
  { from: "2000-01-01", kcal: [3400, 3500], protein: [210, 250], fatCap: 80, sugarCap: 45, fiberFloor: 40 },
];

const LOG = [
  {
    date: "2027-01-01",
    label: "Rest (foot-safe)",
    items: [
      { name: "Broad Nosh Egg Bagel Sandwich", portion: "midday · egg bagel, 2 eggs, onion, ham, Russian dressing", kcal: 650, p: 35, c: 56, sugar: 8, f: 27, fiber: 3 },
      { name: "English Muffin", portion: "midday · 3/4, plain", kcal: 98, p: 4, c: 19, sugar: 2, f: 1, fiber: 2 },
      { name: "Baguette Bites with Cream Cheese and Cucumber", portion: "afternoon · 14 bites", kcal: 630, p: 14, c: 70, sugar: 4, f: 21, fiber: 3 },
      { name: "Ninja Creami Greek Yogurt Blueberry Ice Cream", portion: "evening · half of batch (2/5 tub yogurt, sugar-free vanilla Jell-O, 2% Fairlife, blueberries)", kcal: 280, p: 30, c: 32, sugar: 0, f: 3, fiber: 2 },
      { name: "Jin Ramen Kimchi Ramen", portion: "dinner · about 80% of bowl", kcal: 680, p: 36, c: 72, sugar: 4, f: 24, fiber: 5 },
      { name: "Ninja Creami Greek Yogurt Blueberry Ice Cream", portion: "night · second half of batch", kcal: 280, p: 30, c: 32, sugar: 0, f: 3, fiber: 2 },
      { name: "Mango Coconut Lassi Creami", portion: "night · couple bites", kcal: 60, p: 7, c: 5, sugar: 0, f: 1, fiber: 0 }
    ],
    notes: ["Final 2,678 kcal / 156g protein / 80g fat / 18g added sugar."]
  },
  {
    date: "2026-12-31",
    label: "Rest (foot-safe)",
    items: [
      { name: "English Muffin", portion: "morning · plain", kcal: 130, p: 5, c: 25, sugar: 2, f: 1, fiber: 2 },
      { name: "Wegmans Greek Yogurt with Light Whipped Cream", portion: "morning · 1/4 tub non-fat, whipped cream", kcal: 195, p: 29, c: 11, sugar: 3, f: 3, fiber: 0 },
      { name: "Spicy Cumin Lamb Noodles in Soup, Xi'an Famous Foods", portion: "lunch · NS1 medium spicy, broth not finished", kcal: 1100, p: 50, c: 130, sugar: 5, f: 42, fiber: 8 },
      { name: "Magnolia Banana Pudding", portion: "afternoon · small", kcal: 350, p: 5, c: 45, sugar: 35, f: 16, fiber: 1 }
    ],
    notes: ["Final 1,775 kcal / 89g protein / 62g fat / 45g added sugar."]
  },
  {
    date: "2026-12-30",
    label: "Rest (foot-safe)",
    items: [
      { name: "Wegmans Greek Yogurt with Frozen Strawberries", portion: "morning · 1/5 tub non-fat, strawberries", kcal: 180, p: 24, c: 19, sugar: 0, f: 0, fiber: 2 },
      { name: "Half Wegmans Jalapeno Cheddar Bagel", portion: "morning · half bagel", kcal: 150, p: 6, c: 30, sugar: 4, f: 1, fiber: 2 },
      { name: "Half Wegmans Sausage Patty", portion: "morning · half patty", kcal: 110, p: 6, c: 1, sugar: 0, f: 9, fiber: 0 },
      { name: "Fairlife Strawberry Protein Shake", portion: "lunch · Core Power bottle", kcal: 170, p: 26, c: 8, sugar: 3, f: 4, fiber: 1 },
      { name: "PopCorners Sweet Chili", portion: "lunch · small bag", kcal: 130, p: 1, c: 16, sugar: 2, f: 5, fiber: 1 },
      { name: "Snack Factory Everything Pretzel Crisps", portion: "lunch · 80% of bag", kcal: 280, p: 5, c: 45, sugar: 2, f: 8, fiber: 2 },
      { name: "Kee Mao Squid, Sala Thai", portion: "dinner · squid stir fry, est.", kcal: 350, p: 28, c: 30, sugar: 6, f: 14, fiber: 3 },
      { name: "Golden Puffs, Sala Thai", portion: "dinner · 2 pieces", kcal: 120, p: 3, c: 16, sugar: 2, f: 6, fiber: 1 },
      { name: "Rice, Sala Thai", portion: "dinner · 2/3 side", kcal: 270, p: 5, c: 60, sugar: 0, f: 1, fiber: 1 },
      { name: "Massaman Curry", portion: "dinner · 1/5 sister's, est.", kcal: 200, p: 8, c: 18, sugar: 5, f: 12, fiber: 2 },
      { name: "Chex Mix with White Chocolate Drizzle", portion: "evening · small handful", kcal: 110, p: 2, c: 18, sugar: 8, f: 4, fiber: 1 },
      { name: "Chex Mix with White Chocolate Drizzle", portion: "night · couple bites", kcal: 60, p: 1, c: 10, sugar: 5, f: 2, fiber: 0 },
      { name: "OWYN Pro Elite Protein Shake", portion: "night · 32g protein bottle", kcal: 200, p: 32, c: 9, sugar: 3, f: 6, fiber: 2 }
    ],
    notes: ["Final 2,330 kcal / 147g protein / 72g fat / 40g added sugar."]
  },
  {
    date: "2026-12-29",
    label: "Lift (foot-safe)",
    items: [
      { name: "English Muffin with Ham and Cheddar Spread", portion: "morning · muffin, ham, 2 Tbsp spread (label 90 kcal)", kcal: 310, p: 25, c: 30, sugar: 2, f: 10, fiber: 2 },
      { name: "Half Wegmans Jalapeno Bagel with Shaved Ham and Mustard", portion: "late morning · half bagel, ham, mustard", kcal: 240, p: 21, c: 32, sugar: 4, f: 3, fiber: 2 },
      { name: "Wegmans Greek Yogurt, Plain Non-Fat", portion: "late morning · 1/5 tub", kcal: 130, p: 23, c: 7, sugar: 0, f: 0, fiber: 0 },
      { name: "Premier Protein Bananas & Cream Shake", portion: "afternoon · 1 bottle", kcal: 160, p: 30, c: 5, sugar: 3, f: 3, fiber: 2 },
      { name: "Spinach Tomato Artichoke Pizza, Giuseppe's", portion: "afternoon · 1 small slice, 12-inch personal, est.", kcal: 230, p: 9, c: 28, sugar: 3, f: 8, fiber: 2 },
      { name: "Air Fried Sweet Potato with Cheese", portion: "afternoon · 1/2 large, cheese ~1 oz est.", kcal: 205, p: 7, c: 31, sugar: 0, f: 7, fiber: 4 },
      { name: "Wheat Thins and Cheddar Spread", portion: "afternoon · handful thins, 2 Tbsp spread", kcal: 230, p: 7, c: 24, sugar: 4, f: 12, fiber: 3 },
      { name: "Wegmans Greek Yogurt with Light Whipped Cream", portion: "afternoon · 1/5 tub non-fat, whipped cream", kcal: 160, p: 23, c: 9, sugar: 2, f: 2, fiber: 0 },
      { name: "Quaker Apple Cinnamon Rice Cake and Popcorn", portion: "afternoon · 1 rice cake, 1/2 cup popcorn", kcal: 85, p: 2, c: 17, sugar: 5, f: 1, fiber: 2 },
      { name: "Barilla Protein Pasta with Meatballs", portion: "dinner · rigatoni, 1 soy + 4 meatballs/sausage, sauce, parm, half caprese slice", kcal: 1040, p: 77, c: 115, sugar: 8, f: 28, fiber: 12 },
      { name: "King's Hawaiian Bun with Garlic Butter", portion: "dinner · 1 bun", kcal: 200, p: 4, c: 28, sugar: 9, f: 8, fiber: 1 },
      { name: "Rice Cakes with Wegmans Greek Yogurt", portion: "evening · 2 rice cakes, 1/5 tub non-fat", kcal: 220, p: 25, c: 31, sugar: 7, f: 0, fiber: 1 },
      { name: "Greek Yogurt with Chex Mix and Sugar Sprinkle", portion: "night · 1/5 tub non-fat, half handful Chex Mix, sugar sprinkle", kcal: 210, p: 25, c: 22, sugar: 9, f: 3, fiber: 1 }
    ],
    notes: ["Final 3,420 kcal / 278g protein / 85g fat / 56g added sugar."]
  },
  {
    date: "2026-12-28",
    label: "Lift (foot-safe)",
    items: [
      { name: "Sister's Homemade Cookie", portion: "morning · 1 cookie, est.", kcal: 200, p: 2, c: 28, sugar: 18, f: 9, fiber: 1 },
      { name: "Sausage Patty", portion: "morning · 1 patty, est.", kcal: 200, p: 9, c: 1, sugar: 1, f: 16, fiber: 0 },
      { name: "English Muffin with Shaved Ham", portion: "morning · 1 muffin, ham", kcal: 220, p: 20, c: 27, sugar: 4, f: 3, fiber: 2 },
      { name: "Bacon", portion: "morning · 1 piece", kcal: 50, p: 3, c: 0, sugar: 0, f: 4, fiber: 0 },
      { name: "Tenderloin, Mashed Potatoes, Cauliflower", portion: "lunch · 2 tenderloin pieces, large potatoes, cumin cauliflower, photo est.", kcal: 850, p: 72, c: 55, sugar: 5, f: 38, fiber: 7 },
      { name: "Wegmans Meatballs", portion: "afternoon · 5 meatballs, est.", kcal: 375, p: 25, c: 15, sugar: 3, f: 20, fiber: 2 },
      { name: "Sister's Homemade Cookies", portion: "afternoon · 3 cookies, est.", kcal: 600, p: 6, c: 84, sugar: 54, f: 27, fiber: 3 },
      { name: "Wegmans Meatballs", portion: "evening · 3 more, est.", kcal: 225, p: 15, c: 9, sugar: 2, f: 12, fiber: 1 },
      { name: "Shrimp in Red Sauce and Bread, Giuseppe's", portion: "dinner · 3 shrimp, 4 slices bread, est.", kcal: 420, p: 18, c: 64, sugar: 6, f: 8, fiber: 4 },
      { name: "Baked Haddock, Giuseppe's", portion: "dinner · haddock, 1/10 couscous, est.", kcal: 330, p: 42, c: 8, sugar: 1, f: 10, fiber: 1 },
      { name: "Bread and Drizzilicious", portion: "night · 1 slice bread, handful Drizzilicious", kcal: 175, p: 4, c: 32, sugar: 11, f: 3, fiber: 1 }
    ],
    notes: ["Final 3,645 kcal / 216g protein / 150g fat / 105g added sugar."]
  },
  {
    date: "2026-12-27",
    label: "Rest (foot-safe)",
    items: [
      { name: "Beef Tenderloin", portion: "early morning · 1 slice, ~4 oz, est.", kcal: 230, p: 32, c: 0, sugar: 0, f: 10, fiber: 0 },
      { name: "Fairlife Chocolate 2% Milk", portion: "early morning · 1/2 cup", kcal: 70, p: 7, c: 7, sugar: 3, f: 2, fiber: 1 },
      { name: "Carrots with Guacamole", portion: "morning · handful carrots, guac", kcal: 115, p: 2, c: 15, sugar: 0, f: 6, fiber: 5 },
      { name: "English Muffin with Shaved Ham and Light Strawberry Jelly", portion: "morning · 1 muffin, 1 Tbsp jam, ham on each half", kcal: 245, p: 20, c: 35, sugar: 8, f: 3, fiber: 2 },
      { name: "English Muffin, Plain", portion: "morning · 1 muffin", kcal: 130, p: 5, c: 25, sugar: 2, f: 1, fiber: 2 },
      { name: "Premier Protein Bananas & Cream Shake", portion: "midday · ~3/4 bottle (chunky, stopped)", kcal: 120, p: 23, c: 4, sugar: 2, f: 2, fiber: 1 },
      { name: "Tenderloin English Muffin Sandwich", portion: "lunch · ~6 oz tenderloin total, muffin, horseradish/mustard, photo est.", kcal: 525, p: 53, c: 27, sugar: 3, f: 20, fiber: 2 },
      { name: "Shrimp and Deviled Egg", portion: "lunch · 3 shrimp, 1 deviled egg half", kcal: 105, p: 9, c: 1, sugar: 0, f: 6, fiber: 0 },
      { name: "Greek Yogurt with Whipped Cream and Frozen Berries", portion: "afternoon · 1/4 tub, whipped cream, berries", kcal: 300, p: 32, c: 22, sugar: 5, f: 10, fiber: 3 },
      { name: "Peach Rings", portion: "afternoon · 4 rings", kcal: 55, p: 0, c: 14, sugar: 12, f: 0, fiber: 0 },
      { name: "Fried Pickles", portion: "evening · serving, est.", kcal: 300, p: 4, c: 28, sugar: 2, f: 16, fiber: 3 },
      { name: "Beer", portion: "evening · 1 beer", kcal: 110, p: 1, c: 6, sugar: 0, f: 0, fiber: 0 },
      { name: "Sister's Cauliflower with Cumin Cream", portion: "evening · serving, est.", kcal: 250, p: 7, c: 18, sugar: 3, f: 16, fiber: 5 },
      { name: "Sister's Homemade Cookies", portion: "evening · 2 cookies, est.", kcal: 400, p: 4, c: 56, sugar: 36, f: 18, fiber: 2 },
      { name: "Sister's Homemade Cookies", portion: "night · 3 more cookies, est.", kcal: 600, p: 6, c: 84, sugar: 54, f: 27, fiber: 3 }
    ],
    notes: ["Final 3,555 kcal / 205g protein / 137g fat / 130g added sugar."]
  },
  {
    date: "2026-12-26",
    label: "Lift (foot-safe)",
    items: [
      { name: "Half Bagel with Shaved Ham", portion: "breakfast · 1/2 bagel, generous layer ham (~3 oz)", kcal: 230, p: 20, c: 31, sugar: 4, f: 3, fiber: 2 },
      { name: "Banana", portion: "breakfast · 1/2 banana", kcal: 53, p: 1, c: 14, sugar: 0, f: 0, fiber: 2 },
      { name: "Filet with Horseradish Cream", portion: "late morning · 2 pieces, ~8 oz, photo est.", kcal: 460, p: 64, c: 2, sugar: 1, f: 18, fiber: 0 },
      { name: "Fairlife Chocolate Protein Shake", portion: "late morning · 30g protein bottle", kcal: 150, p: 30, c: 4, sugar: 0, f: 3, fiber: 1 },
      { name: "Shrimp", portion: "party · 2 shrimp", kcal: 20, p: 4, c: 0, sugar: 0, f: 0, fiber: 0 },
      { name: "Family Christmas Party Plate", portion: "lunch · ham, smokies, bacon dates, sausage+kraut, mac, potatoes, quinoa salad, fluff; ate it all", kcal: 1350, p: 65, c: 110, sugar: 25, f: 65, fiber: 8 },
      { name: "Ham and Cherry Tomatoes, Seconds", portion: "party · ~4 oz ham + tomatoes, est.", kcal: 210, p: 24, c: 6, sugar: 4, f: 7, fiber: 2 },
      { name: "Mashed Potatoes", portion: "party · 1 scoop, est.", kcal: 190, p: 3, c: 30, sugar: 2, f: 7, fiber: 3 },
      { name: "Christmas Sugar Cookie with Frosting", portion: "party · 1 cookie, est.", kcal: 175, p: 2, c: 28, sugar: 17, f: 7, fiber: 0 },
      { name: "Deviled Egg", portion: "party · 1 half, est.", kcal: 75, p: 3, c: 1, sugar: 0, f: 6, fiber: 0 },
      { name: "Crackers with Lobster Dip", portion: "party · 8 crackers, lighter lobster dip, est.", kcal: 170, p: 8, c: 20, sugar: 2, f: 7, fiber: 1 },
      { name: "Carrots with Guacamole", portion: "evening · ~20 oz carrots (half bag), spoonful guac", kcal: 285, p: 5, c: 58, sugar: 0, f: 5, fiber: 16 },
      { name: "Guacamole", portion: "evening · 1.5 spoonfuls", kcal: 85, p: 1, c: 5, sugar: 1, f: 8, fiber: 3 },
      { name: "Guacamole", portion: "evening · extra 1/2 spoonful", kcal: 28, p: 0, c: 2, sugar: 0, f: 3, fiber: 1 }
    ],
    notes: ["Final 3,481 kcal / 230g protein / 139g fat / 56g added sugar."]
  },
  {
    date: "2026-12-25",
    label: "Rest (foot-safe)",
    items: [
      { name: "Christmas Breakfast Plate", portion: "breakfast · cheese omelette, home fries w/ ketchup, scrapple slice, 1/2 pancake w/ whipped cream + syrup, photo est.", kcal: 970, p: 38, c: 55, sugar: 28, f: 45, fiber: 4 },
      { name: "Fairlife Chocolate 2% Milk", portion: "breakfast · tall glass, ~2 cups", kcal: 280, p: 26, c: 26, sugar: 12, f: 9, fiber: 2 },
      { name: "Breakfast Seconds", portion: "breakfast · piece of egg, more potatoes, 1/2 venison bacon, 1/2 pork bacon, est.", kcal: 275, p: 12, c: 20, sugar: 3, f: 14, fiber: 2 },
      { name: "Fairlife Chocolate 2% Milk", portion: "late morning · glass, ~1.5 cups", kcal: 210, p: 20, c: 20, sugar: 9, f: 7, fiber: 1 },
      { name: "Banana Bread", portion: "late morning · 1/2 slice, est.", kcal: 110, p: 2, c: 18, sugar: 11, f: 6, fiber: 1 },
      { name: "Christmas Dinner Plate", portion: "dinner · filet (~6 oz) w/ horseradish cream, mashed potatoes w/ bacon, green bean casserole, stuffed zucchini, photo est.", kcal: 800, p: 58, c: 55, sugar: 4, f: 38, fiber: 6 },
      { name: "Filet and Mashed Potatoes, Seconds", portion: "dinner · ~1/2 filet (~3 oz) + potatoes, est.", kcal: 360, p: 30, c: 30, sugar: 2, f: 16, fiber: 3 },
      { name: "Baguette Slices with Cheese Spread", portion: "evening · 4 slices, est.", kcal: 180, p: 6, c: 24, sugar: 2, f: 8, fiber: 1 },
      { name: "Wegmans Ultimate Vanilla Cake", portion: "evening · 1/9 of whole cake, est. from label ~411 kcal/100g", kcal: 760, p: 4, c: 85, sugar: 64, f: 47, fiber: 2 },
      { name: "Lobster Dip and Ham/Crab Rolls", portion: "evening · 3 bites lobster dip, 3 thumbnail-size ham/crab rolls w/ cream cheese + onion, est.", kcal: 110, p: 6, c: 6, sugar: 2, f: 7, fiber: 0 },
      { name: "Wegmans Ultimate Vanilla Cake", portion: "evening · another ~1/12 of cake, est.", kcal: 500, p: 3, c: 57, sugar: 43, f: 31, fiber: 1 }
    ],
    notes: ["Final 4,555 kcal / 205g protein / 228g fat / 180g added sugar."]
  },
  {
    date: "2026-12-24",
    label: "Lift (foot-safe)",
    items: [
      { name: "Banana", portion: "breakfast · 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Bagel", portion: "breakfast · 1/2 bagel", kcal: 150, p: 5, c: 30, sugar: 3, f: 1, fiber: 2 },
      { name: "Hard-Boiled Eggs", portion: "breakfast · 2 eggs", kcal: 140, p: 12, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Bagel", portion: "breakfast · other 1/2 bagel", kcal: 150, p: 5, c: 30, sugar: 3, f: 1, fiber: 2 },
      { name: "Wegmans Meatballs with Red Sauce", portion: "lunch · 3 meatballs, est.", kcal: 225, p: 15, c: 9, sugar: 3, f: 15, fiber: 1 },
      { name: "Wegmans Thin Shaved Ham", portion: "lunch · ~1/5 packet (~2 oz), est.", kcal: 60, p: 10, c: 1, sugar: 1, f: 2, fiber: 0 },
      { name: "Fairlife Chocolate Protein Shake", portion: "lunch · 30g protein bottle", kcal: 150, p: 30, c: 4, sugar: 0, f: 3, fiber: 1 },
      { name: "Half Bagel with Egg and Shaved Ham", portion: "afternoon · 1/2 bagel, 1 hard-boiled egg, layer of ham", kcal: 250, p: 16, c: 31, sugar: 4, f: 7, fiber: 2 },
      { name: "Fairlife Chocolate 2% Milk", portion: "afternoon · 1 cup", kcal: 140, p: 13, c: 13, sugar: 6, f: 5, fiber: 1 },
      { name: "Christmas Sugar Cookie with Frosting", portion: "afternoon · 1 cookie, est.", kcal: 175, p: 2, c: 28, sugar: 17, f: 7, fiber: 0 },
      { name: "Wheat Thins with Cheese", portion: "evening · handful + cheese, est.", kcal: 240, p: 12, c: 24, sugar: 4, f: 10, fiber: 3 },
      { name: "Chips with Spinach Dip", portion: "evening · 4 chips, est.", kcal: 85, p: 1, c: 8, sugar: 1, f: 5, fiber: 1 },
      { name: "Deviled Egg", portion: "evening · 1 half, est.", kcal: 75, p: 3, c: 1, sugar: 0, f: 6, fiber: 0 },
      { name: "Chocolate Crown Royal with Sugar-Free Chobani Vanilla Cinnamon Creamer", portion: "evening · whiskey glass, ~2 oz + creamer, est.", kcal: 180, p: 2, c: 10, sugar: 5, f: 2, fiber: 0 },
      { name: "Shrimp", portion: "dinner · 12 shrimp, est.", kcal: 120, p: 24, c: 2, sugar: 0, f: 2, fiber: 0 },
      { name: "Veggie Pizza", portion: "dinner · 3/4 slice, est.", kcal: 210, p: 9, c: 28, sugar: 3, f: 8, fiber: 2 },
      { name: "Wegmans Egg Rolls", portion: "dinner · 2 small egg rolls, no sauce, est.", kcal: 200, p: 6, c: 36, sugar: 4, f: 4, fiber: 2 },
      { name: "Jack Daniel's, Straight", portion: "evening · 1 glass, ~2 oz, est.", kcal: 130, p: 0, c: 0, sugar: 0, f: 0, fiber: 0 },
      { name: "Wegmans Egg Roll", portion: "evening · 1 small egg roll, est.", kcal: 100, p: 3, c: 18, sugar: 2, f: 2, fiber: 1 },
      { name: "Oikos Pro Plain Yogurt", portion: "evening · 1/4 tub, assumed Oikos Pro", kcal: 200, p: 31, c: 8, sugar: 0, f: 5, fiber: 0 },
      { name: "Whipped Cream", portion: "evening · on yogurt, est.", kcal: 60, p: 1, c: 5, sugar: 3, f: 5, fiber: 0 }
    ],
    notes: ["Final 3,145 kcal / 201g protein / 100g fat / 59g added sugar."]
  },
  {
    date: "2026-12-23",
    label: "Swim + sauna",
    items: [
      { name: "Sourdough Bagel", portion: "breakfast · local bakery", kcal: 280, p: 11, c: 59, sugar: 3, f: 1, fiber: 3 },
      { name: "Hard-Boiled Eggs", portion: "breakfast · 2 whole + 1 white only", kcal: 157, p: 16, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Fairlife Chocolate Protein Shake", portion: "post-pool · 30g protein bottle", kcal: 150, p: 30, c: 4, sugar: 0, f: 3, fiber: 1 },
      { name: "Wheat Thins with Wegmans Shaved Ham", portion: "post-pool · ~8 crackers with ham, est.", kcal: 115, p: 9, c: 12, sugar: 3, f: 4, fiber: 2 },
      { name: "Christmas Sugar Cookie with Frosting", portion: "afternoon · 1/2 cookie, est.", kcal: 88, p: 1, c: 14, sugar: 9, f: 4, fiber: 0 },
      { name: "Wegmans Sub Pieces (ham, cheese, mayo, mustard, veggies)", portion: "afternoon · 1.5 pieces, est.", kcal: 300, p: 15, c: 30, sugar: 3, f: 12, fiber: 2 },
      { name: "Crackers with Cheese and Pepperoni", portion: "afternoon · 10 cracker stacks, est.", kcal: 250, p: 8, c: 15, sugar: 1, f: 15, fiber: 1 },
      { name: "Chips and Salsa", portion: "afternoon · ~5 chips", kcal: 55, p: 1, c: 9, sugar: 1, f: 2, fiber: 1 },
      { name: "Bud Light", portion: "afternoon · 3 light beers", kcal: 330, p: 2, c: 20, sugar: 0, f: 0, fiber: 0 },
      { name: "Sausage Dip with Chips", portion: "afternoon · ~5 chips with dip, est.", kcal: 125, p: 4, c: 9, sugar: 1, f: 8, fiber: 1 },
      { name: "Udon with Tahini", portion: "evening · ~1/3–1/2 bowl, est.", kcal: 350, p: 10, c: 45, sugar: 3, f: 14, fiber: 4 },
      { name: "Baguette Bites with Cream Spread and Cucumber", portion: "evening · ~8 pieces, est.", kcal: 360, p: 8, c: 48, sugar: 4, f: 16, fiber: 2 },
      { name: "Banana Bread", portion: "evening · 1/2 slice, est.", kcal: 110, p: 2, c: 18, sugar: 11, f: 6, fiber: 1 }
    ],
    notes: ["Swim 1,230 yd in 24:32 (1:59/100yd, 107 bpm avg, ~289 cal) + sauna", "Final 2,670 kcal / 117g protein / 95g fat / 39g added sugar."]
  },
  {
    date: "2026-12-22",
    label: "Lift (foot-safe)",
    items: [
      { name: "Hard-Boiled Eggs", portion: "breakfast · 2 eggs", kcal: 140, p: 12, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Banana", portion: "breakfast · 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Banana Pudding Greek Yogurt", portion: "breakfast · last ~1/6 tub", kcal: 140, p: 14, c: 21, sugar: 12, f: 0, fiber: 0 },
      { name: "Espresso + Fairlife Fat-Free Milk", portion: "morning · espresso with 1.5 cups fat-free Fairlife", kcal: 120, p: 20, c: 9, sugar: 0, f: 0, fiber: 0 },
      { name: "El Vez Double Chicken Bowl with Queso", portion: "lunch · double chicken, queso", kcal: 980, p: 82, c: 85, sugar: 5, f: 27, fiber: 12 },
      { name: "Tillamook Mike's Hot Honey Beef Stick", portion: "snack · 1 oz stick", kcal: 150, p: 8, c: 7, sugar: 7, f: 7, fiber: 0 },
      { name: "Jack Link's Spicy Dill Pickle Snack Stick", portion: "snack · 2.2 oz stick", kcal: 310, p: 13, c: 4, sugar: 2, f: 28, fiber: 0 },
      { name: "Tortellini and Ravioli with Red Sauce", portion: "dinner · ~1 cup cooked, no parm, no meatball", kcal: 375, p: 12, c: 65, sugar: 2, f: 7, fiber: 4 },
      { name: "Wheat Thins", portion: "evening close · handful, ~16 crackers", kcal: 140, p: 2, c: 22, sugar: 4, f: 5, fiber: 3 },
      { name: "Wegmans Thin Shaved Ham", portion: "evening close · ~3 oz on crackers, est.", kcal: 90, p: 15, c: 2, sugar: 1, f: 2, fiber: 0 }
    ],
    notes: ["Final 2,550 kcal / 179g protein / 86g fat / 33g added sugar."]
  },
  {
    date: "2026-12-21",
    label: "Lift (foot-safe) (target ~2,950–3,100 kcal)",
    items: [
      { name: "Hard-Boiled Eggs", portion: "breakfast · 3 eggs", kcal: 210, p: 18, c: 2, sugar: 0, f: 15, fiber: 0 },
      { name: "Banana Pudding Greek Yogurt", portion: "breakfast · ~1/6 tub", kcal: 140, p: 14, c: 21, sugar: 12, f: 0, fiber: 0 },
      { name: "Fairlife Fat-Free Milk", portion: "breakfast · 1/2 glass (~4 oz)", kcal: 40, p: 7, c: 3, sugar: 0, f: 0, fiber: 0 },
      { name: "Espresso + Fairlife Fat-Free Milk", portion: "morning · espresso with 1 cup fat-free Fairlife", kcal: 80, p: 13, c: 6, sugar: 0, f: 0, fiber: 0 },
      { name: "El Vez Double Chicken Bowl with Queso", portion: "lunch · double chicken, queso, brown rice/beans", kcal: 980, p: 82, c: 85, sugar: 5, f: 27, fiber: 12 },
      { name: "Christmas Sugar Cookie with Frosting", portion: "afternoon · 1 cookie, est.", kcal: 175, p: 2, c: 28, sugar: 17, f: 7, fiber: 0 },
      { name: "Orange", portion: "afternoon · 1 medium", kcal: 70, p: 1, c: 15, sugar: 0, f: 0, fiber: 3 },
      { name: "Orange", portion: "afternoon · 1 medium, second", kcal: 70, p: 1, c: 15, sugar: 0, f: 0, fiber: 3 },
      { name: "Whole Foods Brown Butter Cookie (mini)", portion: "evening · 1/2 mini cookie", kcal: 45, p: 1, c: 6, sugar: 4, f: 2, fiber: 0 },
      { name: "Chipotle Double Chicken Bowl with Cheese", portion: "dinner · 2x chicken, brown rice, black beans, cheese, fajita veggies, tomato + green salsa, extra lettuce", kcal: 910, p: 86, c: 85, sugar: 5, f: 20, fiber: 12 },
      { name: "Hard-Boiled Eggs", portion: "evening · 1 whole + 1 white (yolk skipped)", kcal: 87, p: 10, c: 1, sugar: 0, f: 5, fiber: 0 },
      { name: "Banana Pudding Greek Yogurt", portion: "evening · a couple spoonfuls, est. ~1/12 tub", kcal: 70, p: 7, c: 11, sugar: 6, f: 0, fiber: 0 }
    ],
    notes: ["Final 2,877 kcal / 242g protein / 76g fat / 49g added sugar."]
  },
  {
    date: "2026-12-20",
    label: "Rest (foot-safe) (target ~3,000–3,150 kcal)",
    items: [
      { name: "Banana", portion: "morning · 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Wegmans Light Whipped Cream", portion: "morning · ~4 Tbsp with banana, est.", kcal: 30, p: 0, c: 4, sugar: 2, f: 2, fiber: 0 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "morning · 1/2 tub", kcal: 240, p: 43, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Frozen Blueberries", portion: "morning · 1/2 cup in yogurt", kcal: 43, p: 1, c: 11, sugar: 0, f: 0, fiber: 2 },
      { name: "Wegmans Light Whipped Cream", portion: "morning · 10 Tbsp", kcal: 75, p: 0, c: 10, sugar: 5, f: 5, fiber: 0 },
      { name: "Wegmans Everything Bagel (fresh)", portion: "midday · 1/2 bagel", kcal: 150, p: 5, c: 31, sugar: 3, f: 1, fiber: 2 },
      { name: "Fairlife Fat-Free Milk", portion: "midday · 1 cup", kcal: 80, p: 13, c: 6, sugar: 0, f: 0, fiber: 0 },
      { name: "Wegmans Everything Bagel (fresh)", portion: "afternoon · other 1/2 bagel", kcal: 150, p: 5, c: 31, sugar: 3, f: 1, fiber: 2 },
      { name: "Banana", portion: "afternoon · 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Banana", portion: "afternoon · 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Wegmans Light Whipped Cream", portion: "afternoon · finished container, est. ~6 Tbsp", kcal: 45, p: 0, c: 6, sugar: 3, f: 3, fiber: 0 },
      { name: "Polly-O String Cheese (part-skim mozzarella)", portion: "afternoon · 1 stick", kcal: 60, p: 5, c: 1, sugar: 0, f: 4, fiber: 0 },
      { name: "Carrots", portion: "afternoon · a bunch, est. ~2 cups baby carrots", kcal: 75, p: 2, c: 18, sugar: 0, f: 0, fiber: 5 },
      { name: "Venison Bacon (70/30)", portion: "dinner · 5 pieces", kcal: 280, p: 28, c: 0, sugar: 0, f: 18, fiber: 0 },
      { name: "Trader Joe's Truffle Brie", portion: "dinner · ~2/3 of 0.56 lb wheel (~6 oz)", kcal: 600, p: 30, c: 0, sugar: 0, f: 54, fiber: 0 },
      { name: "Sweet Potato", portion: "dinner · 1/2 medium", kcal: 90, p: 2, c: 21, sugar: 0, f: 0, fiber: 3 },
      { name: "Fairlife Chocolate 2% Milk", portion: "evening · finished bottle, ~2.5 cups", kcal: 350, p: 33, c: 33, sugar: 15, f: 11, fiber: 3 },
      { name: "Hard-Boiled Eggs", portion: "evening · 2 eggs", kcal: 140, p: 12, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Chunk Light Tuna (canned, in water)", portion: "evening · 1 can", kcal: 130, p: 28, c: 0, sugar: 0, f: 1, fiber: 0 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "evening · 1/4 tub with tuna", kcal: 120, p: 22, c: 7, sugar: 0, f: 0, fiber: 0 }
    ],
    notes: ["Final 2,973 kcal / 232g protein / 110g fat / 31g added sugar. Fat over the 80g cap almost entirely from ~6 oz Trader Joe's truffle Brie at dinner."]
  },
  {
    date: "2026-12-19",
    label: "Heavy upper (foot-safe) + parties (target ~3,150-3,350 kcal)",
    items: [
      { name: "Whole Foods Low-Fat Cottage Cheese", portion: "breakfast \u00b7 8 oz", kcal: 180, p: 26, c: 8, sugar: 0, f: 4, fiber: 0 },
      { name: "Banana", portion: "morning \u00b7 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Wegmans Light Whipped Cream", portion: "morning \u00b7 8 Tbsp", kcal: 60, p: 0, c: 8, sugar: 4, f: 4, fiber: 0 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "morning \u00b7 1/2 tub", kcal: 240, p: 43, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Frozen Blueberries", portion: "morning \u00b7 ~1 cup in yogurt, est.", kcal: 85, p: 1, c: 21, sugar: 0, f: 0, fiber: 4 },
      { name: "Wegmans Light Whipped Cream", portion: "morning \u00b7 ~12 Tbsp", kcal: 90, p: 0, c: 12, sugar: 6, f: 6, fiber: 0 },
      { name: "Chipotle Double Chicken Bowl", portion: "lunch \u00b7 double chicken, no sour cream/queso", kcal: 800, p: 80, c: 85, sugar: 5, f: 12, fiber: 12 },
      { name: "Fairlife Chocolate 2% Milk", portion: "afternoon \u00b7 1 serving (8 oz)", kcal: 140, p: 13, c: 13, sugar: 6, f: 5, fiber: 1 },
      { name: "Venison Steak Medallions", portion: "dinner \u00b7 6 medallions est. ~12 oz cooked, garlic topping, photo-logged", kcal: 570, p: 103, c: 2, sugar: 0, f: 14, fiber: 0 },
      { name: "Banana", portion: "evening \u00b7 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Wegmans Light Whipped Cream", portion: "evening \u00b7 ~4 Tbsp with banana, est.", kcal: 30, p: 0, c: 4, sugar: 2, f: 2, fiber: 0 },
      { name: "Helles Lager", portion: "evening \u00b7 1 beer ~12 oz", kcal: 160, p: 1, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Beers (party)", portion: "night \u00b7 3 Bud Light + 2 Kona + 2 craft lagers, est.", kcal: 950, p: 7, c: 85, sugar: 0, f: 0, fiber: 0 },
      { name: "Pigs in a Blanket", portion: "night \u00b7 5 pieces, est.", kcal: 350, p: 10, c: 35, sugar: 2, f: 20, fiber: 1 },
      { name: "Trader Joe's Egg Rolls (small)", portion: "night \u00b7 2 small, est.", kcal: 180, p: 4, c: 24, sugar: 2, f: 6, fiber: 1 },
      { name: "Baguette with Brie & Cranberry", portion: "night \u00b7 3 slices, est.", kcal: 360, p: 9, c: 45, sugar: 9, f: 15, fiber: 2 },
      { name: "Orwashers Chocolate Chip Cookie + Pretzel Bites", portion: "night \u00b7 1/7 cookie + 2 tiny pretzel raisin bites", kcal: 60, p: 1, c: 8, sugar: 5, f: 3, fiber: 0 },
      { name: "Haircut Shot", portion: "night \u00b7 whipped cream, chocolate syrup, peppermint schnapps, est.", kcal: 160, p: 0, c: 18, sugar: 15, f: 3, fiber: 0 }
    ],
    notes: ["Final 4,625 kcal / 300g protein / 94g fat / 56g added sugar. Party night: 7 beers + Helles + haircut shot and party snacks; protein banked before going out."]
  },
  {
    date: "2026-12-18",
    label: "Seated/lying lower (foot-safe) (target ~3,150-3,350 kcal)",
    items: [
      { name: "Banana Pudding Greek Yogurt", portion: "morning \u00b7 1/5 tub (yogurt + 1/5 box Jell-O mix)", kcal: 168, p: 17, c: 25, sugar: 14, f: 0, fiber: 0 },
      { name: "Wegmans Light Whipped Cream", portion: "morning \u00b7 3 Tbsp", kcal: 23, p: 0, c: 3, sugar: 2, f: 2, fiber: 0 },
      { name: "Wegmans Everything Bagel (fresh)", portion: "morning \u00b7 1 bagel, label 300 kcal / 10g P / 61g C / 5g added sugar / 1.5g fat", kcal: 300, p: 10, c: 61, sugar: 5, f: 2, fiber: 4 },
      { name: "Espresso + Skim Milk", portion: "morning \u00b7 espresso with 1 cup skim", kcal: 90, p: 8, c: 12, sugar: 0, f: 0, fiber: 0 },
      { name: "Chipotle Single Chicken Bowl with Queso", portion: "lunch \u00b7 single chicken, queso, rice/beans/salsa", kcal: 800, p: 50, c: 85, sugar: 5, f: 20, fiber: 12 },
      { name: "Whole Foods Brown Butter Cookie (mini)", portion: "afternoon \u00b7 1 mini cookie, label 90 kcal / 4g fat / 7g added sugar", kcal: 90, p: 1, c: 12, sugar: 7, f: 4, fiber: 0 },
      { name: "Espresso + Whole Milk", portion: "afternoon \u00b7 espresso with 1 glass whole milk (~8 oz)", kcal: 150, p: 8, c: 12, sugar: 0, f: 8, fiber: 0 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "afternoon pre-lift \u00b7 1/2 of 32 oz tub (16 oz)", kcal: 240, p: 43, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Orange", portion: "afternoon \u00b7 1 medium orange", kcal: 70, p: 1, c: 15, sugar: 0, f: 0, fiber: 3 },
      { name: "Wegmans Everything Bagel (fresh)", portion: "evening \u00b7 1/2 bagel", kcal: 150, p: 5, c: 31, sugar: 3, f: 1, fiber: 2 },
      { name: "Chicken Breast, Baked", portion: "dinner \u00b7 3 chicken breasts, est. ~18 oz cooked", kcal: 540, p: 102, c: 0, sugar: 0, f: 12, fiber: 0 },
      { name: "Potatoes, Squash & Onions, Baked", portion: "dinner \u00b7 good-size plate, est.", kcal: 450, p: 8, c: 90, sugar: 0, f: 5, fiber: 10 },
      { name: "Whiskey Sour (packet mix)", portion: "evening \u00b7 packet mix, 52g added sugar per Jared + whiskey", kcal: 310, p: 0, c: 52, sugar: 52, f: 0, fiber: 0 }
    ],
    notes: ["Final 3,381 kcal / 253g protein / 54g fat / 88g added sugar. Whiskey sour packet counted at 52g added sugar."]
  },
  {
    date: "2026-12-17",
    label: "Arms/shoulders/back (foot-safe) (target ~3,150-3,350 kcal)",
    items: [
      { name: "Hard-Boiled Eggs", portion: "breakfast \u00b7 2 eggs with salt", kcal: 140, p: 12, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Banana", portion: "breakfast \u00b7 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "morning \u00b7 1/4 of 32 oz tub (8 oz)", kcal: 120, p: 22, c: 8, sugar: 0, f: 0, fiber: 0 },
      { name: "Hard-Boiled Eggs", portion: "late morning \u00b7 2 eggs", kcal: 140, p: 12, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Venison Bacon (70/30)", portion: "lunch \u00b7 2 pieces, est. ~1.4 oz cooked", kcal: 112, p: 11, c: 0, sugar: 0, f: 7, fiber: 0 },
      { name: "Chicken Breast, Thin (pan)", portion: "lunch \u00b7 2 remaining thin breasts (medium + big), ~half of 1.015 lb pack ~8.1 oz raw", kcal: 260, p: 53, c: 0, sugar: 0, f: 6, fiber: 0 },
      { name: "Whole Foods Low-Fat Cottage Cheese", portion: "afternoon \u00b7 8 oz (1 cup)", kcal: 180, p: 26, c: 8, sugar: 0, f: 4, fiber: 0 },
      { name: "Fairlife Fat-Free Milk", portion: "afternoon \u00b7 1 glass (~8 oz)", kcal: 80, p: 13, c: 6, sugar: 0, f: 0, fiber: 0 },
      { name: "Fairlife Chocolate 2% Milk", portion: "afternoon \u00b7 1 glass (~8 oz, label 140 kcal / 13g P / 6g added sugar)", kcal: 140, p: 13, c: 13, sugar: 6, f: 5, fiber: 1 },
      { name: "Wegmans Light Whipped Cream", portion: "afternoon \u00b7 2 Tbsp (1 serving)", kcal: 15, p: 0, c: 2, sugar: 1, f: 1, fiber: 0 },
      { name: "Banana", portion: "evening \u00b7 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Wegmans Light Whipped Cream", portion: "evening \u00b7 6 Tbsp (3 servings)", kcal: 45, p: 0, c: 6, sugar: 3, f: 3, fiber: 0 },
      { name: "Barilla Pasta", portion: "dinner \u00b7 1/2 lb dry (8 oz), label 200 kcal/2 oz", kcal: 800, p: 28, c: 168, sugar: 0, f: 4, fiber: 12 },
      { name: "Wegmans Tomato Basil Pasta Sauce", portion: "dinner \u00b7 1.5 cups, label 70 kcal/1/2 cup", kcal: 210, p: 6, c: 36, sugar: 6, f: 5, fiber: 6 },
      { name: "Parmesan, Grated", portion: "dinner \u00b7 2 Tbsp on pasta", kcal: 45, p: 4, c: 0, sugar: 0, f: 3, fiber: 0 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "evening dessert \u00b7 1/5 of 32 oz tub", kcal: 96, p: 17, c: 7, sugar: 0, f: 0, fiber: 0 },
      { name: "Wegmans Light Whipped Cream", portion: "evening dessert \u00b7 4 Tbsp", kcal: 30, p: 0, c: 4, sugar: 2, f: 2, fiber: 0 },
      { name: "Jell-O Banana Cream Pudding Mix", portion: "evening dessert \u00b7 1/5 of full box mixed into yogurt tub", kcal: 72, p: 0, c: 18, sugar: 14, f: 0, fiber: 0 },
      { name: "Fairlife Chocolate 2% Milk", portion: "evening \u00b7 1/5 of big 52 oz bottle (~10.4 oz)", kcal: 182, p: 17, c: 17, sugar: 8, f: 6, fiber: 1 }
    ],
    notes: ["2,877 kcal / 236g protein / 66g fat / 40g added sugar as logged; close unconfirmed (bagel/yogurt close and AMC popcorn not confirmed)."]
  },
  {
    date: "2026-12-16",
    label: "Rest (foot-safe) · home leg page built (target ~3,000–3,150 kcal)",
    items: [
      { name: "Banana", portion: "morning · 1 banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "morning · last ~1/5 tub", kcal: 96, p: 17, c: 6, sugar: 0, f: 0, fiber: 0 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "lunch · 1/3 tub in tuna salad", kcal: 160, p: 29, c: 11, sugar: 0, f: 0, fiber: 0 },
      { name: "Tuna (canned, in water)", portion: "lunch · 1 can + Dijon/salt/pepper", kcal: 130, p: 28, c: 0, sugar: 0, f: 1, fiber: 0 },
      { name: "Dave's Killer Epic Everything Bagel", portion: "lunch · 1.5 bagels", kcal: 420, p: 20, c: 74, sugar: 9, f: 9, fiber: 9 },
      { name: "Banana", portion: "afternoon · second banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Hard-Boiled Eggs", portion: "afternoon · 3 eggs", kcal: 210, p: 18, c: 2, sugar: 0, f: 15, fiber: 0 },
      { name: "Fairlife Fat-Free Milk", portion: "afternoon · 1/5 of 52 oz bottle", kcal: 104, p: 17, c: 8, sugar: 0, f: 0, fiber: 0 },
      { name: "Hard-Boiled Egg", portion: "evening · 1 egg pre-dinner", kcal: 70, p: 6, c: 1, sugar: 0, f: 5, fiber: 0 },
      { name: "Venison Bacon (70/30)", portion: "evening · 7 pieces est. ~4.9 oz cooked", kcal: 392, p: 39, c: 0, sugar: 0, f: 25, fiber: 0 },
      { name: "Chicken Breast, Thin (pan)", portion: "dinner · 2 of 4 thin breasts, est. ~6.5 oz raw", kcal: 200, p: 42, c: 0, sugar: 0, f: 6, fiber: 0 },
      { name: "Dave's Killer Epic Everything Bagel", portion: "evening · 0.5 bagel", kcal: 140, p: 7, c: 25, sugar: 3, f: 3, fiber: 3 },
      { name: "Banana", portion: "evening · third banana", kcal: 105, p: 1, c: 27, sugar: 0, f: 0, fiber: 3 },
      { name: "Sweet Potato", portion: "evening · 1 medium ~200g", kcal: 180, p: 4, c: 41, sugar: 0, f: 0, fiber: 6 },
      { name: "Fairlife Fat-Free Milk", portion: "evening · another 1/5 bottle", kcal: 104, p: 17, c: 8, sugar: 0, f: 0, fiber: 0 },
      { name: "Hard-Boiled Eggs", portion: "evening · 2 eggs", kcal: 140, p: 12, c: 1, sugar: 0, f: 10, fiber: 0 },
      { name: "Dave's Killer Epic Everything Bagel", portion: "evening · 1 whole bagel", kcal: 280, p: 13, c: 49, sugar: 6, f: 6, fiber: 6 }
    ],
    notes: ["Final 2,941 kcal / 272g protein / 80g fat / 18g added sugar — fat exactly at cap. Oven out, pan-cooked. Venison bacon 17 lb venison : 7-8 lb pork (~70/30)."]
  },
  {
    date: "2026-12-15",
    label: "Rest / foot-safe day (35-min morning run; target ~3,300–3,450 kcal)",
    items: [
      { name: "Greek Yogurt, Plain Non-Fat", portion: "breakfast · ½ of 32 oz tub", kcal: 240, p: 43, c: 16, sugar: 0, f: 0, fiber: 0 },
      { name: "Tuna Salad", portion: "lunch · 1 can tuna in water + ~⅕ tub Greek yogurt + Dijon, salt, pepper, garlic powder", kcal: 276, p: 49, c: 8, sugar: 0, f: 1, fiber: 0 },
      { name: "Dave's Killer Everything Bagel", portion: "lunch · 1 bagel (label: 280 kcal / 13g P / 6g added sugar / 6g fiber)", kcal: 280, p: 13, c: 51, sugar: 6, f: 6, fiber: 6 },
      { name: "Eggs Fried in Olive Oil", portion: "lunch · 3 eggs, generous olive oil", kcal: 330, p: 18, c: 2, sugar: 0, f: 29, fiber: 0 },
      { name: "Dave's Killer Everything Bagel", portion: "½ bagel", kcal: 140, p: 7, c: 26, sugar: 3, f: 3, fiber: 3 },
      { name: "Dave's Killer Everything Bagel", portion: "other ½ bagel", kcal: 140, p: 7, c: 26, sugar: 3, f: 3, fiber: 3 },
      { name: "Venison Chops", portion: "dinner · 8 pieces incl. 1 already eaten, est. ~10 oz cooked (not weighed), salt/pepper/garlic rub, olive oil", kcal: 570, p: 91, c: 0, sugar: 0, f: 17, fiber: 0 },
      { name: "Pasta with Parmesan", portion: "dinner · ~4/7 box pasta + 2 Tbsp Parmesan + 1 tsp olive oil + garlic powder", kcal: 1044, p: 36, c: 194, sugar: 0, f: 12, fiber: 10 }
    ],
    notes: [
      "Foot-safe block day 1; fat cap tightened to 80g. Final 3,020 kcal / 264g protein / 71g fat / 12g added sugar — fat under the new cap, protein above range.",
      "35-min morning run burned ~400–450 kcal, so the day was called against ~3,300–3,450 kcal rather than the rest-day range. Banana and cottage cheese were considered as closers but not confirmed eaten Dec 15 — not logged."
    ]
  },
  {
    date: "2026-12-14",
    label: "Lift + easy run (target ~3,500–3,650 kcal) · lock-in day 1",
    items: [
      { name: "Greek Yogurt, Plain Non-Fat", portion: "½ of 32 oz tub · 16 oz", kcal: 240, p: 43, c: 16, sugar: 0, f: 0, fiber: 0 },
      { name: "Espresso + Skim Milk", portion: "~10 oz skim milk (standard)", kcal: 110, p: 10, c: 15, sugar: 0, f: 0, fiber: 0 },
      { name: "Taiwanese Low-Sugar Crepe Snack", portion: "1 snack (est.)", kcal: 150, p: 3, c: 20, sugar: 6, f: 7, fiber: 1 },
      { name: "Cascadian Farm Fiber Cereal + Skim Milk", portion: "1 cup cereal + 1 cup skim milk", kcal: 280, p: 13, c: 56, sugar: 8, f: 2, fiber: 9 },
      { name: "Chicken Bowl with Queso (El Vez)", portion: "lunch · burrito-bar rice bowl, grilled chicken, queso, green salsa; no sour cream/jalapeños (est.)", kcal: 890, p: 55, c: 93, sugar: 2, f: 32, fiber: 10 },
      { name: "Decaf Espresso + Skim Milk", portion: "1 shot + ~10 oz skim milk (standard)", kcal: 110, p: 10, c: 15, sugar: 0, f: 0, fiber: 0 },
      { name: "Pozole Verde", portion: "small/medium bowl · hominy, meat, broth, dark greens; no cabbage/garnish veg", kcal: 400, p: 30, c: 40, sugar: 0, f: 12, fiber: 5 },
      { name: "Rice (cooked)", portion: "~1¼ cups cooked, with pozole", kcal: 256, p: 5, c: 56, sugar: 0, f: 0.5, fiber: 1 },
      { name: "Venison Steak (pan-seared in oil)", portion: "dinner · ~4.5 oz cooked + absorbed oil/garlic", kcal: 265, p: 40, c: 1, sugar: 0, f: 9, fiber: 0 },
      { name: "Egg", portion: "dinner · 1 egg", kcal: 70, p: 6, c: 0, sugar: 0, f: 5, fiber: 0 },
      { name: "Plain Oatmeal + Maple Syrup + Vanilla", portion: "evening close · medium bowl (~60g dry oats), water, 1 Tbsp maple syrup, vanilla extract", kcal: 277, p: 8, c: 53, sugar: 12, f: 4, fiber: 6 },
      { name: "Greek Yogurt, Plain Non-Fat", portion: "evening close · ~¼ tub (~8 oz incl. some at work)", kcal: 120, p: 21, c: 8, sugar: 0, f: 0, fiber: 0 },
      { name: "Pretzel Twists", portion: "evening · 10–12 small bite-size twists", kcal: 60, p: 1, c: 12, sugar: 0, f: 0.5, fiber: 0.5 }
    ],
    notes: [
      "Lock-in day 1 of 9–10: fat under 90g firm, added-sugar cap 45g, running coming back up this week. Final 3,228 kcal / 245g protein / 73g fat / 28g added sugar — fat and sugar well under, calories ~270–420 under lift+run target.",
      "Next Lower A Dec 16–17."
    ]
  },
  {
    date: "2026-12-13",
    label: "Legs (Lower B+A hybrid) + run (target ~3,650–3,750 kcal)",
    items: [
      { name: "Fage Total 0% Greek Yogurt", portion: "second ½ of 32 oz tub · 16 oz (label: 90 kcal / 18g P per 170g)", kcal: 240, p: 48, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Fairlife Chocolate Milk 2%", portion: "rest of 52 oz carton · ~31 oz (label: 140 kcal / 13g P / 6g added sugar per cup)", kcal: 542, p: 50, c: 50, sugar: 23, f: 17, fiber: 4 },
      { name: "Double Chicken Bowl (Chipotle, queso-free)", portion: "lunch", kcal: 800, p: 80, c: 85, sugar: 5, f: 12, fiber: 12 },
      { name: "Pistachio Cupcake/Muffin (Maman)", portion: "1 whole — cake-like (est. ~700 whole)", kcal: 700, p: 8, c: 80, sugar: 44, f: 36, fiber: 3 },
      { name: "Chicken Soup (brothy, with corn)", portion: "1 bowl", kcal: 350, p: 35, c: 20, sugar: 0, f: 8, fiber: 3 },
      { name: "Rice (cooked)", portion: "1 bowl · ~2 cups cooked", kcal: 410, p: 8, c: 90, sugar: 0, f: 1, fiber: 1 },
      { name: "Polly-O String Cheese (part-skim mozzarella)", portion: "2 sticks (label: 60 kcal / 5g P / 4g F each)", kcal: 120, p: 10, c: 0, sugar: 0, f: 8, fiber: 0 },
      { name: "Maple Ice Cream", portion: "~6 spoonfuls (~⅜ cup)", kcal: 100, p: 2, c: 14, sugar: 12, f: 5, fiber: 0 }
    ],
    notes: [
      "Legs (Heavy Glute & Leg Lower B+A hybrid, make-up for missed Friday) + run. Final 3,262 kcal / 241g protein — protein top of range, fat 87g right at cap (below-on-fat goal after Dec 12's 167g), calories ~400–500 under target; Dec 8–13 average ~3,561 kcal/day absorbs it.",
      "Added sugar 84g, mostly the whole Maman pistachio muffin (44g) and Fairlife chocolate milk (23g). Fiber ~23g.",
      "Venison/eggs/pasta dinner planned but didn't happen — chicken soup + rice instead."
    ]
  },
  {
    date: "2026-12-12",
    label: "Run (5.5 mi) + Heavy Upper lift (target ~3,400–3,600 kcal)",
    items: [
      { name: "Applesauce (homemade, low added sugar)", portion: "pre-run · 1½ cups", kcal: 250, p: 1, c: 65, sugar: 8, f: 0, fiber: 4 },
      { name: "Sourdough Bagel (Orwashers)", portion: "post-run · 1 bagel, plain (Orwashers publishes no nutrition; generic sourdough bagel est.)", kcal: 280, p: 11, c: 59, sugar: 4, f: 1, fiber: 4 },
      { name: "Fairlife Chocolate Milk 2%", portion: "post-run · ~⅖ of 52 oz carton (~21 oz; label: 140 kcal / 13g P / 6g added sugar per cup)", kcal: 364, p: 34, c: 34, sugar: 16, f: 12, fiber: 3 },
      { name: "Sourdough Bagel (Orwashers)", portion: "pre-lift · ½ bagel, plain", kcal: 140, p: 6, c: 30, sugar: 2, f: 0.5, fiber: 2 },
      { name: "Sourdough Bagel (Orwashers)", portion: "pre-lift · other ½ bagel, plain", kcal: 140, p: 6, c: 30, sugar: 2, f: 0.5, fiber: 2 },
      { name: "OWYN Dark Chocolate Protein Shake", portion: "pre-lift · 12 oz bottle (label: 180 kcal / 20g P / 4g added sugar)", kcal: 180, p: 20, c: 8, sugar: 4, f: 7, fiber: 3 },
      { name: "Bloom Energy Drink", portion: "pre-lift · 12 oz can (label: 10 kcal)", kcal: 10, p: 0, c: 2, sugar: 0, f: 0, fiber: 0 },
      { name: "Chicken Caesar Wrap (Carrot Express)", portion: "post-lift · second ½ wrap", kcal: 320, p: 20, c: 22, sugar: 1, f: 17, fiber: 2 },
      { name: "Pistachio Cupcake/Muffin (Maman)", portion: "¾ — cake-like (est. ~700 whole)", kcal: 525, p: 6, c: 60, sugar: 33, f: 27, fiber: 2 },
      { name: "Fage Total 0% Greek Yogurt", portion: "½ of 32 oz tub · 16 oz (label: 90 kcal / 18g P per 170g)", kcal: 240, p: 48, c: 13, sugar: 0, f: 0, fiber: 0 },
      { name: "Polly-O String Cheese (part-skim mozzarella)", portion: "1 stick (label: 60 kcal / 5g P / 4g F)", kcal: 60, p: 5, c: 0, sugar: 0, f: 4, fiber: 0 },
      { name: "Steak Tartare (Café Luxembourg)", portion: "dinner · large portion, with egg yolk", kcal: 450, p: 45, c: 5, sugar: 0, f: 30, fiber: 1 },
      { name: "French Fries with Ketchup and Mayo", portion: "dinner · side of fries + ~2 Tbsp each ketchup/mayo", kcal: 610, p: 5, c: 58, sugar: 6, f: 40, fiber: 4 },
      { name: "Mac & Cheese (Café Luxembourg)", portion: "dinner · side portion", kcal: 500, p: 18, c: 45, sugar: 0, f: 28, fiber: 2 },
      { name: "Rosé Wine", portion: "dinner · 1½ glasses", kcal: 225, p: 0, c: 7, sugar: 2, f: 0, fiber: 0 },
      { name: "Whiskey + Coke Zero", portion: "nightcap · ~2 oz whiskey", kcal: 140, p: 0, c: 0, sugar: 0, f: 0, fiber: 0 }
    ],
    notes: [
      "5.5-mile run + Heavy Upper lift. Final 4,434 kcal / 225g protein — protein cleared; calories and fat (167g) well over after Café Luxembourg dinner (tartare, fries with mayo, mac & cheese, rosé) and a whiskey nightcap.",
      "Added sugar 78g, mostly the ¾ Maman pistachio muffin (33g) and Fairlife chocolate milk (16g). Fiber ~29g.",
      "Weekly average absorbs a big Saturday if the next days run leaner; fat is the dial to pull back first."
    ]
  },
  {
    date: "2026-12-11",
    label: "Run day (7 miles, target 3,500–3,750 kcal)",
    items: [
      { name: "Decorated Sugar Cookie", portion: "1 cookie (leftover)", kcal: 175, p: 2, c: 28, sugar: 17, f: 7, fiber: 0 },
      { name: "Fairlife 2% Milk", portion: "rest of 52 oz bottle (~18 oz)", kcal: 270, p: 29, c: 14, sugar: 0, f: 10, fiber: 0 },
      { name: "Chobani Non-Fat Greek Yogurt", portion: "16 oz (label: 90 kcal / 16g P per 170g)", kcal: 240, p: 43, c: 16, sugar: 0, f: 0, fiber: 0 },
      { name: "Polly-O String Cheese (part-skim mozzarella)", portion: "2 sticks (label: 60 kcal / 5g P / 4g F per stick)", kcal: 120, p: 10, c: 1, sugar: 0, f: 8, fiber: 0 },
      { name: "Chicken Caesar Wrap (Carrot Express)", portion: "1 full wrap · grilled chicken, romaine, kale, croutons, parmesan, caesar dressing (menu: 640 cal / 40g P; carbs/fat est.)", kcal: 640, p: 40, c: 45, sugar: 2, f: 35, fiber: 4 },
      { name: "Decorated Sugar Cookies", portion: "2 cookies (leftovers)", kcal: 350, p: 4, c: 56, sugar: 34, f: 14, fiber: 1 },
      { name: "Polly-O String Cheese (part-skim mozzarella)", portion: "1 stick (label: 60 kcal / 5g P / 4g F)", kcal: 60, p: 5, c: 0, sugar: 0, f: 4, fiber: 0 },
      { name: "Pistachio Cupcake/Muffin (Maman)", portion: "½ — cake-like, richer than a standard muffin (est. ~700 whole)", kcal: 350, p: 4, c: 40, sugar: 22, f: 18, fiber: 1 },
      { name: "Chobani Non-Fat Greek Yogurt", portion: "rest of 32 oz tub · 16 oz (label: 90 kcal / 16g P per 170g)", kcal: 240, p: 43, c: 16, sugar: 0, f: 0, fiber: 0 },
      { name: "Chicken Caesar Wrap (Carrot Express)", portion: "½ wrap (dinner; full wrap was lunch)", kcal: 320, p: 20, c: 22, sugar: 1, f: 17, fiber: 2 },
      { name: "Pasta with Pesto", portion: "1 bowl · ~2 cups cooked pasta + pesto (already made)", kcal: 670, p: 21, c: 90, sugar: 2, f: 24, fiber: 6 }
    ],
    notes: [
      "7-mile run day. Final 3,435 kcal / 221g protein — protein cleared, calories just under the run-day range; no casein close.",
      "Fat 137g and added sugar 78g both well over cap: leftover cookies (3 across the day), Caesar wrap dressing/cheese, Maman muffin, and pesto stacked up. Discussed same evening; easing fat back down next day.",
      "Fiber ~14g. Branded items verified against labels from this day on (Chobani, Polly-O, Carrot Express menu)."
    ]
  },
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
