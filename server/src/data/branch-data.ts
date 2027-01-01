// Other-branch revision sheets and R23 past papers, served on demand by
// the getBranchData action so CSE/first-time visitors never download them.
// Types mirror client/src/data.ts; self-contained for the server bundle.
export interface SheetSection {
  title: string;
  lines: string[];
}

export interface VideoInfo {
  title: string;
  duration?: string;
  url: string;
  watch: string[];
  gap?: string;
  extra?: { label: string; url: string }[];
}

// Branch revision sheets (31 Dec 2026,
// ~/workspace/proactivity/aiml-ds-revision-content.md). AIML/DS sheets come
// from their official R25 syllabi; no AIML/DS past paper was found, so the
// do-first order is by syllabus lecture hours, never by repeat counts.
// Other branches only get a sheet where the subject truly matches a CSE
// subject, labelled as CSE-source. Syllabus PDFs:
// https://www.nit.ac.in/pdf/B.Tech_AIML_25.pdf
// https://www.nit.ac.in/old-site/pdf/B.Tech_DS_25.pdf
export interface BranchSheet {
  /** revision = official syllabus sheet; syllabus = proxy topics; dates = date only. */
  status?: "revision" | "syllabus" | "dates";
  label: string;
  sections: SheetSection[];
  video?: VideoInfo;
}

const LECTURE_LABEL =
  "Official Narula R25 syllabus. Topics ordered by syllabus lecture hours. No past paper found for this branch yet.";
const SHARED_LABEL =
  "Official Narula R25 syllabus. Do-first order is by syllabus lecture hours. No past paper found for this branch yet. Shared topics also came in CSE past papers (2025 + 2024) — your branch paper may differ, check your syllabus.";

const PROXY_LABEL =
  "Topics from JIS R25 syllabus (same subject codes). Narula syllabus PDF not published yet — check with your teacher. No past paper repeat counts — order is by lecture hours.";
const CSBS_LABEL =
  "Official Narula R25 syllabus. Order by lecture hours, not repeat counts. Past papers linked are R23 — your syllabus may differ.";
const EE_LABEL =
  "Exam subjects/dates: Narula official schedule. Module checklist from the official Narula EE R25 syllabus; revision topics below still from JIS College R25 EE syllabus (same subject codes) — check against your class notes. No repeat counts.";
const ECE_LABEL =
  "Exam subjects from official Narula schedule. Topic list from JIS College R25 syllabus (same subject codes) — Narula ECE syllabus PDF not found yet. Check with your class notes. No repeat counts — order is by lecture hours.";
const ECS_LABEL =
  "Official Narula R25 syllabus. Order by lecture hours, not repeat counts. Past papers linked are R23 — your syllabus may differ.";
const CE_LABEL =
  "Official Narula R25 syllabus. Order by lecture hours, not repeat counts. Past papers linked are R23 — your syllabus may differ.";
const ME_LABEL =
  "Topics from a similar R25 syllabus (JIS College, same subject codes). Narula ME syllabus not verified yet — check against your class notes. No repeat counts.";

export const BRANCH_REVISION: Record<string, Record<string, BranchSheet>> = {
  "cse-aiml": {
    "EC(AM)301": {
      label: LECTURE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**DC + AC circuits** — Module 1, 10L: Ohm/Kirchhoff, nodal & mesh, RMS/peak/form factor, RL/RC/RLC phasor, power + power factor",
          "**Electrical machines** — Module 2, 8L: transformer EMF equation, equivalent circuit, losses & efficiency; DC motor/generator basics",
          "**PN junction diode** — Module 4, 6L: V–I characteristics, Zener/avalanche breakdown, half-wave & full-wave rectifiers",
          "**Op-Amp IC 741** — Module 6, 5L: pin diagram, inverting/non-inverting, adder, subtractor, differentiator, integrator, comparator",
          "**BJT** — Module 5, 4L: PNP/NPN working, CE/CB/CC gains, biasing, transistor as switch",
        ]},
        { title: "Key points", lines: [
          "Module 3 (3L) is theory only: energy bands, drift vs diffusion current.",
          "Not in this syllabus: Thevenin/Norton, logic gates, 3-phase, induction motor, MOSFET, filters — skip them in generic videos.",
          "Efficiency: formula and numerical only, no derivation.",
          "No single Hindi one-shot covers all 6 modules — watch selective chapters only, matched to the modules above.",
        ]},
        { title: "Traps", lines: [
          "Mesh analysis: independent sources only in this syllabus.",
          "Form factor = RMS ÷ average; peak factor = peak ÷ RMS. Do not swap.",
          "Zener breakdown is controlled/reversible; avalanche is the other mechanism.",
          "Inverting amplifier output is phase-reversed; non-inverting is not.",
        ]},
      ],
    },
    AM302: {
      label: SHARED_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Design techniques** — Module 2, 14L: fractional knapsack, job sequencing, graph coloring, Prim/Kruskal, 0/1 knapsack, matrix chain, TSP, N-Queens, Knight's Tour, Strassen",
          "**Complexity classes** — Module 5, 5L: P, NP, reducibility, NP-completeness, SAT (without proof), 3-SAT, vertex cover, independent set, maximum clique",
          "**Graph algorithms** — Module 4, 5L: Dijkstra, Floyd-Warshall, network flow (Ford-Fulkerson, push-relabel, cycle cancelling)",
          "**Approximation + randomized** — Module 6, 5L: set cover, vertex cover, k-center, hiring problem, global minimum",
          "**String matching** — Module 3, 3L: naive, finite automata, KMP with complexities",
        ]},
        { title: "Different from CSE DAA", lines: [
          "Recurrence / Master Theorem is not named in the AIML syllabus — do not revise CSE recurrence repeats for this paper.",
          "Extra here: graph coloring, Knight's Tour, network flow depth, randomized algorithms, set cover / k-center.",
          "Shared with CSE repeats: job sequencing, knapsack, matrix chain, clique/3-SAT, Dijkstra/Floyd, KMP, vertex-cover approximation.",
        ]},
      ],
      video: {
        title: "DAA one-shot — KnowledgeGATE (Hindi)",
        duration: "9h 23m",
        url: "https://www.youtube.com/watch?v=z6DY_YSdyww",
        watch: ["Greedy + DP chapters", "Graph algorithms", "String matching + NP chapters"],
        gap: "Practice from CSE past questions instead: matrix chain table, KMP prefix table, 3-SAT → clique proof.",
      },
    },
    "M(AM)301": {
      label: SHARED_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Set theory** — Module I, 11L: relations, equivalence relation, posets & lattices; inclusion-exclusion, pigeonhole; generating functions + recurrence",
          "**Algebraic structures** — Module IV, 8L: groups, subgroups, cyclic groups, cosets, Lagrange, normal subgroups, permutation groups, ring & field definitions",
          "**Graph theory** — Module V, 8L: walk/path/circuit, bipartite, complement, regular, complete graph, matrices, Dijkstra; trees, Kruskal, Prim",
          "**Propositional logic** — Module II, 5L: truth tables, tautology, contradiction, logical equivalence, DNF, CNF",
          "**Number theory** — Module III, 4L: divisibility, fundamental theorem of arithmetic, GCD + Euclidean algorithm, congruence",
        ]},
        { title: "Key points", lines: [
          "Same core as CSE Discrete — CSE repeats (recurrence, group proofs, relation check, logic/DNF, graph) are relevant revision.",
          "Graph theorems are statement only — revise statements, not full proofs.",
          "Ring/field: definitions only.",
        ]},
      ],
      video: {
        title: "Discrete Maths one-shot — KnowledgeGATE (Hindi)",
        duration: "6h 47m",
        url: "https://www.youtube.com/watch?v=3zOtLEeHygg",
        watch: ["Relations", "Logic", "Algebraic structures (Lagrange)", "Graphs"],
        gap: "Weak in the video: recurrence by generating function and number theory. Use the two short videos below for recurrence.",
        extra: [
          { label: "Recurrence supplement 1 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=vxExcsdey6w" },
          { label: "Recurrence supplement 2 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=JhvNvTzRAm0" },
        ],
      },
    },
    AM301: {
      label: SHARED_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Synchronization + deadlocks** — Module 3, 10L: critical section, semaphores, producer-consumer, readers-writer, dining philosophers; deadlock prevention/avoidance/detection/recovery",
          "**Processes, threads, CPU scheduling** — Module 2, 9L: PCB, process states, FCFS/SJF/SRTF/RR/priority/multilevel queue & feedback queue",
          "**Disk, file, I/O** — Module 5, 8L: disk scheduling, file allocation, free-space bit vector, polling/interrupts/DMA",
          "**Memory + virtual memory** — Module 4, 6L: paging, segmentation, TLB, demand paging, page replacement, thrashing, working set",
          "**OS types + protection** — Module 1, 3L: batch, multiprogrammed, time-sharing, real-time, distributed, parallel",
        ]},
        { title: "Key points", lines: [
          "Scheduling and page-replacement numericals first — CSE repeats and heavy lecture weight agree.",
          "First/best/worst fit is not named in the AIML syllabus — CSE-source extra only.",
        ]},
      ],
      video: {
        title: "OS one-shot — KnowledgeGATE (Hindi)",
        duration: "6h+",
        url: "https://www.youtube.com/watch?v=xw_OuOhjauw",
        watch: ["CPU scheduling", "Synchronization + semaphores", "Deadlock", "Virtual memory + page replacement"],
      },
    },
    AM303: {
      label: LECTURE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Exceptions, multithreading, applets** — Module 5, 11L: checked vs unchecked, try/catch, throw/throws/finally; thread life cycle + methods, synchronization; applet life cycle",
          "**Java basics** — Module 2, 10L: bytecode & JVM, data types, arrays, class/object, constructors, overloading, static, nested & inner classes",
          "**Inheritance + packages** — Module 4, 8L: super/final, overriding + dynamic dispatch, abstract class, interface, packages, access modifiers",
          "**String handling + I/O** — Module 3, 5L: String vs StringBuffer methods, command-line arguments, BufferedReader, Scanner",
          "**OOP concepts** — Module 1, 2L: generalization, specialization, aggregation, association, composition; Java vs C++",
        ]},
        { title: "Traps", lines: [
          "String is immutable; StringBuffer is mutable. Revise both method lists by name.",
          "Overloading = compile time. Overriding + dynamic dispatch = runtime.",
          "Checked exceptions must be handled/declared; unchecked need not.",
          "Applet vs application and applet parameter passing are named topics — do not skip them.",
        ]},
      ],
      video: {
        title: "OOP Using Java one-shot — Study With Harshit (Hindi)",
        url: "https://www.youtube.com/watch?v=I3gUiMc5VXE",
        watch: ["OOP + Java basics chapters", "Inheritance + interface", "Exceptions + multithreading", "Applets"],
        gap: "Revise from notes: OOA/OOD relationships, StringBuffer methods, BufferedReader, nested classes, dynamic dispatch, user-defined exceptions, thread methods, applet parameters.",
      },
    },
  },
  "cse-ds": {
    "M(DS)301": {
      label: LECTURE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Linear transformations** — Module 3, 12L: rank & nullity, row/column spaces, matrix of a transformation, change of bases, similarity",
          "**First-order ODE** — Module 5, 9L: exact ODE, integrating factors, linear ODE, Bernoulli, Clairaut's equation",
          "**Vector spaces** — Module 2, 8L: subspace, span, linear dependence/independence, basis, dimension",
          "**Second-order ODE** — Module 6, 8L: CF & PI with D-operator, variation of parameters, Cauchy-Euler, simultaneous equations",
          "**Inner product spaces** — Module 4, 6L: inner products, length & angle, Gram-Schmidt orthogonalization",
        ]},
        { title: "Key points", lines: [
          "Module 1 (5L): Gaussian elimination, Gauss-Jordan, elementary matrices, LU factorization — numerical practice.",
          "Rank + nullity = dimension of domain.",
          "Practise one numerical of each named ODE type: exact, integrating factor, Bernoulli, Clairaut, CF/PI, variation of parameters, Cauchy-Euler.",
        ]},
        { title: "Traps", lines: [
          "Bernoulli: reduce to linear form before the integrating factor.",
          "Cauchy-Euler: substitute x = e^t — do not apply the constant-coefficient method directly.",
          "Gram-Schmidt: subtract projections on already-orthogonalised vectors only, in order.",
        ]},
      ],
      video: {
        title: "Linear Algebra parts — GP Sir (Hindi)",
        url: "https://www.youtube.com/watch?v=LuNe4w-eys8",
        watch: ["Vector spaces + linear transformations", "LU factorization", "Variation of parameters", "Clairaut's equation"],
        gap: "No single Hindi one-shot for this subject. Revise from notes: elementary matrices, change of bases/similarity.",
        extra: [
          { label: "Linear algebra part 2 — GP Sir (Hindi) ↗", url: "https://www.youtube.com/watch?v=moZrTF-csBM" },
          { label: "Linear algebra part 3 — GP Sir (Hindi) ↗", url: "https://www.youtube.com/watch?v=ZzpDjru6NjI" },
          { label: "LU factorization — GP Sir (Hindi) ↗", url: "https://www.youtube.com/watch?v=-tMsUEl1YZw" },
          { label: "Variation of parameters — GP Sir (Hindi) ↗", url: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
          { label: "Clairaut's equation — GP Sir (Hindi) ↗", url: "https://www.youtube.com/watch?v=epLMUW3olaw" },
        ],
      },
    },
    DS302: {
      label: SHARED_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Divide & conquer + greedy** — Module 2, 9L: binary search, merge sort, quick sort, Strassen; activity selection, Huffman coding, fractional knapsack, Dijkstra",
          "**Introduction + analysis** — Module 1, 8L: asymptotic notations, recurrence by substitution, recursion tree, Master Theorem",
          "**Dynamic programming** — Module 3, 8L: optimal substructure, matrix chain, LCS, 0/1 knapsack, Floyd-Warshall, Bellman-Ford",
          "**Graph algorithms** — Module 4, 7L: BFS, DFS, Prim, Kruskal, Bellman-Ford, Dijkstra",
          "**Advanced topics** — Module 5, 4L: N-Queens, sum of subsets, TSP + assignment, P/NP classes + Cook's theorem (brief), approximation intro",
        ]},
        { title: "Different from CSE DAA", lines: [
          "Recurrence / Master Theorem is in the DS syllabus — CSE recurrence revision transfers fully.",
          "Not named in DS syllabus: job sequencing, KMP/string matching, clique NP-complete proof. NP here is brief only.",
          "Extra here: activity selection, Huffman coding, LCS, BFS/DFS, sum of subsets, assignment problem.",
        ]},
      ],
      video: {
        title: "DAA one-shot — KnowledgeGATE (Hindi)",
        duration: "9h 23m",
        url: "https://www.youtube.com/watch?v=z6DY_YSdyww",
        watch: ["Asymptotic notation + recurrence", "Greedy chapters", "DP chapters", "Graph algorithms"],
        gap: "Skip the string matching and NP-proof chapters — they are not DS syllabus depth.",
      },
    },
    DS303: {
      label: "Topics in syllabus module order. No past paper found for this branch yet.",
      sections: [
        { title: "Do first", lines: [
          "**Pandas basics + data loading/cleaning** — Module 2: DataFrame/Series, descriptive statistics, reading/writing, web scraping, APIs, missing data, string manipulation",
          "**Aggregation + time series** — Module 4: GroupBy, split-apply-combine, pivot tables; date/time, resampling, shifting, periods, moving windows",
          "**Wrangling + visualization** — Module 3: hierarchical indexing, merging, reshaping/pivoting; matplotlib, pandas & seaborn plotting",
          "**Introduction** — Module 1: data science process, EDA, Jupyter, NumPy, pandas, matplotlib, SciPy, scikit-learn",
          "**Advanced pandas** — Module 5: categorical data, advanced GroupBy, method chaining",
        ]},
        { title: "Key points", lines: [
          "Tools subject: revise function names — merge vs join vs concat; pivot vs pivot_table; resample vs rolling.",
          "GroupBy comes in Module 4 and again in Module 5 — highest weight inside the syllabus.",
          "Time series is half of Module 4: resampling, shifting, periods, moving windows, one small example each.",
        ]},
        { title: "Traps", lines: [
          "pivot_table aggregates duplicates; pivot does not.",
          "dropna removes missing data; fillna fills it — state which one the question asks.",
          "Categorical data is Module 5, not basics.",
        ]},
      ],
      video: {
        title: "Python + Pandas parts (Hindi)",
        url: "https://www.youtube.com/playlist?list=PLxvLUL96MOO4saKDW4nHTCe1cDbDMTR5X",
        watch: ["CampusX Python playlist, Sessions 13–27", "NumPy — CodeWithHarry (Hindi)", "Pandas — Amit Thinks (Hindi)"],
        gap: "No single Hindi one-shot for this subject. Revise from notes: binary formats, periods, advanced GroupBy/method chaining.",
        extra: [
          { label: "NumPy — CodeWithHarry (Hindi) ↗", url: "https://www.youtube.com/watch?v=Rbh1rieb3zc" },
          { label: "Pandas 6h — Amit Thinks (Hindi) ↗", url: "https://www.youtube.com/watch?v=57POFzZ7f60" },
        ],
      },
    },
    DS301: {
      label: SHARED_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Processes, threads, CPU scheduling** — Module 2, 11L: PCB, process states, message passing, thread models, FCFS/SJF/SRTF/RR/priority/multilevel queues",
          "**Synchronization + deadlocks** — Module 3, 11L: critical section, semaphores, monitors, producer-consumer, readers-writer, dining philosophers; deadlock handling",
          "**Memory + virtual memory** — Module 4, 6L: paging, segmentation, TLB, demand paging, page replacement, thrashing, working set",
          "**Disk, file, I/O** — Module 5, 5L: disk scheduling, file allocation, free-space bit vector, polling/interrupts/DMA",
          "**OS types + protection** — Module 1, 3L: batch, multiprogrammed, time-sharing, real-time, distributed, parallel",
        ]},
        { title: "Key points", lines: [
          "Scheduling + page-replacement numericals first — CSE repeats and lecture weight agree.",
          "First/best/worst fit is not named in the DS syllabus — CSE-source extra only.",
        ]},
      ],
      video: {
        title: "OS one-shot — KnowledgeGATE (Hindi)",
        duration: "6h+",
        url: "https://www.youtube.com/watch?v=xw_OuOhjauw",
        watch: ["CPU scheduling", "Synchronization + semaphores", "Deadlock", "Virtual memory + page replacement"],
      },
    },
  },
  it: {
    "EC(IT)301": {
      status: "syllabus",
      label: PROXY_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Analog** — 10L: diodes, transistors, feedback + op-amp, power amplifiers, oscillators, 555 timer, Schmitt trigger",
          "**Number systems + Boolean** — 10L: conversions, codes, complements, SOP/POS, K-map + Quine-McCluskey",
          "**Combinational** — 6L: adder/subtractor, encoder, decoder, comparator, MUX/DEMUX, parity",
          "**Sequential** — 6L: SR/JK/D/T + master-slave flip-flops, registers, ring/Johnson + Mod-N counters",
          "**ADC/DAC + logic families** — 2L + 2L: R-2R DAC, successive-approximation ADC, TTL/ECL/MOS/CMOS",
        ]},
        { title: "Traps", lines: [
          "K-map grouping must be a power of 2. Master-slave removes race-around.",
          "Mod-N counter needs ceil(log2 N) flip-flops.",
        ]},
      ],
      video: {
        title: "Digital Electronics one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 57m",
        url: "https://www.youtube.com/watch?v=pHNbm-4reIc",
        watch: ["Number systems + Boolean + K-map", "Combinational circuits", "Flip-flops + counters"],
        gap: "Digital part only. Analog module (op-amp, 555, oscillators, power amps) is not in this video — revise it from notes.",
      },
    },
    IT303: {
      status: "syllabus",
      label: PROXY_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Design** — 8L: cohesion/coupling, DFD, structure chart, UML diagrams, OO design",
          "**Project management** — 7L: COCOMO, Halstead, CPM/PERT/Gantt, risk, configuration management",
          "**Testing** — 7L: black box, white box + cyclomatic complexity, mutation, integration/system testing",
          "**SDLC models** — 4L: waterfall, V, prototyping, spiral, RAD, agile; verification vs validation",
          "**SRS + quality** — 3L + 2L: reliability, CASE/CMMI/ISO 9001, function points",
        ]},
        { title: "Traps", lines: [
          "High cohesion + low coupling is good. Cyclomatic complexity V(G) = E − N + 2.",
        ]},
      ],
      video: {
        title: "Software Engineering one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 57m",
        url: "https://www.youtube.com/watch?v=NlLM3sVF8wY",
        watch: ["SDLC models + SRS", "Design + UML", "Testing"],
        gap: "Practice from notes: CPM/PERT numericals, Halstead, DFD/UML depth, function points.",
      },
    },
    "M(IT)301": {
      status: "syllabus",
      label: `${PROXY_LABEL} Smaller paper (2 credits). Only group + graph parts of CSE Discrete match — no relations/logic/recurrence here.`,
      sections: [
        { title: "Do first", lines: [
          "**Algebraic structures** — 12L: group, subgroup, cyclic, cosets, Lagrange, normal subgroup, permutation group, ring, integral domain, field",
          "**Graph theory** — 12L: bipartite, complete/regular graph, Euler/Hamiltonian, matrices, tree, spanning tree, Dijkstra, Kruskal, Prim",
        ]},
        { title: "Traps", lines: [
          "Lagrange: subgroup order divides group order.",
          "Euler circuit needs all even degrees. Tree on n vertices has n−1 edges.",
        ]},
      ],
      video: {
        title: "Discrete Maths one-shot — KnowledgeGATE (Hindi)",
        duration: "6h 47m",
        url: "https://www.youtube.com/watch?v=3zOtLEeHygg",
        watch: ["Algebraic structures only", "Graph theory only"],
        gap: "Skip relations, logic and recurrence chapters — they are not in this syllabus.",
      },
    },
    IT302: {
      status: "syllabus",
      label: PROXY_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**FSM** — 10L: sequence detector, state equivalence, FSM minimisation, Moore vs Mealy",
          "**FA + regular languages** — 10L: DFA/NFA, NFA→DFA, DFA minimisation, Myhill-Nerode, regular expressions, pumping lemma",
          "**CFG + PDA** — 10L: derivations, ambiguity, CNF/GNF, CFL pumping lemma, PDA acceptance",
          "**Turing machines** — 6L: TM design, recursive vs recursively enumerable, decidability, halting problem",
        ]},
        { title: "Traps", lines: [
          "NFA and DFA have equal power. Pumping lemma proves non-regular, never proves regular.",
          "Halting problem is undecidable.",
        ]},
      ],
      video: {
        title: "TOC one-shot — KnowledgeGATE (Hindi)",
        duration: "8h 24m",
        url: "https://www.youtube.com/watch?v=9kuynHcM3UA",
        watch: ["DFA/NFA + regular languages", "CFG + PDA", "Turing machines"],
        gap: "Revise from notes: sequence detector, FSM minimisation, Myhill-Nerode, counter machine.",
      },
    },
    IT301: {
      status: "syllabus",
      label: `${PROXY_LABEL} Shared topics also came in CSE past papers — your branch paper may differ.`,
      sections: [
        { title: "Do first", lines: [
          "**Control + I/O + pipelining** — 8L: hardwired vs microprogrammed, RISC vs CISC, DMA/interrupt, hazards",
          "**Instruction + addressing** — 6L: fetch-decode-execute, instruction format, addressing modes",
          "**Arithmetic** — 6L: overflow, carry-lookahead adder, ALU, Booth, division, IEEE 754",
          "**Memory** — 6L: hierarchy, cache organisation, virtual memory, replacement policies",
          "**ILP + multiprocessor** — 5L + 5L: superscalar/VLIW/vector, Flynn taxonomy, interconnection networks",
        ]},
      ],
      video: {
        title: "COA one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 55m",
        url: "https://www.youtube.com/watch?v=DsK35f8wyUw",
        watch: ["Cache + memory hierarchy", "Pipeline + hazards", "IEEE 754", "Addressing modes"],
      },
    },
  },
  cst: {
    "EC(CT)301": {
      status: "syllabus",
      label: PROXY_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Sequential** — 12L: flip-flops, characteristic + excitation tables, counters, ring/Johnson, Mod-N, registers",
          "**Boolean + K-map** — 8L: codes, minterm/maxterm, prime implicants, SOP/POS, K-map minimisation",
          "**Combinational** — 8L: adder-subtractor, carry-lookahead, parity, encoder/decoder/MUX/DEMUX/comparator",
          "**ADC/DAC + logic families + PLD** — 8L: R-2R DAC, successive-approximation ADC, TTL/ECL/MOS/CMOS, PLA/PAL",
        ]},
        { title: "Traps", lines: [
          "Excitation table is not the characteristic table.",
          "PLA: both AND+OR programmable. PAL: only AND programmable.",
        ]},
      ],
      video: {
        title: "Digital Electronics one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 57m",
        url: "https://www.youtube.com/watch?v=pHNbm-4reIc",
        watch: ["Boolean + K-map", "Combinational circuits", "Flip-flops + counters"],
        gap: "Revise from notes: ADC/DAC, PLA/PAL, ECL.",
      },
    },
    CT302: {
      status: "syllabus",
      label: `${PROXY_LABEL} No KMP/string matching in this syllabus. Shared topics also came in CSE past papers — your branch paper may differ.`,
      sections: [
        { title: "Do first", lines: [
          "**Design techniques** — 15L: TSP, Strassen, fractional knapsack, job sequencing, graph colouring, MST, bin packing, 0/1 knapsack, matrix chain, N-Queens, Knight's Tour",
          "**Complexity classes** — 6L: P, NP, reducibility, NP-completeness, SAT, 3-SAT, vertex cover, independent set, clique",
          "**Approximation + randomized** — 6L: set cover/vertex cover, k-center, hiring problem",
          "**Graph algorithms** — 5L: Dijkstra, Floyd-Warshall, network flow",
          "**Complexity + recurrences** — 4L: asymptotic notation, substitution/tree/Master theorem",
        ]},
        { title: "Traps", lines: [
          "Fractional knapsack greedy works; 0/1 knapsack greedy does not.",
          "Dijkstra fails with a negative edge.",
        ]},
      ],
      video: {
        title: "DAA one-shot — KnowledgeGATE (Hindi)",
        duration: "9h 23m",
        url: "https://www.youtube.com/watch?v=z6DY_YSdyww",
        watch: ["Greedy + DP chapters", "Graph algorithms", "NP chapters"],
        gap: "Revise from notes: network flow, graph colouring, Knight's Tour, randomized algorithms.",
      },
    },
    "M(CT)301": {
      status: "syllabus",
      label: `${PROXY_LABEL} Shared topics also came in CSE past papers — your branch paper may differ.`,
      sections: [
        { title: "Do first", lines: [
          "**Set theory + counting + recurrence** — 8L: relations, equivalence, poset/lattice, inclusion-exclusion, pigeonhole, generating functions",
          "**Logic + proofs** — 8L: propositional/predicate logic, tautology, inference, proof methods",
          "**Algebraic structures** — 8L: groups, cyclic, cosets, normal, permutation, homomorphism, rings, fields, vector space",
          "**Graph theory** — 8L: Euler/Hamiltonian, matrices, shortest path, colouring, matching, trees, prefix codes",
          "**Number theory** — 4L: divisibility, GCD/Euclid, congruence, residue classes",
        ]},
        { title: "Traps", lines: [
          "Odd-degree vertices are always even in number.",
        ]},
      ],
      video: {
        title: "Discrete Maths one-shot — KnowledgeGATE (Hindi)",
        duration: "6h 47m",
        url: "https://www.youtube.com/watch?v=3zOtLEeHygg",
        watch: ["Relations", "Logic", "Algebraic structures", "Graphs"],
        gap: "Weak in the video: recurrence by generating function. Use the two short videos below.",
        extra: [
          { label: "Recurrence supplement 1 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=vxExcsdey6w" },
          { label: "Recurrence supplement 2 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=JhvNvTzRAm0" },
        ],
      },
    },
    CT301: {
      status: "syllabus",
      label: `${PROXY_LABEL} Shared topics also came in CSE past papers — your branch paper may differ. First/best/worst fit is not named here.`,
      sections: [
        { title: "Do first", lines: [
          "**Synchronisation + deadlock** — 11L: critical section, classical problems, semaphores, monitors; deadlock handling",
          "**Disk/file/I-O/security** — 8L: disk scheduling, allocation methods, DMA/polling/interrupts",
          "**Memory** — 6L: paging, segmentation, TLB, demand paging, page replacement, thrashing, working set",
          "**Process/thread/scheduling** — 5L: PCB, states, IPC, thread models, FCFS/SJF/SRTF/RR/priority/multilevel",
          "**Intro + system calls** — 4L + 2L: OS types, embedded/Linux basics",
        ]},
        { title: "Traps", lines: [
          "Belady's anomaly: FIFO only. Round Robin quantum too large = FCFS.",
        ]},
      ],
      video: {
        title: "OS one-shot — KnowledgeGATE (Hindi)",
        duration: "6h+",
        url: "https://www.youtube.com/watch?v=xw_OuOhjauw",
        watch: ["CPU scheduling", "Synchronization + semaphores", "Deadlock", "Page replacement"],
      },
    },
  },
  csbs: {
    CB304: {
      label: CSBS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Pipelining + hazards + ILP** — 10L: superscalar, VLIW",
          "**Instruction format + addressing** — 6L: fetch-decode-execute",
          "**Arithmetic** — 6L: Booth, restoring/non-restoring division, IEEE 754",
          "**Cache + memory** — 6L: hierarchy, virtual memory, replacement",
          "**Control + I/O** — 6L: hardwired vs microprogrammed, RISC vs CISC, DMA/interrupt",
        ]},
        { title: "Key points", lines: [
          "Address = tag + index + offset. IEEE 754: hidden 1 + bias 127.",
          "Relative addressing uses PC after fetch. Control hazard = branch.",
          "CPI/MIPS/Amdahl/Flynn are not named in the CSBS syllabus — CSE-source extra only.",
        ]},
      ],
      video: {
        title: "COA one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 55m",
        url: "https://www.youtube.com/watch?v=DsK35f8wyUw",
        watch: ["Addressing modes", "Booth + IEEE 754", "Cache", "Pipelining"],
      },
    },
    BS301: {
      label: CSBS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Consumer behaviour + STP** — 6L: segmentation, targeting, positioning",
          "**Pricing + distribution** — 5L: channels and conflicts",
          "**Promotion mix** — 5L: high-tech and green marketing",
          "**Product** — 4L: levels, life cycle, new product",
          "**Core concepts** — 4L: marketing vs selling, marketing myopia",
        ]},
        { title: "Key points", lines: [
          "4Ps: product, price, place, promotion. PLC: introduction, growth, maturity, decline.",
          "Selling starts from the product; marketing starts from customer need.",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
      ],
    },
    "M(CB)301": {
      label: CSBS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Probability distributions** — 12L: binomial, Poisson, exponential, normal, chi-square, t, F + expectation",
          "**Descriptive measures + sampling** — 10L: standard error, stratified sampling",
          "**Regression + correlation** — 7L: least squares, rank correlation, ANOVA",
          "**Estimation + testing** — 7L: MLE, hypothesis testing, Type I/II errors, Neyman-Pearson",
        ]},
        { title: "Formulas", lines: [
          "**Binomial:** mean np, variance np(1−p). **Poisson:** mean = variance = m.",
          "**Normal:** z = (x − μ) ÷ σ. **Standard error:** σ ÷ √n.",
          "**Regression slope:** b = r · σy ÷ σx.",
        ]},
        { title: "Traps", lines: [
          "Type I error = rejecting a true H0. Correlation is not causation.",
          "t-test for small sample/unknown σ; z-test for large sample/known σ.",
          "Hindi one-shot link not verified yet — revise from notes.",
        ]},
      ],
    },
    CB303: {
      label: CSBS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**ER + relational model** — 9L: relational algebra and calculus",
          "**Normalization** — 8L: functional dependency, BCNF, 3NF, 4NF, 5NF",
          "**Transactions** — 7L: serializability, 2PL, deadlock, query optimization",
          "**SQL** — 6L: DDL/DML, aggregate, nested queries, triggers",
          "**Indexing** — 6L: primary, secondary, clustering, multi-level",
        ]},
        { title: "Key points", lines: [
          "Candidate key = minimal superkey. BCNF: every determinant is a candidate key.",
          "2PL: growing phase, then shrinking phase. ACID properties.",
        ]},
      ],
      video: {
        title: "DBMS one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 33m",
        url: "https://www.youtube.com/watch?v=YRnjGeQbsHQ",
        watch: ["ER model", "Normalization", "Indexing", "SQL", "Transactions"],
      },
    },
    CB302: {
      label: CSBS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Classes + objects** — 8L: constructors, destructors, static, friend",
          "**Inheritance** — 8L: types, virtual base, virtual functions, overloading",
          "**File handling** — 7L: text/binary files + mini-project",
          "**OOP concepts** — 6L: OOP vs procedural, tokens, operators",
          "**Templates + STL** — templates, exceptions, vector/list/stack/queue",
        ]},
        { title: "Traps", lines: [
          "Overloading = compile time. Virtual overriding = runtime.",
          "Multiple inheritance ambiguity → virtual base class.",
        ]},
      ],
      video: {
        title: "OOP one-shot — 5 Minutes Engineering (Hindi)",
        duration: "5h",
        url: "https://www.youtube.com/watch?v=eWHzz-WHQh4",
        watch: ["C++ basics", "Class + objects", "Inheritance", "Polymorphism", "Exception + templates"],
        gap: "Revise from notes: file handling and STL.",
      },
    },
    CB301: {
      label: `${CSBS_LABEL} No KMP/string matching in the CSBS syllabus.`,
      sections: [
        { title: "Do first", lines: [
          "**NP-completeness + approximation** — 7L: SAT, 3-SAT, clique, vertex cover, metric TSP, set cover",
          "**Greedy** — 6L: Huffman, fractional knapsack, job sequencing, DSU, Prim/Kruskal",
          "**Dynamic programming** — 6L: 0/1 knapsack, LCS, matrix chain, Floyd, Bellman-Ford",
          "**Divide & conquer** — 5L: recurrence, Master theorem, merge/quick sort, Strassen",
          "**Graph + backtracking** — 4L + 3L: DFS/BFS, topological sort, Dijkstra; N-Queens, graph coloring, Hamiltonian",
        ]},
      ],
      video: {
        title: "DAA one-shot — KnowledgeGATE (Hindi)",
        duration: "9h 23m",
        url: "https://www.youtube.com/watch?v=z6DY_YSdyww",
        watch: ["Greedy chapters", "MST + shortest paths", "DP chapters", "NP chapters"],
        gap: "Skip string matching chapters — not in the CSBS syllabus.",
      },
    },
  },
  ee: {
    EE302: {
      status: "syllabus",
      label: EE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Analog basics** — 8L: PN/Zener diode, BJT biasing, CE/CS amplifiers, FET, feedback, oscillator",
          "**Digital basics** — 8L: logic gates, Boolean/K-map, adder/subtractor, MUX/DEMUX, encoder/decoder",
          "**Sequential + memory** — 8L: flip-flops, counters, shift registers, RAM/ROM, ADC/DAC intro",
          "**Op-amp** — 7L: inverting/non-inverting, follower, summing, integrator, differentiator, comparator, active filters",
          "**Number systems** — 5L: BCD, Gray, ASCII codes",
        ]},
        { title: "Formulas", lines: [
          "**Inverting gain** = −Rf ÷ Rin. **Non-inverting gain** = 1 + Rf ÷ Rin.",
        ]},
      ],
      video: {
        title: "Digital Electronics one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 57m",
        url: "https://www.youtube.com/watch?v=pHNbm-4reIc",
        watch: ["Boolean + K-map", "Combinational circuits", "Flip-flops + counters"],
        gap: "Digital half only. Analog half: revise diode/BJT/op-amp from notes or selective playlist lessons.",
        extra: [
          { label: "Analog playlist — R K Classes (Hindi) ↗", url: "https://www.youtube.com/playlist?list=PLc3zKsWdO93dC2HP7JrSran5e2Hczn-MZ" },
        ],
      },
    },
    "CS(EE)302": {
      status: "syllabus",
      label: `${EE_LABEL} This is Data Structures, not CSE DAA — no Master theorem, job sequencing or NP topics here.`,
      sections: [
        { title: "Do first", lines: [
          "**Trees + graphs** — 5L: BST, AVL, B-tree, traversals, DFS/BFS, shortest path intro",
          "**Searching + sorting** — 5L: bubble, selection, insertion, merge, quick, heap + stability",
          "**Hashing + heaps** — 5L: priority queue, tries",
          "**Complexity** — 5L: Big-O, Omega, Theta, recursion",
          "**Arrays + lists** — 4L: linked lists, stack, queue",
        ]},
      ],
      video: {
        title: "Data Structures one-shot — KnowledgeGATE (Hindi)",
        duration: "7h 09m",
        url: "https://www.youtube.com/watch?v=MdG0Vw9f1A4",
        watch: ["Array + linked list", "Stack + queue", "Tree + graph", "Hashing"],
        gap: "Sorting chapter is not named in the video — revise sorting from notes.",
      },
    },
    "CS(EE)301": {
      status: "syllabus",
      label: EE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**OOP + libraries** — 8L: classes, inheritance, encapsulation, polymorphism; NumPy/Pandas/Matplotlib intro",
          "**Syntax** — 7L: types, operators, PEP8",
          "**Control + functions** — 7L: loops, lambda, recursion, scope, debugging",
          "**Data structures** — 7L: lists, tuples, sets, dicts, searching, sorting",
          "**Files + exceptions** — 7L: CSV/JSON/XML, pickle, serialization",
        ]},
        { title: "Traps", lines: [
          "List is mutable; tuple is immutable. Dict keys are unique. Indentation is syntax.",
        ]},
      ],
      video: {
        title: "Python complete — CodeWithHarry (Hindi)",
        duration: "10h 50m",
        url: "https://www.youtube.com/watch?v=UrsmFxEIp5k",
        watch: ["Lists/tuples, dict/sets", "Loops + functions", "File I/O", "OOP + exception/lambda"],
        gap: "Revise from notes: NumPy/Pandas/Matplotlib and CSV/JSON/XML depth.",
      },
    },
    EE303: {
      status: "syllabus",
      label: EE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Maxwell equations** — 8L: integral/differential forms, displacement current, continuity, Faraday",
          "**Electrostatics** — 7L: vector/coordinate systems, Gauss law, capacitance, dielectrics",
          "**Magnetostatics** — 7L: Biot-Savart, Ampere law, boundary conditions, force/torque",
          "**EM waves** — 7L: free space/conductor/dielectric, attenuation, reflection, skin depth, Poynting vector",
          "**Transmission lines + waveguides** — 7L: lossless/lossy lines, impedance matching, modes",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
      ],
    },
    "HU(EE)301": {
      status: "syllabus",
      label: EE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Demand, supply, cost** — 5L: cost types, estimation, allocation",
          "**Time value of money** — 5L: cash-flow diagram, present/future/annual worth, rate of return",
          "**Cost-benefit** — 5L: break-even chart, sensitivity",
          "**Depreciation + taxation** — 5L: straight-line, declining, sum-of-years, inflation",
          "**Budgets + capital budgeting** — 4L: financial statements, risk",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
        { title: "Formulas", lines: [
          "**Break-even units** = fixed cost ÷ (price − variable cost per unit).",
          "Accept a project if present worth > 0, IRR > MARR, or benefit-cost ratio > 1.",
        ]},
      ],
    },
    EE301: {
      status: "syllabus",
      label: EE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Electrical measurement** — 8L: V/I/R/power, moving coil/iron, dynamometer, energy meter, CT/PT",
          "**IoT** — 8L: architecture, MQTT/CoAP/HTTP, sensors + microcontroller + cloud, smart metering, security",
          "**Measurement basics** — 7L: accuracy, precision, sensitivity, resolution, error, calibration",
          "**Instruments** — 7L: electronic voltmeter, DMM, oscilloscope, signal conditioning, DAQ",
          "**Transducers** — 6L: resistive, capacitive, inductive, piezoelectric, temperature sensors",
        ]},
        { title: "Traps", lines: [
          "CT secondary: never open-circuit. PT secondary: never short-circuit.",
          "Accuracy is not precision.",
        ]},
      ],
      video: {
        title: "Measurement & Instrumentation one-shot (Hindi)",
        url: "https://www.youtube.com/watch?v=-FliGticTBU",
        watch: ["PMMC + instruments", "CT/PT", "Errors", "Transducers + energy meter"],
        gap: "Exam-competition video, not a Narula semester one-shot. IoT module is not covered — revise it from notes.",
      },
    },
  },
  ece: {
    "M(EC)301": {
      status: "syllabus",
      label: ECE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Root finding** — 8L: Newton-Raphson, bisection, regula-falsi, secant, fixed point — one numerical each",
          "**Matrix + linear equations** — 8L: Gauss elimination, LU factorization, Gauss-Seidel, tridiagonal, power method",
          "**ODE + PDE** — 8L: Taylor series, Adams-Bashforth-Moulton, Milne predictor-corrector, finite difference, Crank-Nicolson",
          "Not in syllabus: interpolation, Simpson/trapezoidal integration — skip those video chapters.",
        ]},
        { title: "Traps", lines: [
          "Newton-Raphson fails when f'(x) = 0. Gauss-Seidel needs diagonal dominance.",
        ]},
      ],
      video: {
        title: "Numerical Methods complete — Dream Maths (Hindi)",
        url: "https://www.youtube.com/watch?v=LQOWZqNCKJo",
        watch: ["Bisection to Gauss-Seidel parts", "Taylor series part"],
        gap: "Skip interpolation/integration chapters. Revise from notes: Adams/Milne, Crank-Nicolson, power method.",
      },
    },
    "CS(EC)301": {
      status: "syllabus",
      label: ECE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Array + linked list** — 9L: linked list types, polynomial, sparse matrix",
          "**Stack + queue** — 6L: infix→postfix, evaluation, recursion, circular queue, deque",
          "**Trees + heap** — 7L: BST insert/delete/search, traversals, AVL/B/B+, heap, priority queue",
          "**Sorting + searching + hashing** — 8L: bubble/insertion/selection/quick/merge/radix, binary/interpolation search, collision resolution",
          "**Intro** — 4L: asymptotic notations",
        ]},
        { title: "Traps", lines: [
          "Quicksort worst case. Circular queue full condition.",
        ]},
      ],
      video: {
        title: "Data Structures one-shot — KnowledgeGATE (Hindi)",
        duration: "7h 09m",
        url: "https://www.youtube.com/watch?v=MdG0Vw9f1A4",
        watch: ["Array + linked list", "Stack + queue", "Tree + heap", "Sorting + hashing"],
        gap: "Skip the graph chapter — not in the ECE syllabus.",
      },
    },
    EC303: {
      status: "syllabus",
      label: ECE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Convolution + LTI** — 7L: convolution integral/sum, LTI properties from impulse response",
          "**Fourier series** — 6L: CTFS/DTFS coefficients, Parseval, Dirichlet, Gibbs",
          "**Fourier transform** — 6L: CTFT/DTFT properties, ESD/PSD, filters, bandwidth",
          "**Laplace + sampling + Z** — 6L: Z-transform ROC, inverse Z, sampling theorem, aliasing",
          "**Signals** — 8L: classification, shifting/scaling/reversal, energy/power, correlation",
        ]},
        { title: "Traps", lines: [
          "ROC decides causality and stability. Aliasing when fs < 2fm.",
        ]},
      ],
      video: {
        title: "Circuits & Systems one-shot (Hindi/Hinglish)",
        url: "https://www.youtube.com/watch?v=YS4-1OgEyeQ",
        watch: ["Signals + systems", "Laplace transform", "Z-transform"],
        gap: "Partial video. Revise from notes: Fourier series/transform, sampling, random variables. Skip state-space — not in syllabus.",
      },
    },
    EC302: {
      status: "syllabus",
      label: ECE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Op-amp + filters** — 10L: applications, active LPF/HPF/BPF, Schmitt, comparator",
          "**BJT biasing + small signal** — 9L: stability factor, load line/Q-point, hybrid-pi CE gain/impedance",
          "**Feedback + oscillators** — 6L: topologies, Barkhausen, RC/LC/crystal oscillator frequency",
          "**555 timer** — 5L: astable duty cycle, monostable pulse width",
          "**Power/tuned/JFET/MOSFET** — 6L: class A/B/AB efficiency, tuned amp Q, configurations",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
        { title: "Traps", lines: [
          "Emitter follower gain is about 1. Standard 555 astable duty cycle is above 50%.",
        ]},
      ],
    },
    EC301: {
      status: "syllabus",
      label: ECE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Transmission line** — 12L: equations, Z0, VSWR, Smith chart, quarter-wave/L-network matching, lattice diagram",
          "**Antenna** — 12L: gain, directivity, efficiency, effective area, Friis equation, Hertzian dipole; dipole/monopole/loop/parabolic/Yagi-Uda antennas",
          "**Electrodynamics + plane wave** — 10L: lossy/lossless/good conductor, skin depth, Poynting, reflection, Maxwell equations, boundary conditions",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
        { title: "Traps", lines: [
          "Gain is not directivity — efficiency sits between them. VSWR is always 1 or more. Half-wave dipole: 73 ohm.",
        ]},
      ],
    },
  },
  ecs: {
    "EC(ECS)301": {
      label: ECS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Time-varying fields + Maxwell** — 11L: Maxwell equations, displacement current, Poynting vector/theorem, plane wave, skin depth",
          "**Transmission lines** — 9L: Z0, propagation constant, VSWR, reflection coefficient, Smith chart, matching",
          "**Electro + magnetostatics** — 10L: Gauss law, Ampere law, boundary conditions",
          "**Vector calculus** — 6L: gradient, divergence, curl, divergence/Stokes theorem",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
        { title: "Traps", lines: [
          "Skin depth formula is for good conductors. Normalize by Z0 before using the Smith chart.",
        ]},
      ],
    },
    ECS303: {
      label: ECS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Boolean + number systems** — 11L: K-map + Quine-McCluskey, SOP/POS, complements, BCD/Gray/Excess-3, error codes",
          "**Sequential** — 10L: flip-flops, excitation table, conversion, sync/async counters",
          "**Combinational** — 7L: MUX/DEMUX, encoder/decoder, comparator, adder/subtractor, BCD",
          "**Memory + logic families + ADC/DAC** — 8L: successive approx/dual slope/flash ADC, weighted R/R-2R DAC, PLA/PAL/PROM, TTL/ECL/CMOS",
        ]},
        { title: "Traps", lines: [
          "Master-slave JK removes race-around. Use don't-cares in K-map grouping.",
        ]},
      ],
      video: {
        title: "Digital Electronics one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 57m",
        url: "https://www.youtube.com/watch?v=pHNbm-4reIc",
        watch: ["Boolean + K-map", "Combinational circuits", "Flip-flops + counters"],
        gap: "Memory/logic families/ADC-DAC module is weak in the video — use the revision video below too.",
        extra: [
          { label: "K-map/counter/DAC-ADC revision (Hindi) ↗", url: "https://www.youtube.com/watch?v=P_9aOgjIPUc" },
        ],
      },
    },
    "M(ECS)301": {
      label: `${ECS_LABEL} Syllabus nearly matches CSE Discrete; CSE repeat counts are CSE-paper counts, not ECS.`,
      sections: [
        { title: "Do first", lines: [
          "**Set/relation/lattice/recurrence** — 11L: relations, equivalence, posets, combinatorics, recurrence by generating functions",
          "**Algebraic structures** — 8L: groups, subgroups, cyclic, cosets, Lagrange",
          "**Graph theory** — 8L: trees, spanning tree, Kruskal, Prim, Dijkstra, matrices",
          "**Logic** — 5L: truth tables, tautology, DNF/CNF",
          "**Number theory** — 4L: divisibility, GCD, congruence",
        ]},
      ],
      video: {
        title: "Discrete Maths one-shot — KnowledgeGATE (Hindi)",
        duration: "6h 47m",
        url: "https://www.youtube.com/watch?v=3zOtLEeHygg",
        watch: ["Relations", "Logic", "Algebraic structures", "Graphs"],
        gap: "Weak in the video: recurrence by generating function. Use the two short videos below.",
        extra: [
          { label: "Recurrence supplement 1 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=vxExcsdey6w" },
          { label: "Recurrence supplement 2 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=JhvNvTzRAm0" },
        ],
      },
    },
    ECS302: {
      label: ECS_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Op-amp + applications + 555** — 12L: adder/subtractor/integrator/differentiator/comparator/Schmitt, CMRR, instrumentation amp; 555 monostable/astable",
          "**Small-signal BJT/FET amps** — 8L: re/hybrid model, RC-coupled amp gain/impedance/bandwidth",
          "**Feedback + oscillators** — 8L: topologies, Barkhausen, Colpitts/Hartley/phase-shift/Wien/crystal",
          "**Power amp + filter + regulator** — 8L: class A/B/AB, rectifier filters, series/shunt regulator",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
        { title: "Traps", lines: [
          "Virtual ground only in negative feedback, linear region.",
        ]},
      ],
    },
    ECS301: {
      label: `${ECS_LABEL} No Booth/IEEE 754/instruction-format module in the ECS syllabus — skip those CSE topics.`,
      sections: [
        { title: "Do first", lines: [
          "**Memory** — 11L: cache mapping direct/associative/set-associative, performance, coherence; virtual memory, page replacement",
          "**Multiprocessor** — 8L: PRAM EREW/CREW/CRCW, Omega/Butterfly/Crossbar networks",
          "**Pipelining** — 7L: hazards and handling",
          "**Intro** — 5L: RISC vs CISC, Amdahl, MIPS, Von Neumann vs Harvard",
          "**ILP** — 5L: superscalar, VLIW, vector",
        ]},
      ],
      video: {
        title: "COA one-shot — KnowledgeGATE (Hindi)",
        duration: "5h 55m",
        url: "https://www.youtube.com/watch?v=DsK35f8wyUw",
        watch: ["Cache + memory hierarchy", "Pipelining + hazards"],
        gap: "Skip Booth and IEEE 754 chapters — not in the ECS syllabus.",
      },
    },
  },
  ce: {
    "CS(CE)301": {
      label: CE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Programming foundations** — 9h: algorithm, flowchart/pseudocode, compiler vs interpreter, debugging",
          "**Arrays, pointers, strings** — 5h: dynamic memory malloc/calloc/realloc/free, dangling pointer, memory leak",
          "**Advanced C** — 5h: data types, operators, type casting, scanf/printf",
          "**Branching + loops** — 5h: if/switch, while/for/do-while, break/continue/goto",
          "**Structures + data structures** — 5h: unions, enums, stack/queue/linked list basics; functions/recursion (4h), file handling (3h)",
        ]},
        { title: "Traps", lines: [
          "calloc zeroes memory; malloc does not. Switch fall-through without break.",
        ]},
      ],
      video: {
        title: "C Programming one-shot — ShivamLogicLab360 (Hindi)",
        url: "https://www.youtube.com/watch?v=zw48VZdyu0I",
        watch: ["Operators to recursion", "Structures"],
        gap: "Revise from notes: file handling and data structures.",
      },
    },
    CE305: {
      label: CE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Fibres + matrices** — Module 1, 10h: glass, carbon, ceramic, aramid fibres; polymer, metal, ceramic matrices",
          "**Lamina** — Module 1: generalised Hooke's law, orthotropic stiffness, rule of mixtures, transformation matrix",
          "**Laminates** — Module 2, 10h: symmetric, angle-ply, cross-ply; failure criteria max stress/strain, Tsai-Hill",
          "**Laminated plate analysis** — Module 3, 8h: equilibrium, bending, buckling, free vibration",
          "**Fabrication** — Module 4, 8h: bag/compression moulding, pultrusion, filament winding, applications",
          "Hindi one-shot not verified yet — revise from class notes/textbook.",
        ]},
        { title: "Formulas", lines: [
          "**Along fibres:** E1 = Ef·Vf + Em·Vm. **Across fibres:** 1/E2 = Vf/Ef + Vm/Em.",
        ]},
        { title: "Traps", lines: [
          "Lamina = one layer; laminate = stack of layers. Tsai-Hill is for composites, von Mises for isotropic.",
        ]},
      ],
    },
    CE304: {
      label: CE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Fluid statics** — Module II, 9L: force on submerged surfaces, centre of pressure, floating-body stability",
          "**Kinematics + dynamics** — Module II: continuity, stream function, Euler, Navier-Stokes, Bernoulli + applications",
          "**Viscous/turbulent flow** — Module III, 5L: pipe flow, parallel plates, Reynolds experiment",
          "**Flow through pipes** — Module IV, 4L: Darcy-Weisbach, Moody chart, minor losses, HGL/TEL",
          "**Boundary layer, orifices, drag/lift, dimensional analysis, compressible flow** — 3–4L each",
        ]},
        { title: "Formulas", lines: [
          "**Bernoulli:** p/ρg + v²/2g + z = constant. **Continuity:** A1V1 = A2V2. **Reynolds:** Re = ρVD/μ.",
        ]},
        { title: "Traps", lines: [
          "Bernoulli only along a streamline, steady and incompressible. Centre of pressure is below the centroid.",
        ]},
      ],
      video: {
        title: "Fluid Mechanics one-shot — Satish Science Academy (Hinglish)",
        url: "https://www.youtube.com/watch?v=gAO8PEepxeM",
        watch: ["Fluid statics", "Kinematics + dynamics", "Pipe flow"],
        gap: "Revise from notes: boundary layer, dimensional analysis, compressible flow.",
        extra: [
          { label: "Fluid Mechanics GATE one-shot — PhysicsWallah ↗", url: "https://www.youtube.com/watch?v=Dp5xB_PeZUQ" },
        ],
      },
    },
    CE303: {
      label: CE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Thin shells** — Module 4, 11L: hoop + meridional stress, volume change",
          "**Torsion + columns** — Module 4: solid/hollow shafts, helical springs; Euler buckling, end conditions, secant formula",
          "**Trusses** — Module 3, 10L: method of joints and sections; principal stress + Mohr's circle",
          "**Beams** — Module 2, 9L: bending/shear stress, deflection by integration",
          "**Stress-strain + SFD/BMD** — Module 1, 6L",
        ]},
        { title: "Formulas", lines: [
          "**Bending:** σ = My/I. **Torsion:** T/J = τ/r. **Euler:** Pcr = π²EI/Le². **Hoop stress:** pd/2t.",
        ]},
        { title: "Traps", lines: [
          "Effective length Le depends on end conditions. Mohr's circle radius = max shear stress.",
        ]},
      ],
      video: {
        title: "Strength of Materials course — IES Master (Hindi)",
        url: "https://www.youtube.com/watch?v=TczoM58Cqak",
        watch: ["Only the syllabus topics above, topic-wise"],
        gap: "Topic-wise course, not a one-shot. Confirm trusses/shells/columns coverage in the playlist.",
      },
    },
    CE302: {
      label: CE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Bricks, aggregates, lime, cement, concrete** — Module 1: W/C ratio, workability, grades, tests",
          "**Mortars + timber** — Module 2: seasoning, defects, preservation, plywood/boards; paints, gypsum, plaster of Paris",
          "**Foundations + masonry** — Module 3: shallow vs deep, spread/pile/well; English vs Flemish bond",
          "**Stairs, flooring, roofs** — Module 4: dog-legged stair design, plastering/pointing, trusses",
          "Hindi one-shot not verified yet — revise from notes.",
        ]},
        { title: "Traps", lines: [
          "W/C ratio up = workability up, strength down. Seasoning is not preservation.",
        ]},
      ],
    },
    CE301: {
      label: CE_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Chain + compass surveying** — Module 2, 9L: offsets, obstacles, area, bearings, local attraction, traverse adjustment, EDM",
          "**Levelling + contouring** — Module 4, 9L: dumpy level, differential/profile/fly levelling, curvature-refraction, contour interval",
          "**Theodolite + tacheometry** — Module 5, 9L: horizontal/vertical angles, traverse coordinates, stadia",
          "**Plane table, curves, Total Station** — 3L each: three-point problem, Rankine method",
        ]},
        { title: "Formulas", lines: [
          "Fore bearing − back bearing = 180° when there is no local attraction.",
          "Curvature correction = 0.0785 d² (d in km). Combined correction = 0.0673 d².",
        ]},
      ],
      video: {
        title: "Levelling one-shot — Hemant Mandal Civil (Hindi)",
        url: "https://www.youtube.com/watch?v=nlGMyIgG9iI",
        watch: ["Levelling with numericals"],
        gap: "Partial video — levelling only. Revise the rest from notes.",
        extra: [
          { label: "Advance Surveying Unit-2 — Raceva Academy ↗", url: "https://www.youtube.com/watch?v=HE3MpsiMAIE" },
        ],
      },
    },
  },
  me: {
    "CS(ME)301": {
      status: "syllabus",
      label: ME_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Computer fundamentals + number systems** — 9h: complements",
          "**Arrays, pointers, strings** — 7h: dynamic memory",
          "**C basics** — 5h: operators, printf/scanf; branching/loops — 5h",
          "**Functions + recursion** — 4h: storage classes",
          "**Structures, unions, enums** — 3h; file handling — 3h",
        ]},
        { title: "Traps", lines: [
          "Pointer arithmetic scales by data type size.",
        ]},
      ],
      video: {
        title: "C Programming one-shot — ShivamLogicLab360 (Hindi)",
        url: "https://www.youtube.com/watch?v=zw48VZdyu0I",
        watch: ["Operators to recursion", "Structures"],
        gap: "Revise from notes: number systems and file handling.",
      },
    },
    ME304: {
      status: "syllabus",
      label: ME_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Casting** — 10h: sand mould, gating, patterns/cores, centrifugal/investment/die casting, defects",
          "**Forming** — 10h: forging, rolling, wire drawing, extrusion, sheet forming",
          "**Joining** — 10h: gas/arc welding, GTAW/GMAW/SAW/FSW, resistance welding, defects, NDT",
          "**Press-tool works** — 3h; powder metallurgy — 3h",
        ]},
        { title: "Traps", lines: [
          "Riser feeds shrinkage; it is not a gate. GTAW = TIG, GMAW = MIG.",
        ]},
      ],
      video: {
        title: "Manufacturing Process one-shot — 15FORTEEN",
        url: "https://www.youtube.com/watch?v=1DPft06IFFE",
        watch: ["Casting", "Welding", "Forming", "Powder metallurgy"],
        gap: "Made for another syllabus (IPU) — match chapters to the topics above. Revise press-tool from notes.",
      },
    },
    "M(ME)301": {
      status: "dates",
      label: "Topics are being verified — no topic list is published until the Narula syllabus or class notes confirm it.",
      sections: [
        { title: "Do first", lines: [
          "Revise only topics confirmed in your class notes for now.",
        ]},
      ],
    },
    ME303: {
      status: "syllabus",
      label: ME_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Beams** — 8h: SFD/BMD, bending/shear stress",
          "**Deformation + principal stress** — 6h: elastic constants, Mohr's circle",
          "**Moment of inertia + deflection** — 6h: Maxwell reciprocal theorem",
          "**Torsion** — 6h: shafts, helical springs",
          "**Pressure vessels** — 6h: thick/thin cylinders, spherical shells; failure theories — 4h: Tresca, von Mises, Mohr-Coulomb",
        ]},
        { title: "Formulas", lines: [
          "**Bending:** σ = My/I. **Torsion:** T/J = τ/r. **Hoop stress (thin):** pd/2t.",
        ]},
      ],
      video: {
        title: "Strength of Materials course — IES Master (Hindi)",
        url: "https://www.youtube.com/watch?v=TczoM58Cqak",
        watch: ["Only the syllabus topics above, topic-wise"],
        gap: "Topic-wise course, not a one-shot. Confirm failure theories/pressure vessels coverage in the playlist.",
      },
    },
    ME302: {
      status: "syllabus",
      label: ME_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Mechanical properties** — 7h: hardness tests Brinell/Rockwell/Vickers",
          "**Heat treatment** — 7h: annealing/normalising/tempering, TTT/CCT, austempering/martempering, case hardening",
          "**Crystal structure + defects** — 6h: dislocations, slip",
          "**Phase diagrams** — 6h: Fe-Fe3C, cast iron/steel microstructure",
          "**Alloys + advanced materials** — 5h + 5h: alloy steels, copper/aluminium/nickel/titanium; ceramics, composites, smart/nano/biomaterials",
        ]},
        { title: "Key points", lines: [
          "Eutectoid: 0.8% C at 727°C (pearlite). Eutectic: 4.3% C at 1147°C.",
          "Annealing = furnace cool (softest); normalising = air cool.",
        ]},
      ],
      video: {
        title: "TTT & CCT diagrams complete guide (Hinglish)",
        url: "https://www.youtube.com/watch?v=5TyhpOdHPmI",
        watch: ["Heat-treatment module only"],
        gap: "Partial video — heat treatment only. Revise the rest from notes.",
      },
    },
    ME301: {
      status: "syllabus",
      label: ME_LABEL,
      sections: [
        { title: "Do first", lines: [
          "**Entropy + exergy** — 8h: availability, isentropic efficiency",
          "**Pure substances + gases** — 7h: steam tables, Mollier chart, ideal/real gases",
          "**First law, flow processes** — 5h: steady-flow devices, throttling",
          "**Fundamentals + laws** — 4h + 4h: system/control volume, zeroth/first law, internal energy, enthalpy",
          "**Second law + cycles** — 4h + 4h: Kelvin-Planck/Clausius, Carnot; Rankine, Brayton, vapour compression",
        ]},
        { title: "Formulas", lines: [
          "**Carnot efficiency** = 1 − T2/T1, temperatures in kelvin only.",
          "Throttling is isenthalpic, not isentropic.",
        ]},
      ],
      video: {
        title: "Engineering Thermodynamics Unit-2 — Bhati Sir Ki Pathshala",
        url: "https://www.youtube.com/watch?v=bpRbs27IWuM",
        watch: ["Second law + entropy part only"],
        gap: "Partial video. Revise steam tables and cycles from notes.",
      },
    },
  },
};

// Verified R23 past papers (31 Dec 2026,
// ~/workspace/proactivity/branch-sem3-pyq-verified.md): subject name read
// inside each PDF, matched to R25 subjects by name, never code alone.
// Wrong-code traps respected (e.g. no Fluid Mechanics, Marketing, DBMS,
// CST OS, IT Discrete, ME Materials paper is shown). AIML/DS: none found.
export interface BranchPapers {
  links: { label: string; url: string }[];
  note?: string;
}

export const BRANCH_PAPERS: Record<string, Record<string, BranchPapers>> = {
  "it": {
    "EC(IT)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1hs-dJGBcvwEwctc-CqzwpVac3c_85_Rl/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1QnXNzP4DCQhJPSBtfVowXgKts1WFQD5E/view?usp=drivesdk"
        }
      ]
    },
    "IT303": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1nOmg9Tni6h13pfPYpxnt0mYVzrKAmizQ/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/18Got1x9Imro3lXX23RpoTkk2WDle6dBL/view?usp=drivesdk"
        }
      ]
    },
    "IT302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/19zQ4zovxsM14iZXCdtJCTRyOXbFe7nDM/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1v8iLTQMrXSgpfIgdcVtRruULEs8pUoGP/view?usp=drivesdk"
        }
      ]
    },
    "IT301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1FkWxTpSort6pWy-ICuwTqAd8tuPfg3ss/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/19WI2-JIHP3suSskt4UoG5vrTSJXpAP_j/view?usp=drivesdk"
        }
      ]
    }
  },
  "ece": {
    "M(EC)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1X5yf1vL9rAt6xm6TUTJ-bOiAmVTnOZi1/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1nguSjDdzgoK_6yQsOC89_0xLOjDeural/view?usp=drivesdk"
        }
      ]
    },
    "CS(EC)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1ayQCCickTlAltm_yJA8aEg0ixkmiSIDI/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/11Gs7sqwWun7dpOY5j6Cpejn6xfoN71Wn/view?usp=drivesdk"
        }
      ]
    },
    "EC303": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1IsJCFi-58W6TXzI0_jMDH8jf1pe3lB6C/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1TH_eKdrsClDarwT-UBGErodja2yDPwRu/view?usp=drivesdk"
        }
      ]
    },
    "EC302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1NudsVaf3yoCmb0UUO5ucQMmUVk3MNNNc/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1uDVIF0U33nm0JeFy55Fi0jhgN3HbMNH2/view?usp=drivesdk"
        }
      ]
    },
    "EC301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1g4T5e3RVDcJtT08nRndpLmg6e4HptI3W/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1Z5ydd8dIOqpygKcx3VuFw5gKMKusGllS/view?usp=drivesdk"
        }
      ],
      "note": "Partial match \u2014 EM + transmission line paper, no antenna part."
    }
  },
  "ee": {
    "EE302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1hs-dJGBcvwEwctc-CqzwpVac3c_85_Rl/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1QnXNzP4DCQhJPSBtfVowXgKts1WFQD5E/view?usp=drivesdk"
        }
      ]
    },
    "CS(EE)302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1ayQCCickTlAltm_yJA8aEg0ixkmiSIDI/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/11Gs7sqwWun7dpOY5j6Cpejn6xfoN71Wn/view?usp=drivesdk"
        }
      ],
      "note": "Partial match \u2014 Data Structure paper."
    },
    "CS(EE)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1XDTCzTvRhSxHqN5yX4VA2ZEUUrxgIsk7/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1OKCjSajlRDZtGEYZjwowOsaPLuoNv1pP/view?usp=drivesdk"
        }
      ],
      "note": "Paper title is Programming for Problem Solving \u2014 check the language inside."
    },
    "EE303": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1g4T5e3RVDcJtT08nRndpLmg6e4HptI3W/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1Z5ydd8dIOqpygKcx3VuFw5gKMKusGllS/view?usp=drivesdk"
        }
      ]
    },
    "HU(EE)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1soPq_48P-4kP_Ld1mMNPmIZCQIQTlcoK/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1aqutmWyksJ4TLxKtn3-YcL6oQucXAzdf/view?usp=drivesdk"
        }
      ]
    },
    "EE301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1BG7IQqQD9R_9bsT9IILN1JRECe8B6Tc_/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1j45XajOYhbJ7D85R_uUO3JLLDF6lHXPu/view?usp=drivesdk"
        }
      ],
      "note": "Measurements paper \u2014 IoT part is not in the R23 title."
    }
  },
  "ce": {
    "CS(CE)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1IJujNSru3eMAqlHbnV9TOgM93VJkYQD8/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1bqLXA6uECnt8xlfZY6KQjYYiOADZzTQX/view?usp=drivesdk"
        }
      ]
    },
    "CE305": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1e8XEudKdaDDseP2QP0AnqURmVBD-s8Ii/view?usp=drivesdk"
        }
      ]
    },
    "CE303": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1BdoZF63tmLBbOncT_CLpI1AzF-PUVOrk/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/12zxRFjkh7iohyt-bicfG7WvpU8aFJePE/view?usp=drivesdk"
        }
      ]
    },
    "CE302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1SHfMd7aJxqjKCoaRmyqw5g3tes77rqnP/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1W009uohYJtSllc74bwceV5I4EiQdbkQQ/view?usp=drivesdk"
        }
      ]
    },
    "CE301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1DLTnHhqDxI7_TfJpdokx1xbBF55uFQHz/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1QqeJed-ioQDITEDKRCNKRqi-q2wWxYqv/view?usp=drivesdk"
        }
      ]
    }
  },
  "me": {
    "CS(ME)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1SYlmoa5LWkZWGTzgK5gkqQeggxJ9xtRu/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1DgP8sS8LLEtMrIwwVC8chL7QD1Qz0DCu/view?usp=drivesdk"
        }
      ]
    },
    "ME304": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1PycTlsxOLYKiq_CQvJt19GgQeAw4GO2k/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1GbYXnU_0VcX6h0RMQCFGxZ2qRPCYqEtz/view?usp=drivesdk"
        }
      ]
    },
    "M(ME)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1BYBukt7fAolHveT6DTtJxc6Z3NYYJ_4-/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1xWp9Ai9RmycEuXI-rvNvbQcljgfns3uW/view?usp=drivesdk"
        }
      ]
    },
    "ME303": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1MNLi2wXnMZp_oIwfjwei8pCL8bk_tuZp/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1gAvA1d_v7EKnW5PAsDWs9gdgnEUz_aHD/view?usp=drivesdk"
        }
      ]
    },
    "ME301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1W7cNGWuxV6Sf99DhcYDNabVmRjPWj2Yi/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1C1ZeqTJiyIK2uRzQDCfBfLLvG8SrBt2T/view?usp=drivesdk"
        }
      ]
    }
  },
  "csbs": {
    "CB304": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1N_8pk5yChDrSJbOjvYBjX661WfpAIfOf/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1uejIHA0qI9RvjrN15qRlLLp0q_kpCubq/view?usp=drivesdk"
        }
      ]
    },
    "M(CB)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1C3yBtRJhaPbtC2Ls4nx1Ei9DNctNJ48Z/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1v6R6QHadqpuqrZB9LHvz9ZK936ssTd4i/view?usp=drivesdk"
        }
      ]
    },
    "CB302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/11Rcf9rz3G4yknKzijWnBKalC2H4X8vd6/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1zjQXDGEDjUu77bOD-Axoo02EY4DSZVjD/view?usp=drivesdk"
        }
      ]
    },
    "CB301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1amqs023mTQM5ErA24vGNHidINjinXJ0V/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1X2T3x4xUB7U19kvYcgJmnb8rRi3IE5A1/view?usp=drivesdk"
        }
      ]
    }
  },
  "ecs": {
    "EC(ECS)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1g4T5e3RVDcJtT08nRndpLmg6e4HptI3W/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1Z5ydd8dIOqpygKcx3VuFw5gKMKusGllS/view?usp=drivesdk"
        }
      ]
    },
    "ECS303": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1Y66aW0gci0crOpW6vyNz7MgRbokSkB8q/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1D3ZNpvbZwgf-yELtr0VN1q1sTQ0-Ln39/view?usp=drivesdk"
        }
      ]
    },
    "M(ECS)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1n4Gn-x48iDA2F-_ZgUlsO9DAglyOSfr0/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1huWFYd8S-LriD73liDO2mya0AJkYk52g/view?usp=drivesdk"
        }
      ]
    },
    "ECS302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1NudsVaf3yoCmb0UUO5ucQMmUVk3MNNNc/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1uDVIF0U33nm0JeFy55Fi0jhgN3HbMNH2/view?usp=drivesdk"
        }
      ]
    },
    "ECS301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/14myS8RD_7l0M4TafKUX3mEro5hv9wWiN/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1Vi4AC6WX6KHS46PHH6So6sQCI_yP07g6/view?usp=drivesdk"
        }
      ]
    }
  },
  "cst": {
    "EC(CT)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1EtYoOMxdTLInKTVNHF2WbatVVQ3n94Cp/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/10Llj4XKpUxRI8FSpgVEglJekiRneKH9A/view?usp=drivesdk"
        }
      ]
    },
    "CT302": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1amqs023mTQM5ErA24vGNHidINjinXJ0V/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1X2T3x4xUB7U19kvYcgJmnb8rRi3IE5A1/view?usp=drivesdk"
        }
      ]
    },
    "M(CT)301": {
      "links": [
        {
          "label": "2025 paper \u2197",
          "url": "https://drive.google.com/file/d/1n4Gn-x48iDA2F-_ZgUlsO9DAglyOSfr0/view?usp=drivesdk"
        },
        {
          "label": "2024 paper \u2197",
          "url": "https://drive.google.com/file/d/1huWFYd8S-LriD73liDO2mya0AJkYk52g/view?usp=drivesdk"
        }
      ]
    }
  }
};
