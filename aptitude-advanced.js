// Each question stores its answer first, followed by three distractors and the solution steps.
window.aptitudeAdvanced = [
  {
    id: "wages", title: "Work and wages",
    concept: "Pay for a shared job follows the amount each person finishes. A worker who packs twice as many boxes per hour earns twice as much for the same hours when every box pays equally.",
    formula: "Work = rate × time. Share of pay = total pay × individual work ÷ total work.",
    trick: "If two people need a and b days alone, their daily rates are in the reverse ratio b : a. Multiply each rate by the days that person actually works.",
    example: ["Asha can finish a job alone in 6 days and Ben in 9. They work together throughout. How should they split ₹1,500 by work?",
      "Imagine 18 equal units of work. Asha does 18 ÷ 6 = 3 units daily and Ben does 18 ÷ 9 = 2.",
      "They work equal hours, so split the money into 3 + 2 = 5 parts. Each part is ₹300.",
      "Asha earns 3 × ₹300 = ₹900. Ben earns 2 × ₹300 = ₹600."],
    trap: "Equal time only means equal pay if the rates are also equal.",
    questions: [
      ["Jo packs 20 orders and Sam packs 30. They share ₹750 at the same price per order. What does Jo earn?", "₹300", "₹375", "₹450", "₹250", "There are 50 orders, so each pays ₹750 ÷ 50 = ₹15.", "Jo earns 20 × ₹15 = ₹300."],
      ["Two workers take 8 and 12 days alone for a project. They work together throughout for ₹2,400, paid by work done. How much goes to the faster worker?", "₹1,440", "₹960", "₹1,200", "₹1,600", "Reverse the times. The rate ratio is 12 : 8 = 3 : 2.", "The faster worker earns 3/5 of ₹2,400 = ₹1,440."],
      ["A and B can finish a contract alone in 10 and 15 days respectively. A works alone for 2 days, then B and C join. All three finish the rest in 3 days. If ₹8,000 is split by work, what does C earn?", "₹2,400", "₹1,600", "₹3,200", "₹2,000", "A works for 5 days, completing 5/10 of the job.", "B completes 3/15. Together they do 1/2 + 1/5 = 7/10.", "C completes 3/10 and earns ₹8,000 × 3/10 = ₹2,400."]
    ]
  },
  {
    id: "pipes", title: "Pipes and cisterns",
    concept: "A cistern is a tank. An inlet adds water and an outlet removes it. A pipe that fills a tank in 4 hours adds one quarter of the tank every hour at a steady rate.",
    formula: "Net rate = sum of inlet rates − sum of outlet rates. Time = amount still needed ÷ net rate.",
    trick: "Give the tank a capacity divisible by all the pipe times. This turns the hourly rates into whole numbers.",
    example: ["An inlet fills a tank in 8 hours. A drain empties it in 12. Starting empty, how long will both take to fill it?",
      "Choose 24 units for the tank. The inlet adds 3 units per hour and the drain removes 2.",
      "The water rises by 3 − 2 = 1 unit per hour.",
      "Filling 24 units takes 24 ÷ 1 = 24 hours."],
    trap: "If the net rate is zero or negative, an empty tank cannot fill. Recalculate the rate whenever a pipe changes state.",
    questions: [
      ["A pipe fills an empty tank in 10 minutes. What fraction is full after 4 minutes?", "2/5", "3/5", "1/4", "1/5", "The pipe adds 1/10 per minute.", "In 4 minutes it adds 4/10 = 2/5."],
      ["Two inlets take 6 and 9 hours separately. Both start together on an empty tank. When is it full?", "3 h 36 min", "3 h 6 min", "4 h 30 min", "7 h 30 min", "Use an 18-unit tank. The inlets add 3 + 2 = 5 units per hour.", "18 ÷ 5 = 3.6 hours. The decimal part is 0.6 × 60 = 36 minutes."],
      ["A and B fill a tank in 12 and 18 minutes separately. A drain empties it in 36 minutes. All start together on an empty tank. B closes after 3 minutes. The drain closes 3 minutes later. How long from the start until full?", "12 min", "9 min", "10 min", "15 min", "Use 36 units. A adds 3, B adds 2 and the drain removes 1 per minute.", "First 3 minutes add 3 × (3 + 2 − 1) = 12 units. Next 3 add 3 × (3 − 1) = 6.", "A fills the last 18 units in 6 minutes. Total time = 3 + 3 + 6 = 12 minutes."]
    ]
  },
  {
    id: "area", title: "2D mensuration",
    concept: "Perimeter measures the distance around a flat shape. Area measures the surface inside it. Fencing needs length in metres, while flooring needs area in square metres.",
    formula: "Rectangle area = length × width, perimeter = 2(length + width). Triangle area = base × perpendicular height ÷ 2. Circle area = πr², circumference = 2πr.",
    trick: "For a border, subtract the inner area from the outer area. A border on all sides changes each dimension by twice its width.",
    example: ["A 12 m by 8 m lawn has a 1 m path just inside every edge. What area does the path cover?",
      "The full rectangle covers 12 × 8 = 96 m².",
      "The centre measures (12 − 2) by (8 − 2), so it covers 10 × 6 = 60 m².",
      "The path covers 96 − 60 = 36 m²."],
    trap: "Use the radius, half the diameter, in πr². Convert all lengths to the same unit before multiplying.",
    questions: [
      ["What is the area of a triangle with base 14 cm and perpendicular height 5 cm?", "35 cm²", "70 cm²", "19 cm²", "38 cm²", "The matching rectangle has area 14 × 5 = 70 cm².", "The triangle covers half of it, or 35 cm²."],
      ["A circular pool of radius 7 m has a 7 m wide path around the outside. Use π = 22/7. Find the path area.", "462 m²", "154 m²", "616 m²", "308 m²", "The outer radius is 14 m. Subtract the areas using π(14² − 7²).", "Factor the difference as (14 + 7)(14 − 7). The area is (22/7) × 21 × 7 = 462 m²."],
      ["A 26 m by 18 m courtyard has two straight paths of equal width running across its centre, one parallel to each side. Their combined area is 123 m². Find the width.", "3 m", "4 m", "2 m", "5 m", "Let the width be x. Adding the two rectangles counts the centre square twice.", "26x + 18x − x² = 123, so x² − 44x + 123 = 0.", "Factor as (x − 3)(x − 41) = 0. Only 3 m fits inside the courtyard."]
    ]
  },
  {
    id: "volume", title: "3D mensuration",
    concept: "Volume measures the space inside a solid. Imagine stacking identical layers. For a box or a cylinder, multiply the area of one layer by the height. Surface area measures the outside covering.",
    formula: "Box volume = length × width × height. Cylinder volume = πr²h. Cone volume = πr²h/3. Sphere volume = 4πr³/3. Cube surface area = 6 × side².",
    trick: "For melting and recasting without waste, equate volumes. A scale factor k changes area by k² and volume by k³.",
    example: ["How many litres can a box with inner dimensions 40 cm × 25 cm × 30 cm hold?",
      "The base covers 40 × 25 = 1,000 cm².",
      "Multiply by the height to get 30,000 cm³.",
      "Each litre is 1,000 cm³, so the box holds 30 litres."],
    trap: "The formula uses r², so doubling a cylinder's radius quadruples its volume at the same height.",
    questions: [
      ["A closed cube has side 5 cm. Find its total surface area.", "150 cm²", "125 cm²", "100 cm²", "25 cm²", "Each square face covers 5 × 5 = 25 cm².", "Six faces cover 6 × 25 = 150 cm²."],
      ["A cone and cylinder have identical bases and heights. The cone holds 24 litres. How much does the cylinder hold?", "72 L", "8 L", "48 L", "24 L", "A cone has one third of the matching cylinder's volume.", "Multiply 24 by 3 to get 72 litres."],
      ["A solid metal sphere of radius 6 cm is melted. One quarter of its volume is lost. How many solid cones of radius 3 cm and height 8 cm can be made?", "9", "12", "6", "18", "Sphere volume = 4π × 6³ ÷ 3 = 288π cm³.", "Three quarters remain, giving 216π cm³.", "Each cone uses π × 3² × 8 ÷ 3 = 24π cm³. Divide 216π by 24π to get 9."]
    ]
  },
  {
    id: "algebra", title: "Algebra",
    concept: "A letter stands for a number. An equation says two expressions have equal value. Keep them equal by doing the same operation to both sides.",
    formula: "(a + b)² = a² + 2ab + b². (a − b)² = a² − 2ab + b². a² − b² = (a + b)(a − b).",
    trick: "When a question gives the sum and product of two numbers, square the sum and subtract twice the product to find the sum of squares.",
    example: ["If x + y = 11 and xy = 24, find x² + y².",
      "Expand (x + y)² to get x² + 2xy + y².",
      "Move 2xy to the other side. Then x² + y² = (x + y)² − 2xy.",
      "Substitute 11² − 2 × 24 = 121 − 48 = 73."],
    trap: "Keep the middle term 2ab when squaring a sum. Check any proposed answer in the original equation.",
    questions: [
      ["Solve 4x + 7 = 31.", "6", "7", "8", "9", "Subtract 7 from both sides to get 4x = 24.", "Divide both sides by 4 to get x = 6."],
      ["Find 103² − 97² without expanding both squares.", "1,200", "36", "600", "2,400", "Use the difference of squares: (103 + 97)(103 − 97).", "Multiply 200 × 6 = 1,200."],
      ["If x + 1/x = 5, find x⁴ + 1/x⁴.", "527", "529", "623", "575", "Square both sides. Since x × 1/x = 1, the middle term is 2.", "So x² + 1/x² = 25 − 2 = 23.", "Square again and remove the middle term: x⁴ + 1/x⁴ = 23² − 2 = 527."]
    ]
  },
  {
    id: "geometry", title: "Geometry",
    concept: "A straight line makes 180° and a full turn makes 360°. Similar triangles have matching angles and the same shape, so each matching side length changes by the same factor.",
    formula: "Triangle angles sum to 180°. For a right triangle, leg₁² + leg₂² = hypotenuse². Similar triangles with side ratio a : b have area ratio a² : b².",
    trick: "An exterior angle formed by extending one side of a triangle equals the sum of the two interior angles away from it.",
    example: ["A triangle has interior angles 48° and 72°. What is the exterior angle at the third corner?",
      "The third interior angle is 180° − 48° − 72° = 60°.",
      "Its exterior angle is 180° − 60° = 120°. The shortcut gives 48° + 72° = 120°."],
    trap: "Compare corresponding sides in similar triangles. The hypotenuse always faces the right angle.",
    questions: [
      ["Two angles of a triangle are 35° and 85°. Find the third.", "60°", "50°", "70°", "120°", "The known angles total 120°.", "Subtract from 180° to get 60°."],
      ["A triangle has an exterior angle of 116°. The two remote interior angles are in ratio 3 : 1. Find the larger of those two.", "87°", "64°", "29°", "90°", "The two angles add to 116°. Divide by 4 to get 29° per part.", "The larger angle is 3 × 29° = 87°."],
      ["In triangle ABC, D lies on AB and E on AC, with DE parallel to BC. AD : DB = 2 : 3. Quadrilateral DBCE has area 84 cm². Find the area of triangle ADE.", "16 cm²", "56 cm²", "36 cm²", "21 cm²", "The parallel lines give equal matching angles, so ADE and ABC are similar.", "AD : AB = 2 : 5. Their areas are in ratio 4 : 25.", "The quadrilateral takes 25 − 4 = 21 parts. Each part is 84 ÷ 21 = 4 cm². ADE takes 4 × 4 = 16 cm²."]
    ]
  },
  {
    id: "heights", title: "Trigonometry, heights and distances",
    concept: "Draw a vertical object and level ground as the two legs of a right triangle. The angle of elevation is measured upward from the horizontal line through the observer's eyes.",
    formula: "tan θ = vertical rise ÷ horizontal distance. tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.",
    trick: "At 45°, the rise equals the horizontal distance. At 60°, multiply the distance by √3 to get the rise.",
    example: ["Standing 14 m from a flagpole on level ground, your eyes are 1.5 m high. The top appears at 45°. How tall is the pole?",
      "The rise above eye level is 14 × tan 45° = 14 m.",
      "Add your eye height. The pole is 14 + 1.5 = 15.5 m tall."],
    trap: "Use horizontal distance in the tangent ratio. A sloping line of sight is the hypotenuse.",
    questions: [
      ["From ground level, the top of a tower 23 m away horizontally appears at 45°. Find its height.", "23 m", "46 m", "11.5 m", "23√3 m", "At 45°, tan θ = 1.", "The height equals the horizontal distance, 23 m."],
      ["A vertical tree casts a 9√3 m shadow on level ground. The Sun's elevation is 30°. Find the height.", "9 m", "27 m", "9√3 m", "18 m", "Height = shadow length × tan 30°.", "The √3 factors cancel: 9√3 × 1/√3 = 9 m."],
      ["From a point on level ground, a tower top appears at 30°. After moving 40 m straight toward the tower, it appears at 60°. Both angles are measured at ground level. Find the tower height.", "20√3 m", "40√3 m", "20 m", "60 m", "Let x be the nearer distance. The farther distance is x + 40.", "The same height equals x√3 and (x + 40)/√3. Multiply by √3 to get 3x = x + 40.", "Thus x = 20 and the height is 20√3 m."]
    ]
  },
  {
    id: "progressions", title: "Progressions",
    concept: "In an arithmetic progression (AP), add the same difference d each time. In a geometric progression (GP), multiply by the same ratio r. Count the first term a as term 1.",
    formula: "AP term n = a + (n − 1)d. AP sum = n × (first + last)/2. GP term n = a × rⁿ⁻¹.",
    trick: "Terms equally far from the ends of an AP have the same sum. Their average is the average of the whole AP.",
    example: ["A theatre has 9 rows. The first has 12 seats and each next row has 3 more. Count all seats.",
      "There are 8 increases, so the last row has 12 + 8 × 3 = 36 seats.",
      "Average seats per row = (12 + 36)/2 = 24.",
      "Total seats = 9 × 24 = 216."],
    trap: "Reaching term n takes n − 1 changes. The AP average shortcut generally fails for a GP.",
    questions: [
      ["What is the fifth term of the GP 3, 6, 12, …?", "48", "24", "96", "15", "The ratio is 6 ÷ 3 = 2.", "Double 12 to get 24, then double again to get 48."],
      ["In an AP of 21 terms, the fourth and eighteenth terms add to 52. Find the sum of all terms.", "546", "1,092", "520", "572", "The fourth term from the end is term 18, so the average of this pair is the overall average.", "Multiply 52 ÷ 2 = 26 by 21 to get 546."],
      ["An increasing AP has fifth term 17. Its second, fifth and eleventh terms, in that order, form a GP. Find the AP's first term.", "17/3", "17/2", "17/6", "5", "With difference d, the three terms are 17 − 3d, 17 and 17 + 6d.", "In a GP the middle term squared equals the product of its neighbours. So 289 = 289 + 51d − 18d².", "Because d is positive, divide by d to get d = 51/18 = 17/6.", "The first term is 17 − 4 × 17/6 = 17/3."]
    ]
  },
  {
    id: "logs", title: "Logarithms",
    concept: "A logarithm asks which power produces a number. For example, log₂ 8 asks what power of 2 gives 8. The answer is 3 because 2³ = 8.",
    formula: "logᵦ x = y means bʸ = x. For the same base, logᵦ x + logᵦ y = logᵦ(xy) and logᵦ x − logᵦ y = logᵦ(x/y).",
    trick: "Combine logs with the same base before calculating. A shortcut for powers is logᵦ(xⁿ) = n × logᵦ x for x > 0.",
    example: ["Find log₃ 54 − log₃ 2.", "Combine the terms as log₃(54 ÷ 2) = log₃ 27.", "Since 3³ = 27, the answer is 3."],
    trap: "Each number inside a real logarithm must be positive. The base must be positive and different from 1.",
    questions: [
      ["Find log₅ 25.", "2", "5", "10", "1", "Look for the power of 5 that gives 25.", "5 × 5 = 25, so the power is 2."],
      ["Find log₂ 5 + log₂ 16 − log₂ 10.", "3", "4", "8", "2", "Combine as log₂(5 × 16 ÷ 10) = log₂ 8.", "Since 2³ = 8, the answer is 3."],
      ["Solve log₂(x − 1) + log₂(x − 3) = 3 over the real numbers.", "5", "−1", "Both 5 and −1", "4", "Both inputs must be positive, so x > 3.", "Combine the logs and convert to powers: (x − 1)(x − 3) = 2³ = 8.", "Rearrange to (x − 5)(x + 1) = 0. Reject −1 because it is outside the domain. Only 5 works."]
    ]
  },
  {
    id: "counting", title: "Permutations and combinations",
    concept: "A permutation assigns an order or different roles. A combination picks a group. Choosing two speakers is a combination. Choosing who speaks first and second is a permutation.",
    formula: "n! means n × (n − 1) × … × 1, with 0! = 1. Without replacement, nPr = n!/(n − r)! and nCr = nPr/r!.",
    trick: "When two people must stand together, treat them as a single block, then count the ways to arrange them inside it.",
    example: ["How many different pairs can you choose from 6 mentors?", "The first choice has 6 options and the second has 5. That gives 30 ordered choices.", "Every pair was counted twice, once in each order. Divide by 2 to get 15 pairs."],
    trap: "Decide whether swapping two selections changes the result. If it does, dividing by r! loses valid outcomes.",
    questions: [
      ["From 5 candidates, how many ways can you choose a lead and a different deputy?", "20", "10", "25", "15", "There are 5 choices for lead.", "Each leaves 4 choices for deputy, giving 5 × 4 = 20."],
      ["Seven different books stand in a row. Two particular books must touch. How many arrangements are possible?", "1,440", "720", "5,040", "240", "The pair and 5 other books form 6 units, giving 6! = 720 orders.", "The pair can face either order internally, giving 720 × 2 = 1,440."],
      ["How many five-digit even numbers can be made from 0, 1, 2, 3, 4, 5 with no repeated digit?", "312", "360", "300", "288", "If the last digit is 0, the first four places have 5 × 4 × 3 × 2 = 120 choices.", "If the last digit is 2 or 4, there are 2 choices for it and 4 remaining nonzero choices for the first digit.", "The middle three places have 4 × 3 × 2 choices. This case gives 2 × 4 × 24 = 192.", "The cases cannot overlap, so add 120 + 192 = 312."]
    ]
  },
  {
    id: "probability", title: "Probability",
    concept: "Probability measures how likely an event is, from 0 for impossible to 1 for certain. When every outcome is equally likely, count how many meet the condition and compare with all possible outcomes.",
    formula: "P(event) = favourable outcomes ÷ equally likely outcomes. P(at least one) = 1 − P(none). For successive draws multiply the first chance by the next chance given the first result.",
    trick: "For at least one success, count the single case in which everything fails. A condition like ‘given that’ narrows the set of outcomes you count.",
    example: ["A fair coin is tossed three times independently. What is the chance of at least one head?", "The only way to miss every head is three tails.", "The chance of three tails is 1/2 × 1/2 × 1/2 = 1/8.", "Subtract from 1 to get 7/8."],
    trap: "When an item stays out after a draw, reduce the total count before finding the next chance.",
    questions: [
      ["A bag holds 4 green and 6 white beads. One is drawn at random. What is the probability of green?", "2/5", "3/5", "2/3", "1/4", "There are 10 beads, with 4 green.", "The probability is 4/10 = 2/5."],
      ["Roll two fair dice independently. What is the chance of at least one six?", "11/36", "1/3", "1/36", "25/36", "Each die misses six with probability 5/6. Both miss with probability 25/36.", "Subtract from 1 to get 11/36."],
      ["A box has 5 red and 4 blue chips. Three are chosen uniformly without replacement. Given that at least one is blue, what is the probability of exactly two blue?", "15/37", "5/14", "30/37", "20/37", "There are 9 × 8 × 7 ÷ 6 = 84 unordered triples. The 5 red chips give 5 × 4 × 3 ÷ 6 = 10 all-red triples.", "The condition leaves 84 − 10 = 74 triples.", "Choose 2 blue chips in 4 × 3 ÷ 2 = 6 ways and 1 red in 5 ways. The required probability is 30/74 = 15/37."]
    ]
  },
  {
    id: "clocks", title: "Clocks",
    concept: "A clock face is a 360° circle split into 12 equal hours. The minute hand travels 6° each minute. The hour hand moves continuously too, covering 30° per hour or 0.5° per minute.",
    formula: "For hour H (use 0 for 12) and minutes M, gap = |30H − 5.5M| degrees. Smaller angle = the lesser of gap and 360° − gap.",
    trick: "The minute hand gains 6 − 0.5 = 5.5° per minute. Divide the angle it needs to gain by 5.5 to find the waiting time.",
    example: ["Find the smaller angle at 4:20.", "The hour hand has travelled 4 × 30 + 20 × 0.5 = 130° from 12.", "The minute hand has travelled 20 × 6 = 120°.", "Their gap is 130° − 120° = 10°."],
    trap: "At half past the hour the hour hand has moved 15° past its hour mark. Include that movement.",
    questions: [
      ["What is the smaller angle between the hands at 9:00?", "90°", "270°", "60°", "120°", "The shorter route from 9 to 12 crosses 3 hour spaces.", "Each is 30°, giving 3 × 30° = 90°."],
      ["How many minutes after 2:00 do the hands first overlap?", "120/11 min", "10 min", "60/11 min", "12 min", "At 2:00 the minute hand trails by 60°.", "It gains 5.5° per minute, taking 60 ÷ 5.5 = 120/11 minutes."],
      ["Between 5:00 and 6:00 the hands form a right angle twice. How many minutes separate those two instants?", "360/11 min", "30 min", "180/11 min", "40 min", "The minute hand starts 150° behind the hour hand. At the first right angle it is 90° behind.", "At the second right angle it is 90° ahead. The relative change between these instants is 180°.", "Divide by the relative speed: 180 ÷ 5.5 = 360/11 minutes."]
    ]
  },
  {
    id: "calendars", title: "Calendars",
    concept: "Weekdays repeat every 7 days. After removing complete weeks, count the leftover days forward. A leap year adds 29 February to the usual 365 days.",
    formula: "Weekday shift = remainder after dividing elapsed days by 7. A Gregorian leap year is divisible by 4, except century years must be divisible by 400.",
    trick: "Between two matching dates a year apart, move one weekday ahead, or two if the interval includes 29 February.",
    example: ["If 1 March is a Tuesday, what weekday is 25 March of the same year?", "There are 25 − 1 = 24 days between the dates.", "Remove 3 full weeks. The remainder is 24 − 21 = 3 days.", "Count Wednesday, Thursday, Friday. The answer is Friday."],
    trap: "Use elapsed days. The starting date is day zero. Check whether the interval crosses 29 February before adding a leap day.",
    questions: [
      ["Today is Thursday. What day will it be 17 days from now?", "Sunday", "Saturday", "Monday", "Tuesday", "Remove two weeks from 17 days to leave 3.", "Three days after Thursday is Sunday."],
      ["Suppose 1 January 2024 is Monday. What weekday is 1 January 2025?", "Wednesday", "Tuesday", "Thursday", "Monday", "2024 is a leap year, so 366 days pass.", "366 = 52 × 7 + 2. Move two days from Monday to Wednesday."],
      ["Under Gregorian rules, take 1 March 2096 as Thursday. Which weekday is 1 March 2104?", "Saturday", "Sunday", "Friday", "Monday", "Eight ordinary years would shift the weekday by 8 days.", "February 2096 has passed. The year 2100 is divisible by 100 but not 400, so it has no leap day. February 2104 adds one.", "The total shift is 9 days, or 2 after removing a week. Thursday advances to Saturday."]
    ]
  },
  {
    id: "data", title: "Data interpretation",
    concept: "Read the labels, units and time period first. Identify the quantity being compared and the base it is compared with. A rate such as pass percentage measures successes per 100 attempts.",
    formula: "Rate = successes ÷ attempts × 100%. Percentage change = (new − old) ÷ old × 100%. Combined rate = total successes ÷ total attempts × 100%.",
    trick: "To compare positive fractions a/b and c/d, compare a × d with c × b. This avoids rounding two close percentages.",
    example: ["Batch A had 36 passes out of 40 attempts. Batch B had 42 out of 60. Find the combined pass rate.", "Add passes: 36 + 42 = 78.", "Add attempts: 40 + 60 = 100.", "The combined pass rate is 78/100 × 100% = 78%. The larger batch carries more weight."],
    trap: "A rise from 40% to 50% is 10 percentage points. Relative to the original 40%, the increase is 10/40 × 100% = 25%.",
    questions: [
      ["Monthly orders were April 80, May 100 and June 120. What was the percentage increase from April to May?", "25%", "20%", "40%", "50%", "The increase is 100 − 80 = 20 orders.", "Divide by April's 80 orders: 20/80 × 100% = 25%."],
      ["Teams report resolved tickets out of total tickets: North 47/60, South 39/50 and East 15/20. Which has the highest resolution rate?", "North", "South", "East", "North and South tie", "East has 75%. South has 78%, so compare North with South.", "47 × 50 = 2,350 exceeds 39 × 60 = 2,340. North is slightly ahead."],
      ["Two branches trained 500 students in total. A placed 80% of its students and B placed 65%. Together they placed 361 students. How many students at B were unplaced?", "91", "84", "139", "169", "If both branches placed 65%, placements would be 500 × 0.65 = 325.", "The extra 36 placements come from A's 15 percentage point advantage. A trained 36 ÷ 0.15 = 240 students.", "B trained 500 − 240 = 260 students. Its unplaced count is 35% of 260 = 91."]
    ]
  }
];
