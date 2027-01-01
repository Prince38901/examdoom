// Semester 1 Solved Pack A (31 Dec 2026): 10 solved practice
// questions each for CS101, PH101 and M101 only, based on one past
// paper (2025-26, Regulation 2025) — not a guarantee. They are not
// labelled PYQ and carry no marks/repeat claims. Q1-Q10 order and
// answer text are exactly as supplied; backtick spans render as
// wrapping monospace code on the client. Served inside the existing
// getSem1Subject payload, one subject code at a time.
//
// Solved Pack B (31 Dec 2026, ~/workspace/proactivity/
// sem1-solved-pack-b.md): CH101, CS102 and CE101 (Introduction to
// Civil Engineering - I, CE branch only in the official schedule),
// 10 each, from official R25 syllabus topics — past papers were not
// counted, so no repeat/marks claim; the client shows that caveat
// for these three codes. Fixes applied while embedding: CE101 Q8
// footing is 100 kN on 1 m² = 100 kPa (illustrative), CH101 Q7
// spelling "Anti-Markovnikov".
//
// Solved Pack C (31 Dec 2026, ~/workspace/proactivity/
// sem1-solved-pack-c.md): EC101 (ECE Sem 1 only), EE101 (EE Sem 1
// only) and ME101 (ME Sem 1 only), 10 each, topics from the one
// verified R25 past paper (2025-26, Regulation 2025) per subject —
// same past-paper caveat as Pack A, never labelled PYQ, no
// marks/repeat claim. The pack file's proxy-syllabus note is stale:
// EC101/EE101 official R25 is confirmed, so only ME101 keeps the
// similar-college proxy syllabus label.
//
// Solved Pack D (31 Dec 2026, ~/workspace/proactivity/
// sem1-solved-pack-d.md): HU101 Environmental Science, HU102 Indian
// Knowledge System, HU103 Design Thinking and Innovation and HU105
// Constitution of India and Professional Ethics, 8 each, verbatim
// (bold markers dropped; the client renders plain text). HU101/HU102
// order counted from one verified R25 past paper (2025-26,
// Regulation 2025) — same past-paper caveat as Pack A/C. HU103/HU105
// from official syllabus topics, past papers not counted — same
// syllabus caveat as Pack B. Never labelled PYQ, no repeat/marks
// claim. Branch gating is the official Sem 1 schedule itself:
// HU101/HU102 only on CSE/CSBS/AIML/DS/CST, HU103/HU105 only on
// CE/ECE/ECS/EE/IT/ME.

export interface Sem1SolvedItem {
  q: string;
  answer: string;
}

export const SEM1_SOLVED: Record<string, Sem1SolvedItem[]> = {
  CS101: [
    {
      q: "Q1. Output? `void f(){ static int x = 0; printf(\"%d \", x++); } int main(){ f(); f(); f(); }`",
      answer:
        "0 1 2. A static variable is initialised once and keeps its value between calls.",
    },
    {
      q: "Q2. Output? `int a[] = {10,20,30,40}; int *p = a; printf(\"%d %d\", *p, *(p+2));`",
      answer: "10 30. p+2 points to a[2].",
    },
    {
      q: "Q3. Values? `enum Color { RED, GREEN = 5, BLUE };`",
      answer: "RED = 0, GREEN = 5, BLUE = 6.",
    },
    {
      q: "Q4. 2's complement of 11001.11?",
      answer: "00110.01. Invert bits: 00110.00, then add 0.01.",
    },
    {
      q: "Q5. Swap: call by value vs call by address?",
      answer:
        "`swapByValue` changes only copies; `swapByAddress(&a,&b)` with pointers changes originals.",
    },
    {
      q: "Q6. `malloc` vs `calloc` for n integers?",
      answer:
        "`malloc(n * sizeof(int))` uninitialised; `calloc(n, sizeof(int))` zero-initialised. Always `free()` both.",
    },
    {
      q: "Q7. Sum of first n even numbers, n=10?",
      answer: "110. n(n+1)=10x11.",
    },
    {
      q: "Q8. Reading a file character by character — end mark?",
      answer: "EOF. `fputc` writes, `fgetc` reads one character.",
    },
    {
      q: "Q9. Which loop runs at least once?",
      answer: "`do-while` (exit-controlled).",
    },
    {
      q: "Q10. `break` vs `continue`?",
      answer: "`break` exits loop; `continue` skips to next iteration.",
    },
  ],
  PH101: [
    { q: "Q1. Acceptance angle 45°, NA?", answer: "NA = sin45° = 0.707." },
    {
      q: "Q2. Core 1.45, cladding 1.42, NA and acceptance angle?",
      answer: "NA 0.293; angle 17.1°.",
    },
    {
      q: "Q3. Core 1.55, cladding 1.50, critical and acceptance angle?",
      answer: "critical 75.4°; NA 0.391; acceptance 23.0°.",
    },
    {
      q: "Q4. Power 10mW to 5mW over 15km, fibre loss?",
      answer: "0.20 dB/km.",
    },
    {
      q: "Q5. Bragg first order θ=30°, λ=1.54Å, d?",
      answer: "d=1.54Å.",
    },
    {
      q: "Q6. Rock salt a=2.82Å, d110 and second-order angle λ=0.71Å?",
      answer: "d110=1.99Å; θ=20.9°.",
    },
    {
      q: "Q7. λ=400nm, work function 3.0eV, stopping potential?",
      answer: "0.1V (3.1-3.0 eV).",
    },
    { q: "Q8. Compton shift at 90°?", answer: "0.0243Å." },
    {
      q: "Q9. Electron/proton same KE, de Broglie ratio?",
      answer: "43:1.",
    },
    {
      q: "Q10. Donor-doped semiconductor Fermi level?",
      answer: "moves up near conduction band.",
    },
  ],
  M101: [
    { q: "Q1. Eigenvalues [[2,1],[1,2]]?", answer: "3 and 1." },
    { q: "Q2. Rank [[-2,5],[18,-45]]?", answer: "1." },
    {
      q: "Q3. [[0,1,-2],[-1,0,3],[λ,-3,0]] singular, λ?",
      answer: "λ=2.",
    },
    { q: "Q4. A³=I, A⁻¹?", answer: "A²." },
    {
      q: "Q5. Double integral over first quadrant circle radius 4?",
      answer: "4π square units.",
    },
    {
      q: "Q6. u=f(x/y,y/z,z/x), x·ux+y·uy+z·uz?",
      answer: "0 (Euler, degree 0).",
    },
    {
      q: "Q7. Jacobian u=x²-2y, v=x+y+z, w=x-2y+3z?",
      answer: "10x+4.",
    },
    {
      q: "Q8. Sum 1/(1·2)+...+1/(n(n+1)) and limit?",
      answer: "n/(n+1), limit 1.",
    },
    {
      q: "Q9. x+2y+3z=1, 2x+y+3z=2, 5x+4y+9z=5 type?",
      answer: "infinitely many, x=1-z, y=-z.",
    },
    {
      q: "Q10. Eigenvalue/eigenvector of A⁻¹ if A has λ, α?",
      answer: "1/λ, eigenvector α.",
    },
  ],
  CH101: [
    {
      q: "Q1. Carnot engine works between 600 K and 300 K. Efficiency?",
      answer: "η = 1 − Tc/Th = 1 − 300/600 = 0.50 = 50%. Temperatures must be kelvin.",
    },
    {
      q: "Q2. ΔH = −100 kJ, ΔS = −0.20 kJ/K at 300 K. ΔG and spontaneity?",
      answer: "ΔG = ΔH − TΔS = −100 − 300(−0.20) = −40 kJ. Negative, so spontaneous.",
    },
    {
      q: "Q3. Daniell-type cell E° = 1.10 V, n = 2, Q = 0.01 at 298 K. E?",
      answer: "E = 1.10 − (0.0591/2) log(0.01) = 1.10 + 0.0591 = 1.159 V.",
    },
    {
      q: "Q4. Electron speed 10^6 m/s. de Broglie wavelength? (h = 6.626×10^-34, m = 9.11×10^-31 kg)",
      answer: "λ = h/(mv) = 7.27×10^-10 m = 0.727 nm.",
    },
    {
      q: "Q5. Absorbance if ε = 2000 L mol^-1 cm^-1, c = 0.001 mol/L, l = 1 cm?",
      answer: "A = εcl = 2000 × 0.001 × 1 = 2.0 (no unit).",
    },
    {
      q: "Q6. [H+] = 10^-3 mol/L. pH?",
      answer: "pH = −log[H+] = 3. Acidic.",
    },
    {
      q: "Q7. HBr adds to propene with peroxide. Major product type?",
      answer:
        "Anti-Markovnikov product, 1-bromopropane. Peroxide effect works for HBr only, not HCl/HI.",
    },
    {
      q: "Q8. Petrol quality number and diesel quality number — which is which?",
      answer: "Octane = petrol, cetane = diesel. Reversing them is the trap.",
    },
    {
      q: "Q9. HDPE vs LDPE structure and property?",
      answer: "HDPE linear, stronger; LDPE branched, flexible.",
    },
    {
      q: "Q10. In a discharging Li-ion cell, Li+ moves which way?",
      answer:
        "Anode → cathode through electrolyte. No metallic lithium in a normal cell.",
    },
  ],
  CS102: [
    {
      q: "Q1. Agent, percept, action — one example.",
      answer:
        "Self-driving car: agent = car software, percept = camera/sensor input, action = steer/brake.",
    },
    {
      q: "Q2. Narrow AI vs General AI vs Super AI?",
      answer:
        "Narrow = one task (today's systems); General = human-level across tasks (not achieved); Super = beyond human (hypothetical).",
    },
    {
      q: "Q3. AI, ML, DL relation?",
      answer: "DL inside ML inside AI. They are not the same thing.",
    },
    {
      q: "Q4. Supervised vs unsupervised learning?",
      answer:
        "Supervised uses labelled examples; unsupervised has no labels and finds groups/patterns.",
    },
    {
      q: "Q5. ML pipeline in order?",
      answer: "Data → clean → features → train → test → deploy → monitor.",
    },
    {
      q: "Q6. Confusion counts TP=80, TN=10, FP=10, FN=5. Accuracy, precision, recall?",
      answer:
        "Accuracy = 90/105 = 85.7%; precision = 80/90 = 88.9%; recall = 80/85 = 94.1%.",
    },
    {
      q: "Q7. Propositional vs predicate logic?",
      answer:
        "Predicate adds objects, relations and quantifiers (∀, ∃); propositional only true/false statements.",
    },
    {
      q: "Q8. Expert system two parts?",
      answer: "Knowledge base + inference engine.",
    },
    {
      q: "Q9. Fuzzy logic truth value?",
      answer: "Degree between 0 and 1, not only true/false.",
    },
    {
      q: "Q10. Why can more data still keep bias?",
      answer:
        "Biased data teaches bias; quantity does not fix wrong/unfair examples. Check fairness, privacy and representation.",
    },
  ],
  CE101: [
    {
      q: "Q1. Simply supported beam span 4 m, point load 10 kN at midpoint. Reactions?",
      answer: "RA = RB = 10/2 = 5 kN upward. Check ΣFy = 0, ΣM = 0.",
    },
    {
      q: "Q2. Load path in a framed building?",
      answer: "Slab → beam → column → footing → soil.",
    },
    {
      q: "Q3. Dead load vs live load?",
      answer:
        "Dead = permanent self-weight; live = people/furniture, changes with use.",
    },
    {
      q: "Q4. Void ratio e = 0.60. Porosity n?",
      answer: "n = e/(1+e) = 0.60/1.60 = 0.375 = 37.5%. Porosity is always less than e.",
    },
    {
      q: "Q5. Soil sample: water weight 20 g, solids weight 80 g. Water content?",
      answer: "w = 20/80 = 25%. Denominator is solids only, not total weight.",
    },
    {
      q: "Q6. w = 25%, Gs = 2.65, fully saturated. Void ratio?",
      answer: "Se = wGs, S = 1, so e = 0.25 × 2.65 = 0.6625.",
    },
    {
      q: "Q7. Degree of saturation S = 100% means?",
      answer: "All voids filled with water, no air in voids.",
    },
    {
      q: "Q8. Column load 100 kN on footing 1 m × 1 m contact (illustrative). Pressure?",
      answer:
        "Area = 1 m²; pressure = 100/1 = 100 kPa. Footing spreads load so soil pressure stays safe — bigger footing, lower pressure.",
    },
    {
      q: "Q9. Brick dry 3.2 kg, after soaking 3.6 kg. Water absorption?",
      answer: "(3.6−3.2)/3.2 × 100 = 12.5%.",
    },
    {
      q: "Q10. Plan, elevation, section difference?",
      answer:
        "Plan = top view/horizontal cut; elevation = front/side view; section = vertical cut view.",
    },
  ],
  EC101: [
    {
      q: "Q1. BJT alpha = 0.98. Beta?",
      answer: "beta = 49. beta = alpha/(1 - alpha) = 0.98/0.02 = 49. Trap: 0.49 is wrong.",
    },
    {
      q: "Q2. alpha = 0.8, emitter current IE = 1.2 mA. Base current IB?",
      answer:
        "IB = 0.24 mA. IC = alpha x IE = 0.96 mA; IB = IE - IC = 1.2 - 0.96 = 0.24 mA.",
    },
    {
      q: "Q3. Sine wave peak Vm = 100 V. RMS and half-cycle average?",
      answer:
        "RMS = 70.7 V; half-cycle average = 63.7 V. RMS = Vm/sqrt(2); average = 2Vm/pi. Form factor = 70.7/63.7 = 1.11.",
    },
    {
      q: "Q4. Full-wave rectifier, Vm = 10 V (ideal diode). DC output voltage?",
      answer:
        "Vdc = 6.37 V. Full-wave Vdc = 2Vm/pi = 20/3.14 = 6.37 V. Half-wave would be Vm/pi = 3.18 V.",
    },
    {
      q: "Q5. Rectifier maximum efficiency: half-wave vs full-wave?",
      answer: "half-wave 40.6%, full-wave 81.2%. Do not swap them.",
    },
    {
      q: "Q6. Bridge rectifier vs centre-tap full-wave: PIV per diode?",
      answer:
        "bridge PIV = Vm; centre-tap PIV = 2Vm. Bridge needs lower-rated diodes for the same output.",
    },
    {
      q: "Q7. Resistors 6 ohm and 3 ohm in parallel, then in series with 4 ohm. Total resistance?",
      answer:
        "6 ohm. Parallel part = (6 x 3)/(6 + 3) = 2 ohm; total = 2 + 4 = 6 ohm.",
    },
    {
      q: "Q8. Zener diode as voltage regulator — which breakdown, and how is it connected?",
      answer:
        "Reverse breakdown (Zener/avalanche region), connected in reverse bias across the load with a series resistor. Output stays near Vz while current through the Zener changes.",
    },
    {
      q: "Q9. n-type vs p-type dopant: antimony and boron?",
      answer:
        "antimony (pentavalent) = n-type; boron (trivalent) = p-type. Majority carriers: electrons in n-type, holes in p-type.",
    },
    {
      q: "Q10. Transformer maximum efficiency condition? Pure inductor power factor?",
      answer:
        "maximum efficiency when copper loss = iron loss. Pure inductor pf = 0 (current lags voltage by 90 degrees, average power zero).",
    },
  ],
  EE101: [
    {
      q: "Q1. Series RLC: R = 30 ohm, |Z| = 50 ohm, supply 230 V. Power factor and real power?",
      answer:
        "pf = 0.6; P = 635 W. pf = R/Z = 30/50 = 0.6; I = 230/50 = 4.6 A; P = V I pf = 230 x 4.6 x 0.6 = 634.8 W, about 635 W.",
    },
    {
      q: "Q2. Series resonance: L = 0.1 H, C = 10 microF. Resonant frequency?",
      answer:
        "fr = 159 Hz. fr = 1/(2 pi sqrt(LC)) = 1/(2 pi sqrt(0.1 x 10 x 10^-6)) = 159.2 Hz. At resonance Z = R (minimum), pf = 1.",
    },
    {
      q: "Q3. Transformer EMF: f = 50 Hz, N = 200 turns, Phi_m = 0.01 Wb. Induced EMF?",
      answer:
        "E = 444 V. E = 4.44 f N Phi_m = 4.44 x 50 x 200 x 0.01 = 444 V. Use each winding's own N.",
    },
    {
      q: "Q4. Induction motor: Ns = 1500 rpm, Nr = 1440 rpm, supply 50 Hz. Slip and rotor frequency?",
      answer:
        "slip s = 0.04 (4%); rotor frequency = 2 Hz. s = (1500 - 1440)/1500 = 0.04; fr = s x 50 = 2 Hz.",
    },
    {
      q: "Q5. DC generator: P = 4, Phi = 0.02 Wb, Z = 500, N = 1000 rpm, A = 2. Generated EMF?",
      answer:
        "Eg = 333 V. Eg = P Phi Z N/(60 A) = (4 x 0.02 x 500 x 1000)/(60 x 2) = 333.3 V.",
    },
    {
      q: "Q6. Step-up transformer 230 V to 2300 V. What happens to current and power (ideal)?",
      answer:
        "voltage x10, current /10, power stays the same. A real transformer gives slightly less output power because of iron + copper losses. It never increases power.",
    },
    {
      q: "Q7. Balanced star: phase voltage 230 V. Line voltage?",
      answer:
        "VL = 398 V, about 400 V. VL = sqrt(3) x Vph = 1.732 x 230 = 398.4 V. In star, line current = phase current.",
    },
    {
      q: "Q8. Sine peak 325 V. RMS value?",
      answer:
        "230 V. RMS = peak/sqrt(2) = 325/1.414 = 229.8 V, about 230 V. This is why home supply is called 230 V.",
    },
    {
      q: "Q9. Why is the core/armature laminated?",
      answer:
        "to reduce eddy-current loss. Lamination does not mainly reduce hysteresis loss; hysteresis depends on core material and flux density.",
    },
    {
      q: "Q10. Fuse and earthing — one line each?",
      answer:
        "Fuse melts and opens the circuit on excessive current, protecting the wiring/line. Earthing gives fault current a low-resistance path to earth so exposed metal does not stay live.",
    },
  ],
  ME101: [
    {
      q: "Q1. Perfect frame: joints j = 6. Members m?",
      answer: "m = 9. Perfect frame m = 2j - 3 = 12 - 3 = 9. Trap: 2j - 2 is wrong.",
    },
    {
      q: "Q2. Beam 3 m, simply supported, 9 N downward at 2 m from A. Reactions?",
      answer:
        "RA = 3 N up, RB = 6 N up. Moment about B: RA x 3 = 9 x 1, so RA = 3 N; RB = 9 - 3 = 6 N. Check moment about A: 6 x 3 = 9 x 2 = 18. Correct.",
    },
    {
      q: "Q3. Mass 10 kg lifted to height 2.5 m. Potential energy? (g = 9.81)",
      answer: "PE = 245 J. PE = mgh = 10 x 9.81 x 2.5 = 245.25 J, about 245 J.",
    },
    {
      q: "Q4. 5 kg slides 2 m down a 30 degree incline. PE lost?",
      answer:
        "49 J. Vertical drop = 2 sin30 = 1 m; PE lost = 5 x 9.81 x 1 = 49.05 J, about 49 J. Trap: use vertical height, not slope distance.",
    },
    {
      q: "Q5. Projectile u = 20 m/s at 45 degrees. Range? (g = 9.81, level ground)",
      answer:
        "R = 40.8 m. R = u^2 sin(2 theta)/g = 400 x sin90/9.81 = 40.77 m, about 40.8 m. Maximum range is at 45 degrees.",
    },
    {
      q: "Q6. Friction: mu = 0.3, normal reaction N = 100 N. Limiting friction and angle of friction?",
      answer:
        "Fmax = 30 N; phi = 16.7 degrees. Fmax = mu N = 0.3 x 100 = 30 N; tan(phi) = mu, so phi = tan^-1(0.3) = 16.7 degrees.",
    },
    {
      q: "Q7. Composite centroid: rectangle 10 cm x 6 cm with a 4 cm x 6 cm rectangle removed from the right side. x-bar from the left edge?",
      answer:
        "x-bar = 3 cm. Full area 60 at x = 5; removed area 24 at x = 8. x-bar = (60 x 5 - 24 x 8)/(60 - 24) = (300 - 192)/36 = 3 cm. Removed area enters negative.",
    },
    {
      q: "Q8. Rectangle b = 0.1 m, h = 0.2 m. Moment of inertia about its own centroidal axis parallel to the base?",
      answer:
        "I = 6.67 x 10^-5 m^4. Icg = b h^3/12 = 0.1 x 0.008/12 = 6.67 x 10^-5 m^4. For another parallel axis use I = Icg + A d^2.",
    },
    {
      q: "Q9. Lift 500 kg at 2 m/s, efficiency 80%. Input power?",
      answer:
        "12.3 kW. Useful power = mgv = 500 x 9.81 x 2 = 9810 W; input = 9810/0.8 = 12262.5 W, about 12.3 kW.",
    },
    {
      q: "Q10. Lami's theorem and D'Alembert — one line each?",
      answer:
        "Lami: three concurrent forces in equilibrium, each force/sin(opposite angle) is equal. D'Alembert: add inertia force -ma opposite acceleration, then treat the body as in equilibrium.",
    },
  ],
  HU101: [
    {
      q: "Q1. Two machines each make 50 dB. Together?",
      answer: "Decibels add by intensity: 10·log₁₀(2×10⁵) ≈ 53 dB, not 100 dB.",
    },
    {
      q: "Q2. Noise 95 dB for 1 h, 90 dB for 3 h, 100 dB for 0.5 h, 75 dB for 3 h. Equivalent level Leq?",
      answer: "Leq = 10·log₁₀[ Σ tᵢ·10^(Lᵢ/10) / Σ tᵢ ] ≈ 91.8 dB.",
    },
    {
      q: "Q3. BOD test: how many days, at what temperature, and what does it measure?",
      answer:
        "5 days at 20 °C. It measures oxygen used by microbes to decompose organic matter; higher BOD = more organic pollution. BOD_t = L₀(1 − e^(−kt)).",
    },
    {
      q: "Q4. Population N₀ = 1000, growth rate r = 0.02/year. Population after 10 years (exponential)?",
      answer: "N_t = N₀e^(rt) = 1000 × e^0.2 ≈ 1000 × 1.221 = 1221.",
    },
    {
      q: "Q5. Carrying capacity K = 800. Population at which maximum sustainable yield is maximum?",
      answer: "N = K/2 = 400. Below this growth is slower; above it crowding slows growth.",
    },
    {
      q: "Q6. Acid rain: which gases, which acids?",
      answer:
        "SO₂ → sulphuric acid, NOx → nitric acid with rainwater. Normal rain pH ≈ 5.6; acid rain is below that.",
    },
    {
      q: "Q7. London smog vs photochemical smog — one line each.",
      answer:
        "London: smoke + SO₂, cold fog, reducing. Photochemical: NOx + hydrocarbons + sunlight → ozone and PAN, oxidising.",
    },
    {
      q: "Q8. Eutrophication in one line, and its main cause?",
      answer:
        "Excess nutrients (nitrate/phosphate from sewage and fertiliser) → algal bloom → oxygen falls → fish die.",
    },
  ],
  HU102: [
    {
      q: "Q1. Who gave π ≈ 3.1416, and who defined zero as a number?",
      answer:
        "Aryabhata: π ≈ 3.1416 and astronomy. Brahmagupta: zero as a number with arithmetic rules. Swapping them is the trap.",
    },
    {
      q: "Q2. Six orthodox (Astika) schools — name them.",
      answer:
        "Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, Vedanta. Buddhism, Jainism, Charvaka are Nastika (unorthodox).",
    },
    {
      q: "Q3. Six Vedangas — name them.",
      answer:
        "Shiksha, Kalpa, Vyakarana, Nirukta, Chhanda, Jyotisha — they support correct Vedic study.",
    },
    {
      q: "Q4. Father of surgery and the name linked with medicine?",
      answer: "Sushruta = surgery, Charaka = medicine (Charaka Samhita).",
    },
    {
      q: "Q5. Why is the decimal place-value system powerful?",
      answer:
        "Only ten symbols write any number, and position gives value — calculation becomes easy. Zero makes place value work.",
    },
    {
      q: "Q6. What does IKS mean in one line?",
      answer:
        "Holistic, integrated knowledge joining science, philosophy, art and ethics — not fragmented subjects, not only religion.",
    },
    {
      q: "Q7. Ancient water management: two structures and their use.",
      answer:
        "Stepwells and tanks stored rainwater and recharged groundwater for dry months.",
    },
    {
      q: "Q8. Traditional dyes came from what?",
      answer: "Natural plants and minerals — not petroleum-based chemicals.",
    },
  ],
  HU103: [
    {
      q: "Q1. Five stages of design thinking, in order.",
      answer:
        "Empathize → Define → Ideate → Prototype → Test. It starts with the user, not the solution.",
    },
    {
      q: "Q2. What is the output of the Define stage?",
      answer: "One clear problem statement — not a solution.",
    },
    {
      q: "Q3. 6-3-5 method: what do the numbers mean, and how many ideas in round one?",
      answer:
        "6 people, 3 ideas each, 5 minutes per round → 6 × 3 = 18 ideas in round one.",
    },
    {
      q: "Q4. NABC full form and use.",
      answer: "Need, Approach, Benefit, Competition — a one-page pitch frame for an idea.",
    },
    {
      q: "Q5. SCAMPER full form.",
      answer: "Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse.",
    },
    {
      q: "Q6. MVP meaning, and what it is not.",
      answer:
        "Smallest version that tests the main assumption. Not the full product with fewer features/colours.",
    },
    {
      q: "Q7. TRIZ in one line.",
      answer:
        "Solve a design contradiction using known inventive principles instead of trial and error.",
    },
    {
      q: "Q8. How many SDGs, and how should a project use them?",
      answer:
        "17 SDGs. Map the project to the goal it actually serves; do not list all 17.",
    },
  ],
  HU105: [
    {
      q: "Q1. Preamble key words in order.",
      answer:
        "Sovereign, Socialist, Secular, Democratic, Republic — securing Justice, Liberty, Equality, Fraternity.",
    },
    {
      q: "Q2. Fundamental Rights, DPSP, Fundamental Duties — articles?",
      answer:
        "Rights: Articles 12–35. DPSP: Articles 36–51. Duties: Article 51A (11 duties; 11th added in 2002).",
    },
    {
      q: "Q3. Rights vs DPSP: which can a court enforce?",
      answer:
        "Fundamental Rights are court-enforceable; DPSP is not justiciable — it guides government policy.",
    },
    {
      q: "Q4. In engineering ethics, what comes first: client, employer, or public?",
      answer: "Public safety, health and welfare — above employer and client interest.",
    },
    {
      q: "Q5. Whistle blowing: first step or last resort?",
      answer:
        "Last resort — report through internal channels first, unless danger is immediate.",
    },
    {
      q: "Q6. Conflict of interest in one line, and what to do.",
      answer:
        "Personal gain can affect professional judgement — disclose it and step away from the decision.",
    },
    {
      q: "Q7. Bhopal and Chernobyl: one lesson each.",
      answer:
        "Bhopal: safety systems and maintenance must never be cut for cost. Chernobyl: never override safety limits; honest reporting saves lives.",
    },
    {
      q: "Q8. Is paraphrasing without credit safe from plagiarism?",
      answer:
        "No. Using another's idea or words without credit is plagiarism, even with small changes.",
    },
  ],
};
