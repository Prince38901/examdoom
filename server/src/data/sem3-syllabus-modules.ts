// Semester 3 verified syllabus module titles, in syllabus order,
// keyed branch id → subject code so a subject code shared across
// branches can never leak another branch's list.
//
// Provenance: official Narula R25 syllabus PDFs (effective
// 2025–26 batch), fetched, checked and transcribed 31 Dec 2026:
// ECS https://www.nit.ac.in/pdf/B.Tech_ECS_25.pdf (notes in
// ~/workspace/proactivity/sem3-syllabus-verified.md), CSBS
// https://www.nit.ac.in/pdf/B.Tech_CSBS_25.pdf, CE
// https://www.nit.ac.in/pdf/B.Tech_CE_25.pdf, CSE AIML
// https://www.nit.ac.in/pdf/B.Tech_AIML_25.pdf, EE
// https://www.nit.ac.in/pdf/B.Tech_EE_25.pdf (EE fetched and
// checked 1 Jan 2027; every EE module carries an explicit title
// on its "Module N:" line), CSE DS
// https://www.nit.ac.in/old-site/pdf/B.Tech_DS_25.pdf (DS
// fetched and checked 1 Jan 2027; note the old-site/ path — the
// same filename under /pdf/ returned HTML, not PDF) and CSE
// https://www.nit.ac.in/old-site/pdf/B.Tech_CSE_25.pdf (CSE
// fetched and checked 1 Jan 2027; same old-site/ note) and ECE
// https://www.nit.ac.in/old-site/pdf/B.Tech_ECE_25.pdf (ECE
// fetched and checked 1 Jan 2027; same old-site/ note), ME
// https://www.nit.ac.in/pdf/B.Tech_ME_25.pdf and IT
// https://www.nit.ac.in/pdf/B.Tech_IT_25.pdf (both fetched and
// checked 1 Jan 2027; titles transcribed verbatim, including
// source spacing quirks; IT301/IT302 are numbered only in the
// PDF, IT303/EC(IT)301 titles are the modules' bold lead-in
// headings, M(ME)301 has no detailed pages in the ME PDF's
// Semester 3 section and stays unverified). Only
// ECS, CSBS, CE, CSE AIML, EE, CSE DS, CSE, ECE, CST, ME and IT
// are embedded so
// far; every other Sem 3 branch is absent and fails closed to
// the honest "not verified yet" line. No module list is
// inferred from detailed syllabus or revision content.
//
// ECS301, CB301 Module 1, all CB304 modules, CE301, CE302,
// CE303, CE305, AIML AM301, AM302, AM303, DS DS301, DS303,
// CSE CS301, CS302, CS303, EC(CS)301 and ECE EC302 are
// numbered only in
// their PDFs (no official titles; CST CT301 Modules 1–5 and
// EC(CT)301 Modules 1 and 4 are likewise numbered only in the
// official CST PDF https://www.nit.ac.in/pdf/B.Tech_CST_25.pdf
// extracted 1 Jan 2027;
// CE305/AM301/AM302/AM303/DS303/CS301/CS302/CS303/EC(CS)301/
// EC302 content lead-in phrases are not titles), so their titles are
// exactly "Module N" — nothing invented. M(ECS)301, M(AM)301
// and M(CS)301 modules are numbered I–V in their PDFs; the
// number field carries 1–5 in the same order. Credits and
// lecture hours are not published (the ECS PDF also disagrees
// with itself for
// M(ECS)301 and EC(ECS)301). No repeat, marks, importance or
// hours claim is carried by this list.

import type { VerifiedSyllabusModule } from "./sem1-syllabus-modules";

function modules(
  code: string,
  entries: readonly (readonly [number, string])[],
  // AIML, EE, DS, CSE and ECE ids are branch-prefixed
  // (aiml-am301-m1 …, ee-ee301-m1 …, ds-ds301-m1 …,
  // cse-cs301-m1 …, ece-ec301-m1 …) per the verified
  // transcription; earlier
  // branches keep {code}:m{N}.
  idPrefix?: string,
): VerifiedSyllabusModule[] {
  return entries.map(([number, title]) => ({
    id: idPrefix ? `${idPrefix}-m${number}` : `${code}:m${number}`,
    number,
    title,
  }));
}

export const SEM3_SYLLABUS_MODULES: Record<
  string,
  Record<string, VerifiedSyllabusModule[]>
> = {
  ecs: {
    ECS301: modules("ECS301", [
      [1, "Module 1"],
      [2, "Module 2"],
      [3, "Module 3"],
      [4, "Module 4"],
      [5, "Module 5"],
    ]),
    ECS302: modules("ECS302", [
      [1, "Small Signal Transistor Based Amplifiers"],
      [2, "Feedback Amplifiers & Oscillators"],
      [3, "Operational Amplifier & Applications"],
      [4, "Large Signal Amplifiers & Filter-Regulator-Power Supply"],
    ]),
    ECS303: modules("ECS303", [
      [1, "Introduction and Boolean Algebra"],
      [2, "Combinational logic Circuits"],
      [3, "Sequential logic Circuits"],
      [4, "Memory devices, Logic families and Data converters"],
    ]),
    "EC(ECS)301": modules("EC(ECS)301", [
      [1, "Vector Calculus and Coordinate Systems"],
      [2, "Electrostatics and Magnetostatics"],
      [3, "Time-varying field and Maxwell's equations"],
      [4, "Transmission Lines"],
    ]),
    "M(ECS)301": modules("M(ECS)301", [
      [1, "Set Theory"],
      [2, "Propositional Logic"],
      [3, "Number Theory"],
      [4, "Algebraic Structures"],
      [5, "Graph Theory"],
    ]),
  },
  csbs: {
    CB301: modules("CB301", [
      [1, "Module 1"],
      [2, "Divide and Conquer"],
      [3, "Greedy Method & Disjoint Set Union–Find"],
      [4, "Dynamic Programming"],
      [5, "Backtracking and Branch & Bound"],
      [6, "Graph Algorithms and Traversals"],
      [7, "NP-Completeness and Approximation Algorithms"],
    ]),
    CB302: modules("CB302", [
      [1, "Introduction to Object-Oriented Programming"],
      [2, "Classes and Objects"],
      [3, "Inheritance and Polymorphism"],
      [4, "Advanced Features"],
      [5, "File Handling and Applications"],
    ]),
    CB303: modules("CB303", [
      [1, "Introduction"],
      [2, "Entity-Relationship and Relational Database Model"],
      [3, "SQL and Integrity Constraints"],
      [4, "Relational Database Design"],
      [5, "Internals of RDBMS"],
      [6, "File Organization & Index Structures"],
    ]),
    CB304: modules("CB304", [
      [1, "Module 1"],
      [2, "Module 2"],
      [3, "Module 3"],
      [4, "Module 4"],
      [5, "Module 5"],
      [6, "Module 6"],
    ]),
    BS301: modules("BS301", [
      [1, "Introduction to Marketing"],
      [2, "Consumer Behaviour"],
      [3, "Product"],
      [4, "Pricing and Physical Distribution"],
      [5, "Promotion"],
    ]),
    "M(CB)301": modules("M(CB)301", [
      [1, "Probability and Distributions"],
      [2, "Descriptive Statistics and Sampling"],
      [3, "Linear Statistical Models"],
      [4, "Estimation and Hypothesis Testing"],
    ]),
  },
  ce: {
    CE301: modules("CE301", [
      [1, "Module 1"],
      [2, "Module 2"],
      [3, "Module 3"],
      [4, "Module 4"],
      [5, "Module 5"],
      [6, "Module 6"],
      [7, "Module 7"],
    ]),
    CE302: modules("CE302", [
      [1, "Module 1"],
      [2, "Module 2"],
      [3, "Module 3"],
      [4, "Module 4"],
    ]),
    CE303: modules("CE303", [
      [1, "Module 1"],
      [2, "Module 2"],
      [3, "Module 3"],
      [4, "Module 4"],
    ]),
    CE304: modules("CE304", [
      [1, "Introduction"],
      [2, "Analysis of Fluid Motion"],
      [3, "Viscous and Turbulent Flow"],
      [4, "Flow through pipes"],
      [5, "Flow Measurement"],
      [6, "Boundary layer flow"],
      [7, "Submerged bodies"],
      [8, "Dimensional Analysis"],
      [9, "Compressible Flow"],
    ]),
    "CS(CE)301": modules("CS(CE)301", [
      [1, "Advanced Programming Foundations"],
      [2, "Advanced C Programming Concepts"],
      [3, "Advanced Branching and Looping"],
      [4, "Program Structures and Recursion"],
      [5, "Arrays, Pointers, and Memory Management"],
      [6, "Structures, Unions, Enums, and Data Structures"],
      [7, "Advanced File Handling in C"],
    ]),
    CE305: modules("CE305", [
      [1, "Module 1"],
      [2, "Module 2"],
      [3, "Module 3"],
      [4, "Module 4"],
    ]),
  },
  "cse-aiml": {
    AM301: modules(
      "AM301",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "aiml-am301",
    ),
    AM302: modules(
      "AM302",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
        [6, "Module 6"],
      ],
      "aiml-am302",
    ),
    AM303: modules(
      "AM303",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "aiml-am303",
    ),
    "M(AM)301": modules(
      "M(AM)301",
      [
        [1, "Set Theory"],
        [2, "Propositional Logic"],
        [3, "Number Theory"],
        [4, "Algebraic Structures"],
        [5, "Graph Theory"],
      ],
      "aiml-mam301",
    ),
    "EC(AM)301": modules(
      "EC(AM)301",
      [
        [1, "Elementary Concepts of Electric Circuits"],
        [2, "Electrical Machines"],
        [3, "Fundamentals of Semiconductor Devices"],
        [4, "PN Junction Diode"],
        [5, "Bipolar Junction Transistors"],
        [6, "Introduction to IC"],
      ],
      "aiml-ecam301",
    ),
  },
  ee: {
    EE301: modules(
      "EE301",
      [
        [1, "Fundamentals of Measurement"],
        [2, "Electrical Measurement Methods"],
        [3, "Electronic Measurement Techniques"],
        [4, "Transducers and Sensors"],
        [5, "Introduction to IoT in Measurement Systems"],
      ],
      "ee-ee301",
    ),
    EE302: modules(
      "EE302",
      [
        [1, "Semiconductor Devices and Circuits"],
        [2, "Operational Amplifiers and Applications"],
        [3, "Number Systems and Codes"],
        [4, "Logic Gates and Combinational Circuits"],
        [5, "Sequential Circuits and Digital Systems"],
      ],
      "ee-ee302",
    ),
    EE303: modules(
      "EE303",
      [
        [1, "Review of Vector Analysis and Electrostatics"],
        [2, "Magnetostatics"],
        [3, "Time-Varying Fields and Maxwell's Equations"],
        [4, "Electromagnetic Wave Propagation"],
        [5, "Transmission Lines and Waveguides"],
      ],
      "ee-ee303",
    ),
    "CS(EE)301": modules(
      "CS(EE)301",
      [
        [1, "Python Foundations & Scripting"],
        [2, "Control Structures, Functions and Debugging"],
        [3, "Data Structures for Industry Applications"],
        [4, "File Handling, Exceptions & Data Serialization"],
        [5, "Object-Oriented Design & Essential Python Libraries"],
      ],
      "ee-csee301",
    ),
    // Singular "Data Structure" as printed in the official PDF;
    // do not pluralise.
    "CS(EE)302": modules(
      "CS(EE)302",
      [
        [1, "Introduction & Algorithm Analysis"],
        [2, "Linear Data Structures"],
        [3, "Non-Linear Data Structures"],
        [4, "Searching and Sorting Algorithms"],
        [5, "Advanced Data Structures and Real-world Applications"],
      ],
      "ee-csee302",
    ),
    "HU(EE)301": modules(
      "HU(EE)301",
      [
        [1, "Introduction to Engineering Economics and Cost Concepts"],
        [2, "Economic Analysis Methods"],
        [3, "Cost-Benefit and Break-Even Analyses"],
        [4, "Depreciation, Taxation, and Inflation Effects"],
        [5, "Budgets, Financial Statements, and Project Evaluation"],
      ],
      "ee-huee301",
    ),
  },
  "cse-ds": {
    DS301: modules(
      "DS301",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "ds-ds301",
    ),
    DS302: modules(
      "DS302",
      [
        [1, "Introduction and Analysis"],
        [2, "Divide and Conquer & Greedy Algorithms"],
        [3, "Dynamic Programming"],
        [4, "Graph Algorithms"],
        [5, "Advanced Topics"],
      ],
      "ds-ds302",
    ),
    // Numbered only in the PDF; content lead-in phrases (e.g.
    // "Getting Started with Pandas") are not titles.
    DS303: modules(
      "DS303",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "ds-ds303",
    ),
    "M(DS)301": modules(
      "M(DS)301",
      [
        [1, "System of Linear Equations"],
        [2, "Vector Spaces"],
        [3, "Linear Transformations and applications"],
        [4, "Inner Product Spaces"],
        [5, "First Order Ordinary Differential Equations (ODE)"],
        [6, "Second Order Ordinary Differential Equations (ODE)"],
      ],
      "ds-mds301",
    ),
  },
  cse: {
    // Numbered only in the PDF; content lead-in phrases are
    // not titles.
    CS301: modules(
      "CS301",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "cse-cs301",
    ),
    CS302: modules(
      "CS302",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "cse-cs302",
    ),
    CS303: modules(
      "CS303",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
        [6, "Module 6"],
      ],
      "cse-cs303",
    ),
    CS304: modules(
      "CS304",
      [
        [1, "Basics of AI"],
        [2, "Different types of searching algorithms"],
        [3, "Knowledge & Reasoning"],
        [4, "Different fields of AI"],
      ],
      "cse-cs304",
    ),
    "EC(CS)301": modules(
      "EC(CS)301",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
        [6, "Module 6"],
      ],
      "cse-eccs301",
    ),
    "M(CS)301": modules(
      "M(CS)301",
      [
        [1, "Set Theory"],
        [2, "Propositional Logic"],
        [3, "Number Theory"],
        [4, "Algebraic Structures"],
        [5, "Graph Theory"],
      ],
      "cse-mcs301",
    ),
  },
  ece: {
    EC301: modules(
      "EC301",
      [
        [1, "Electrodynamics"],
        [2, "Transmission Line"],
        [3, "Antenna & wave propagation"],
        [4, "Application of antenna"],
      ],
      "ece-ec301",
    ),
    // Numbered only in the PDF; content lead-in phrases (e.g.
    // "BJT Biasing", "Power Amplifiers") are not titles.
    // Singular "Circuit" as printed; do not pluralise.
    EC302: modules(
      "EC302",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
      ],
      "ece-ec302",
    ),
    EC303: modules(
      "EC303",
      [
        [1, "Introduction to Signals"],
        [2, "Introduction to system"],
        [3, "Fourier series of Continuous-time and Discrete-time Signals"],
        [4, "Fourier Transformation of Continuous-time and Discrete-time Signals"],
        [5, "Signal Transforms"],
        [6, "Introduction to Random Variables"],
      ],
      "ece-ec303",
    ),
    "CS(EC)301": modules(
      "CS(EC)301",
      [
        [1, "Introduction"],
        [2, "Non-Restricted Linear Data Structure"],
        [3, "Restricted Linear Data Structure"],
        [4, "Nonlinear Data structures"],
        [5, "Sorting and Searching"],
      ],
      "ece-csec301",
    ),
    "M(EC)301": modules(
      "M(EC)301",
      [
        [1, "Solution of Algebraic Polynomial and Transcendental Equations"],
        [2, "Matrix and Numerical Solution of System of Linear Equations"],
        [3, "Numerical Solution of Differential Equation"],
      ],
      "ece-mec301",
    ),
  },
  cst: {
    // Official CST syllabus PDF (see provenance above). Modules
    // 1–5 are numbered only there; Module 6 carries a title.
    CT301: modules(
      "CT301",
      [
        [1, "Module 1"],
        [2, "Module 2"],
        [3, "Module 3"],
        [4, "Module 4"],
        [5, "Module 5"],
        [6, "Operating Systems in Industry & Embedded Systems"],
      ],
      "cst-ct301",
    ),
    CT302: modules(
      "CT302",
      [
        [1, "Algorithm Development & Complexity Analysis"],
        [2, "Algorithm Design Techniques"],
        [3, "Graph Algorithms"],
        [4, "Complexity Classes"],
        [5, "Approximation and Randomized Algorithms"],
      ],
      "cst-ct302",
    ),
    "M(CT)301": modules(
      "M(CT)301",
      [
        [1, "Set Theory"],
        [2, "Mathematical Logic and Proof Techniques"],
        [3, "Theory of Numbers"],
        [4, "Algebraic Structures"],
        [5, "Graph Theory"],
      ],
      "cst-mct301",
    ),
    // Modules 1 and 4 are numbered only in the PDF.
    "EC(CT)301": modules(
      "EC(CT)301",
      [
        [1, "Module 1"],
        [2, "Combinational circuits"],
        [3, "Sequential Circuits"],
        [4, "Module 4"],
      ],
      "cst-ecct301",
    ),
  },
  me: {
    ME301: modules(
      "ME301",
      [
        [1, "Fundamentals"],
        [2, "Temperature& First Law of Thermodynamics"],
        [3, "Pure Substance"],
        [4, "First Law for Flow Processes"],
        [5, "Second law of Thermodynamics"],
        [6, "Entropy andits application"],
        [7, "Thermodynamic cycles"],
      ],
      "me-me301",
    ),
    ME302: modules(
      "ME302",
      [
        [1, "Crystal Structure"],
        [2, "Mechanical Property measurement"],
        [3, "Metals & Alloys"],
        [4, "Heat treatment"],
        [5, "Alloying of steel"],
        [6, "Ceramics and Advanced Materials"],
      ],
      "me-me302",
    ),
    ME303: modules(
      "ME303",
      [
        [1, "Deformation in solids"],
        [2, "Beams"],
        [3, "Moment of inertia"],
        [4, "Failure Theories"],
        [5, "Torsion"],
        [6, "Pressure Vessels"],
      ],
      "me-me303",
    ),
    ME304: modules(
      "ME304",
      [
        [1, "Casting Process"],
        [2, "Forming Process"],
        [3, "Joining Process"],
        [4, "Press-tool Works"],
        [5, "Powder Metallurgy"],
      ],
      "me-me304",
    ),
    "CS(ME)301": modules(
      "CS(ME)301",
      [
        [1, "Fundamentals of Computer"],
        [2, "Introduction to C Programming"],
        [3, "Branch and Loop"],
        [4, "Program Structures"],
        [5, "Array and Pointer"],
        [6, "Structures, Unions and Enum"],
        [7, "File in C"],
      ],
      "me-csme301",
    ),
    // M(ME)301 Mathematics III: no detailed pages in the ME
    // PDF's Semester 3 section — absent on purpose, fails
    // closed to "Syllabus modules are not verified yet."
  },
  it: {
    // Numbered only in the official PDF (Module I–VI), no titles.
    IT301: modules(
      "IT301",
      [
        [1, "Module I"],
        [2, "Module II"],
        [3, "Module III"],
        [4, "Module IV"],
        [5, "Module V"],
        [6, "Module VI"],
      ],
      "it-it301",
    ),
    // Numbered only in the official PDF (Module I–IV), no titles.
    IT302: modules(
      "IT302",
      [
        [1, "Module I"],
        [2, "Module II"],
        [3, "Module III"],
        [4, "Module IV"],
      ],
      "it-it302",
    ),
    IT303: modules(
      "IT303",
      [
        [1, "Introduction"],
        [2, "Software Development Life Cycle (SDLC) models"],
        [3, "Software Project Management"],
        [4, "Requirement analysis and specification"],
        [5, "Software Design"],
        [6, "Coding and Testing"],
        [7, "Software Reliability and Quality Management"],
        [8, "Computer-aided software engineering"],
      ],
      "it-it303",
    ),
    "EC(IT)301": modules(
      "EC(IT)301",
      [
        [1, "Analog Electronics"],
        [2, "Introduction to Number Systems"],
        [3, "Combinational Circuits"],
        [4, "Sequential Circuits"],
        [5, "A/D and D/A conversion techniques"],
        [6, "Logic families"],
      ],
      "it-ecit301",
    ),
    "M(IT)301": modules(
      "M(IT)301",
      [
        [1, "Algebraic Structures"],
        [2, "Graph Theory"],
      ],
      "it-mit301",
    ),
  },

};
