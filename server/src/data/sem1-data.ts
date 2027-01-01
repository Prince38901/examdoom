// Semester 1 syllabus, official Narula R25 PDFs only, verified
// 31 Dec 2026 (~/workspace/proactivity/sem1-syllabus-verified.md).
// Sources: https://www.nit.ac.in/pdf/B.Tech_AIML_25.pdf,
// https://www.nit.ac.in/old-site/pdf/B.Tech_DS_25.pdf,
// https://www.nit.ac.in/pdf/B.Tech_CSBS_25.pdf,
// https://www.nit.ac.in/pdf/B.Tech_ECS_25.pdf,
// https://www.nit.ac.in/pdf/B.Tech_CE_25.pdf (URLs verbatim).
//
// Shared-subject model: one syllabus per subject code, served on
// demand by the getSem1Subject action, so every branch with that
// subject sees the same content and a Semester 3 student never
// downloads it. EC101 / EE101 official R25 is confirmed (31 Dec
// 2026), so they carry no proxy label; only ME101 has no official
// Narula R25 syllabus found and carries a clearly labelled JIS
// College R25 proxy (exact code/name match), never presented as
// official. HU103 credit/hours conflict and CE101's missing Module 5
// heading are kept exactly as printed in the college PDFs.

export interface Sem1Syllabus {
  credits: number;
  hours: number;
  /** True only for ME101: JIS College R25 proxy, exact
   * code/name match, NOT official Narula (verified 31 Dec 2026,
   * ~/workspace/proactivity/sem1-missing-syllabus-lab-dates.md).
   * The client labels it "Syllabus from a similar R25 college.
   * Your college syllabus may differ." */
  proxy?: boolean;
  note?: string;
  modules: { title: string; lectures: string; items: string[] }[];
}

export const SEM1_SYLLABUS: Record<string, Sem1Syllabus> = {
  CS101: {
    credits: 3,
    hours: 36,
    modules: [
      { title: "Module 1 · Basics of Computing & Number Representation", lectures: "7L", items: ["History and generations of computers", "Classification of computers", "Architecture: CPU, memory, IO", "Number systems and conversions", "1's and 2's complement", "IEEE 754", "ASCII", "Compiler, interpreter, assembler"] },
      { title: "Module 2 · Problem Solving & Introduction to C", lectures: "7L", items: ["Algorithm, flowchart, pseudocode", "Procedural vs structured programming", "C basics: keywords, identifiers", "Data types, constants, endianness", "Operators and precedence", "scanf and printf"] },
      { title: "Module 3 · Control Structures & Program Design", lectures: "7L", items: ["if and switch", "Loops, break, continue", "goto", "Functions and prototypes", "Parameter passing and recursion", "Storage classes", "Preprocessor and macros"] },
      { title: "Module 4 · Arrays, Pointers and Strings", lectures: "8L", items: ["1D and 2D arrays", "Pointers and pointer arithmetic", "Strings and string library", "malloc, calloc, realloc, free"] },
      { title: "Module 5 · Structured Data Types, File Handling", lectures: "7L", items: ["Structures, unions, enum, typedef, bit fields", "File IO: fopen, fclose, fprintf, fscanf, fgetc, fputc", "Command line arguments"] },
    ],
  },
  CS102: {
    credits: 2,
    hours: 30,
    modules: [
      { title: "Module 1 · Introduction to AI", lectures: "3L", items: ["Why AI: definition, goals, history", "Narrow, general and super AI", "Human vs AI", "Applications", "AI for social good"] },
      { title: "Module 2 · Intelligent Agents and Logic-Based Thinking", lectures: "8L", items: ["Agents and environments", "Rules and logic in decisions", "Symbolic AI", "Propositional logic: knowledge representation and inference", "Predicate logic: knowledge representation, inference, answer extraction"] },
      { title: "Module 3 · Overview of AI Branches and Perception", lectures: "8L", items: ["Machine learning and deep learning", "NLP and computer vision", "Expert systems and fuzzy logic", "Evolutionary algorithms", "Reinforcement learning", "Planning and scheduling", "Human-AI collaboration"] },
      { title: "Module 4 · Basics of Machine Learning", lectures: "6L", items: ["AI vs ML", "Supervised and unsupervised learning", "Dataset, features, labels", "Model and prediction flow", "Applications", "Decision trees (concept)", "ML pipeline"] },
      { title: "Module 5 · Applications and Ethics of AI", lectures: "5L", items: ["Robotics and automation", "Smart applications and Industry 4.0", "Sectors using AI", "Human-AI teamwork", "Ethics: bias, fairness, privacy", "Careers in AI"] },
    ],
  },
  M101: {
    credits: 3,
    hours: 36,
    modules: [
      { title: "Module 1 · Linear Algebra", lectures: "11L", items: ["Echelon and normal form", "Inverse and rank of a matrix", "Consistency of linear equations", "Eigenvalues and eigenvectors", "Diagonalization", "Cayley-Hamilton theorem"] },
      { title: "Module 2 · Single Variable Calculus", lectures: "5L", items: ["Rolle's theorem", "Mean value theorems", "Taylor and Maclaurin series with remainders", "Taylor series"] },
      { title: "Module 3 · Multivariable Calculus — Differentiation", lectures: "13L", items: ["Limit, continuity, differentiability", "Partial and total derivative", "Chain rules", "Implicit derivatives", "Euler's homogeneous functions", "Jacobian", "Maxima and minima of two variables"] },
      { title: "Module 4 · Multivariable Calculus — Integration", lectures: "7L", items: ["Double and triple integrals", "Change of order of integration", "Line, surface and volume integrals", "Change of variables"] },
    ],
  },
  PH101: {
    credits: 3,
    hours: 36,
    modules: [
      { title: "Module 1 · Modern Optics", lectures: "11L", items: ["Laser (6L): Einstein A/B coefficients, population inversion", "Ruby, He-Ne and semiconductor lasers, numericals", "Fibre optics (3L): step and graded index, NA and acceptance angle, losses", "Holography (2L)"] },
      { title: "Module 2 · Solid State Physics", lectures: "5L", items: ["Crystal structure (3L): Bravais lattices, SC, FCC, BCC", "Miller indices, packing factor, Bragg's law", "Semiconductors (2L): electrons and holes, intrinsic and extrinsic, p-n junction"] },
      { title: "Module 3 · Quantum and Statistical Mechanics", lectures: "14L", items: ["Quantum theory (5L): black body radiation, photoelectric and Compton effect", "de Broglie hypothesis, Davisson-Germer experiment", "Quantum mechanics (4L): wave function, uncertainty principle, Schrödinger equation (statement)", "Statistical mechanics (5L): MB, BE and FD statistics, Fermi level"] },
      { title: "Module 4 · Physics of Nanomaterials", lectures: "4L", items: ["Quantum wells, wires and dots", "Quantum confinement", "Carbon allotropes", "CNT and graphene applications"] },
      { title: "Module 5 · Storage and Display Devices", lectures: "2L", items: ["Magnetic storage", "CRT, CRO, LED, OLED"] },
    ],
  },
  CH101: {
    credits: 2,
    hours: 24,
    modules: [
      { title: "Module 1", lectures: "6L", items: ["Quantum properties of atoms (4L): Schrödinger equation (basic), de Broglie, Heisenberg", "Quantum numbers, Slater's rule, periodic trends", "Chemistry of materials (2L): Si and Ge semiconductor memory"] },
      { title: "Module 2", lectures: "7L", items: ["Chemical thermodynamics (5L): 1st and 2nd law, Carnot derivation", "Entropy and Gibbs free energy", "Electricity through chemical reactions (2L): electrochemical cell, Nernst equation", "EMF and Kc calculation, Li-ion batteries"] },
      { title: "Module 3", lectures: "6L", items: ["Polymers (3L): classification, Bakelite, nylon 6,6, HDPE, LDPE", "Conducting and biodegradable polymers", "Industrial chemistry (3L): corrosion types, theory and control", "Fuels: LPG, CNG, biogas; octane, cetane, HCV, LCV definitions"] },
      { title: "Module 4", lectures: "5L", items: ["Organic reactions and drugs (3L): acidity and basicity", "SN and electrophilic addition, Markownikoff and peroxide effect", "Paracetamol and aspirin synthesis", "Spectroscopy (2L): Lambert-Beer law, UV-VIS, IR fingerprint"] },
    ],
  },
  HU101: {
    credits: 2,
    hours: 24,
    modules: [
      { title: "Module 1 · Resources and Ecosystem", lectures: "6L", items: ["Resources, population growth models, MSY derivation, alternative energy (4L)", "Ecosystem, food chain and food web (2L)"] },
      { title: "Module 2 · Environmental Degradation", lectures: "10L", items: ["Air pollution (3L)", "Water pollution: BOD, COD, hardness, heavy metals (4L)", "Land and solid waste (1L)", "Noise pollution: dB numericals (2L)"] },
      { title: "Module 3 · Environmental Management", lectures: "6L", items: ["EIA, environmental laws, carbon footprint, GRIHA (1L)", "Pollution control devices, wastewater treatment (2L)", "Waste management: landfill, composting, e-waste, biomedical waste (3L)"] },
      { title: "Module 4 · Disaster Management", lectures: "2L", items: ["Disasters (1L)", "Disaster management cycle and policy (1L)"] },
    ],
  },
  HU102: {
    credits: 1,
    hours: 12,
    modules: [
      { title: "Module 1 · Overview of IKS", lectures: "3L", items: ["Ancient knowledge systems", "Definition and classification", "Vedas and Vedangas", "Philosophical schools"] },
      { title: "Module 2 · Indian Numerical System", lectures: "3L", items: ["Ancient Indian mathematics", "Decimal system and zero", "Number representation", "Indian mathematicians", "Astronomy contributions"] },
      { title: "Module 3 · Science and Technology Heritage", lectures: "3L", items: ["Metals and mining", "Structural engineering and architecture", "Dyes and painting", "Shipbuilding"] },
      { title: "Module 4 · Traditional Knowledge", lectures: "3L", items: ["Engineering", "Agriculture", "Medicine and surgery", "Art forms and culture"] },
    ],
  },
  HU103: {
    credits: 1,
    hours: 30,
    note: "The college PDF lists 1 credit and 30 hours for this subject — both are shown exactly as printed.",
    modules: [
      { title: "Module 1 · Basics of Design Thinking", lectures: "3h", items: ["Definition, need and history", "Brainstorming", "2x2 matrix", "6-3-5 method", "NABC"] },
      { title: "Module 2 · Process of Design", lectures: "6h", items: ["Empathize, define, ideate, prototype, test", "MVP"] },
      { title: "Module 3 · Tools for Design Thinking", lectures: "3h", items: ["Real-time interaction", "Collaboration", "Distributed design"] },
      { title: "Module 4 · Design Thinking in IT", lectures: "2h", items: ["Business process modelling", "Agile", "Scenario prototyping"] },
      { title: "Module 5 · Strategic Innovations", lectures: "3h", items: ["Growth, storytelling, foresight", "Value redefinition", "Rapid prototyping"] },
      { title: "Module 6 · Problem Solving & Critical Thinking", lectures: "2h", items: ["TRIZ", "SCAMPER", "UI/UX"] },
      { title: "Module 7 · SDG", lectures: "1h", items: ["17 SDG mapping", "21st century skills"] },
      { title: "Module 8 · Case Study & Project Report", lectures: "10h", items: ["Case study and project report"] },
    ],
  },
  HU105: {
    credits: 1,
    hours: 12,
    modules: [
      { title: "Module 1", lectures: "2L", items: ["Preamble", "Fundamental Rights and Duties", "Directive Principles of State Policy", "Parliament, Executive, President, Governor, Council of Ministers"] },
      { title: "Module 2", lectures: "3L", items: ["Ethical thinking", "Scope of work and professional ethics", "Values"] },
      { title: "Module 3", lectures: "4L", items: ["Engineering ethics theories", "Professional codes", "Moral dilemmas", "Whistle blowing and conflicts", "Social audit", "Bhopal and Chernobyl case studies"] },
      { title: "Module 4", lectures: "3L", items: ["Business ethics", "Decision frameworks", "Ethical leaders", "Occupational crime, discrimination, gender", "IPR and plagiarism"] },
    ],
  },
  CE101: {
    credits: 3,
    hours: 36,
    note: "Module numbering is exactly as printed in the college PDF — there is no Module 5 heading in the source.",
    modules: [
      { title: "Module 1 · Introduction and Scope", lectures: "2L", items: ["Functions and disciplines of civil engineering", "Infrastructure and economy", "Career scopes"] },
      { title: "Module 2 · History and Fundamentals", lectures: "4L", items: ["Classification of structures", "NBC building types", "Site selection", "Building components", "Setting out"] },
      { title: "Module 3 · Building Materials", lectures: "7L", items: ["Cement", "Aggregates", "Brick and stone masonry", "Timber and boards", "Steel", "Floors and roofs"] },
      { title: "Module 4 · Building Construction & Planning", lectures: "7L", items: ["Planning principles", "Residential and industrial layout", "Plan, elevation, section", "Occupancy, loads, drawing, NBC"] },
      { title: "Module 6 · Structural Engineering Fundamentals", lectures: "8L", items: ["Loads", "Idealization and load paths", "Force, moments, reactions", "Members: column, footing, beams, slabs, supports"] },
      { title: "Module 7 · Geotechnical Fundamentals", lectures: "8L", items: ["Nature of soil and rock", "Formation and constituents", "Classification of soil", "Phase relations"] },
    ],
  },
  // EC101/EE101 official R25 confirmed (31 Dec 2026) — no proxy
  // label. ME101 below is a proxy syllabus (JIS College of
  // Engineering, Regulation-25); official Narula R25 not found for
  // it; exact code/name match. Sources:
  // https://www.jiscollege.ac.in/pdf/ECE-R25.pdf,
  // https://www.jiscollege.ac.in/pdf/EE-R25.pdf,
  // https://www.jiscollege.ac.in/pdf/ME-R25.pdf (URLs verbatim).
  EC101: {
    credits: 3,
    hours: 36,
    modules: [
      { title: "Module 1 · Elementary Concepts of Electric Circuits", lectures: "8L", items: ["DC circuits: conductor, resistor, inductor, capacitor", "Ohm's law and Kirchhoff's laws", "Independent and dependent sources", "Nodal and mesh analysis (independent sources, steady state)", "AC waveforms: average and RMS values", "Instantaneous, real, reactive and apparent power, power factor", "Steady-state RLC circuits (simple problems)"] },
      { title: "Module 2 · Transformers", lectures: "4L", items: ["Magnetic materials and B-H characteristics", "Ideal and practical transformer", "Equivalent circuit", "Losses, regulation, efficiency"] },
      { title: "Module 3 · Fundamentals of Semiconductor Devices", lectures: "6L", items: ["Energy band diagram", "Metal, insulator, semiconductor classification", "Fermi level", "Charge neutrality and mass-action law", "Drift and diffusion, Einstein relation"] },
      { title: "Module 4 · PN Junction Diode and Applications", lectures: "10L", items: ["Diode operation and V-I characteristics", "Avalanche and Zener breakdown, Zener diode", "Half-wave and full-wave rectifier: average output, ripple factor, efficiency", "LC filters", "Zener voltage regulator", "DC power supply block diagram", "Clipper and clamper"] },
      { title: "Module 5 · Bipolar Junction Transistors", lectures: "8L", items: ["PNP and NPN structure and operation", "Ebers-Moll model", "Current gains in CE, CB, CC", "Input and output characteristics", "Biasing and stability: Q-point, DC and AC load lines", "Fixed, collector-to-base and voltage-divider bias", "BJT as a switch, numericals"] },
    ],
  },
  EE101: {
    credits: 3,
    hours: 36,
    modules: [
      { title: "Module 1 · DC Circuits", lectures: "9L", items: ["Circuit definitions: linear and non-linear, bilateral and unilateral", "Dependent sources", "Node, branch and mesh analysis", "Active and passive elements", "Kirchhoff's laws", "Source equivalence and conversion", "Star-delta transformation"] },
      { title: "Module 2 · AC Fundamentals", lectures: "9L", items: ["Sinusoidal waveforms: peak and RMS values", "Form factor and peak factor", "Phasors", "Real, reactive and apparent power, power factor", "Single-phase R, L, C, RL, RC, RLC series and parallel steady state", "Three-phase balanced star and delta voltage-current relations"] },
      { title: "Module 3 · Electrical Machines", lectures: "10L", items: ["Transformer: magnetic materials, B-H characteristics, ideal and practical", "Equivalent circuit, losses, regulation, efficiency", "DC machines: construction, classification, motor and generator principle", "Three-phase induction motor: rotating magnetic field and working principle"] },
      { title: "Module 4 · Electrical Installations", lectures: "3L", items: ["Earthing", "MCB, MCCB, ELCB, SFU", "Types of wires and cables"] },
      { title: "Module 5 · Fundamentals of Energy Storage", lectures: "5L", items: ["Hydrogen cell", "Dry and wet cell batteries", "Fuel cell", "Hydro-statics"] },
    ],
  },
  ME101: {
    credits: 3,
    hours: 36,
    proxy: true,
    modules: [
      { title: "Module 1 · Introduction to Engineering Mechanics / Force Systems", lectures: "8h", items: ["Particle and rigid body equilibrium in 2-D and 3-D", "Coplanar concurrent forces, components in space, resultant", "Moment and couples", "Free-body diagrams", "Equilibrium equations (coplanar and spatial)", "Vector dot and cross product"] },
      { title: "Module 2 · Friction", lectures: "4h", items: ["Types of friction, limiting friction, laws of friction", "Static and dynamic friction", "Motion of bodies", "Wedge friction", "Screw jack and differential screw jack"] },
      { title: "Module 3 · Basic Structural Analysis", lectures: "4h", items: ["Equilibrium in 3-D", "Method of sections and method of joints", "Tension and compression, simple trusses, zero-force members", "Beams and their types", "Frames and machines"] },
      { title: "Module 4 · Centroid and Centre of Gravity", lectures: "4h", items: ["Distributed force", "Centroids of triangle, circular sector, quadrilateral", "Simple figures from first principles", "Composite sections", "Centre of gravity"] },
      { title: "Module 5 · Moment of Inertia", lectures: "4h", items: ["Area moment of inertia", "Plane sections from first principles", "Theorems of moment of inertia", "Standard and composite sections"] },
      { title: "Module 6 · Virtual Work and Energy Method", lectures: "3h", items: ["Virtual displacements and principle of virtual work", "Degrees of freedom, active force diagram", "Friction systems and mechanical efficiency", "Conservative forces, potential energy, stability of equilibrium"] },
      { title: "Module 7 · Review of Particle Dynamics", lectures: "5h", items: ["Rectilinear and plane curvilinear motion (rectangular, path, polar)", "3-D curvilinear motion", "Relative and constrained motion", "Newton's second law", "Work-kinetic energy, power, potential energy", "Impulse-momentum and impact"] },
      { title: "Module 8 · Introduction to Kinetics of Rigid Bodies", lectures: "4h", items: ["Types of motion", "Instantaneous centre of rotation", "D'Alembert's principle", "Work-energy in plane motion", "Kinetics of rigid body rotation"] },
    ],
  },

};

/**
 * Semester 1 past papers, verified inside each PDF (subject name +
 * regulation read from page 1), 31 Dec 2026
 * (~/workspace/proactivity/sem1-pyq-drive-verified.md). Drive links
 * copied verbatim. R25 = current regulation paper; R23 = older
 * practice only, labelled as such. Code traps are never linked:
 * R23 HU101 (Professional Communication), HU102 (Values and Ethics),
 * HU103 (Constitution of India), HU105 (Indian Knowledge System) and
 * CS(ECS)102 (Programming for Problem Solving) are different
 * subjects inside. EE101's R23 paper is a related but different
 * subject and no verified link was supplied, so only its R25 paper
 * is shown.
 */
export const SEM1_PAPERS: Record<string, { label: string; url: string }[]> = {
  CE101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1z82GBE-PIekfGWdp4s9-eyq5NiE12PJN/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1OEO62b3cwX3N-2c0qvxx80PNhNkhsvl0/view?usp=drivesdk" },
  ],
  CH101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/16imddEQC6jZ0UqMjlewPBMNKoH1snmZ1/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1MsTIkbXw49x0sk5XhaZfKXY7b_Kom55U/view?usp=drivesdk" },
  ],
  M101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/13jsRrLl7OdUZsTu4AXUqKDY2wWeo1bd0/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1Qn8awb1Me8XL0Jia6KFzyv_pWiJ6p73C/view?usp=drivesdk" },
  ],
  HU103: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1LwVsYVOsZeJJTk6yMNQdP9dI_q6_SFZm/view?usp=drivesdk" },
  ],
  HU105: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1DMqh0ioPF08OPWkdLeJmbS7FlUMJz8Fr/view?usp=drivesdk" },
  ],
  CS102: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/10i5pOg4APIU3uzbd-P5HGxft3zRiSL7X/view?usp=drivesdk" },
  ],
  CS101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1ByPJRuMA0hGL6kIQ7dDKk5qPNmi4yw2Y/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1wpuZ8yB9gwabanxqW8jS4kACtdD6hlBX/view?usp=drivesdk" },
  ],
  PH101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1fxqzUyUQ_7DCgsYw-e56B68cS7TbsgQC/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1cKmExIEnZ_XWhwbwyPW2csM8kF68H9hq/view?usp=drivesdk" },
  ],
  HU101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/17zW_z8Jk9HUogjvI-4qquMljJjQKi9fc/view?usp=drivesdk" },
  ],
  HU102: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1j36EbmEgHqeP11M8e8X-Np-JA6Q-Ku6z/view?usp=drivesdk" },
  ],
  EC101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1yE4E8hKVHRI9oIm5STthkwY1M_Gpldey/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1mN83g8-9aWpfB8TxxLpMbVR14h1NhJqm/view?usp=drivesdk" },
  ],
  EE101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1EL6sfX3EfaIqNOTaxt7-k2dlDNdGZrso/view?usp=drivesdk" },
  ],
  ME101: [
    { label: "Past paper (2025-26, Regulation 2025)", url: "https://drive.google.com/file/d/1B3od9USn_u89uq5yHfOxPEFFXN0P1oXy/view?usp=drivesdk" },
    { label: "Older paper (Regulation 2023). Syllabus may differ.", url: "https://drive.google.com/file/d/1VW0dd-GFVysdg5VpV7k1m3lCbyBhui4r/view?usp=drivesdk" },
  ],
};
