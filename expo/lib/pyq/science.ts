// Practice questions written for this app in the CBSE board pattern, not copies of the board papers.
import { AR, type RawQuestion } from "./types";

export const SCIENCE_PYQ: Record<string, RawQuestion[]> = {
  "science-1": [
    [2026, 1, "Which of these is a double displacement reaction?", ["Two compounds exchange ions here, and insoluble [[BaSO₄]] forms as a white precipitate."], ["2H₂ + O₂ → 2H₂O", "CaCO₃ → CaO + CO₂", "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl", "Zn + CuSO₄ → ZnSO₄ + Cu"], 2],
    [2026, 3, "What is rancidity? State two ways of preventing it.", [
      "Rancidity is the [[oxidation of fats and oils]] in food, which changes its smell and taste.",
      "Add [[antioxidants]] or keep food in [[air-tight containers]].",
      "Flush packets with [[nitrogen]], as is done for chips, or refrigerate the food.",
    ]],
    [2025, 1, "Assertion (A): Iron articles are painted. Reason (R): Paint keeps moist air away from the iron surface, so it does not rust.", ["Rusting needs both [[air and moisture]]. Paint cuts off both, so R correctly explains A."], AR, 0],
    [2024, 2, "Why should a magnesium ribbon be cleaned before burning it in air? Write the balanced equation for the burning.", [
      "To remove the layer of [[magnesium oxide]] (and carbonate) on its surface, so that the metal can burn.",
      "[[2Mg + O₂ → 2MgO]]",
    ]],
    [2023, 1, "Fe₂O₃ + 2Al → Al₂O₃ + 2Fe is an example of a", ["The more reactive aluminium [[displaces]] iron from its oxide."], ["combination reaction", "displacement reaction", "decomposition reaction", "double displacement reaction"], 1],
    [2020, 3, "Decomposition reactions need energy as heat, light or electricity. Write one balanced equation for each case.", [
      "Heat: [[CaCO₃ → CaO + CO₂]] (thermal decomposition).",
      "Light: [[2AgCl → 2Ag + Cl₂]] in sunlight.",
      "Electricity: [[2H₂O → 2H₂ + O₂]] (electrolysis of water).",
    ]],
    [2018, 2, "In the reaction CuO + H₂ → Cu + H₂O, name the substance oxidised and the substance reduced.", [
      "[[H₂ is oxidised]] to H₂O because it gains oxygen.",
      "[[CuO is reduced]] to Cu because it loses oxygen. It is a redox reaction.",
    ]],
  ],
  "science-2": [
    [2026, 1, "A solution turns red litmus blue. Its pH is likely to be", ["Only a [[base]] turns red litmus blue, and bases have a pH above 7."], ["1", "4", "5", "10"], 3],
    [2026, 2, "Why does dry HCl gas not change the colour of dry litmus paper?", [
      "Acids show acidic behaviour only when they give [[H⁺(aq) or H₃O⁺ ions]] in water.",
      "Dry HCl gas has [[no ions]], so the dry litmus paper does not change colour.",
    ]],
    [2025, 1, "The chemical formula of baking soda is", ["Baking soda is [[sodium hydrogencarbonate]], NaHCO₃."], ["Na₂CO₃", "NaHCO₃", "CaOCl₂", "CaSO₄·½H₂O"], 1],
    [2024, 3, "What is Plaster of Paris? How is it prepared? State one use.", [
      "It is [[calcium sulphate hemihydrate]], CaSO₄·½H₂O.",
      "It is made by heating [[gypsum at 373 K]]: CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O.",
      "Doctors use it as plaster for supporting [[fractured bones]].",
    ]],
    [2023, 1, "Assertion (A): Tooth decay starts when the pH of the mouth falls below 5.5. Reason (R): Acids produced by bacteria corrode tooth enamel.", ["Enamel is [[calcium hydroxyapatite]], which is corroded below pH 5.5, so R explains A."], AR, 0],
    [2019, 2, "Why should curd and sour substances not be kept in brass and copper vessels?", [
      "Curd and sour substances contain [[acids]] that react with the metal.",
      "The reaction forms [[toxic salts]] that spoil the food.",
    ]],
    [2017, 3, "What is the chlor-alkali process? Write its equation and one use each of any two products.", [
      "It is the [[electrolysis of brine]] (aqueous sodium chloride).",
      "[[2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂]]",
      "Chlorine is used in [[water treatment]]; sodium hydroxide in making [[soaps and detergents]].",
    ]],
  ],
  "science-3": [
    [2026, 1, "Which metal is stored under kerosene?", ["Sodium reacts so vigorously with air and moisture that it [[catches fire]] if left open."], ["Magnesium", "Sodium", "Aluminium", "Zinc"], 1],
    [2025, 1, "Which non-metal is a liquid at room temperature?", ["[[Bromine]] is the only non-metal that is liquid at room temperature."], ["Iodine", "Sulphur", "Bromine", "Phosphorus"], 2],
    [2025, 3, "Show the formation of magnesium chloride by the transfer of electrons. Name the ions present.", [
      "Mg (2, 8, 2) [[loses two electrons]] to form Mg²⁺.",
      "Two Cl atoms (2, 8, 7) [[gain one electron each]] to form two Cl⁻ ions.",
      "The ions are held by strong electrostatic attraction: an [[ionic bond]], giving MgCl₂.",
    ]],
    [2024, 2, "Why do ionic compounds have high melting points?", [
      "The oppositely charged ions are held by strong [[electrostatic forces of attraction]].",
      "A [[large amount of energy]] is needed to break these forces.",
    ]],
    [2023, 1, "Assertion (A): Sodium is kept immersed in kerosene. Reason (R): Sodium does not react with oxygen.", ["A is true. R is false: sodium [[reacts vigorously with oxygen]], which is exactly why it is kept in kerosene."], AR, 2],
    [2020, 3, "What is the thermit reaction? Write its equation and one use.", [
      "It is the [[displacement reaction]] in which aluminium reduces iron(III) oxide, giving out a lot of heat.",
      "[[Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat]]",
      "The molten iron formed is used to [[join railway tracks]] and cracked machine parts.",
    ]],
    [2018, 2, "What is an alloy? Name the constituents of brass and of solder.", [
      "An alloy is a [[homogeneous mixture]] of two or more metals, or of a metal and a non-metal.",
      "Brass: [[copper and zinc]]. Solder: [[lead and tin]].",
    ]],
  ],
  "science-4": [
    [2026, 1, "The functional group present in ethanoic acid is", ["Ethanoic acid, CH₃COOH, is a [[carboxylic acid]]."], ["–OH", "–CHO", "–COOH", "–CO–"], 2],
    [2026, 3, "What is a homologous series? State two of its characteristics.", [
      "A series of carbon compounds with the [[same functional group]] and similar chemical properties.",
      "Successive members differ by a [[–CH₂– unit]] (14 u in molecular mass).",
      "Physical properties such as melting and boiling points show a [[gradual change]] as the mass increases.",
    ]],
    [2025, 1, "The number of covalent bonds in a molecule of ethane (C₂H₆) is", ["One C–C bond and six C–H bonds make [[seven]] covalent bonds."], ["5", "6", "7", "8"], 2],
    [2024, 2, "Why does carbon form compounds mainly by covalent bonding?", [
      "Carbon has four valence electrons. It cannot [[gain four]] (the nucleus cannot hold ten electrons) or [[lose four]] (too much energy is needed).",
      "So it [[shares electrons]] with other atoms to complete its octet.",
    ]],
    [2023, 1, "Assertion (A): Ethanol and ethanoic acid can be told apart using sodium hydrogencarbonate. Reason (R): Ethanoic acid gives brisk effervescence of carbon dioxide with it; ethanol does not.", ["Only the acid reacts with NaHCO₃ to release [[CO₂]], so R explains A."], AR, 0],
    [2019, 3, "What is esterification? Write the equation. What is saponification?", [
      "Esterification: an acid reacts with an alcohol in the presence of an acid catalyst to form a sweet-smelling [[ester]].",
      "[[CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O]]",
      "Saponification: an ester reacts with [[sodium hydroxide]] to give back the alcohol and the sodium salt of the acid (soap).",
    ]],
    [2017, 2, "Explain the cleansing action of soap.", [
      "The [[hydrophobic tail]] of a soap molecule attaches to oil or dirt while the ionic head stays in water.",
      "The molecules form [[micelles]] around the dirt, which is then rinsed away with water.",
    ]],
  ],
  "science-5": [
    [2026, 1, "The opening and closing of stomata is controlled by", ["[[Guard cells]] swell when water flows in and the pore opens; they shrink and it closes."], ["epidermal cells", "guard cells", "xylem vessels", "root hair"], 1],
    [2026, 3, "How are the alveoli designed to maximise the exchange of gases?", [
      "They are balloon-like, giving a very [[large surface area]] (about 80 m²).",
      "Their walls are [[very thin]], often one cell thick.",
      "They have a [[rich network of blood capillaries]].",
    ]],
    [2025, 1, "Which enzyme in saliva breaks down starch?", ["[[Salivary amylase]] converts starch into simple sugar."], ["Pepsin", "Trypsin", "Lipase", "Salivary amylase"], 3],
    [2024, 2, "State two functions of hydrochloric acid in the stomach.", [
      "It makes the medium [[acidic]] so that the enzyme pepsin can act.",
      "It [[kills bacteria]] that enter with food.",
    ]],
    [2023, 1, "Assertion (A): The human heart has four chambers. Reason (R): This keeps oxygenated and deoxygenated blood from mixing.", ["Separation gives an [[efficient supply of oxygen]], needed for our high energy needs, so R explains A."], AR, 0],
    [2022, 2, "Give two differences between aerobic and anaerobic respiration.", [
      "Aerobic respiration [[uses oxygen]] and gives CO₂ and water; anaerobic takes place [[without oxygen]] and gives ethanol and CO₂ (or lactic acid).",
      "Aerobic respiration releases [[much more energy]] than anaerobic.",
    ]],
    [2019, 5, "Describe the structure of a nephron and explain how urine is formed.", [
      "The [[nephron]] is the filtration unit of the kidney.",
      "It has a cluster of capillaries, the [[glomerulus]], inside a cup-shaped [[Bowman's capsule]], where blood is filtered.",
      "The filtrate passes along a long, coiled tubule.",
      "Glucose, amino acids, salts and most of the water are [[selectively reabsorbed]] into the blood.",
      "The remaining liquid, urine, passes to the [[collecting duct]], then the ureter and the urinary bladder.",
    ]],
  ],
  "science-6": [
    [2026, 1, "The gap between two neurons is called a", ["At a [[synapse]] the impulse crosses as a chemical signal."], ["dendrite", "synapse", "axon", "node"], 1],
    [2025, 1, "Which plant hormone promotes cell division?", ["[[Cytokinins]] are found in areas of rapid cell division such as fruits and seeds."], ["Auxin", "Gibberellin", "Cytokinin", "Abscisic acid"], 2],
    [2025, 3, "What is a reflex action? Trace the path of a reflex arc.", [
      "A reflex action is a [[sudden, automatic response]] to a stimulus, without thinking.",
      "Path: [[receptor → sensory neuron → spinal cord (relay neuron) → motor neuron → effector]].",
      "Example: pulling the hand away from a hot object.",
    ]],
    [2024, 2, "How does a shoot bend towards light?", [
      "[[Auxin]], made at the shoot tip, diffuses to the shaded side.",
      "Cells on the shaded side [[grow longer]], so the shoot bends towards light (phototropism).",
    ]],
    [2023, 1, "Which gland secretes insulin?", ["The [[pancreas]] secretes insulin, which lowers the blood sugar level."], ["Thyroid", "Adrenal", "Pituitary", "Pancreas"], 3],
    [2020, 2, "Why is the use of iodised salt advised?", [
      "Iodine is needed by the thyroid gland to make [[thyroxine]].",
      "Its deficiency causes [[goitre]] (a swollen neck).",
    ]],
    [2018, 3, "State one function each of the cerebrum, the cerebellum and the medulla.", [
      "[[Cerebrum]]: thinking, memory and voluntary actions.",
      "[[Cerebellum]]: balance, posture and precision of voluntary movements.",
      "[[Medulla]]: involuntary actions such as blood pressure, salivation and vomiting.",
    ]],
  ],
  "science-8": [
    [2026, 1, "A pure tall pea plant (TT) is crossed with a dwarf plant (tt). The F₁ plants are", ["All F₁ plants are Tt, and [[tallness is dominant]]."], ["all dwarf", "all tall", "half tall, half dwarf", "three tall to one dwarf"], 1],
    [2026, 2, "How is the sex of a child determined in human beings?", [
      "Women have [[XX]] and men have [[XY]] sex chromosomes. Every child gets an X from the mother.",
      "A child who gets [[X from the father]] is a girl; one who gets [[Y]] is a boy.",
    ]],
    [2025, 1, "The phenotypic ratio in the F₂ generation of a dihybrid cross is", ["Two pairs of traits assorting independently give [[9 : 3 : 3 : 1]]."], ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"], 2],
    [2024, 3, "Describe Mendel's monohybrid cross between tall and dwarf pea plants and state the results.", [
      "F₁: all plants are tall (Tt), showing that [[tallness is dominant]].",
      "On self-pollination, F₂ shows tall and dwarf plants in the ratio [[3 : 1]].",
      "The genotypic ratio is [[1 TT : 2 Tt : 1 tt]]: the dwarf trait was not lost, only hidden.",
    ]],
    [2023, 1, "Assertion (A): A recessive trait shows only when both copies of the gene are recessive. Reason (R): In a hybrid, the dominant allele masks the recessive one.", ["In Tt the [[dominant allele]] alone is expressed, so R explains A."], AR, 0],
    [2019, 2, "Why did Mendel choose pea plants for his experiments?", [
      "They have several easily seen [[contrasting characters]] (tall/dwarf, round/wrinkled).",
      "They are [[self-pollinating]], have a short life cycle and give many seeds.",
    ]],
    [2017, 2, "How do genes control traits? Explain using the height of a plant.", [
      "A gene carries the information to make a [[protein]] (an enzyme).",
      "If the enzyme works efficiently, more [[growth hormone]] is made and the plant is tall; otherwise it stays short.",
    ]],
  ],
  "science-9": [
    [2026, 1, "Which mirror does a dentist use to see a large image of a tooth?", ["A [[concave mirror]] gives an erect, magnified image when the tooth is within its focus."], ["Plane", "Convex", "Concave", "Any of these"], 2],
    [2026, 3, "An object is placed 10 cm in front of a concave mirror of focal length 15 cm. Find the position and nature of the image.", [
      "[[1/v + 1/u = 1/f]] with u = −10 cm, f = −15 cm, so 1/v = −1/15 + 1/10 = 1/30.",
      "[[v = +30 cm]]: the image is 30 cm behind the mirror.",
      "m = −v/u = +3, so the image is [[virtual, erect and magnified]].",
    ]],
    [2025, 1, "The power of a convex lens of focal length 50 cm is", ["P = 1/f (in metres) = 1/0.5 = [[+2 D]]."], ["+0.5 D", "+2 D", "−2 D", "+5 D"], 1],
    [2024, 2, "The refractive index of diamond is 2.42. What does this mean? Find the speed of light in diamond.", [
      "It is the ratio of the [[speed of light in vacuum to that in diamond]]: n = c/v.",
      "v = 3 × 10⁸ / 2.42 ≈ [[1.24 × 10⁸ m/s]].",
    ]],
    [2023, 1, "Assertion (A): A convex mirror is used as a rear-view mirror. Reason (R): It always forms an erect, diminished image and gives a wider field of view.", ["The driver sees [[more of the road]] behind, so R explains A."], AR, 0],
    [2020, 3, "An object is placed 30 cm from a convex lens of focal length 20 cm. Find the position and magnification of the image.", [
      "[[1/v − 1/u = 1/f]] with u = −30 cm, f = +20 cm, so 1/v = 1/20 − 1/30 = 1/60.",
      "[[v = +60 cm]] on the other side of the lens.",
      "m = v/u = [[−2]]: the image is real, inverted and twice the size.",
    ]],
    [2018, 2, "State the two laws of refraction of light.", [
      "The incident ray, the refracted ray and the normal at the point of incidence lie in the [[same plane]].",
      "[[sin i / sin r = constant]] for a given pair of media (Snell's law).",
    ]],
  ],
  "science-10": [
    [2026, 1, "The blue colour of the sky is due to", ["Fine particles in air [[scatter]] blue light more strongly than red."], ["reflection", "dispersion", "scattering", "refraction"], 2],
    [2025, 1, "Which part of the eye controls the size of the pupil?", ["The [[iris]] is a muscular diaphragm that widens or narrows the pupil."], ["Cornea", "Iris", "Retina", "Ciliary muscles"], 1],
    [2025, 3, "What is myopia? State one cause and how it is corrected.", [
      "[[Myopia]] (near-sightedness): distant objects cannot be seen clearly; the image forms in front of the retina.",
      "Cause: [[excessive curvature]] of the eye lens or elongation of the eyeball.",
      "It is corrected with a [[concave lens]] of suitable power.",
    ]],
    [2024, 2, "Why do stars twinkle?", [
      "Starlight undergoes [[atmospheric refraction]] in layers of air whose refractive index keeps changing.",
      "So the [[apparent position and brightness]] of the star keep changing.",
    ]],
    [2023, 1, "The splitting of white light into its component colours is called", ["A prism bends each colour by a different amount: [[dispersion]]."], ["scattering", "dispersion", "reflection", "total internal reflection"], 1],
    [2019, 3, "How is a rainbow formed?", [
      "Tiny water droplets in the air act like [[small prisms]].",
      "They [[refract and disperse]] sunlight, reflect it internally and refract it again as it leaves.",
      "The rainbow is seen in the direction [[opposite to the Sun]].",
    ]],
    [2017, 2, "What is the power of accommodation of the eye? State the near point and far point of a normal eye.", [
      "The ability of the eye lens to [[adjust its focal length]] with the help of the ciliary muscles.",
      "Near point: [[25 cm]]. Far point: [[infinity]].",
    ]],
  ],
  "science-11": [
    [2026, 1, "The SI unit of resistivity is", ["From R = ρl/A, ρ = RA/l, which gives [[Ω m]]."], ["Ω", "Ω/m", "Ω m", "Ω m²"], 2],
    [2026, 3, "Resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel across a 6 V battery. Find the equivalent resistance and the total current.", [
      "[[1/R = 1/2 + 1/3 + 1/6]] = 1.",
      "Equivalent resistance [[R = 1 Ω]].",
      "Total current I = V/R = [[6 A]].",
    ]],
    [2025, 1, "A wire of resistance R is stretched to double its length. Its new resistance is", ["Length doubles and area halves, and [[R = ρl/A]], so the resistance becomes four times."], ["R/2", "R", "2R", "4R"], 3],
    [2024, 2, "State Ohm's law. What is the shape of the V–I graph for a metallic conductor?", [
      "At constant temperature, the potential difference across a conductor is [[directly proportional to the current]]: V = IR.",
      "The graph is a [[straight line through the origin]].",
    ]],
    [2023, 1, "Assertion (A): Tungsten is used for the filaments of electric bulbs. Reason (R): Tungsten has a high melting point.", ["The filament must glow white-hot [[without melting]], so R explains A."], AR, 0],
    [2020, 3, "An electric iron is rated 1100 W, 220 V. Find the current it draws, its resistance, and the energy it uses in 2 hours.", [
      "I = P/V = 1100/220 = [[5 A]].",
      "R = V/I = 220/5 = [[44 Ω]].",
      "E = P × t = 1.1 kW × 2 h = [[2.2 kWh]].",
    ]],
    [2018, 2, "Why are household appliances connected in parallel?", [
      "Each appliance gets the [[same voltage]] (220 V) and can be switched on or off separately.",
      "If one appliance fails, [[the others keep working]].",
    ]],
  ],
  "science-12": [
    [2026, 1, "The direction of the force on a current-carrying conductor in a magnetic field is given by", ["[[Fleming's left-hand rule]]: forefinger for field, middle finger for current, thumb for force."], ["Right-hand thumb rule", "Fleming's left-hand rule", "Ohm's law", "Snell's law"], 1],
    [2025, 1, "The magnetic field inside a long straight current-carrying solenoid is", ["The field lines inside are parallel straight lines, so the field is [[uniform]]."], ["zero", "the same at all points", "greater at the ends", "decreasing towards the centre"], 1],
    [2025, 2, "State two properties of magnetic field lines.", [
      "They emerge from the [[north pole]] and merge at the south pole, forming closed curves.",
      "Two field lines [[never intersect]]; they are closer where the field is stronger.",
    ]],
    [2024, 3, "What is a solenoid? Describe its field pattern and state two ways to make the field stronger.", [
      "A [[coil of many circular turns]] of insulated copper wire wrapped closely in the shape of a cylinder.",
      "Its field is like that of a [[bar magnet]]: one end acts as a north pole and the other as a south pole.",
      "Increase the [[current]] or the [[number of turns]] (or place a soft iron core inside).",
    ]],
    [2023, 2, "What is the function of the earth wire? Why are metallic appliances earthed?", [
      "It gives a [[low-resistance path]] for leaked current to flow to the earth.",
      "The metal body stays at earth potential, so the user does not get a [[severe electric shock]].",
    ]],
    [2020, 1, "Assertion (A): A fuse is connected in series with the live wire. Reason (R): It melts and breaks the circuit when the current exceeds a safe value.", ["The whole current must pass through the fuse for [[Joule heating]] to melt it, so R explains A."], AR, 0],
    [2018, 2, "What is short-circuiting? What is overloading?", [
      "Short-circuiting: the [[live and neutral wires touch]], resistance becomes very small and a very large current flows.",
      "Overloading: [[too many appliances]] on one socket, or a sudden rise in voltage, draws more current than the circuit can carry.",
    ]],
  ],
  "science-13": [
    [2026, 1, "On average, how much energy passes from one trophic level to the next?", ["The [[10 per cent law]]: the rest is lost as heat and used in life processes."], ["1%", "10%", "50%", "90%"], 1],
    [2026, 2, "Why does a food chain usually have only three or four trophic levels?", [
      "Only about [[10% of the energy]] is passed on at each step.",
      "After three or four levels [[very little usable energy]] is left.",
    ]],
    [2025, 1, "Which chemicals are mainly responsible for the depletion of the ozone layer?", ["[[Chlorofluorocarbons (CFCs)]], once used in refrigerators and fire extinguishers."], ["Carbon dioxide", "Sulphur dioxide", "Chlorofluorocarbons", "Methane"], 2],
    [2024, 3, "Distinguish between biodegradable and non-biodegradable substances with an example of each. State one harm caused by non-biodegradable waste.", [
      "[[Biodegradable]]: broken down by bacteria and fungi, e.g. vegetable peels, paper.",
      "[[Non-biodegradable]]: not broken down by biological processes, e.g. plastic, glass.",
      "They [[persist in the environment]] for a long time and can harm organisms in the ecosystem.",
    ]],
    [2023, 1, "Assertion (A): Decomposers are essential in an ecosystem. Reason (R): They break down dead remains into simple inorganic substances that go back into the soil.", ["They [[recycle nutrients]] for plants to use again, so R explains A."], AR, 0],
    [2019, 2, "What is biological magnification?", [
      "The [[build-up of harmful chemicals]] such as pesticides at each higher trophic level of a food chain.",
      "The concentration is highest in the [[top consumers]], including human beings.",
    ]],
    [2017, "case", "Case study: Ozone at the higher levels of the atmosphere shields the Earth. (i) How is ozone formed there? (ii) Why is the ozone layer important? (iii) What step was taken in 1987 to protect it?", [
      "(i) UV radiation splits some O₂ molecules into [[free oxygen atoms]]. (1 mark)",
      "These atoms combine with O₂ to form ozone: [[O + O₂ → O₃]]. (1 mark)",
      "(ii) It shields the surface from [[UV radiation]], which can cause skin cancer. (1 mark)",
      "(iii) UNEP forged an agreement to [[freeze CFC production]] at 1986 levels. (1 mark)",
    ]],
  ],
};
