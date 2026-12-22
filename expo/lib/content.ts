// Everything the app teaches. Two chapters are written out in full; the rest list their NCERT titles.
// The questions and year counts are examples written for this app, not copies of the board papers.
import type { Marks, Question } from "./study";

export type SubjectId = "science" | "maths" | "sst" | "english" | "hindi";

export interface Subject {
  id: SubjectId;
  name: string;
  detail?: string;
}

export const SUBJECTS: Subject[] = [
  { id: "science", name: "Science" },
  { id: "maths", name: "Mathematics", detail: "Standard & Basic" },
  { id: "sst", name: "Social Science" },
  { id: "english", name: "English" },
  { id: "hindi", name: "Hindi" },
];

export interface Chapter {
  id: string;
  subject: SubjectId;
  n: number;
  title: string;
  /** The book or unit the chapter belongs to. */
  group?: string;
}

function chapters(subject: SubjectId, groups: [string | undefined, string[]][]): Chapter[] {
  let n = 0;
  return groups.flatMap(([group, titles]) =>
    titles.map((title) => {
      n += 1;
      return { id: `${subject}-${n}`, subject, n, title, group };
    }),
  );
}

export const CHAPTERS: Chapter[] = [
  ...chapters("science", [
    ["Chemistry", ["Chemical Reactions and Equations", "Acids, Bases and Salts", "Metals and Non-metals", "Carbon and its Compounds"]],
    ["Biology", ["Life Processes", "Control and Coordination", "How Do Organisms Reproduce?", "Heredity"]],
    ["Physics", ["Light – Reflection and Refraction", "The Human Eye and the Colourful World", "Electricity", "Magnetic Effects of Electric Current"]],
    ["Biology", ["Our Environment"]],
  ]),
  ...chapters("maths", [
    ["Number Systems", ["Real Numbers"]],
    ["Algebra", ["Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions"]],
    ["Geometry", ["Triangles"]],
    ["Coordinate Geometry", ["Coordinate Geometry"]],
    ["Trigonometry", ["Introduction to Trigonometry", "Some Applications of Trigonometry"]],
    ["Geometry", ["Circles"]],
    ["Mensuration", ["Areas Related to Circles", "Surface Areas and Volumes"]],
    ["Statistics & Probability", ["Statistics", "Probability"]],
  ]),
  ...chapters("sst", [
    ["History", ["The Rise of Nationalism in Europe", "Nationalism in India", "The Making of a Global World", "The Age of Industrialisation", "Print Culture and the Modern World"]],
    ["Geography", ["Resources and Development", "Forest and Wildlife Resources", "Water Resources", "Agriculture", "Minerals and Energy Resources", "Manufacturing Industries", "Lifelines of National Economy"]],
    ["Political Science", ["Power-sharing", "Federalism", "Gender, Religion and Caste", "Political Parties", "Outcomes of Democracy"]],
    ["Economics", ["Development", "Sectors of the Indian Economy", "Money and Credit", "Globalisation and the Indian Economy", "Consumer Rights"]],
  ]),
  ...chapters("english", [
    ["First Flight", ["A Letter to God", "Nelson Mandela: Long Walk to Freedom", "Two Stories about Flying", "From the Diary of Anne Frank", "Glimpses of India", "Mijbil the Otter", "Madam Rides the Bus", "The Sermon at Benares", "The Proposal"]],
    ["Footprints without Feet", ["A Triumph of Surgery", "The Thief's Story", "The Midnight Visitor", "A Question of Trust", "Footprints without Feet", "The Making of a Scientist", "The Necklace", "Bholi", "The Book That Saved the Earth"]],
  ]),
  ...chapters("hindi", [
    ["क्षितिज – काव्य खंड", ["सूरदास – पद", "तुलसीदास – राम-लक्ष्मण-परशुराम संवाद", "जयशंकर प्रसाद – आत्मकथ्य", "सूर्यकांत त्रिपाठी 'निराला' – उत्साह, अट नहीं रही है", "नागार्जुन – यह दंतुरित मुसकान, फसल", "मंगलेश डबराल – संगतकार"]],
    ["क्षितिज – गद्य खंड", ["स्वयं प्रकाश – नेताजी का चश्मा", "रामवृक्ष बेनीपुरी – बालगोबिन भगत", "यशपाल – लखनवी अंदाज़", "मन्नू भंडारी – एक कहानी यह भी", "यतींद्र मिश्र – नौबतखाने में इबादत", "भदंत आनंद कौसल्यायन – संस्कृति"]],
  ]),
];

export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id);
export const subjectById = (id: SubjectId) => SUBJECTS.find((s) => s.id === id)!;

export interface Topic {
  id: string;
  title: string;
  minutes: number;
  /** `[[word]]` marks a CBSE marking-scheme keyword. */
  points: string[];
  analogy: string;
}

type RawTopic = Omit<Topic, "id">;
type RawQuestion = [year: number, marks: Marks, text: string, steps: string[]];

const TOPICS: Record<string, RawTopic[]> = {
  "science-7": [
    {
      title: "Why organisms make copies of themselves",
      minutes: 3,
      points: [
        "Reproduction begins with [[DNA copying]] in the nucleus, so the body design passes to the next generation.",
        "Copying is never perfect. The small differences are called [[variations]].",
        "Variations help a [[species survive]] when the environment changes, even if some individuals do not.",
      ],
      analogy:
        "Think of photocopying your notes for a friend. Every copy is almost the same, but one may have a slightly darker line. In nature those tiny differences are what save a species when conditions change.",
    },
    {
      title: "Asexual reproduction: one parent, six methods",
      minutes: 4,
      points: [
        "[[Fission]]: Amoeba splits in two (binary); Plasmodium splits into many (multiple).",
        "[[Fragmentation]] in Spirogyra and [[regeneration]] in Planaria and Hydra.",
        "[[Budding]] in Hydra and yeast; [[spore formation]] in Rhizopus.",
        "[[Vegetative propagation]]: new plants from roots, stems or leaves, as in Bryophyllum.",
      ],
      analogy:
        "A rose cutting planted in your garden grows into the same rose. One parent, no seeds, and the new plant is a copy of the old one.",
    },
    {
      title: "Sexual reproduction in flowering plants",
      minutes: 4,
      points: [
        "Stamen makes pollen (male gamete); the pistil's ovary holds ovules (female gamete).",
        "[[Pollination]] is the transfer of pollen from anther to stigma: self or cross.",
        "The [[pollen tube]] carries the male gamete down the style to the ovule, where [[fertilisation]] forms the [[zygote]].",
        "After fertilisation the [[ovule becomes the seed]] and the [[ovary becomes the fruit]].",
      ],
      analogy:
        "Pollination is the courier reaching the right address. The pollen tube is the lift that takes the parcel down to the flat where it is opened.",
    },
    {
      title: "Human reproduction and reproductive health",
      minutes: 5,
      points: [
        "Testes make sperms and [[testosterone]]; they lie in the scrotum because sperm formation needs a [[lower temperature]].",
        "Ovaries release one egg a month; fertilisation happens in the [[oviduct (fallopian tube)]].",
        "The embryo implants in the uterus and is nourished through the [[placenta]].",
        "If the egg is not fertilised, the uterine lining breaks down: [[menstruation]].",
        "[[Contraception]]: barrier (condom), chemical (oral pills), IUCD (Copper-T) and surgical methods.",
      ],
      analogy:
        "The placenta works like a school canteen counter: food and oxygen pass across to the baby and waste comes back, but the two blood supplies never mix.",
    },
  ],
  "maths-4": [
    {
      title: "What makes an equation quadratic",
      minutes: 3,
      points: [
        "[[Standard form]]: ax² + bx + c = 0, where a, b, c are real and [[a ≠ 0]].",
        "Always simplify first. If the x² terms cancel, the equation is not quadratic.",
        "A value of x that satisfies the equation is a [[root]]. A quadratic has [[at most two roots]].",
      ],
      analogy:
        "A ball thrown up comes back down. Its height follows a quadratic, and the two roots are the two moments it is at ground level: when it leaves and when it lands.",
    },
    {
      title: "Solving by factorisation",
      minutes: 4,
      points: [
        "[[Split the middle term]]: find two numbers whose product is a × c and whose sum is b.",
        "Factorise into two brackets and put [[each factor equal to zero]].",
        "Write both roots clearly. The last mark is for stating them.",
      ],
      analogy:
        "It is like finding which two friends shared a bill: you know what they paid together and what their amounts multiply to, and you work back to each one.",
    },
    {
      title: "Quadratic formula and the discriminant",
      minutes: 4,
      points: [
        "[[Discriminant]] D = b² − 4ac. Write it first: it carries a mark of its own.",
        "[[x = (−b ± √D) / 2a]] gives both roots when D ≥ 0.",
        "Substitute with brackets around negative values to avoid sign mistakes.",
      ],
      analogy:
        "The discriminant is the weather forecast before a trip. Check it first and you know what kind of answer is waiting before you do the long working.",
    },
    {
      title: "Nature of roots and word problems",
      minutes: 5,
      points: [
        "D > 0: [[two distinct real roots]]. D = 0: [[two equal real roots]]. D < 0: [[no real roots]].",
        "For word problems: let the unknown be x, [[form the equation]], solve, then [[reject the root]] that cannot be true (negative speed, age or length).",
        "End with a sentence that answers the question with its unit.",
      ],
      analogy:
        "Two roots can come out of the working, but only one fits real life. A train cannot run at −45 km/h, so that root is left on the platform.",
    },
  ],
};

const QUESTIONS: Record<string, RawQuestion[]> = {
  "science-7": [
    [2026, 1, "Name the mode of asexual reproduction in Plasmodium.", ["[[Multiple fission]]: the parent cell divides into many daughter cells at once."]],
    [2026, 2, "Why is DNA copying an essential part of the process of reproduction?", [
      "DNA carries the information for making proteins, which decide the [[body design]]. Copying passes it on to the offspring.",
      "Copying is not perfectly accurate, which gives rise to [[variations]] that help the species survive over time.",
    ]],
    [2026, 3, "State one function each of (a) seminal vesicles and prostate gland, (b) placenta, (c) fallopian tube.", [
      "(a) Their secretions make sperm transport easier and provide [[nutrition to the sperms]].",
      "(b) The placenta supplies [[glucose and oxygen]] from the mother's blood to the embryo and removes its waste.",
      "(c) The fallopian tube carries the egg from the ovary to the uterus and is the [[site of fertilisation]].",
    ]],
    [2026, 3, "Explain what happens in a flower after a pollen grain lands on a suitable stigma, up to the formation of the zygote.", [
      "The pollen grain germinates and a [[pollen tube]] grows through the style towards the ovary.",
      "The tube carries the [[male germ cell]] to the ovule.",
      "The male germ cell fuses with the egg cell ([[fertilisation]]) to form the [[zygote]].",
    ]],
    [2025, 1, "Which part of a flower develops into the fruit after fertilisation?", ["The [[ovary]] grows and ripens to form the fruit."]],
    [2025, 2, "Distinguish between self-pollination and cross-pollination.", [
      "[[Self-pollination]]: pollen is transferred to the stigma of the same flower (or another flower of the same plant).",
      "[[Cross-pollination]]: pollen is transferred to the stigma of a flower on another plant of the same species, by agents such as wind, water or insects.",
    ]],
    [2025, 5, "(a) List two changes seen in girls at puberty. (b) What happens when the egg is not fertilised? (c) Name any two methods of contraception and state how each works.", [
      "(a) Breast size begins to increase and [[menstruation]] starts. (Any two valid changes: 1 mark.)",
      "(b) The thick, spongy lining of the uterus is no longer needed.",
      "It slowly breaks down and comes out through the vagina as blood and mucus, lasting about 2 to 8 days.",
      "(c) [[Barrier method]] (condom): prevents sperm from reaching the egg.",
      "[[Oral pills]]: change the hormonal balance so that eggs are not released. (IUCD or surgical methods also accepted.)",
    ]],
    [2024, 1, "How does Bryophyllum reproduce?", ["By [[vegetative propagation]]: buds in the notches along the leaf margin fall on soil and grow into new plants."]],
    [2024, 1, "How many chromosomes are present in a human gamete?", ["[[23 chromosomes]], half the number in a body cell."]],
    [2024, 2, "What is regeneration? Why can complex organisms not reproduce by this method?", [
      "[[Regeneration]] is the ability of an organism to grow a whole new individual from its cut body parts, as in Planaria.",
      "Complex organisms have specialised cells organised into [[tissues and organs]], so a cut part cannot rebuild the whole body.",
    ]],
    [2024, 3, "List any three advantages of vegetative propagation.", [
      "Plants raised this way [[bear flowers and fruits earlier]] than those grown from seeds.",
      "Plants that have [[lost the capacity to produce seeds]] (banana, rose, jasmine) can be propagated.",
      "All plants produced are [[genetically similar]] to the parent and keep its characters.",
    ]],
    [2024, "case", "Case study: A health worker tells a class that reproductive health means safe and responsible choices. (i) Name two bacterial sexually transmitted diseases. (ii) How does a condom help? (iii) Why is prenatal sex determination banned by law?", [
      "(i) [[Gonorrhoea and syphilis]]. (1 mark)",
      "(ii) It is a [[barrier]] that prevents sperm reaching the egg and also reduces the spread of infections. (1 mark)",
      "(iii) It was being misused for [[female foeticide]], which lowers the child sex ratio. (1 mark)",
      "A healthy society needs a balanced female-to-male ratio. (1 mark)",
    ]],
    [2023, 1, "Where does fertilisation take place in the human female?", ["In the [[oviduct (fallopian tube)]]."]],
    [2023, 2, "How is variation useful for the survival of a species over time?", [
      "A sudden change in the environment (temperature, water level) may wipe out most of a population.",
      "A few [[variants]] that can tolerate the change survive and reproduce, so the [[species continues]].",
    ]],
    [2023, 3, "Explain binary fission in Amoeba. How is it different in Leishmania, and what is multiple fission?", [
      "In Amoeba the nucleus divides first and then the cytoplasm, in [[any plane]], forming two daughter cells.",
      "In Leishmania, which has a whip-like flagellum, fission occurs in a [[definite orientation]] relative to it.",
      "In [[multiple fission]] (Plasmodium) one cell divides into many daughter cells at the same time.",
    ]],
    [2022, 2, "How does the embryo get nourishment inside the mother's body?", [
      "Through the [[placenta]], a disc embedded in the uterine wall with villi on the embryo's side.",
      "The villi give a [[large surface area]] for glucose and oxygen to pass from the mother's blood to the embryo.",
    ]],
    [2022, 3, "Describe spore formation in Rhizopus. Give one advantage of this method.", [
      "The thread-like [[hyphae]] bear blob-like [[sporangia]] that contain spores.",
      "Spores are released and grow into new Rhizopus individuals when they land on a moist surface.",
      "Advantage: spores have [[thick walls]] that protect them until conditions are favourable.",
    ]],
    [2020, 1, "Name one organism that reproduces by budding.", ["[[Hydra]] (or yeast)."]],
    [2020, 3, "State two functions of the testes. Why are they located outside the abdominal cavity?", [
      "They [[produce sperms]].",
      "They secrete the hormone [[testosterone]], which controls the changes seen in boys at puberty.",
      "Sperm formation needs a temperature [[lower than normal body temperature]], which the scrotum provides.",
    ]],
    [2019, 2, "Distinguish between unisexual and bisexual flowers, with one example of each.", [
      "[[Unisexual]]: has either stamens or pistil, e.g. papaya, watermelon.",
      "[[Bisexual]]: has both stamens and pistil, e.g. Hibiscus, mustard.",
    ]],
    [2019, 5, "Name the parts of the human female reproductive system and state the function of each. What happens to the uterus lining if fertilisation occurs?", [
      "[[Ovaries]]: produce eggs and the hormones oestrogen and progesterone.",
      "[[Oviducts]]: carry the egg to the uterus; fertilisation occurs here.",
      "[[Uterus]]: the embryo implants and develops here.",
      "[[Cervix and vagina]]: the uterus opens into the vagina through the cervix; it receives sperms and is the birth canal.",
      "If fertilisation occurs, the lining [[thickens and is richly supplied with blood]] to nourish the embryo.",
    ]],
    [2018, 1, "Expand IUCD and give one example.", ["[[Intrauterine contraceptive device]], e.g. Copper-T."]],
    [2018, 3, "List three categories of contraceptive methods and explain briefly how each prevents pregnancy.", [
      "[[Barrier methods]] (condoms): stop sperm from meeting the egg.",
      "[[Chemical methods]] (oral pills): alter hormone balance so eggs are not released.",
      "[[Surgical methods]] (vasectomy, tubectomy): block the vas deferens or the fallopian tube.",
    ]],
    [2017, 2, "Why does the chromosome number stay the same in the offspring of sexually reproducing organisms?", [
      "Gametes are formed by a division that [[halves the chromosome number]] (meiosis).",
      "When two gametes fuse, the [[zygote regains the original number]].",
    ]],
    [2017, 3, "Differentiate between fragmentation and regeneration, with one example each.", [
      "[[Fragmentation]]: a simple multicellular body breaks into pieces and each piece grows into a new individual, e.g. Spirogyra.",
      "[[Regeneration]]: specialised cells multiply and rebuild a full organism from a cut part, e.g. Planaria.",
      "Fragmentation is a regular way of reproducing; regeneration does not depend on reproduction, since the organism is not normally cut up.",
    ]],
  ],
  "maths-4": [
    [2026, 1, "Find the discriminant of 2x² − 4x + 3 = 0.", ["[[D = b² − 4ac]] = (−4)² − 4(2)(3) = 16 − 24 = −8."]],
    [2026, 2, "Find the roots of x² − 3x − 10 = 0 by factorisation.", [
      "[[Split the middle term]]: x² − 5x + 2x − 10 = 0, so (x − 5)(x + 2) = 0.",
      "Roots: [[x = 5 and x = −2]].",
    ]],
    [2026, 3, "Find the value of k for which the equation kx(x − 2) + 6 = 0 has two equal roots.", [
      "Write in standard form: kx² − 2kx + 6 = 0.",
      "For [[equal roots, D = 0]]: (−2k)² − 4(k)(6) = 0, so 4k² − 24k = 0.",
      "4k(k − 6) = 0. Since k ≠ 0, [[k = 6]].",
    ]],
    [2026, 3, "The sum of two numbers is 15 and the sum of their reciprocals is 3/10. Find the numbers.", [
      "Let the numbers be x and 15 − x. Then [[1/x + 1/(15 − x) = 3/10]].",
      "15 / (x(15 − x)) = 3/10, so x² − 15x + 50 = 0.",
      "(x − 5)(x − 10) = 0. The numbers are [[5 and 10]].",
    ]],
    [2025, 1, "State the nature of the roots of x² + x + 1 = 0.", ["D = 1 − 4 = −3 < 0, so the equation has [[no real roots]]."]],
    [2025, 2, "Solve 2x² − 7x + 3 = 0 using the quadratic formula.", [
      "[[D = 49 − 24 = 25]].",
      "x = (7 ± 5)/4, so [[x = 3 or x = 1/2]].",
    ]],
    [2025, 5, "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.", [
      "Let the speed be x km/h. Time taken = 360/x hours.",
      "[[360/x − 360/(x + 5) = 1]].",
      "360(x + 5) − 360x = x(x + 5), so x² + 5x − 1800 = 0.",
      "(x + 45)(x − 40) = 0, so x = −45 or x = 40.",
      "[[Speed cannot be negative]], so the speed of the train is [[40 km/h]].",
    ]],
    [2024, 1, "If x = 3 is a root of x² − 2kx − 6 = 0, find k.", ["Substitute x = 3: 9 − 6k − 6 = 0, so [[k = 1/2]]."]],
    [2024, 1, "What is the maximum number of roots a quadratic equation can have?", ["[[Two]]."]],
    [2024, 2, "Find two consecutive positive integers, the sum of whose squares is 365.", [
      "Let them be x and x + 1: [[x² + (x + 1)² = 365]], so x² + x − 182 = 0.",
      "(x + 14)(x − 13) = 0. Taking the positive value, the integers are [[13 and 14]].",
    ]],
    [2024, 3, "The diagonal of a rectangular field is 60 m more than the shorter side. The longer side is 30 m more than the shorter side. Find the sides of the field.", [
      "Let the shorter side be x m. Longer side = x + 30, diagonal = x + 60.",
      "By [[Pythagoras theorem]]: x² + (x + 30)² = (x + 60)², so x² − 60x − 2700 = 0.",
      "(x − 90)(x + 30) = 0, so x = 90. The sides are [[90 m and 120 m]].",
    ]],
    [2024, "case", "Case study: A school plans a rectangular garden of area 528 m². Its length is one metre more than twice its breadth. (i) Form the quadratic equation for the breadth x. (ii) Find the breadth. (iii) Find the length and the perimeter.", [
      "(i) x(2x + 1) = 528, so [[2x² + x − 528 = 0]]. (1 mark)",
      "(ii) 2x² − 32x + 33x − 528 = 0, so (x − 16)(2x + 33) = 0. (1 mark)",
      "Breadth [[x = 16 m]], rejecting the negative value. (1 mark)",
      "(iii) Length = 33 m and perimeter = 2(33 + 16) = [[98 m]]. (1 mark)",
    ]],
    [2023, 1, "For what value of k does x² + 4x + k = 0 have real and equal roots?", ["D = 16 − 4k = 0, so [[k = 4]]."]],
    [2023, 2, "Solve 6x² − x − 2 = 0 by factorisation.", [
      "6x² + 3x − 4x − 2 = 0, so [[(3x − 2)(2x + 1) = 0]].",
      "[[x = 2/3 or x = −1/2]].",
    ]],
    [2023, 3, "Two water taps together can fill a tank in 9⅜ hours. The tap of larger diameter takes 10 hours less than the smaller one to fill the tank separately. Find the time each tap takes.", [
      "Let the smaller tap take x hours; the larger takes x − 10. [[1/x + 1/(x − 10) = 8/75]].",
      "75(2x − 10) = 8x(x − 10), so 4x² − 115x + 375 = 0.",
      "(x − 25)(4x − 15) = 0. x = 15/4 is rejected, so the taps take [[25 hours and 15 hours]].",
    ]],
    [2022, 2, "Find the discriminant of 3x² − 2x + 1/3 = 0 and hence the nature of its roots.", [
      "[[D = (−2)² − 4(3)(1/3) = 0]].",
      "The equation has [[two equal real roots]], each x = 1/3.",
    ]],
    [2022, 3, "The sum of the reciprocals of Rehman's ages (in years) 3 years ago and 5 years from now is 1/3. Find his present age.", [
      "Let his present age be x years: [[1/(x − 3) + 1/(x + 5) = 1/3]].",
      "3(2x + 2) = (x − 3)(x + 5), so x² − 4x − 21 = 0.",
      "(x − 7)(x + 3) = 0. Age cannot be negative, so his present age is [[7 years]].",
    ]],
    [2020, 1, "Is x(x + 1) + 8 = (x + 2)(x − 2) a quadratic equation? Justify.", ["Simplifying: x² + x + 8 = x² − 4, so x + 12 = 0. The x² terms cancel, so it is [[not a quadratic equation]]."]],
    [2020, 3, "A motorboat whose speed is 18 km/h in still water takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Find the speed of the stream.", [
      "Let the stream speed be x km/h. [[24/(18 − x) − 24/(18 + x) = 1]].",
      "48x = 324 − x², so x² + 48x − 324 = 0.",
      "(x + 54)(x − 6) = 0. Rejecting the negative value, the stream flows at [[6 km/h]].",
    ]],
    [2019, 2, "Find the values of k for which 2x² + kx + 3 = 0 has two equal roots.", [
      "For [[equal roots, D = 0]]: k² − 24 = 0.",
      "[[k = ±2√6]].",
    ]],
    [2019, 5, "A train travels 480 km at a uniform speed. If the speed had been 8 km/h less, it would have taken 3 hours more to cover the same distance. Find the speed of the train.", [
      "Let the speed be x km/h.",
      "[[480/(x − 8) − 480/x = 3]].",
      "480 × 8 = 3x(x − 8), so x² − 8x − 1280 = 0.",
      "(x − 40)(x + 32) = 0, so x = 40 or x = −32.",
      "Speed cannot be negative, so the speed is [[40 km/h]].",
    ]],
    [2018, 1, "If x = −1/2 is a solution of 3x² + 2kx − 3 = 0, find k.", ["3(1/4) − k − 3 = 0, so [[k = −9/4]]."]],
    [2018, 3, "The sum of the areas of two squares is 468 m². If the difference of their perimeters is 24 m, find the sides of the two squares.", [
      "Difference of perimeters 24 m means the sides differ by 6 m. Let the sides be x and x − 6.",
      "[[x² + (x − 6)² = 468]], so x² − 6x − 216 = 0.",
      "(x − 18)(x + 12) = 0. The sides are [[18 m and 12 m]].",
    ]],
    [2017, 2, "Solve √2x² + 7x + 5√2 = 0.", [
      "√2x² + 2x + 5x + 5√2 = 0, so [[(√2x + 5)(x + √2) = 0]].",
      "[[x = −5/√2 or x = −√2]].",
    ]],
    [2017, 3, "Find the roots of 1/(x + 4) − 1/(x − 7) = 11/30, where x ≠ −4, 7.", [
      "Take the LCM: [[−11 / ((x + 4)(x − 7)) = 11/30]].",
      "(x + 4)(x − 7) = −30, so x² − 3x + 2 = 0.",
      "(x − 1)(x − 2) = 0. The roots are [[x = 1 and x = 2]].",
    ]],
  ],
};

export function chapterTopics(chapterId: string): Topic[] {
  return (TOPICS[chapterId] ?? []).map((t, i) => ({ ...t, id: `${chapterId}-t${i + 1}` }));
}

export function chapterQuestions(chapterId: string): Question[] {
  return (QUESTIONS[chapterId] ?? []).map(([year, marks, text, steps], i) => ({ id: `${chapterId}-q${i + 1}`, year, marks, text, steps }));
}

export const hasFullContent = (chapterId: string) => chapterId in TOPICS;

/** The chapter a question id belongs to, for the Mistake Vault. */
export function questionById(id: string): { question: Question; chapter: Chapter } | undefined {
  const chapterId = id.replace(/-q\d+$/, "");
  const chapter = chapterById(chapterId);
  const question = chapterQuestions(chapterId).find((q) => q.id === id);
  return chapter && question ? { chapter, question } : undefined;
}

export interface ChapterFile {
  id: string;
  title: string;
  detail: string;
}

export function chapterFiles(chapterId: string): ChapterFile[] {
  return [
    { id: `${chapterId}-ncert`, title: "NCERT Chapter PDF", detail: "Full textbook chapter" },
    { id: `${chapterId}-sheet`, title: "1-Page Crisp Revision Sheet", detail: "Everything on one side" },
    { id: `${chapterId}-diagrams`, title: "Important Diagrams & Formulas", detail: "What to draw and remember" },
  ];
}

export type PaperSubjectId = "science" | "maths-standard" | "maths-basic" | "sst" | "english" | "hindi";

export const PAPER_SUBJECTS: { id: PaperSubjectId; name: string; code: string }[] = [
  { id: "science", name: "Science", code: "086" },
  { id: "maths-standard", name: "Maths Standard", code: "041" },
  { id: "maths-basic", name: "Maths Basic", code: "241" },
  { id: "sst", name: "Social Science", code: "087" },
  { id: "english", name: "English", code: "184" },
  { id: "hindi", name: "Hindi", code: "002" },
];

export const SESSION = "2026–27";

export interface SamplePaper {
  id: string;
  subject: PaperSubjectId;
  set: number;
  title: string;
}

export function samplePapers(subject: PaperSubjectId): SamplePaper[] {
  return [1, 2, 3].map((set) => ({ id: `${subject}-set${set}`, subject, set, title: `Set ${set}` }));
}

export function paperById(id: string): SamplePaper | undefined {
  const m = /^(.*)-set([123])$/.exec(id);
  if (!m || !PAPER_SUBJECTS.some((s) => s.id === m[1])) return undefined;
  return { id, subject: m[1] as PaperSubjectId, set: Number(m[2]), title: `Set ${m[2]}` };
}

/** The questions of a timed attempt. Only Science and Mathematics have questions written so far. */
export function paperQuestions(paper: SamplePaper): Question[] {
  const pool =
    paper.subject === "science"
      ? chapterQuestions("science-7")
      : paper.subject === "maths-standard"
        ? chapterQuestions("maths-4")
        : paper.subject === "maths-basic"
          ? chapterQuestions("maths-4").filter((q) => q.marks !== 5 && q.marks !== "case")
          : [];
  return pool.filter((_, i) => i % 3 === paper.set - 1);
}
