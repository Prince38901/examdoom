// Semester 1 revision sheets + checked videos, verified 31 Dec 2026.
// Sheets: ~/workspace/proactivity/sem1-revision-group-a.md (CS101,
// M101, PH101, HU101, HU102 — order counted from the one verified
// R25 past paper, one paper only, not a guarantee; M101 Q23 and the
// Q16 matrix were unreadable, counts cover readable questions) and
// sem1-revision-group-b.md (CH101, HU103, HU105, CS102, CE101 —
// order by official syllabus lecture hours, past paper not counted;
// EC101, EE101, ME101 — order from topics asked in the one R25 past
// paper). Videos: sem1-oneshot-videos.md, hu103-video-search.md
// and sem1-video-hindi-verify.md — HU103 has no checked Hindi
// one-shot for the full syllabus, only a short partial video for
// the 5 stages with the exact gap label on site; playlists are
// labelled playlists, durations/language only where verified.
// One source: the hero "Most important" list and the
// subject Revision tab both read `ranked`/`basis` from here.

export interface Sem1Revision {
  basis: string;
  ranked: string[];
  sections: { title: string; lines: string[] }[];
}

const COUNTED =
  "Counted from one R25 past paper (2025-26). One paper only — not a guarantee.";
const SYLLABUS_ORDER =
  "Biggest syllabus topics first, by lecture hours. Past paper not counted — not a guarantee.";
const ASKED =
  "Topics asked in the one R25 past paper (2025-26). One paper only — not a guarantee.";

export const SEM1_REVISION: Record<string, Sem1Revision> = {
  CS101: {
    basis: COUNTED,
    ranked: [
      "Loops, control statements, functions and recursion",
      "Pointers, arrays and strings",
      "Dynamic memory allocation",
      "File handling and command-line arguments",
      "Structure, union and enum",
      "Number systems and 2's complement",
      "Algorithm and flowchart",
      "Memory hierarchy, bitwise operators, generic pointer",
    ],
    sections: [
      { title: "Do first", lines: [
        "Loops and control: for/while/do-while, break vs continue with code, switch-case vowel program, nested-loop output tracing",
        "Functions and recursion: factorial by recursion, call by value vs call by address (swap), static variable behaviour",
        "Pointers, arrays, strings: pointer arithmetic output, 1D array sum, string length without library function, strlen/strcpy/strcmp/strcat",
        "Dynamic memory: malloc vs calloc difference, allocate-read-sum-free program",
        "Files and command line: fopen/fclose/fgetc/fputc, copy Source.txt to Destination.txt, int main(int argc, char *argv[]) with argument checking",
      ]},
      { title: "Formulas and key points", lines: [
        "static int x inside a function starts at 0 and keeps its value between calls: three calls printing x++ give 0 1 2",
        "int a[] = {10,20,30,40}; int *p = a; then *p is 10 and *(p+2) is 30",
        "enum Color { RED, GREEN = 5, BLUE } gives RED = 0 and BLUE = 6",
        "2's complement of 11001.11: invert to 00110.00, add 0.01, answer 00110.01",
        "do-while is the exit-controlled loop: it runs at least once; for and while are entry-controlled",
        "malloc gives uninitialised memory; calloc gives zero-initialised memory; always free() both",
        "EOF (not NULL, not 0) marks end of file while reading; fputc() writes one character to a file",
        "Sum of first n even numbers 2+4+...+2n = n(n+1)",
      ]},
      { title: "Traps", lines: [
        "Wrong: static variable resets to 0 on every call → Right: it is initialised once and remembers its value",
        "Wrong: enum values always start at 1 → Right: first value is 0 unless assigned; each next is previous + 1",
        "Wrong: 2's complement means only inverting bits → Right: invert, then add 1 at the last place",
        "Wrong: swapByValue changes variables in main → Right: only swapByAddress (pointers) changes the originals",
        "Wrong: break and continue both exit the loop → Right: break exits, continue skips to the next iteration",
      ]},
    ],
  },
  M101: {
    basis: `${COUNTED} One Part C question (Q23) and one matrix (Q16) could not be read, so counts cover the readable questions.`,
    ranked: [
      "Linear algebra: eigenvalues, rank, consistency, Cayley-Hamilton",
      "Multivariable differentiation: Jacobian, Euler homogeneous function, maxima/minima",
      "Multiple integrals: double, triple and line integrals",
      "Mean value theorems and Taylor series",
      "Continuity, differentiability, sequences",
    ],
    sections: [
      { title: "Do first", lines: [
        "Eigenvalues/eigenvectors, sum of eigenvalues = trace, eigenvalue of A⁻¹ is 1/λ with the same eigenvector, diagonalizable condition",
        "Rank by row reduction, consistency of a linear system (rank of A vs rank of [A|b]), singular matrix means determinant 0",
        "Jacobian as a determinant, Euler theorem for homogeneous functions, maxima/minima of f(x,y) with saddle point test",
        "Double integral over a region, triple integral over a tetrahedron, line integral round a closed curve",
        "Rolle/Lagrange/Cauchy mean value theorems, Taylor/Maclaurin expansion with remainder",
      ]},
      { title: "Formulas and key points", lines: [
        "Sum of eigenvalues = trace of A; product of eigenvalues = determinant of A",
        "If A³ = I then A⁻¹ = A², because A × A² = I",
        "Rank of [[-2,5],[18,-45]] is 1: second row is -9 times the first row",
        "[[0,1,-2],[-1,0,3],[λ,-3,0]] is singular when determinant 3λ-6 = 0, so λ = 2",
        "Double integral of dx dy over the first quadrant of a circle radius 4 = quarter area = 4π square units",
        "u = f(x/y, y/z, z/x) is homogeneous of degree 0, so x·u_x + y·u_y + z·u_z = 0 by Euler theorem",
        "1/(1·2) + 1/(2·3) + ... + 1/(n(n+1)) = n/(n+1), which converges to 1",
        "Jacobian of u = x²-2y, v = x+y+z, w = x-2y+3z is 10x+4",
      ]},
      { title: "Traps", lines: [
        "Wrong: eigenvalue of A⁻¹ is λ with eigenvector 1/α → Right: eigenvalue is 1/λ, eigenvector stays α",
        "Wrong: a system with a free variable has no solution → Right: it has infinitely many solutions",
        "Wrong: differentiable means derivative is zero → Right: left-hand and right-hand derivatives exist and are equal",
        "Wrong: diagonalizable means symmetric or non-singular → Right: enough linearly independent eigenvectors (distinct eigenvalues always work)",
        "Wrong: area integral over a quadrant needs polar substitution first → Right: ∬dx dy is just the area; quarter circle radius 4 is 4π",
      ]},
    ],
  },
  PH101: {
    basis: COUNTED,
    ranked: [
      "Optical fibre and laser",
      "Quantum theory: Compton effect, photoelectric effect, de Broglie, uncertainty",
      "Crystal structure and semiconductors",
      "Storage and display devices",
      "Nanomaterials and quantum confinement",
      "Statistical mechanics MB/BE/FD",
    ],
    sections: [
      { title: "Do first", lines: [
        "Optical fibre: acceptance angle, numerical aperture, critical angle, step vs graded index, loss in dB/km — numericals came in every part",
        "Laser: Einstein A and B coefficients derivation, population inversion, He-Ne laser 632.8 nm, Ruby laser",
        "Compton effect with Compton wavelength calculation, photoelectric effect stopping potential, de Broglie wavelength ratio, Heisenberg uncertainty",
        "Crystal: Miller indices, Bragg's law numerical, coordination number SC/BCC, atomic packing factor of SC",
        "Semiconductors and displays: intrinsic vs extrinsic, Fermi level position, CRT/CRO, LED vs LCD, OLED advantages, magnetic storage principle",
      ]},
      { title: "Formulas and key points", lines: [
        "Numerical aperture NA = √(n₁²-n₂²) = sin(acceptance angle); acceptance angle 45° gives NA = 0.707",
        "Core 1.45, cladding 1.42: NA = 0.293, acceptance angle = 17.1°",
        "Core 1.55, cladding 1.50: critical angle = 75.4°, acceptance angle = 23.0°",
        "Fibre loss = (10/L)·log₁₀(P_in/P_out) dB/km; 10 mW to 5 mW over 15 km = 0.20 dB/km",
        "Bragg's law 2d sinθ = nλ; first order, θ = 30°, λ = 1.54 Å gives d = 1.54 Å",
        "Rock salt a = 2.82 Å: d₁₁₀ = a/√2 = 1.99 Å",
        "Photoelectric: photon energy = 1240/λ(nm) eV; λ = 400 nm gives 3.1 eV",
        "Same kinetic energy: λ_electron/λ_proton = √(m_p/m_e) ≈ 43; Compton wavelength of electron = 0.0243 Å",
      ]},
      { title: "Traps", lines: [
        "Wrong: Compton shift depends on incident wavelength → Right: shift depends on scattering angle, Δλ = (h/m_e c)(1-cosθ)",
        "Wrong: quantum confinement is strongest in quantum wells → Right: strongest in quantum dots (confined in all three dimensions)",
        "Wrong: donor-doped semiconductor Fermi level sits mid-gap → Right: it moves up, near the conduction band",
        "Wrong: MB statistics is for indistinguishable particles → Right: Maxwell-Boltzmann is for distinguishable particles; BE/FD are for indistinguishable",
        "Wrong: plane parallel to X-axis is (100) → Right: intercept on X is infinite, so the Miller index for X is 0, as in (011)",
      ]},
    ],
  },
  HU101: {
    basis: COUNTED,
    ranked: [
      "Air pollution and noise",
      "Water pollution and BOD",
      "Ecosystem, population growth and maximum sustainable yield",
      "Waste management and disaster management",
      "EIA and environmental laws",
    ],
    sections: [
      { title: "Do first", lines: [
        "Noise numericals: adding decibel levels, equivalent level Leq over different hours, threshold limit judgement",
        "BOD: derivation BOD_t = L₀(1-e^(-kt)) and the seeded dilution numerical; BOD test runs 5 days",
        "Air pollution: acid rain reactions, London vs photochemical smog, PAN formation, greenhouse effect, catalytic converter",
        "Ecosystem and population: components, food chain/web, exponential growth, MSY maximum at N = K/2",
        "Waste and disaster: biomedical waste management, sanitary landfill, earthquake disaster management steps, eutrophication effects",
      ]},
      { title: "Formulas and key points", lines: [
        "Decibels add by intensity, not directly: two 50 dB machines together give 53 dB, not 100 dB",
        "Leq = 10·log₁₀[ Σ tᵢ·10^(Lᵢ/10) / Σ tᵢ ]",
        "BOD_t = L₀(1-e^(-kt)); standard BOD test is 5 days at 20 °C",
        "Seeded BOD numerical from the paper: dilution factor 300/25 = 12, BOD₅ = 50 mg/L",
        "Exponential population growth: N_t = N₀e^(rt); logistic growth levels at carrying capacity K",
        "Maximum sustainable yield is maximum when population N = K/2",
        "Energy flow in an ecosystem is unidirectional; nutrients cycle, energy does not",
        "Montreal Protocol is for ozone layer depletion; Blackfoot disease is from arsenic (As)",
      ]},
      { title: "Traps", lines: [
        "Wrong: 50 dB + 50 dB = 100 dB → Right: 53 dB, because decibel is a log scale",
        "Wrong: biomedical waste is biodegradable waste → Right: it is hazardous waste needing special treatment",
        "Wrong: open dumping is the best solid-waste disposal → Right: sanitary landfilling for non-hazardous waste",
        "Wrong: ESP controls vehicle pollution → Right: catalytic converter for vehicles; ESP/bag house are for industrial stacks",
        "Wrong: greenhouse effect is only harmful → Right: without it Earth would be too cold for life; excess of it causes warming",
      ]},
    ],
  },
  HU102: {
    basis: COUNTED,
    ranked: [
      "Indian mathematics, zero, decimal system and astronomy",
      "IKS overview, Vedas/Vedangas and philosophical schools",
      "Science and technology heritage: metallurgy, dyes, shipbuilding, mining, water management",
      "Traditional medicine, surgery, art and culture",
    ],
    sections: [
      { title: "Do first", lines: [
        "Aryabhata and Brahmagupta: value of π, zero as a number, decimal place value, astronomy contributions",
        "Six orthodox (Astika) schools with one key idea each: Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, Vedanta",
        "Vedangas short note and what IKS means: holistic, integrated knowledge",
        "Metallurgy, dyes and painting, shipbuilding, mining, stepwells and tanks for water management",
        "Traditional medicine and surgery: Sushruta father of surgery, Charaka medicine; art forms preserving knowledge",
      ]},
      { title: "Formulas and key points", lines: [
        "Aryabhata gave π ≈ 3.1416; Brahmagupta defined zero as a number and its arithmetic rules",
        "Decimal place-value system: easy calculation with only ten symbols",
        "Sushruta is the father of surgery; Charaka is linked with medicine (Charaka Samhita)",
        "Nyaya is orthodox (Astika); Buddhism, Jainism and Charvaka are unorthodox (Nastika)",
        "Traditional dyes came from natural plants and minerals",
        "Stepwells and tanks were the crucial ancient advancement for water management",
        "IKS emphasises holistic and integrated knowledge, not fragmented disciplines",
        "Six Vedangas: Shiksha, Kalpa, Vyakarana, Nirukta, Chhanda, Jyotisha",
      ]},
      { title: "Traps", lines: [
        "Wrong: Aryabhata invented zero → Right: zero as a number with rules is Brahmagupta; Aryabhata is π and astronomy",
        "Wrong: Buddhism is an orthodox school → Right: Buddhism is unorthodox (Nastika); Nyaya is orthodox (Astika)",
        "Wrong: Charaka is father of surgery → Right: Sushruta is surgery, Charaka is medicine",
        "Wrong: concept of zero came from China/Greece/Arabia → Right: it was first clearly defined in India",
        "Wrong: IKS is purely religious learning → Right: it integrates science, philosophy, art and ethics",
      ]},
    ],
  },
  CH101: {
    basis: SYLLABUS_ORDER,
    ranked: [
      "Thermodynamics + Carnot/Gibbs",
      "Electrochemistry + Nernst",
      "Quantum basics + periodic trends",
      "Corrosion + fuels",
      "Polymers",
      "Organic reactions + drugs",
      "Spectroscopy",
      "Semiconductor materials",
    ],
    sections: [
      { title: "Do first", lines: [
        "Carnot cycle derivation + efficiency numerical",
        "Entropy and Gibbs free energy, spontaneity sign check",
        "Electrochemical cell, Nernst equation, EMF and Kc numerical",
        "de Broglie, Heisenberg, quantum numbers, Slater rule, periodic trends",
        "Corrosion types, theory and control; octane/cetane, HCV/LCV",
      ]},
      { title: "Formulas and key points", lines: [
        "Carnot efficiency: eta = 1 - Tc/Th (temperatures in kelvin only)",
        "Gibbs: deltaG = deltaH - T deltaS; spontaneous when deltaG < 0",
        "Nernst: E = E0 - (RT/nF) ln Q; at 298 K, E = E0 - (0.0591/n) log Q",
        "de Broglie: lambda = h/(mv); Heisenberg: delta-x × delta-p >= h/(4 pi)",
        "Lambert-Beer: A = epsilon × c × l",
        "HCV - LCV = latent heat of steam formed from hydrogen in fuel",
        "Markownikoff: H adds to carbon already richer in H (peroxide effect reverses it, HBr only)",
        "Li-ion: Li+ moves anode to cathode on discharge",
      ]},
      { title: "Traps", lines: [
        "Wrong: Carnot with Celsius → Right: convert to kelvin first",
        "Wrong: deltaG positive means spontaneous → Right: negative deltaG is spontaneous",
        "Wrong: peroxide effect for HCl/HI → Right: anti-Markownikoff only with HBr",
        "Wrong: octane for diesel, cetane for petrol → Right: octane = petrol, cetane = diesel",
        "Wrong: HDPE branched, LDPE linear → Right: HDPE linear/strong, LDPE branched/flexible",
      ]},
    ],
  },
  HU103: {
    basis: SYLLABUS_ORDER,
    ranked: [
      "Five-stage process",
      "Ideation tools (brainstorming, 6-3-5, 2x2, NABC)",
      "MVP + prototyping",
      "TRIZ + SCAMPER",
      "Strategic innovation",
      "Design thinking in IT/agile",
      "SDG mapping",
      "Case study report",
    ],
    sections: [
      { title: "Do first", lines: [
        "Five stages with one method each: Empathize, Define, Ideate, Prototype, Test",
        "6-3-5, 2x2 matrix and NABC with one-line use of each",
        "MVP meaning + rapid prototyping, why test early",
        "SCAMPER full form + TRIZ idea in one line",
        "Case study structure: problem, users, idea, prototype, test result",
      ]},
      { title: "Formulas and key points", lines: [
        "6-3-5: 6 people, 3 ideas each, 5 minutes per round",
        "NABC: Need, Approach, Benefit, Competition",
        "Define stage output = one clear problem statement, not a solution",
        "MVP = smallest version that tests the main assumption",
        "SCAMPER: Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse",
        "17 SDGs; map your project to the goal it serves, do not list all 17",
        "Agile link: short cycles, user feedback every cycle",
        "Storytelling: user problem first, feature list later",
      ]},
      { title: "Traps", lines: [
        "Wrong: design thinking starts with solution → Right: starts with empathizing with user",
        "Wrong: prototype must be final product → Right: prototype is cheap and testable",
        "Wrong: brainstorming = criticise ideas early → Right: quantity first, judgement later",
        "Wrong: MVP = full product with fewer colours → Right: minimum that tests learning",
        "Wrong: 6-3-5 means 6 ideas, 3 people → Right: 6 people, 3 ideas, 5 minutes",
      ]},
    ],
  },
  HU105: {
    basis: SYLLABUS_ORDER,
    ranked: [
      "Fundamental Rights, Duties, DPSP, Preamble",
      "Engineering ethics + professional codes",
      "Moral dilemmas, whistle blowing, conflicts",
      "Business ethics + IPR/plagiarism",
      "Case studies (Bhopal, Chernobyl)",
      "Parliament/Executive basics",
    ],
    sections: [
      { title: "Do first", lines: [
        "Preamble key words + Fundamental Rights vs Duties vs DPSP table",
        "Professional codes of ethics: public safety first",
        "Whistle blowing, conflict of interest, social audit with examples",
        "Bhopal and Chernobyl: what failed, one lesson each",
        "IPR types + plagiarism meaning",
      ]},
      { title: "Formulas and key points", lines: [
        "Fundamental Rights: Articles 12-35, enforceable by courts",
        "DPSP: Articles 36-51, guidelines for government, not court-enforceable",
        "Fundamental Duties: Article 51A, 11 duties (11th added in 2002)",
        "Preamble: Sovereign, Socialist, Secular, Democratic, Republic; Justice, Liberty, Equality, Fraternity",
        "Ethics order in engineering: public safety, health and welfare above employer/client interest",
        "Whistle blowing = reporting wrongdoing, last resort after internal channels",
        "Conflict of interest = personal gain can affect professional judgement; disclose it",
        "Plagiarism = using others' work/words without credit, even with small changes",
      ]},
      { title: "Traps", lines: [
        "Wrong: DPSP can be enforced in court like Rights → Right: DPSP is not justiciable",
        "Wrong: duties are in Article 51 → Right: duties are Article 51A",
        "Wrong: client interest above public safety → Right: public safety comes first",
        "Wrong: paraphrasing without credit is safe → Right: idea also needs citation",
        "Wrong: whistle blowing is first step → Right: internal reporting first, unless danger is immediate",
      ]},
    ],
  },
  CS102: {
    basis: SYLLABUS_ORDER,
    ranked: [
      "Intelligent agents + logic (propositional/predicate)",
      "AI branches: ML, DL, NLP, vision, expert systems, fuzzy, RL",
      "ML basics: supervised/unsupervised, pipeline, decision tree",
      "Ethics: bias, fairness, privacy",
      "AI types + applications",
      "Robotics/Industry 4.0/careers",
    ],
    sections: [
      { title: "Do first", lines: [
        "Agent, environment, percept, action with one example",
        "Propositional vs predicate logic, knowledge representation + inference",
        "One-line difference: ML, DL, NLP, computer vision, expert system, fuzzy logic, RL",
        "Supervised vs unsupervised + ML pipeline steps in order",
        "Bias, fairness, privacy: one example each",
      ]},
      { title: "Formulas and key points", lines: [
        "Narrow AI = one task; General AI = human-level across tasks (not achieved); Super AI = beyond human (hypothetical)",
        "Symbolic AI = rules and logic; ML = learns patterns from data",
        "Dataset = examples; feature = input variable; label = correct output (supervised)",
        "ML pipeline: data → clean → features → train → test → deploy → monitor",
        "Decision tree: splits data by feature tests, leaf = prediction",
        "Expert system: knowledge base + inference engine",
        "Fuzzy logic: degree of truth between 0 and 1, not only true/false",
        "RL: agent learns by reward and penalty from environment",
      ]},
      { title: "Traps", lines: [
        "Wrong: AI = ML = DL, same thing → Right: DL inside ML inside AI",
        "Wrong: unsupervised learning uses labels → Right: no labels, finds groups/patterns",
        "Wrong: more data always removes bias → Right: biased data teaches bias",
        "Wrong: predicate logic same as propositional → Right: predicate adds objects, relations, quantifiers",
        "Wrong: general AI already exists → Right: today's systems are narrow AI",
      ]},
    ],
  },
  CE101: {
    basis: SYLLABUS_ORDER,
    ranked: [
      "Structural fundamentals: loads, reactions, members, supports",
      "Geotechnical: soil classification + phase relations",
      "Building materials",
      "Building construction + planning/NBC",
      "History, building types, site selection",
      "Scope/careers",
    ],
    sections: [
      { title: "Do first", lines: [
        "Load types + load path from slab to soil, one diagram",
        "Reactions, force and moment equilibrium for a simple beam",
        "Soil phase diagram: solids, water, air; void ratio/porosity/water content",
        "Cement, aggregate, brick/stone masonry, timber, steel: use + one property each",
        "Plan, elevation, section difference + NBC occupancy idea",
      ]},
      { title: "Formulas and key points", lines: [
        "Equilibrium: sum Fx = 0, sum Fy = 0, sum M = 0",
        "Void ratio e = Vv/Vs; porosity n = Vv/V = e/(1+e)",
        "Water content w = weight of water / weight of solids",
        "Degree of saturation S = Vw/Vv; S = 100% means fully saturated",
        "Load path: slab → beam → column → footing → soil",
        "Dead load = permanent self-weight; live load = people/furniture, changes with use",
        "Plan = top view, elevation = front/side view, section = cut view",
        "Footing spreads column load so soil pressure stays safe",
      ]},
      { title: "Traps", lines: [
        "Wrong: porosity = void ratio → Right: n = e/(1+e), always less than e",
        "Wrong: live load is permanent → Right: dead load is permanent",
        "Wrong: plan and section are same drawing → Right: plan is horizontal cut/top view, section is vertical cut",
        "Wrong: stronger column alone makes building safe → Right: full load path to soil must be safe",
        "Wrong: water content uses total weight below → Right: denominator is weight of solids only",
      ]},
    ],
  },
  EC101: {
    basis: ASKED,
    ranked: [
      "PN junction, Zener, clipper, rectifier",
      "BJT alpha/beta, CE working, load line",
      "DC circuits: KCL/KVL, mesh, resistor numericals",
      "AC waveform: RMS, average, form/peak factor",
      "Semiconductor basics: bands, drift/diffusion, mass action",
      "Transformer working + efficiency condition",
    ],
    sections: [
      { title: "Do first", lines: [
        "Full-wave rectifier working + waveform; Zener as voltage regulator; positive clipper",
        "alpha-beta relation derivation + one numerical; npn CE working",
        "KCL/KVL + mesh analysis numerical",
        "RMS/average/form factor/peak factor derivation for sine wave",
        "Energy bands: metal vs semiconductor vs insulator; drift vs diffusion current",
      ]},
      { title: "Formulas and key points", lines: [
        "beta = alpha/(1 - alpha); alpha = 0.98 gives beta = 49",
        "IE = IC + IB; alpha 0.8, IE 1.2 mA gives IB 0.24 mA",
        "Full-wave rectifier max efficiency 81.2%; half-wave 40.6%",
        "Bridge rectifier PIV per diode = Vm, half of centre-tap (2Vm)",
        "Sine: RMS = Vm/sqrt(2) = 0.707 Vm; half-cycle average = 2Vm/pi; form factor 1.11; peak factor 1.414",
        "Drift velocity vd = I/(n A e)",
        "Mass action: n × p = ni^2 at fixed temperature",
        "Transformer max efficiency when copper loss = iron loss; pure inductor power factor = 0",
      ]},
      { title: "Traps", lines: [
        "Wrong: alpha 0.98 means beta 0.49 → Right: beta = 0.98/0.02 = 49",
        "Wrong: semiconductor conducts at absolute zero → Right: it behaves as insulator",
        "Wrong: p-type dopant is antimony → Right: boron/indium/gallium (trivalent); antimony is n-type",
        "Wrong: full-wave efficiency 40.6% → Right: 81.2%; 40.6% is half-wave",
        "Wrong: depletion region has free electrons/holes → Right: fixed donor/acceptor ions",
      ]},
    ],
  },
  EE101: {
    basis: ASKED,
    ranked: [
      "DC network: mesh, nodal, source transformation, equivalent resistance",
      "Transformer: EMF equation, equivalent circuit, losses, efficiency test",
      "DC machine: construction, generator EMF, shunt motor",
      "AC basics: power factor, resonance, RMS, real power",
      "Induction motor slip",
      "Wires/cables, earthing, safety",
    ],
    sections: [
      { title: "Do first", lines: [
        "Mesh + nodal analysis numerical; source transformation",
        "Transformer EMF derivation + OC/SC test efficiency numerical",
        "DC machine construction diagram + generator EMF derivation",
        "Series RLC resonance: impedance, power factor, resonant frequency",
        "Slip definition + rotor frequency relation",
      ]},
      { title: "Formulas and key points", lines: [
        "Power factor = cos(phi) = R/Z; real power P = VI cos(phi)",
        "Series resonance: Z = R (minimum), current maximum, pf = 1; fr = 1/(2 pi sqrt(LC))",
        "Sine RMS = 0.707 × peak",
        "Transformer EMF: E = 4.44 f N Phi_m (per winding, use its own N)",
        "Slip s = (Ns - Nr)/Ns; rotor EMF frequency = s × supply frequency",
        "DC generator EMF: Eg = P Phi Z N/(60 A) (N in rpm, A = parallel paths)",
        "Ideal transformer: output power = input power; real one is less (iron + copper losses)",
        "Laminated armature/core reduces eddy-current loss, not hysteresis",
      ]},
      { title: "Traps", lines: [
        "Wrong: step-up transformer increases power → Right: voltage up, current down, power about same minus losses",
        "Wrong: resonance impedance is zero → Right: Z = R in series RLC",
        "Wrong: pf at resonance is 0 → Right: pf = 1",
        "Wrong: lamination reduces hysteresis → Right: lamination reduces eddy currents",
        "Wrong: fuse protects appliance mainly → Right: fuse opens circuit on excessive current to protect line/wiring",
      ]},
    ],
  },
  ME101: {
    basis: ASKED,
    ranked: [
      "Truss: reactions + member forces",
      "Centroid of area/wire/composite section",
      "Friction: ladder, pull/push, wedge, Coulomb laws",
      "Virtual work",
      "Projectile + power/energy numericals",
      "Basics: Lami, perfect frame, angle of friction, D'Alembert",
    ],
    sections: [
      { title: "Do first", lines: [
        "Truss reactions first, then joint/section method, mark tension/compression",
        "Centroid composite-area numerical with removed part negative",
        "Ladder friction numerical: equilibrium + F = mu N at both ends",
        "Virtual work: delta-U = 0 setup for pulley/lever",
        "Projectile range numerical + work-energy/power numerical",
      ]},
      { title: "Formulas and key points", lines: [
        "Perfect frame: m = 2j - 3 (m members, j joints)",
        "Lami: three concurrent forces, each force / sin(opposite angle) equal",
        "Friction: Fmax = mu N; tan(phi) = mu, phi = angle of friction",
        "Centroid: x-bar = sum(Ai xi)/sum(Ai); removed area enters negative",
        "Parallel axis: I = Icg + A d^2",
        "PE = mgh; incline drop uses vertical height only",
        "Range R = u^2 sin(2 theta)/g; power P = force × velocity / efficiency for input power",
      ]},
      { title: "Traps", lines: [
        "Wrong: perfect frame m = 2j - 2 → Right: m = 2j - 3",
        "Wrong: CG and centroid always same → Right: same only for uniform density",
        "Wrong: incline PE uses slope distance as height → Right: height = distance × sin(theta)",
        "Wrong: uniform velocity means acceleration → Right: acceleration zero",
        "Wrong: spreading arms speeds rotation → Right: moment of inertia up, angular velocity down",
      ]},
    ],
  },
};

export interface Sem1Video {
  title: string;
  duration?: string;
  url: string;
  watch: string[];
  gap?: string;
}

export const SEM1_VIDEOS: Record<string, Sem1Video> = {
  CS101: {
    title: "C Programming Full Course in Hindi — CodeWithHarry (one-shot)",
    duration: "~10h 03m",
    url: "https://www.youtube.com/watch?v=aZb0iu4uGwA",
    watch: ["03:17 Loops", "04:46 Functions & Recursion", "05:48 Pointers", "06:36 Arrays", "07:32 Strings", "08:13 Structures", "09:02 File I/O", "09:39 Dynamic Memory"],
    gap: "Number system (binary/octal/hex conversion) is not in this video. It is long — on the last day watch only your weak chapters from the timestamps.",
  },
  CS102: {
    title: "Complete AI in One Shot, Hindi — 5 Minutes Engineering",
    duration: "5h 10m",
    url: "https://www.youtube.com/watch?v=y39OlGrVFD8",
    watch: ["21:25 Intelligent Agents", "53:51 Fuzzy Logic", "3:35:01 Knowledge Representation", "4:17:48 NLP", "4:38:55 Neural Network"],
    gap: "ML basics (supervised/unsupervised), Computer Vision and AI ethics are not in this video. Problem solving, game playing and planning parts are extra — skip them.",
  },
  M101: {
    title: "Engineering Mathematics playlist — Dr. Gajendra Purohit (playlist, not one-shot)",
    url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLPxjd-k-MaoG7qgRQ-2fKc",
    watch: ["#3 Eigen values/vectors", "#4 Cayley-Hamilton", "#48 Double Integral", "#49 Change of Order", "#68 Maxima-Minima two variables", "#70-72 Partial Differentiation/Euler", "#88-90 Jacobian"],
    gap: "Rolle's theorem/Taylor series and triple integrals were not seen in this playlist. Fourier/Laplace/complex videos are extra — skip them.",
  },
  PH101: {
    title: "Engineering Physics Most Important Questions — One Shot Revision (partial)",
    url: "https://www.youtube.com/watch?v=JPfkItxnNOY",
    watch: ["Wave Optics", "Quantum", "Laser", "Fiber Optics", "Semiconductor", "Crystal Structure", "Numericals/PYQ"],
    gap: "Holography, statistical mechanics (MB/BE/FD), nanomaterials and display devices are not named in this video. This is a most-important-questions revision, not full teaching. Duration and channel not verified.",
  },
  CH101: {
    title: "Engineering Chemistry Complete Course playlist — Multi Atoms (playlist, partial)",
    url: "https://www.youtube.com/playlist?list=PLh11ucJN276JIDowo9YPtHq0-wBBc3rrO",
    watch: ["Quantum/atomic structure", "Spectroscopy", "Electrochemistry, Nernst, corrosion", "Polymers"],
    gap: "Do not count Carnot/Gibbs thermodynamics, fuels and organic reactions/drugs as covered by this playlist. Hindi audio and duration not fully verified.",
  },
  HU101: {
    title: "EVS Environment and Ecology playlist — Multi Atoms (playlist, partial)",
    url: "https://www.youtube.com/playlist?list=PL49mRA0Y_C8uoXjVVrLlVhq0CS8tBh7ru",
    watch: ["Resources and ecosystem", "Pollution, BOD/COD", "EIA and management"],
    gap: "Disaster management is not in this playlist. Based on AKTU syllabus, unit order may differ. Hindi and duration not fully verified.",
  },
  HU102: {
    title: "Introduction to Indian Knowledge System playlist — EduRudram (playlist)",
    duration: "5 unit one-shots ~5h 20m",
    url: "https://www.youtube.com/playlist?list=PLSSItSHOfHy0",
    watch: ["Only the 5 unit one-shots on the last day", "Vedas/Vedangas", "Zero/decimal, Aryabhata/Brahmagupta", "Metallurgy, town planning", "Ayurveda, governance, ethics"],
    gap: "Based on AKTU IKS syllabus; small differences from Narula modules are possible.",
  },
  HU103: {
    title: "Design Thinking Unit 1 Hindi Me | Empathy Map POV Prototype | BCA Sem 1 (partial — 5 stages only)",
    duration: "~6.5 min",
    url: "https://www.youtube.com/watch?v=Tv4MEm1X-uE",
    watch: ["2:01 Empathize", "2:43 Define", "3:25 Ideate", "4:08 Prototype", "4:48 Test"],
    gap: "No checked Hindi one-shot for the full syllabus yet. Short Hindi video covers the 5 stages only — TRIZ, SCAMPER and SDG are in the sheet below.",
  },
  HU105: {
    title: "Constitution of India One Shot Videos playlist — Multi Atoms (playlist, partial)",
    url: "https://www.youtube.com/playlist?list=PLh11ucJN276KGZZBjhTLSEHN3nAijt7TA",
    watch: ["Preamble", "Fundamental Rights and Duties", "DPSP", "Executive/judiciary basics"],
    gap: "Engineering ethics, whistle blowing and IPR are not in this playlist — this is only the Constitution part. Hindi and duration not fully verified.",
  },
  CE101: {
    title: "Introduction to Civil Engineering One Shot — Unite Coaching (partial)",
    url: "https://www.youtube.com/watch?v=geYc-boEfNI",
    watch: ["Scope and branches of civil engineering", "Building materials: brick, cement, steel, mortar, concrete, timber, aggregates", "Material properties"],
    gap: "Building planning/NBC, structural loads/reactions and soil phase relations are not in this video. Duration not verified.",
  },
  EC101: {
    title: "Basic Electrical Engineering One Shot Marathon — Prasant Decodes (partial)",
    duration: ">2h 10m",
    url: "https://www.youtube.com/watch?v=IC3UD_vw1Jg",
    watch: ["2:30 DC Circuits, KVL/KCL, Thevenin/Norton", "25:00 AC Fundamentals, phasors, resonance", "50:00 Transformers", "1:50:00 Basic Electronics: PN junction, logic gates, adders"],
    gap: "Electronics part is only ~20 minutes; transistor/op-amp are not named. This is an exam marathon, not detailed theory.",
  },
  EE101: {
    title: "Fundamental of Electrical Engineering One Shot playlist — Multi Atoms (playlist, partial)",
    url: "https://www.youtube.com/playlist?list=PLCFOndA9wiwY",
    watch: ["First 5 unit one-shots only", "DC/AC circuits", "Three-phase and measurement", "Magnetic circuits and transformers", "Machines"],
    gap: "Based on AKTU syllabus; match will be rechecked when the official Narula EE101 syllabus is found. Hindi audio and duration not verified.",
  },
  ME101: {
    title: "Engineering Mechanics Oneshot playlist — Pradeep Giri Academy (playlist, partial)",
    url: "https://www.youtube.com/playlist?list=PLT3bOBUU3L9i3_Pf_ULZ7sdXTn22bXOBx",
    watch: ["Friction", "Equilibrium", "General & Parallel Forces", "Centroid", "System of Forces", "Kinematics and Kinetics"],
    gap: "Moment of inertia is not in this playlist. Based on DBATU syllabus; Narula weightage may differ. Durations not verified (centroid video ~50 min).",
  },
};
