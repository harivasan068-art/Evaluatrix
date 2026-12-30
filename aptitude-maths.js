window.aptitudeMaths = [
 {
  id: "numbers", title: "Numbers",
  concept: "A digit gets its value from its position. In 462, the 4 means four hundreds. A number is divisible by another number if the division leaves no remainder.",
  formula: "Number = divisor × whole-number quotient + remainder. The remainder is always smaller than the divisor.",
  trick: "To test for 9, add the digits. To test for 18, check both conditions. The digit sum must be a multiple of 9 and the last digit must be even.",
  example: ["Is 738 divisible by 18?", "Add the digits. 7 + 3 + 8 = 18, a multiple of 9.", "The last digit is 8, so 738 is even.", "Both tests pass. Check with 18 × 41 = 738."],
  trap: "A digit sum of 9 alone does not prove divisibility by 18. For example, 45 is odd.",
  questions: [
   ["What remainder does 53 leave when divided by 6?", "5", "8", "3", "1", "The largest multiple of 6 below 53 is 6 × 8 = 48.", "Subtract 48 from 53 to get 5."],
   ["Which digit replaces the box so that 5□7 is divisible by 9?", "6", "3", "4", "9", "The known digits add to 5 + 7 = 12.", "The next multiple of 9 is 18. The missing digit is 18 − 12 = 6."],
   ["In the four-digit number 3a4b, a and b are digits. What is the greatest possible number divisible by 18?", "3942", "3948", "3843", "3744", "Maximize the hundreds digit first. Try a = 9.", "The known digits sum to 3 + 9 + 4 = 16. The only multiple of 9 from 16 to 25 is 18.", "So b = 2. It is even, and 3942 passes both tests. No higher hundreds digit is possible."]
  ]
 },
 {
  id: "lcm-hcf", title: "LCM and HCF",
  concept: "The highest common factor (HCF) is the largest number that divides each amount exactly. The least common multiple (LCM) is the smallest positive number that each amount divides into exactly.",
  formula: "For two positive whole numbers, LCM × HCF = first number × second number.",
  trick: "Use HCF for the largest equal pieces and LCM for repeating events that meet again. In prime factors, take the smallest shared powers for HCF and the highest powers for LCM.",
  example: ["Find the HCF and LCM of 20 and 30.", "Write 20 = 2² × 5 and 30 = 2 × 3 × 5.", "The shared factors give HCF = 2 × 5 = 10.", "The highest powers give LCM = 2² × 3 × 5 = 60."],
  trap: "The product rule applies directly to two numbers. For three numbers, combine the first two and then include the third.",
  questions: [
   ["Cut ribbons of 24 cm and 36 cm into equal pieces with no waste. What is the longest possible piece?", "12 cm", "6 cm", "18 cm", "72 cm", "The piece must divide both lengths, so find the HCF.", "36 − 24 = 12. Any common factor divides this difference, and 12 divides both lengths."],
   ["Two numbers are 28 and 42. Their HCF is 14. What is their LCM?", "84", "56", "98", "168", "Use LCM = 28 × 42 ÷ 14.", "Cancel first. 28 ÷ 14 = 2, so the result is 2 × 42 = 84."],
   ["What is the smallest three-digit multiple of 7 that leaves remainder 5 when divided by each of 12, 18 and 24?", "581", "149", "504", "77", "Subtract 5. The result must be a multiple of LCM(12, 18, 24) = 2³ × 3² = 72.", "Write the number as 72k + 5. Since 72 leaves 2 on division by 7, check when 2k + 5 is divisible by 7.", "The first solution k = 1 gives 77, too small. Each increase of 7 in k repeats the remainder, with no solution in between.", "The next k is 8, giving 72 × 8 + 5 = 581."]
  ]
 },
 {
  id: "simplification", title: "Simplification",
  concept: "Simplifying means finding the same value with easier arithmetic. Start inside brackets, then handle powers, multiplication and division, and finally addition and subtraction.",
  formula: "(a + b)(a − b) = a² − b². Also, a² − b² = (a − b)(a + b).",
  trick: "When two factors are equally far from a round number, square the middle number and subtract the square of the gap.",
  example: ["Find 47 × 53 mentally.", "Both factors are 3 away from 50.", "Write (50 − 3)(50 + 3) = 50² − 3².", "Subtract 9 from 2500 to get 2491."],
  trap: "Division and multiplication have equal priority. Work left to right, so 12 ÷ 3 × 2 = 8.",
  questions: [
   ["Evaluate 6 + 24 ÷ 4 × 3.", "24", "8", "22.5", "30", "Do division and multiplication from left to right. 24 ÷ 4 × 3 = 6 × 3 = 18.", "Now add 6 to get 24."],
   ["What is 96 × 104?", "9984", "9996", "10016", "9960", "The middle is 100 and the gap is 4.", "Use 100² − 4² = 10000 − 16 = 9984."],
   ["Evaluate (1001² − 999²) ÷ (1/49 − 1/50) without rounding.", "9,800,000", "4,900,000", "9,604,000", "196,000", "Factor the numerator. (1001 − 999)(1001 + 999) = 2 × 2000 = 4000.", "Use a common denominator below. (50 − 49)/(49 × 50) = 1/2450.", "Dividing by 1/2450 means multiplying by 2450. The value is 4000 × 2450 = 9,800,000."]
  ]
 },
 {
  id: "ratio", title: "Ratio and proportion",
  concept: "A ratio compares amounts in the same units. A ratio of 2 to 3 means two equal shares for one person and three for the other. A proportion says two ratios are equal.",
  formula: "For a total T split in the ratio a to b, the first share is T × a/(a + b). If a/b = c/d, then ad = bc.",
  trick: "To join two ratios, scale both until the quantity they share has the same number of parts.",
  example: ["Split ₹720 between A and B in the ratio 5 to 7.", "There are 5 + 7 = 12 parts.", "One part is ₹720 ÷ 12 = ₹60.", "A gets ₹300 and B gets ₹420. Together they make ₹720."],
  trap: "A ratio of 2 to 5 gives the first person 2/7 of the total. The fraction 2/5 compares the first share with the second.",
  questions: [
   ["Red and blue pens are in the ratio 3 to 4. There are 28 pens. How many are blue?", "16", "12", "21", "7", "There are 7 parts, each worth 28 ÷ 7 = 4 pens.", "Blue has 4 parts, giving 4 × 4 = 16 pens."],
   ["A to B is 2 to 3, and B to C is 4 to 5. What is A to C?", "8 to 15", "2 to 5", "8 to 5", "3 to 4", "Make B equal to 12 in both ratios.", "A to B becomes 8 to 12. B to C becomes 12 to 15.", "Read the outer values. A to C is 8 to 15."],
   ["A and B earn in the ratio 7 to 5 and spend in the ratio 3 to 2. Each saves ₹4,000 a month. What is A’s monthly income?", "₹28,000", "₹24,000", "₹20,000", "₹32,000", "Write incomes as 7x and 5x, and expenses as 3y and 2y.", "Equal savings mean 7x − 3y = 5x − 2y, so y = 2x.", "A saves 7x − 6x = x. Therefore x = ₹4,000.", "A earns 7 × ₹4,000 = ₹28,000."]
  ]
 },
 {
  id: "average", title: "Average",
  concept: "The average is the amount each person would get if a total were shared equally. It helps turn several values into one representative value.",
  formula: "Average = sum ÷ count. Sum = average × count.",
  trick: "When one value is replaced and the count stays fixed, the change in total equals the change in average times the count.",
  example: ["Five parcels average 12 kg. A 9 kg parcel is replaced by a 19 kg parcel. Find the new average.", "The total weight grows by 19 − 9 = 10 kg.", "Spread the increase over five parcels. 10 ÷ 5 = 2 kg.", "The new average is 12 + 2 = 14 kg."],
  trap: "For groups of different sizes, combine the totals and counts. Averaging the two group averages gives each group equal weight.",
  questions: [
   ["What is the average of 8, 11 and 17?", "12", "11", "13", "18", "The total is 8 + 11 + 17 = 36.", "There are three numbers. Divide 36 by 3 to get 12."],
   ["In a team of eight, replacing a 22-year-old increases the average age by 1.5 years. How old is the new member?", "34 years", "23.5 years", "30 years", "10 years", "The total age increased by 8 × 1.5 = 12 years.", "The newcomer is 12 years older than the outgoing member. 22 + 12 = 34."],
   ["The mean of 15 scores is 48. The first nine average 45 and the last eight average 52. Score 8 exceeds score 9 by 7. What is score 8?", "54", "47", "51", "58", "All scores total 15 × 48 = 720.", "The group totals add to 9 × 45 + 8 × 52 = 821. Positions 8 and 9 were counted twice.", "Those two scores sum to 821 − 720 = 101. Add their difference to get twice the larger score.", "Score 8 is (101 + 7) ÷ 2 = 54."]
  ]
 },
 {
  id: "ages", title: "Ages",
  concept: "Everyone grows older by the same number of years. An age gap stays constant, even though the ratio of the two ages changes.",
  formula: "Age after t years = present age + t. Age t years ago = present age − t.",
  trick: "If a ratio and an age gap are known for the same date, divide the gap by the difference between the ratio parts.",
  example: ["Ria and Jo are now in the age ratio 5 to 3. Ria is 8 years older. Find Jo’s age.", "The gap is 5 − 3 = 2 parts.", "Each part is 8 ÷ 2 = 4 years.", "Jo is 3 × 4 = 12 years old."],
  trap: "When going back five years, subtract five from each age. The sum of two ages decreases by ten.",
  questions: [
   ["Mina is 19 today. How old was she seven years ago?", "12 years", "26 years", "14 years", "13 years", "Move backwards seven years.", "19 − 7 = 12 years."],
   ["Two cousins are in the age ratio 7 to 4. Their age gap is 12 years. How old is the older cousin?", "28 years", "16 years", "21 years", "24 years", "Three parts equal 12 years. One part is 4 years.", "The older cousin has seven parts, so the age is 7 × 4 = 28 years."],
   ["Six years ago a parent was five times the child’s age. In nine years the parent will be twice the child’s age. How old is the parent now?", "31 years", "25 years", "36 years", "41 years", "Let the child’s age six years ago be x. The parent was 5x.", "From six years ago to nine years from now is 15 years. So 5x + 15 = 2(x + 15).", "Solve 3x = 15 to get x = 5.", "The parent was 25 then and is 25 + 6 = 31 now."]
  ]
 },
 {
  id: "percentages", title: "Percentages",
  concept: "A percentage gives a share out of 100. For example, 25% means 25 out of 100, which is one quarter.",
  formula: "p% of N = p × N/100. Percentage change = (new value − old value) × 100/old value.",
  trick: "Swap the numbers when it helps. Finding 16% of 25 is the same as finding 25% of 16, or one quarter of 16.",
  example: ["A fee of ₹600 rises by 15%. What is the new fee?", "10% of ₹600 is ₹60 and 5% is half of that, ₹30.", "The increase is ₹60 + ₹30 = ₹90.", "Add it to the original fee to get ₹690."],
  trap: "Successive changes act on different amounts. A rise and fall by the same percentage usually leave a smaller amount.",
  questions: [
   ["What is 20% of 85?", "17", "15", "20", "68", "20% = 20/100 = 1/5.", "One fifth of 85 is 85 ÷ 5 = 17."],
   ["What is 64% of 12.5?", "8", "6.4", "7.5", "12", "Swap the numbers to get 12.5% of 64.", "12.5% is one eighth, so divide 64 by 8 to get 8."],
   ["A salary rises by 25%. The share saved falls from 30% to 24% of salary. By what percentage does spending rise? Round to two decimal places.", "35.71%", "25.00%", "31.00%", "34.21%", "Choose an original salary of 100. Spending was 100 − 30 = 70.", "The new salary is 125. Spending is 76% of 125 = 95.", "The increase is 25 on a base of 70. Calculate 25 × 100/70 = 35.71%."]
  ]
 },
 {
  id: "profit-loss", title: "Profit and loss",
  concept: "Cost price is what the seller pays. Selling price is what the buyer pays. If selling price exceeds cost, the difference is profit. If it falls short, the gap is a loss.",
  formula: "Profit % = profit × 100/cost price. Loss % = loss × 100/cost price. Discount % = discount × 100/marked price.",
  trick: "When only percentages are given, start with a cost of 100. Apply each change to the result of the previous step.",
  example: ["A bag costs ₹400 and sells for ₹460. Find the profit percentage.", "Profit = ₹460 − ₹400 = ₹60.", "Compare that gain with the ₹400 cost.", "60 × 100/400 = 15% profit."],
  trap: "A discount comes off the marked price. Using the original cost as the discount base changes the answer.",
  questions: [
   ["A book bought for ₹150 sells for ₹120. What is the loss percentage?", "20%", "25%", "30%", "15%", "The seller loses ₹150 − ₹120 = ₹30.", "Divide by cost. 30 × 100/150 = 20%."],
   ["A shirt is marked 50% above cost and sold at a 20% discount. Find the profit percentage.", "20%", "30%", "25%", "10%", "Take cost as 100. The marked price is 150.", "Discount = 20% of 150 = 30. The selling price is 120.", "A profit of 20 on 100 is 20%."],
   ["Two bicycles sell for ₹9,600 each. One brings a 20% profit and the other a 20% loss. What is the overall result?", "4% loss", "No gain or loss", "4% profit", "2% loss", "For the profitable sale, cost = 9600 ÷ 1.2 = ₹8,000.", "For the loss, cost = 9600 ÷ 0.8 = ₹12,000.", "Together they cost ₹20,000 and sell for ₹19,200. The loss is ₹800.", "800 × 100/20000 = 4% loss."]
  ]
 },
 {
  id: "mixtures", title: "Mixtures and alligation",
  concept: "A mixture combines different amounts. Its strength is the fraction of the mixture made up of the ingredient you are tracking. Alligation finds how much of each of two strengths to mix.",
  formula: "For low strength L, target M and high strength H, the amounts of low and high liquid are in the ratio (H − M) to (M − L).",
  trick: "Write the target between the two strengths. Give each liquid the gap on the opposite side. The strength closer to the target gets the larger share.",
  example: ["How much 10% and 40% juice should make 12 L of 20% juice?", "The gaps are 40 − 20 = 20 and 20 − 10 = 10.", "The low-to-high ratio is 20 to 10, or 2 to 1.", "Split 12 L into three parts. Mix 8 L of 10% juice with 4 L of 40% juice."],
  trap: "After removing and replacing liquid, mix thoroughly before the next removal. The second portion contains less of the original ingredient.",
  questions: [
   ["Mix 3 L of pure juice with 9 L of water. What percentage is juice?", "25%", "33⅓%", "75%", "30%", "Total volume = 3 + 9 = 12 L.", "Juice makes up 3/12 = 1/4, or 25%."],
   ["Mix teas costing ₹180 and ₹300 per kg to obtain a cost of ₹260 per kg. What is the cheaper-to-dearer weight ratio?", "1 to 2", "2 to 1", "3 to 5", "1 to 3", "The opposite gaps are 300 − 260 = 40 and 260 − 180 = 80.", "The ratio 40 to 80 reduces to 1 to 2."],
   ["A 64 L tank holds 80% juice. Remove x litres, refill with water and mix. Repeat once with the same x. The result is 45% juice. Find x.", "16 L", "14 L", "28 L", "32 L", "Removing x litres keeps the fraction (64 − x)/64 of the juice. Adding water restores the volume.", "After two rounds, the fraction of original juice left is 45/80 = 9/16.", "Each round keeps the square root of 9/16, which is 3/4.", "So each round removes 1/4 of 64 L = 16 L."]
  ]
 },
 {
  id: "simple-interest", title: "Simple interest",
  concept: "The principal is the starting sum. Simple interest is calculated on that same sum every year. At a fixed rate the interest added each year stays equal.",
  formula: "Interest = P × R × T/100, where P is principal, R is the annual percentage rate and T is time in years. Amount = P + interest.",
  trick: "If you know the amounts at two dates, subtract them and divide by the time gap to get one year’s interest.",
  example: ["Find simple interest on ₹8,000 at 6% per year for 18 months.", "One year earns 8000 × 6/100 = ₹480.", "18 months equals 1.5 years.", "Interest = ₹480 × 1.5 = ₹720."],
  trap: "With an annual rate, convert months to years by dividing by 12. Check whether the question asks for interest alone or the total amount.",
  questions: [
   ["What is the simple interest on ₹5,000 at 4% per year for three years?", "₹600", "₹200", "₹5,600", "₹400", "Each year earns 4% of ₹5,000 = ₹200.", "Three years earn ₹200 × 3 = ₹600."],
   ["At simple interest a sum becomes ₹7,200 in two years and ₹9,000 in five years. Find the principal.", "₹6,000", "₹5,400", "₹6,600", "₹6,300", "Three extra years earn ₹9,000 − ₹7,200 = ₹1,800.", "One year earns ₹600. The first two years earned ₹1,200.", "Subtract ₹1,200 from ₹7,200 to recover ₹6,000."],
   ["₹30,000 is split between 8% simple interest for three years and 12% simple interest for 18 months. Combined interest is ₹6,480. How much was invested at 8%?", "₹18,000", "₹12,000", "₹16,000", "₹21,000", "The first investment earns 8 × 3 = 24% in total. The second earns 12 × 1.5 = 18%.", "At 18% throughout, ₹30,000 would earn ₹5,400.", "The extra ₹1,080 comes from the 6 percentage point advantage of the first investment.", "Divide ₹1,080 by 0.06 to get ₹18,000."]
  ]
 },
 {
  id: "compound-interest", title: "Compound interest",
  concept: "With compound interest, each period begins with the previous period’s ending balance. The next interest payment therefore includes interest earned on earlier interest.",
  formula: "Amount = P × (1 + r/100)ⁿ. Here r is the percentage rate per period and n is the number of periods. Compound interest = amount − P.",
  trick: "For exactly two years at a fixed annual rate r with annual compounding, compound interest exceeds simple interest by P × (r/100)².",
  example: ["₹2,000 grows at 10% compounded annually for two years. Find the interest.", "After one year the balance is ₹2,000 × 1.10 = ₹2,200.", "The second year adds 10% of ₹2,200 = ₹220.", "Final balance = ₹2,420. Subtract ₹2,000 to get ₹420 interest."],
  trap: "For half-yearly compounding at a quoted annual rate, halve the rate and double the number of years to count periods.",
  questions: [
   ["What amount does ₹4,000 become after two years at 5% compounded annually?", "₹4,410", "₹4,400", "₹410", "₹4,420", "The first year ends at ₹4,000 × 1.05 = ₹4,200.", "The second adds ₹210 to give ₹4,410."],
   ["On ₹12,500 at 8% per year for two years, how much extra does annual compounding earn over simple interest?", "₹80", "₹160", "₹100", "₹1,000", "The first year earns 8% of ₹12,500 = ₹1,000.", "The extra is the second year’s interest on ₹1,000, which is ₹80."],
   ["At a fixed rate compounded annually, interest earned in year two is ₹1,320 and in year three is ₹1,452. What was the original principal?", "₹12,000", "₹13,200", "₹10,000", "₹14,520", "Each year’s interest grows by the same factor as the balance. Divide 1452 by 1320 to get 1.10.", "The annual rate is 10%. First-year interest was ₹1,320 ÷ 1.10 = ₹1,200.", "The original principal was ₹1,200 ÷ 0.10 = ₹12,000."]
  ]
 },
 {
  id: "speed", title: "Speed, distance and time",
  concept: "Speed tells you how far something travels in one unit of time. For a whole trip, include all time spent on the journey, including stops.",
  formula: "Speed = distance ÷ time. Distance = speed × time. Time = distance ÷ speed. To convert km/h to m/s, multiply by 5/18.",
  trick: "For two equal distances covered at speeds a and b with no stops, average speed = 2ab/(a + b).",
  example: ["Travel 60 km at 30 km/h and a further 60 km at 60 km/h. Find average speed.", "The first leg takes 60 ÷ 30 = 2 hours.", "The second takes 60 ÷ 60 = 1 hour.", "Total distance is 120 km in 3 hours, so average speed is 40 km/h."],
  trap: "A simple average of two speeds works for equal travel times. For unequal times, divide total distance by total time.",
  questions: [
   ["A cyclist travels 42 km in three hours. What is the average speed?", "14 km/h", "21 km/h", "12 km/h", "126 km/h", "Average speed is total distance divided by total time.", "42 ÷ 3 = 14 km/h."],
   ["A driver covers equal distances at 40 and 60 km/h without stopping. What is the average speed?", "48 km/h", "50 km/h", "45 km/h", "52 km/h", "Use the equal-distance formula 2ab/(a + b).", "2 × 40 × 60 ÷ 100 = 48 km/h."],
   ["At 45 km/h a courier arrives 12 minutes late. At 54 km/h the courier arrives eight minutes early. With the same start time, how long was scheduled for the trip?", "108 minutes", "100 minutes", "92 minutes", "80 minutes", "The two journey times differ by 12 + 8 = 20 minutes.", "For a fixed distance, times are in the reverse speed ratio 54 to 45, or 6 to 5.", "One part equals 20 minutes. The slower trip takes 6 × 20 = 120 minutes.", "Subtract the 12-minute delay. The scheduled time is 108 minutes."]
  ]
 },
 {
  id: "trains-boats", title: "Trains and boats",
  concept: "Relative speed measures how quickly the gap between moving objects changes. A boat’s speed in still water is its own speed before the current helps or slows it.",
  formula: "Train crossing time = total length to clear ÷ relative speed. Downstream speed = boat speed + current. Upstream speed = boat speed − current.",
  trick: "For opposite directions add speeds. For the same direction take their difference. For a boat, half the sum of downstream and upstream speeds gives its still-water speed.",
  example: ["A 150 m train crosses a 250 m bridge at 72 km/h. How long does it take to clear the bridge?", "Convert speed to 72 × 5/18 = 20 m/s.", "The front must travel the bridge length plus the train length, or 400 m.", "Time = 400 ÷ 20 = 20 seconds."],
  trap: "Crossing a pole requires only the train’s length. Passing another train completely requires both train lengths.",
  questions: [
   ["A 180 m train passes a pole at 15 m/s. How long does it take?", "12 seconds", "15 seconds", "10 seconds", "18 seconds", "The front travels 180 m before the rear clears the pole.", "180 ÷ 15 = 12 seconds."],
   ["A boat covers 36 km downstream in two hours and 36 km upstream in three hours. Find the speed of the current.", "3 km/h", "6 km/h", "15 km/h", "5 km/h", "Downstream speed = 36 ÷ 2 = 18 km/h. Upstream speed = 36 ÷ 3 = 12 km/h.", "Their difference is twice the current speed. (18 − 12) ÷ 2 = 3 km/h."],
   ["Two trains pass each other completely in 12 seconds in opposite directions and in 60 seconds in the same direction. The faster train runs at 90 km/h. Find their combined length.", "500 m", "450 m", "600 m", "750 m", "Convert 90 km/h to 25 m/s. Let the slower speed be x m/s.", "The same combined length is covered in both cases, so 12(25 + x) = 60(25 − x).", "Divide by 12. Then 25 + x = 125 − 5x, giving 6x = 100.", "Combined length = 12 × 25 + 12 × (100/6) = 300 + 200 = 500 m."]
  ]
 },
 {
  id: "races", title: "Races",
  concept: "A winning margin in metres is the distance still left for the slower runner when the winner finishes. A head start in metres shortens the slower runner’s course.",
  formula: "For runners starting together at constant speeds in a race of length D, if A beats B by m metres, their speed ratio is D to (D − m).",
  trick: "For three runners, multiply the fractions of distance covered in equal time. This works even if the two original races have different lengths.",
  example: ["In a 200 m race A beats B by 20 m. How far has B run when A covers 500 m at the same speeds?", "When A covers 200 m, B covers 180 m.", "B covers 180/200 = 9/10 of A’s distance in the same time.", "When A runs 500 m, B covers 500 × 9/10 = 450 m."],
  trap: "Margins from separate races cannot simply be added. Each margin uses a different winner as its reference.",
  questions: [
   ["A and B start together. When A finishes a 100 m race, B has covered 92 m. By how many metres does A win?", "8 m", "12 m", "92 m", "10 m", "Find the distance B still needs to run.", "100 − 92 = 8 m."],
   ["At constant speeds, A beats B by 60 m in a 300 m race. What head start should B get for a tie over 500 m?", "100 m", "60 m", "120 m", "80 m", "B runs 240/300 = 4/5 as far as A in equal time.", "While A runs 500 m, B runs 400 m.", "Give B a head start of 500 − 400 = 100 m."],
   ["A beats B by 40 m over 400 m. B beats C by 50 m over 250 m. At the same constant speeds, A and C race 750 m with C starting 120 m ahead. Who wins and by how far?", "A by 90 m", "A by 105 m", "C by 30 m", "A by 210 m", "B’s speed is 360/400 = 9/10 of A’s. C’s speed is 200/250 = 4/5 of B’s.", "C therefore runs (9/10) × (4/5) = 18/25 as fast as A.", "While A runs 750 m, C runs 750 × 18/25 = 540 m. Add the 120 m head start to reach 660 m.", "C still has 750 − 660 = 90 m left, so A wins by 90 m."]
  ]
 }
];
