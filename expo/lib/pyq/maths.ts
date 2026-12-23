// Practice questions written for this app in the CBSE board pattern, not copies of the board papers.
import { AR, type RawQuestion } from "./types";

export const MATHS_PYQ: Record<string, RawQuestion[]> = {
  "maths-1": [
    [2026, 1, "The HCF of 96 and 404 is", ["96 = 2⁵ × 3 and 404 = 2² × 101, so the HCF is [[2² = 4]]."], ["2", "4", "8", "12"], 1],
    [2026, 3, "Prove that √5 is irrational.", [
      "Assume √5 = a/b, where a and b are [[coprime]] integers and b ≠ 0. Then a² = 5b², so 5 divides a.",
      "Let a = 5c. Then 25c² = 5b², so b² = 5c² and [[5 divides b]] as well.",
      "a and b have a common factor 5, which [[contradicts]] the assumption. Hence √5 is irrational.",
    ]],
    [2025, 1, "The HCF of two numbers is 9 and their LCM is 360. If one number is 45, the other is", ["[[HCF × LCM = product of the numbers]], so the other is 9 × 360 ÷ 45 = 72."], ["54", "72", "81", "90"], 1],
    [2024, 2, "Find the HCF and LCM of 6, 72 and 120 by prime factorisation.", [
      "6 = 2 × 3, 72 = 2³ × 3², 120 = 2³ × 3 × 5.",
      "[[HCF = 2 × 3 = 6]] and [[LCM = 2³ × 3² × 5 = 360]].",
    ]],
    [2023, 1, "Assertion (A): 7 × 11 × 13 + 13 is a composite number. Reason (R): A composite number has a factor other than 1 and itself.", ["The number is 13 × (77 + 1) = [[13 × 78]], so it has factors other than 1 and itself. R explains A."], AR, 0],
    [2020, 2, "Show that 6ⁿ cannot end with the digit 0 for any natural number n.", [
      "A number ending in 0 must have [[5 as a prime factor]].",
      "6ⁿ = 2ⁿ × 3ⁿ has only 2 and 3 as prime factors, and by the [[Fundamental Theorem of Arithmetic]] this factorisation is unique.",
    ]],
    [2018, 3, "Given that √5 is irrational, prove that 3 + 2√5 is irrational.", [
      "Assume 3 + 2√5 = r, a [[rational number]].",
      "Then √5 = (r − 3)/2, which is rational because r, 3 and 2 are rational.",
      "This [[contradicts]] the fact that √5 is irrational, so 3 + 2√5 is irrational.",
    ]],
  ],
  "maths-2": [
    [2026, 1, "The zeroes of the polynomial x² − 2x − 8 are", ["x² − 2x − 8 = [[(x − 4)(x + 2)]]."], ["2 and −4", "4 and −2", "−2 and −4", "2 and 4"], 1],
    [2025, 1, "The product of the zeroes of 2x² − 7x + 6 is", ["Product of zeroes = [[c/a]] = 6/2 = 3."], ["7/2", "−7/2", "3", "−3"], 2],
    [2025, 3, "Find the zeroes of 6x² − 7x − 3 and verify the relationship between the zeroes and the coefficients.", [
      "6x² − 9x + 2x − 3 = [[(3x + 1)(2x − 3)]], so the zeroes are −1/3 and 3/2.",
      "Sum = −1/3 + 3/2 = 7/6 = [[−b/a]].",
      "Product = (−1/3)(3/2) = −1/2 = [[c/a]]. Verified.",
    ]],
    [2024, 2, "Find a quadratic polynomial whose zeroes have sum −3 and product 2.", [
      "Required polynomial: [[x² − (sum)x + product]].",
      "= [[x² + 3x + 2]].",
    ]],
    [2023, 2, "If α and β are the zeroes of x² − 4x + 3, find α² + β².", [
      "[[α + β = 4]] and [[αβ = 3]].",
      "α² + β² = (α + β)² − 2αβ = 16 − 6 = [[10]].",
    ]],
    [2019, 1, "If one zero of x² + 3x + k is 2, then k is", ["Put x = 2: 4 + 6 + k = 0, so [[k = −10]]."], ["10", "−10", "5", "−5"], 1],
    [2017, 3, "If α and β are the zeroes of 2x² − 5x + 7, find a polynomial whose zeroes are 2α + 3β and 3α + 2β.", [
      "[[α + β = 5/2]] and [[αβ = 7/2]]. Sum of new zeroes = 5(α + β) = 25/2.",
      "Product = 6(α + β)² + αβ = 6(25/4) + 7/2 = 41.",
      "Polynomial: x² − (25/2)x + 41, i.e. [[2x² − 25x + 82]].",
    ]],
  ],
  "maths-3": [
    [2026, 1, "The pair of equations x + 2y = 3 and 2x + 4y = 7 has", ["a₁/a₂ = b₁/b₂ = 1/2 but c₁/c₂ = 3/7, so the lines are [[parallel]]."], ["a unique solution", "exactly two solutions", "infinitely many solutions", "no solution"], 3],
    [2026, 3, "Solve 2x + 3y = 11 and 2x − 4y = −24. Hence find m for which y = mx + 3.", [
      "Subtracting the equations: 7y = 35, so [[y = 5]].",
      "2x + 15 = 11, so [[x = −2]].",
      "5 = −2m + 3, so [[m = −1]].",
    ]],
    [2025, 1, "For what value of k do kx + 2y = 5 and 3x + y = 1 have a unique solution?", ["A unique solution needs [[a₁/a₂ ≠ b₁/b₂]]: k/3 ≠ 2, so k ≠ 6."], ["k = 6", "k ≠ 6", "k = 3", "k ≠ 3"], 1],
    [2024, 2, "The sum of two numbers is 50 and their difference is 16. Find the numbers.", [
      "[[x + y = 50 and x − y = 16]]. Adding: 2x = 66.",
      "The numbers are [[33 and 17]].",
    ]],
    [2023, 3, "Five years ago Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. Find their present ages.", [
      "Let the ages be N and S. [[N − 5 = 3(S − 5)]], so N = 3S − 10.",
      "[[N + 10 = 2(S + 10)]], so N = 2S + 10.",
      "3S − 10 = 2S + 10 gives [[S = 20 years and N = 50 years]].",
    ]],
    [2020, 2, "For what value of k do kx + 3y = k − 3 and 12x + ky = k have infinitely many solutions?", [
      "Condition: [[k/12 = 3/k = (k − 3)/k]]. From the first two, k² = 36, so k = ±6.",
      "From the last two, k − 3 = 3, so [[k = 6]].",
    ]],
    [2018, 5, "A boat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours it can go 40 km upstream and 55 km downstream. Find the speed of the stream and of the boat in still water.", [
      "Let the boat's speed be x km/h and the stream's y km/h. Upstream speed = x − y, downstream = x + y.",
      "Let u = 1/(x − y) and v = 1/(x + y): [[30u + 44v = 10 and 40u + 55v = 13]].",
      "Solving, [[u = 1/5 and v = 1/11]].",
      "So x − y = 5 and x + y = 11.",
      "Boat: [[8 km/h]]; stream: [[3 km/h]].",
    ]],
  ],
  "maths-5": [
    [2026, 1, "The 10th term of the AP 2, 7, 12, … is", ["[[aₙ = a + (n − 1)d]] = 2 + 9 × 5 = 47."], ["45", "47", "50", "52"], 1],
    [2026, 3, "Find the sum of the first 22 terms of the AP 8, 3, −2, …", [
      "a = 8, d = −5, n = 22.",
      "[[Sₙ = n/2 [2a + (n − 1)d]]] = 11[16 + 21(−5)].",
      "= 11 × (−89) = [[−979]].",
    ]],
    [2025, 1, "The common difference of the AP whose nth term is 3n + 5 is", ["a₁ = 8 and a₂ = 11, so [[d = 3]], the coefficient of n."], ["3", "5", "8", "−3"], 0],
    [2024, 2, "Which term of the AP 21, 18, 15, … is −81?", [
      "[[21 + (n − 1)(−3) = −81]].",
      "n − 1 = 34, so it is the [[35th term]].",
    ]],
    [2023, 3, "The 3rd term of an AP is 5 and the 7th term is 9. Find the AP.", [
      "[[a + 2d = 5 and a + 6d = 9]].",
      "Subtracting: 4d = 4, so d = 1 and a = 3.",
      "The AP is [[3, 4, 5, 6, …]]",
    ]],
    [2019, 2, "How many two-digit numbers are divisible by 3?", [
      "They form the AP [[12, 15, …, 99]] with d = 3.",
      "99 = 12 + (n − 1)3, so [[n = 30]].",
    ]],
    [2017, 3, "The sum of the first 7 terms of an AP is 49 and that of the first 17 terms is 289. Find the sum of the first n terms.", [
      "7/2 [2a + 6d] = 49 gives [[a + 3d = 7]]; 17/2 [2a + 16d] = 289 gives [[a + 8d = 17]].",
      "So d = 2 and a = 1.",
      "Sₙ = n/2 [2 + (n − 1)2] = [[n²]].",
    ]],
  ],
  "maths-6": [
    [2026, 1, "ΔABC ~ ΔPQR with AB = 4 cm, PQ = 6 cm and BC = 6 cm. Then QR is", ["[[AB/PQ = BC/QR]]: 4/6 = 6/QR, so QR = 9 cm."], ["4 cm", "8 cm", "9 cm", "12 cm"], 2],
    [2025, 1, "In ΔABC, DE ∥ BC with D on AB and E on AC. If AD = 2 cm, DB = 3 cm and AE = 4 cm, then EC is", ["By the [[Basic Proportionality Theorem]], AD/DB = AE/EC, so EC = 6 cm."], ["5 cm", "6 cm", "8 cm", "2.5 cm"], 1],
    [2024, 2, "A vertical pole 6 m high casts a shadow 4 m long. At the same time a tower casts a shadow 28 m long. Find the height of the tower.", [
      "The two triangles are [[similar (AA)]], so h/28 = 6/4.",
      "[[h = 42 m]].",
    ]],
    [2023, 3, "The diagonals of a trapezium ABCD with AB ∥ DC intersect at O. Show that AO/BO = CO/DO.", [
      "∠OAB = ∠OCD ([[alternate angles]]) and ∠AOB = ∠COD (vertically opposite angles).",
      "So [[ΔAOB ~ ΔCOD]] by AA similarity.",
      "AO/CO = BO/DO, hence [[AO/BO = CO/DO]].",
    ]],
    [2019, 5, "State and prove the Basic Proportionality Theorem.", [
      "Statement: a line drawn parallel to one side of a triangle, cutting the other two sides in distinct points, [[divides them in the same ratio]].",
      "In ΔABC let DE ∥ BC. Join BE and CD; draw EN ⊥ AB and DM ⊥ AC.",
      "ar(ADE)/ar(BDE) = (½ × AD × EN)/(½ × DB × EN) = [[AD/DB]]; similarly ar(ADE)/ar(DEC) = [[AE/EC]].",
      "ΔBDE and ΔDEC are on the same base DE and between the same parallels, so [[ar(BDE) = ar(DEC)]].",
      "Therefore [[AD/DB = AE/EC]].",
    ]],
    [2018, 2, "In ΔPQR, S and T are points on PQ and PR such that PS = 3 cm, SQ = 6 cm, PT = 4 cm and TR = 8 cm. Is ST ∥ QR? Give a reason.", [
      "PS/SQ = 3/6 = 1/2 and PT/TR = 4/8 = 1/2.",
      "The sides are divided in the same ratio, so by the [[converse of BPT]], ST ∥ QR.",
    ]],
    [2017, 1, "Assertion (A): All congruent triangles are similar. Reason (R): All similar triangles are congruent.", ["Congruent triangles have equal angles and sides in the ratio 1 : 1, so A is true. Similar triangles can [[differ in size]], so R is false."], AR, 2],
  ],
  "maths-7": [
    [2026, 1, "The distance of the point (−6, 8) from the origin is", ["[[√(x² + y²)]] = √(36 + 64) = 10."], ["6", "8", "10", "14"], 2],
    [2026, 3, "Find the ratio in which the y-axis divides the line segment joining (5, −6) and (−1, −4). Also find the point of intersection.", [
      "Let the ratio be k : 1. On the y-axis x = 0: [[(−k + 5)/(k + 1) = 0]].",
      "k = 5, so the ratio is [[5 : 1]].",
      "y = (5(−4) + (−6))/6 = −13/3, so the point is [[(0, −13/3)]].",
    ]],
    [2025, 1, "The mid-point of the line segment joining (−2, 5) and (4, 3) is", ["[[((x₁ + x₂)/2, (y₁ + y₂)/2)]] = (1, 4)."], ["(1, 4)", "(2, 8)", "(3, 1)", "(−1, 4)"], 0],
    [2024, 2, "Find the point on the x-axis which is equidistant from (2, −5) and (−2, 9).", [
      "Let the point be (x, 0): [[(x − 2)² + 25 = (x + 2)² + 81]].",
      "−8x = 56, so x = −7. The point is [[(−7, 0)]].",
    ]],
    [2023, 3, "Show that the points (1, 7), (4, 2), (−1, −1) and (−4, 4) are the vertices of a square.", [
      "AB = BC = CD = DA = [[√34]] (each from √(9 + 25) or √(25 + 9)).",
      "Diagonals: AC = √(4 + 64) = √68 and BD = √(64 + 4) = [[√68]].",
      "All four sides are equal and the diagonals are equal, so ABCD is a [[square]].",
    ]],
    [2020, 2, "Find the values of y for which the distance between (2, −3) and (10, y) is 10 units.", [
      "[[64 + (y + 3)² = 100]], so (y + 3)² = 36.",
      "y + 3 = ±6, so [[y = 3 or y = −9]].",
    ]],
    [2019, 1, "Assertion (A): The point (0, 4) lies on the y-axis. Reason (R): The x-coordinate of every point on the y-axis is zero.", ["A point lies on the y-axis exactly when its [[x-coordinate is 0]], so R explains A."], AR, 0],
  ],
  "maths-8": [
    [2026, 1, "If sin A = 3/5, then cos A is", ["[[sin²A + cos²A = 1]], so cos A = √(1 − 9/25) = 4/5."], ["3/4", "4/5", "5/3", "4/3"], 1],
    [2026, 3, "Prove that √((1 + sin A)/(1 − sin A)) = sec A + tan A.", [
      "Multiply numerator and denominator inside the root by [[(1 + sin A)]].",
      "LHS = √((1 + sin A)²/(1 − sin²A)) = [[(1 + sin A)/cos A]].",
      "= 1/cos A + sin A/cos A = [[sec A + tan A]] = RHS.",
    ]],
    [2025, 1, "The value of sin 30° + cos 60° is", ["[[sin 30° = cos 60° = 1/2]], so the sum is 1."], ["0", "1/2", "1", "√3"], 2],
    [2024, 2, "Evaluate 2 tan²45° + cos²30° − sin²60°.", [
      "[[tan 45° = 1, cos 30° = sin 60° = √3/2]].",
      "= 2(1) + 3/4 − 3/4 = [[2]].",
    ]],
    [2023, 2, "If tan (A + B) = √3 and tan (A − B) = 1/√3, where 0° < A + B ≤ 90° and A > B, find A and B.", [
      "[[A + B = 60° and A − B = 30°]].",
      "Adding: 2A = 90°, so [[A = 45° and B = 15°]].",
    ]],
    [2019, 3, "If 15 cot A = 8, find sin A and sec A.", [
      "cot A = 8/15, so adjacent side = 8k and opposite side = 15k.",
      "Hypotenuse = √(64 + 225)k = [[17k]].",
      "[[sin A = 15/17 and sec A = 17/8]].",
    ]],
    [2017, 1, "Assertion (A): The value of sin θ can never be 5/4. Reason (R): In a right triangle the hypotenuse is the longest side.", ["sin θ = opposite side ÷ hypotenuse, which [[cannot exceed 1]], so R explains A."], AR, 0],
  ],
  "maths-9": [
    [2026, 1, "A pole 6 m high casts a shadow 2√3 m long on the ground. The Sun's elevation is", ["tan θ = 6/(2√3) = [[√3]], so θ = 60°."], ["30°", "45°", "60°", "90°"], 2],
    [2026, 2, "From a point on the ground 30 m away from the foot of a tower, the angle of elevation of its top is 30°. Find the height of the tower.", [
      "[[tan 30° = h/30]].",
      "h = 30/√3 = [[10√3 m]] ≈ 17.32 m.",
    ]],
    [2025, 3, "A tree breaks in a storm and its top touches the ground 8 m from its foot, making an angle of 30° with the ground. Find the height of the tree.", [
      "Standing part: [[tan 30° = h/8]], so h = 8/√3 m.",
      "Broken part: cos 30° = 8/l, so l = 16/√3 m.",
      "Height of the tree = 24/√3 = [[8√3 m]].",
    ]],
    [2024, 1, "The angle of elevation of the top of a tower from a point whose distance from its foot equals its height is", ["tan θ = h/h = 1, so [[θ = 45°]]."], ["30°", "45°", "60°", "90°"], 1],
    [2023, 5, "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Find the height of the tower.", [
      "Draw the figure: building AB = 7 m, tower CD, and BE ∥ AC meeting CD at E, so EC = 7 m.",
      "In the lower triangle, [[tan 45° = 7/AC]], so AC = BE = 7 m.",
      "In ΔBED, [[tan 60° = DE/7]], so DE = 7√3 m.",
      "CD = DE + EC = 7√3 + 7.",
      "Height of the tower = [[7(√3 + 1) m]] ≈ 19.12 m.",
    ]],
    [2019, 2, "A kite is flying at a height of 60 m. Its string makes an angle of 60° with the ground. Find the length of the string, assuming there is no slack.", [
      "[[sin 60° = 60/l]].",
      "l = 120/√3 = [[40√3 m]].",
    ]],
    [2017, 1, "When the object viewed is below the horizontal level of the eye, the angle between the line of sight and the horizontal is called the", ["Looking down gives the [[angle of depression]]; looking up gives the angle of elevation."], ["angle of elevation", "angle of depression", "right angle", "reflex angle"], 1],
  ],
  "maths-10": [
    [2026, 1, "From a point P, 13 cm from the centre of a circle of radius 5 cm, the length of the tangent to the circle is", ["The radius is perpendicular to the tangent: [[√(13² − 5²)]] = 12 cm."], ["8 cm", "10 cm", "12 cm", "18 cm"], 2],
    [2025, 1, "How many tangents can be drawn to a circle from a point inside it?", ["Every line through an interior point [[cuts the circle at two points]], so none is a tangent."], ["0", "1", "2", "Infinitely many"], 0],
    [2025, 3, "Prove that the lengths of tangents drawn from an external point to a circle are equal.", [
      "Let PQ and PR be tangents from P to a circle with centre O. Join OP, OQ and OR. [[∠OQP = ∠ORP = 90°]].",
      "OQ = OR (radii) and OP is common, so [[ΔOQP ≅ ΔORP]] by RHS.",
      "Hence [[PQ = PR]] (CPCT).",
    ]],
    [2024, 2, "Tangents PA and PB from a point P to a circle with centre O are inclined to each other at 80°. Find ∠POA.", [
      "∠OAP = ∠OBP = 90°, so [[∠AOB = 180° − 80° = 100°]].",
      "OP bisects ∠AOB, so [[∠POA = 50°]].",
    ]],
    [2023, 3, "Prove that a parallelogram circumscribing a circle is a rhombus.", [
      "Tangents from an external point are equal: [[AP = AS, BP = BQ, CR = CQ, DR = DS]].",
      "Adding: AB + CD = AD + BC.",
      "In a parallelogram AB = CD and AD = BC, so 2AB = 2AD. Hence AB = AD and ABCD is a [[rhombus]].",
    ]],
    [2020, 1, "Assertion (A): The tangent at any point of a circle is perpendicular to the radius through the point of contact. Reason (R): The lengths of tangents drawn from an external point to a circle are equal.", ["Both statements are true theorems, but R is a separate result and [[does not explain]] A."], AR, 1],
    [2018, 2, "Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.", [
      "The radius to the point of contact is perpendicular to the chord and [[bisects it]].",
      "Half chord = √(25 − 9) = 4 cm, so the chord is [[8 cm]].",
    ]],
  ],
  "maths-11": [
    [2026, 1, "The area of a sector of angle 90° of a circle of radius 14 cm is (π = 22/7)", ["[[(θ/360) × πr²]] = ¼ × 22/7 × 196 = 154 cm²."], ["77 cm²", "154 cm²", "308 cm²", "616 cm²"], 1],
    [2026, 3, "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the minor segment. (π = 3.14)", [
      "Area of sector = ¼ × 3.14 × 100 = [[78.5 cm²]].",
      "Area of the triangle = ½ × 10 × 10 = [[50 cm²]].",
      "Area of the minor segment = 78.5 − 50 = [[28.5 cm²]].",
    ]],
    [2025, 1, "The length of an arc of a sector of angle 60° of a circle of radius 21 cm is (π = 22/7)", ["[[(θ/360) × 2πr]] = ⅙ × 2 × 22/7 × 21 = 22 cm."], ["11 cm", "22 cm", "44 cm", "66 cm"], 1],
    [2024, 2, "The minute hand of a clock is 14 cm long. Find the area it sweeps in 5 minutes.", [
      "In 5 minutes the hand turns through [[30°]].",
      "Area = (30/360) × 22/7 × 14 × 14 = 154/3 ≈ [[51.33 cm²]].",
    ]],
    [2023, 2, "The circumference of a circle is 22 cm. Find the area of one of its quadrants.", [
      "2 × 22/7 × r = 22, so [[r = 3.5 cm]].",
      "Area of a quadrant = ¼ × 22/7 × 3.5 × 3.5 = [[9.625 cm²]].",
    ]],
    [2019, 3, "A horse is tied to a peg at one corner of a square field of side 15 m by a rope 5 m long. Find the area it can graze, and the increase in that area if the rope were 10 m long. (π = 3.14)", [
      "The horse grazes a [[quadrant]]: ¼ × 3.14 × 25 = 19.625 m².",
      "With a 10 m rope: ¼ × 3.14 × 100 = 78.5 m².",
      "Increase = 78.5 − 19.625 = [[58.875 m²]].",
    ]],
    [2017, 1, "If the circumference and the area of a circle are numerically equal, its radius is", ["[[2πr = πr²]] gives r = 2."], ["1 unit", "2 units", "π units", "4 units"], 1],
  ],
  "maths-12": [
    [2026, 1, "Two cubes, each of volume 64 cm³, are joined end to end. The surface area of the cuboid formed is", ["Each edge is 4 cm, so the cuboid is 8 × 4 × 4: [[2(lb + bh + hl)]] = 2(32 + 16 + 32) = 160 cm²."], ["128 cm²", "160 cm²", "192 cm²", "96 cm²"], 1],
    [2026, 3, "A toy is a cone mounted on a hemisphere, both of radius 3.5 cm. The total height of the toy is 15.5 cm. Find its total surface area. (π = 22/7)", [
      "Height of cone = 15.5 − 3.5 = 12 cm, so slant height [[l = √(144 + 12.25) = 12.5 cm]].",
      "CSA of cone = 22/7 × 3.5 × 12.5 = 137.5 cm²; CSA of hemisphere = 2 × 22/7 × 3.5² = 77 cm².",
      "Total surface area = [[214.5 cm²]].",
    ]],
    [2025, 1, "The volume of a hemisphere of radius r is", ["Half the volume of a sphere: ½ × 4/3 πr³ = [[⅔πr³]]."], ["⅓πr³", "⅔πr³", "4/3 πr³", "2πr²"], 1],
    [2024, 2, "A solid is a cone standing on a hemisphere, both of radius 1 cm. The height of the cone equals its radius. Find the volume of the solid in terms of π.", [
      "Volume = [[⅔πr³ + ⅓πr²h]] = ⅔π + ⅓π.",
      "= [[π cm³]].",
    ]],
    [2023, 3, "A solid toy is a hemisphere surmounted by a right circular cone. The height of the cone is 2 cm and the diameter of the base is 4 cm. Find the volume of the toy. (π = 3.14)", [
      "r = 2 cm. Volume of hemisphere = ⅔π(8) = 16π/3.",
      "Volume of cone = ⅓π(4)(2) = 8π/3.",
      "Total = 8π = [[25.12 cm³]].",
    ]],
    [2019, 2, "A vessel is a hollow hemisphere mounted by a hollow cylinder. The diameter is 14 cm and the total height is 13 cm. Find the inner surface area. (π = 22/7)", [
      "r = 7 cm and height of cylinder = 13 − 7 = 6 cm.",
      "Inner surface area = [[2πrh + 2πr²]] = 2 × 22/7 × 7 × (6 + 7) = [[572 cm²]].",
    ]],
    [2017, 1, "Assertion (A): When two cubes are joined face to face, the surface area of the solid formed is less than the sum of their surface areas. Reason (R): The two faces that are joined are no longer part of the surface.", ["Two faces [[disappear inside]] the solid, so R explains A."], AR, 0],
  ],
  "maths-13": [
    [2026, 1, "The empirical relationship between the three measures of central tendency is", ["[[3 Median = Mode + 2 Mean]]."], ["Mode = 3 Mean − 2 Median", "3 Median = Mode + 2 Mean", "2 Median = Mode + 3 Mean", "Median = Mode + Mean"], 1],
    [2026, 3, "Find the mean of this distribution. Classes 0–10, 10–20, 20–30, 30–40, 40–50 with frequencies 3, 5, 9, 5, 3.", [
      "Class marks: 5, 15, 25, 35, 45, and [[Σf = 25]].",
      "[[Σfx]] = 15 + 75 + 225 + 175 + 135 = 625.",
      "Mean = Σfx/Σf = [[25]].",
    ]],
    [2025, 1, "The class mark of the class 10–25 is", ["[[(lower limit + upper limit)/2]] = 35/2 = 17.5."], ["10", "15", "17.5", "25"], 2],
    [2024, 3, "Find the mode of this distribution. Classes 0–10, 10–20, 20–30, 30–40, 40–50 with frequencies 5, 8, 15, 10, 2.", [
      "[[Modal class: 20–30]], with l = 20, h = 10, f₁ = 15, f₀ = 8, f₂ = 10.",
      "[[Mode = l + ((f₁ − f₀)/(2f₁ − f₀ − f₂)) × h]] = 20 + (7/12) × 10.",
      "= [[25.83]] (approximately).",
    ]],
    [2023, 2, "If the mean of a distribution is 26 and its mode is 29, find the median.", [
      "[[3 Median = Mode + 2 Mean]] = 29 + 52 = 81.",
      "Median = [[27]].",
    ]],
    [2019, 5, "Find the median of this distribution. Classes 0–10, 10–20, 20–30, 30–40, 40–50, 50–60 with frequencies 5, 8, 20, 15, 7, 5.", [
      "[[N = 60]], so N/2 = 30.",
      "Cumulative frequencies: 5, 13, 33, 48, 55, 60.",
      "[[Median class: 20–30]], with l = 20, cf = 13, f = 20, h = 10.",
      "[[Median = l + ((N/2 − cf)/f) × h]] = 20 + (17/20) × 10.",
      "= [[28.5]].",
    ]],
    [2017, 1, "In the formula for the mode of grouped data, f₀ is the frequency of the", ["f₀ belongs to the class [[just before the modal class]]; f₂ to the class after it."], ["modal class", "class preceding the modal class", "class succeeding the modal class", "median class"], 1],
  ],
  "maths-14": [
    [2026, 1, "A die is thrown once. The probability of getting a prime number is", ["The primes are 2, 3 and 5: [[3 favourable outcomes out of 6]]."], ["1/6", "1/3", "1/2", "2/3"], 2],
    [2026, 2, "One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a red king, (ii) a face card.", [
      "(i) There are 2 red kings: P = 2/52 = [[1/26]].",
      "(ii) There are 12 face cards: P = 12/52 = [[3/13]].",
    ]],
    [2025, 1, "Which of these cannot be the probability of an event?", ["A probability always lies [[between 0 and 1]], so it cannot be negative."], ["2/3", "0.7", "15%", "−1.5"], 3],
    [2024, 3, "Two dice are thrown together. Find the probability of getting (i) a sum of 8, (ii) a doublet, (iii) a sum of at least 11.", [
      "Total outcomes = 36. (i) (2,6), (3,5), (4,4), (5,3), (6,2): P = [[5/36]].",
      "(ii) Six doublets: P = 6/36 = [[1/6]].",
      "(iii) (5,6), (6,5), (6,6): P = 3/36 = [[1/12]].",
    ]],
    [2023, 2, "A bag has 3 red and 5 black balls. One ball is drawn at random. Find the probability that it is (i) red, (ii) not red.", [
      "(i) P(red) = [[3/8]].",
      "(ii) P(not red) = 1 − 3/8 = [[5/8]].",
    ]],
    [2020, "case", "Case study: A box holds 90 discs numbered 1 to 90. One disc is drawn at random. Find the probability that it bears (i) a two-digit number, (ii) a perfect square, (iii) a number divisible by 5.", [
      "Total number of outcomes = [[90]]. (1 mark)",
      "(i) Two-digit numbers 10 to 90: 81, so P = 81/90 = [[9/10]]. (1 mark)",
      "(ii) Perfect squares 1, 4, …, 81: 9, so P = 9/90 = [[1/10]]. (1 mark)",
      "(iii) Multiples of 5: 18, so P = 18/90 = [[1/5]]. (1 mark)",
    ]],
    [2018, 1, "Assertion (A): The probability of a sure event is 1. Reason (R): The probability of any event E satisfies 0 ≤ P(E) ≤ 1.", ["Both are true, but R gives only the range of a probability and [[does not explain]] why a sure event has probability 1."], AR, 1],
  ],
};
