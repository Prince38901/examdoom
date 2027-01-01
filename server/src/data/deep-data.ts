// Deep topic sheets for every branch subject (31 Dec 2026 detailed
// research round). Sources: the verified research files in
// ~/workspace/proactivity/ (aiml-ds-, it-cst-, ece-ecs-, csbs-ee-,
// ce-me-revision-content.md and me-sem3-detailed-research.md), which
// transcribe official Narula R25 syllabi where published and the JIS
// R25 proxy syllabus (same subject codes) where not — the honesty
// label already on each sheet says which. Do-first order is syllabus
// lecture hours, never repeat counts, except CSE-source transfers
// named in the sheet label. Formulas/traps are standard textbook
// facts for the named syllabus topics. ME Mathematics III is absent
// on purpose: its topics are not verified anywhere, so nothing is
// published for it beyond the honest date-only sheet.
//
// Shape: branch id -> subject code -> full sheet sections. The
// getBranchData action swaps these in for the thin first-pass
// sections; labels, videos and papers stay as they were. Depth lives
// inside the existing collapsible sections, so the page stays clean.

import type { SheetSection } from "./branch-data";

const sec = (title: string, lines: string[]): SheetSection => ({ title, lines });

export const DEEP_SECTIONS: Record<string, Record<string, SheetSection[]>> = {
  "cse-aiml": {
    "EC(AM)301": [
      sec("Do first", [
        "**DC + AC circuits** — Module 1, 10L: Ohm/Kirchhoff laws, nodal & mesh analysis, RMS/peak/form factor, RL/RC/RLC phasor, real/reactive/apparent power, power factor",
        "**Electrical machines** — Module 2, 8L: transformer EMF equation, equivalent circuit, losses & efficiency; DC motor/generator basics, voltage equation",
        "**PN junction diode** — Module 4, 6L: V–I characteristics, Zener vs avalanche breakdown, half-wave & full-wave rectifiers",
        "**Op-Amp IC 741** — Module 6, 5L: pin diagram, inverting/non-inverting, adder, subtractor, differentiator, integrator, comparator",
        "**BJT** — Module 5, 4L: PNP/NPN working, CE/CB/CC current gains, biasing types, transistor as switch",
      ]),
      sec("Formulas and key points", [
        "**Form factor** = RMS ÷ average value; **peak factor** = peak ÷ RMS",
        "**Power factor** = cos φ = real power ÷ apparent power (VI)",
        "**Transformer EMF:** E = 4.44 f N Φm",
        "**Inverting amp gain** = −Rf/Rin; **non-inverting** = 1 + Rf/Rin",
        "Module 3 (3L) is theory only: energy bands, metal vs insulator vs semiconductor, drift vs diffusion current",
        "Numericals named in syllabus: nodal/mesh (independent sources), RMS/form factor, RLC power, transformer EMF, rectifier, Op-Amp circuits",
        "Efficiency: formula and numerical only — derivation is excluded in the syllabus",
        "Not in this syllabus: Thevenin/Norton, logic gates, 3-phase, induction motor, MOSFET, filters — skip in generic videos",
      ]),
      sec("Traps", [
        "Mesh analysis here uses independent sources only; dependent-source problems are out of scope",
        "Form factor and peak factor get swapped — form = RMS/average, peak = peak/RMS",
        "Zener breakdown is controlled and reversible; avalanche is a different mechanism — name the one asked",
        "Inverting amplifier output is phase-reversed; non-inverting is not",
      ]),
    ],
    "AM302": [
      sec("Do first", [
        "**Design techniques** — Module 2, 14L: fractional knapsack, job sequencing, graph coloring, Prim/Kruskal MST, 0/1 knapsack, matrix chain, TSP, N-Queens, Knight's Tour, Strassen",
        "**Complexity classes** — Module 5, 5L: P, NP, reducibility, NP-completeness, SAT (without proof), 3-SAT, vertex cover, independent set, maximum clique",
        "**Graph algorithms** — Module 4, 5L: Dijkstra, Floyd-Warshall, network flow (Ford-Fulkerson, push-relabel, cycle cancelling)",
        "**Approximation + randomized** — Module 6, 5L: set cover, vertex cover, k-center, hiring problem, global minimum cut",
        "**String matching** — Module 3, 3L: naive, finite automata, KMP with complexities",
      ]),
      sec("Formulas and key points", [
        "**Fractional knapsack:** greedy by value/weight ratio, O(n log n) — greedy works only because items can break",
        "**Job sequencing:** sort by profit, place each job in the latest free slot before its deadline",
        "**Matrix chain:** m[i,j] = min over k of m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j)",
        "**Dijkstra** O(E log V) with a heap; **Floyd-Warshall** O(V³), all pairs",
        "**KMP** O(n + m) using the prefix function; naive matching is O(n·m) worst case",
        "**NP-complete proof:** show in NP, then reduce a known NP-complete problem TO yours",
        "Recurrence / Master Theorem is not named in the AIML syllabus — do not spend last-day time on it",
        "Extra vs CSE: graph coloring, Knight's Tour, network flow depth, randomized algorithms, set cover / k-center",
      ]),
      sec("Traps", [
        "0/1 knapsack cannot be solved greedily — that is DP; fractional knapsack is the greedy one",
        "Dijkstra fails with a negative edge; use Bellman-Ford thinking there",
        "Reduction direction: known-hard problem reduces to yours, not the reverse",
        "MST (Prim/Kruskal) is not a shortest-path tree — different question, different answer",
      ]),
    ],
    "M(AM)301": [
      sec("Do first", [
        "**Set theory** — Module I, 11L: relations, equivalence relation, posets & lattices; inclusion-exclusion, pigeonhole; generating functions + recurrence by generating-function method",
        "**Algebraic structures** — Module IV, 8L: groups, subgroups, cyclic groups, cosets, Lagrange, normal subgroups, permutation groups, ring & field definitions",
        "**Graph theory** — Module V, 8L: walk/path/circuit, bipartite, complement, regular, complete graph, adjacency & incidence matrices, Dijkstra; trees, spanning tree, Kruskal, Prim",
        "**Propositional logic** — Module II, 5L: truth tables, tautology, contradiction, logical equivalence, DNF, CNF",
        "**Number theory** — Module III, 4L: divisibility, fundamental theorem of arithmetic, GCD + Euclidean algorithm, congruence, residue classes",
      ]),
      sec("Formulas and key points", [
        "**Equivalence relation** = reflexive + symmetric + transitive — check all three, one counterexample kills it",
        "**Lagrange:** order of a subgroup divides order of the group; |G| = |H| × number of cosets",
        "**Inclusion-exclusion:** |A∪B| = |A| + |B| − |A∩B|; extend the sign pattern for three sets",
        "**Pigeonhole:** n+1 objects in n boxes ⇒ some box has at least 2",
        "**Tree:** n vertices ⇒ n−1 edges, connected and acyclic; any two of the three give the third",
        "**Handshaking:** sum of degrees = 2 × edges, so odd-degree vertices are even in number",
        "Graph theorems are statement-only in the syllabus — revise statements, not full proofs",
        "Ring/field: definitions only",
      ]),
      sec("Traps", [
        "Function, one-one and onto are three different checks — do them separately",
        "Transitive fails by a single counterexample; do not argue from examples that work",
        "DNF vs CNF: DNF is OR of ANDs, CNF is AND of ORs",
        "Congruence a ≡ b (mod m) means m divides a − b, not that a = b",
      ]),
    ],
    "AM301": [
      sec("Do first", [
        "**Synchronization + deadlocks** — Module 3, 10L: critical section, semaphores, producer-consumer, readers-writer, dining philosophers; deadlock prevention/avoidance/detection/recovery",
        "**Processes, threads, CPU scheduling** — Module 2, 9L: PCB, process states, FCFS/SJF/SRTF/RR/priority/multilevel queue & feedback queue",
        "**Disk, file, I/O** — Module 5, 8L: disk scheduling (FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK), file allocation, free-space bit vector, polling/interrupts/DMA",
        "**Memory + virtual memory** — Module 4, 6L: paging, segmentation, TLB, demand paging, page replacement (FIFO/LRU/Optimal), thrashing, working set",
        "**OS types + protection** — Module 1, 3L: batch, multiprogrammed, time-sharing, real-time, distributed, parallel; protection & security",
      ]),
      sec("Formulas and key points", [
        "**Turnaround time** = completion − arrival; **waiting time** = turnaround − burst",
        "**Effective access time** with TLB hit ratio h: h×(TLB+memory) + (1−h)×(TLB+2×memory)",
        "**Page fault rate** drives effective access time — even a small fault rate dominates",
        "Scheduling and page-replacement numericals are the highest-value practice here",
        "Banker's algorithm: a state is safe only if every process can finish in some order",
        "First/best/worst fit is not named in the AIML syllabus — CSE-source extra only",
        "Monitors and message passing appear under Module 5 case study (3L)",
      ]),
      sec("Traps", [
        "Belady's anomaly (more frames, more faults) happens with FIFO, not LRU/Optimal",
        "Round-robin quantum too large behaves like FCFS; too small wastes time in context switches",
        "Deadlock needs all four conditions together: mutual exclusion, hold-and-wait, no preemption, circular wait",
        "SRTF is preemptive SJF — a new shorter job can interrupt the running one",
      ]),
    ],
    "AM303": [
      sec("Do first", [
        "**Exceptions, multithreading, applets** — Module 5, 11L: checked vs unchecked, try/catch, throw/throws/finally, user-defined exception; thread life cycle and methods, synchronization, inter-thread communication; applet life cycle, parameter passing",
        "**Java basics** — Module 2, 10L: bytecode & JVM, data types, operators, loops, arrays, class/object/method, constructors, finalize + garbage collection, overloading, this, static, nested & inner classes",
        "**Inheritance + packages** — Module 4, 8L: inheritance types, super/final, overriding + dynamic method dispatch, abstract class/method, interface, packages, access modifiers",
        "**String handling + I/O** — Module 3, 5L: mutable vs immutable, String methods, StringBuffer methods, command-line arguments, BufferedReader, Scanner",
        "**OOP concepts** — Module 1, 2L: OOA/OOD, generalization, specialization, aggregation, association, composition; Java vs C++, Java features",
      ]),
      sec("Formulas and key points", [
        "**Overloading** = same name, different parameters (compile time); **overriding** + dynamic dispatch = runtime",
        "**String** is immutable; **StringBuffer** is mutable — method lists for both are named in the syllabus",
        "**Checked exceptions** must be handled or declared; unchecked need not",
        "Java has no multiple inheritance of classes — interfaces provide it",
        "final class cannot be extended; final method cannot be overridden; final variable cannot be reassigned",
        "static members belong to the class, not to each object",
        "Applet vs application difference and applet parameter passing are named topics — do not skip as outdated",
      ]),
      sec("Traps", [
        "== compares references for objects; equals() compares content",
        "finally runs even after return in try — except System.exit",
        "Thread start() creates a new thread; calling run() directly is just a method call",
        "Abstract class can have constructors; interface (classic) cannot",
      ]),
    ],
  },
  "cse-ds": {
    "M(DS)301": [
      sec("Do first", [
        "**Linear transformations** — Module 3, 12L: rank & nullity, row/column spaces, invertible transformation, matrix of a transformation, change of bases, similarity",
        "**First-order ODE** — Module 5, 9L: exact ODE, integrating factors, linear ODE, Bernoulli; solvable for p / x / y, Clairaut's equation",
        "**Vector spaces** — Module 2, 8L: subspace, span, linear dependence/independence, basis, dimension, replacement/deletion/extension of bases",
        "**Second-order ODE** — Module 6, 8L: CF & PI with D-operator, variation of parameters, Cauchy-Euler, simultaneous equations",
        "**Inner product spaces** — Module 4, 6L: dot/inner products, length & angle, Gram-Schmidt orthogonalization",
      ]),
      sec("Formulas and key points", [
        "**Rank-nullity:** rank + nullity = dimension of the domain",
        "**Linear ODE** y' + P(x)y = Q(x): integrating factor = e^(∫P dx)",
        "**Exact ODE** M dx + N dy = 0 is exact when ∂M/∂y = ∂N/∂x",
        "**Cauchy-Euler:** substitute x = e^t, or assume y = x^m",
        "Module 1 (5L): Gaussian elimination, Gauss-Jordan, elementary matrices, LU factorization — numerical practice",
        "Basis change and similarity are the heaviest single block (12L module)",
        "Practise one numerical of each named ODE type: exact, IF, Bernoulli, Clairaut, CF/PI, variation of parameters",
      ]),
      sec("Traps", [
        "Bernoulli equation must be reduced to linear form before the integrating factor",
        "Cauchy-Euler is not constant-coefficient — do not apply that method directly",
        "Gram-Schmidt: subtract projections on already-orthogonalised vectors only, in order",
        "Similar matrices share eigenvalues but not eigenvectors",
      ]),
    ],
    "DS302": [
      sec("Do first", [
        "**Divide & conquer + greedy** — Module 2, 9L: binary search, merge sort, quick sort, Strassen; activity selection, Huffman coding, fractional knapsack, Dijkstra",
        "**Introduction + analysis** — Module 1, 8L: asymptotic notations (O, Ω, Θ, little-o, little-ω), recurrence by substitution, recursion tree, Master Theorem",
        "**Dynamic programming** — Module 3, 8L: optimal substructure, overlapping subproblems, matrix chain, LCS, 0/1 knapsack, Floyd-Warshall, Bellman-Ford",
        "**Graph algorithms** — Module 4, 7L: BFS, DFS, Prim, Kruskal, Bellman-Ford, Dijkstra",
        "**Advanced topics** — Module 5, 4L: N-Queens, sum of subsets, TSP + assignment (branch & bound), P/NP/NP-hard/NP-complete + Cook's theorem (brief), approximation intro",
      ]),
      sec("Formulas and key points", [
        "**Master Theorem:** T(n) = aT(n/b) + f(n) — compare f(n) with n^(log_b a)",
        "**Activity selection:** always pick the earliest finishing compatible activity",
        "**Huffman:** repeatedly merge the two smallest frequencies; prefix codes, optimal",
        "**Matrix chain:** m[i,j] = min over k of m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j)",
        "**Bellman-Ford** O(V·E) handles negative edges; Dijkstra does not",
        "Recurrence/Master Theorem is in the DS syllabus — CSE recurrence revision transfers fully",
        "Not named in DS syllabus: job sequencing, KMP, clique proof — NP here is brief (classes + Cook's theorem intro)",
        "Extra vs CSE: activity selection, Huffman, LCS, BFS/DFS, sum of subsets, assignment problem",
      ]),
      sec("Traps", [
        "Greedy by earliest start or shortest duration fails activity selection — earliest finish wins",
        "Quicksort worst case O(n²) on sorted input with a bad pivot",
        "0/1 knapsack is DP, fractional is greedy — swapping them loses marks",
        "Little-o is strict; Big-O allows equality — notation questions test exactly this",
      ]),
    ],
    "DS303": [
      sec("Do first", [
        "**Pandas basics + data loading/cleaning** — Module 2: DataFrame/Series, vectorized computation, descriptive statistics, reading/writing text, web scraping, binary formats, APIs, databases, missing data, transformation, string manipulation",
        "**Aggregation + time series** — Module 4: GroupBy mechanics, split-apply-combine, pivot tables, cross-tabulation; date/time types, ranges, shifting, time zones, periods, resampling, moving windows",
        "**Wrangling + visualization** — Module 3: hierarchical indexing, combining/merging, reshaping/pivoting; matplotlib basics, plotting with pandas & seaborn",
        "**Introduction** — Module 1: data science process, EDA, iPython/Jupyter, NumPy, pandas, matplotlib, SciPy, scikit-learn, statsmodels",
        "**Advanced pandas** — Module 5: categorical data, advanced GroupBy, method chaining",
      ]),
      sec("Formulas and key points", [
        "Tools subject: revise function names and what each does — merge vs join vs concat; pivot vs pivot_table; resample vs rolling",
        "GroupBy appears in Module 4 and again advanced in Module 5 — highest repeat weight inside the syllabus itself",
        "**Split-apply-combine** is the GroupBy idea in three words",
        "Time series is half of Module 4: resampling, shifting, periods, moving windows — one small example each",
        "loc is label-based, iloc is position-based indexing",
        "describe() gives count/mean/std/quartiles for numeric columns in one call",
      ]),
      sec("Traps", [
        "pivot_table aggregates duplicates; pivot does not — wrong choice errors on duplicate pairs",
        "dropna removes missing rows, fillna fills them — state which the question asks",
        "Categorical data is Module 5, not basics — do not leave it as extra",
        "merge on keys is not concat stacking rows/columns",
      ]),
    ],
    "DS301": [
      sec("Do first", [
        "**Processes, threads, CPU scheduling** — Module 2, 11L: PCB, process states, message passing, thread models, FCFS/SJF/SRTF/RR/priority/multilevel queue & feedback queue",
        "**Synchronization + deadlocks** — Module 3, 11L: critical section, semaphores, monitors, producer-consumer, readers-writer, dining philosophers; deadlock prevention/avoidance/detection/recovery",
        "**Memory + virtual memory** — Module 4, 6L: paging, segmentation, TLB, demand paging, page replacement (FIFO/LRU/Optimal), thrashing, working set",
        "**Disk, file, I/O** — Module 5, 5L: disk scheduling (FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK), file allocation, free-space bit vector, polling/interrupts/DMA",
        "**OS types + protection** — Module 1, 3L: batch, multiprogrammed, time-sharing, real-time, distributed, parallel; protection & security",
      ]),
      sec("Formulas and key points", [
        "**Turnaround** = completion − arrival; **waiting** = turnaround − burst; response = first run − arrival",
        "**Effective access time** with TLB hit ratio h: h×(TLB+memory) + (1−h)×(TLB+2×memory)",
        "Scheduling + page-replacement numericals first (CSE repeats + 11L/6L weight agree)",
        "DS301 and AIML AM301 syllabi are near-identical module by module",
        "First/best/worst fit not named in DS syllabus — CSE-source extra only",
        "Working set = pages a process is actively using; too few frames ⇒ thrashing",
      ]),
      sec("Traps", [
        "Belady's anomaly is FIFO-only",
        "LRU is not always better than FIFO on every string — Optimal is the bound",
        "SCAN goes to the end; LOOK turns back at the last request",
        "Semaphore wait/signal order swapped = deadlock in producer-consumer",
      ]),
    ],
  },
};

Object.assign(DEEP_SECTIONS, {
  it: {
    "EC(IT)301": [
      sec("Do first", [
        "**Analog** — 10L: diodes, transistors, feedback + op-amp, power amplifiers Class A/B/AB/C efficiency, phase-shift + Wien bridge oscillators, 555 timer/multivibrators, Schmitt trigger",
        "**Number systems + Boolean** — 10L: conversions, BCD/ASCII/Gray, 1's/2's complement, SOP/POS, K-map + Quine-McCluskey minimisation",
        "**Combinational** — 6L: adder/subtractor, encoder, decoder, comparator, MUX/DEMUX, parity generator/checker",
        "**Sequential** — 6L: SR/JK/D/T + master-slave flip-flops, registers SISO/SIPO/PIPO/PISO, ring/Johnson counters, sync/async Mod-N counter design",
        "**ADC/DAC + logic families** — 2L + 2L: R-2R DAC, successive-approximation ADC; TTL/ECL/MOS/CMOS",
      ]),
      sec("Formulas and key points", [
        "**2's complement range** for n bits: −2^(n−1) to 2^(n−1)−1 — one extra negative number",
        "**K-map groups** must be a power of 2 cells (1, 2, 4, 8…), wrapping edges allowed",
        "**Mod-N counter** needs ceil(log2 N) flip-flops",
        "**Class B efficiency** max ≈ 78.5%; Class A ≈ 25–50% — efficiency rises as conduction angle falls",
        "**Wien bridge** oscillation frequency f = 1/(2πRC)",
        "**555 astable** frequency f = 1.44/((RA + 2RB)·C)",
        "Master-slave JK removes race-around by using two stages on opposite clock phases",
        "Gray code: only one bit changes between consecutive values",
      ]),
      sec("Traps", [
        "2's complement range is asymmetric — the most negative number has no positive twin",
        "K-map group of 3 or 6 cells is never valid",
        "Encoder vs decoder direction gets swapped under pressure — encoder: many lines to binary code",
        "Don't-care conditions can be used in K-map groups but need not be covered",
      ]),
    ],
    "IT303": [
      sec("Do first", [
        "**Design** — 8L: cohesion/coupling, DFD, structure chart, UML diagrams, OO design",
        "**Project management** — 7L: COCOMO, Halstead, CPM/PERT/Gantt, risk, configuration management",
        "**Testing** — 7L: black box (equivalence partitioning, boundary value), white box + McCabe cyclomatic complexity, mutation, integration/system testing",
        "**SDLC models** — 4L: waterfall, V, prototyping, spiral, RAD, agile; verification vs validation",
        "**SRS + quality** — 3L + 2L + 3L: reliability/quality, CASE/CMMI/ISO 9001, function points",
      ]),
      sec("Formulas and key points", [
        "**Cyclomatic complexity** V(G) = E − N + 2 = P + 1 (P = predicate nodes)",
        "**COCOMO basic:** Effort = a×(KLOC)^b person-months; organic a=2.4, b=1.05",
        "**PERT expected time** = (optimistic + 4×most likely + pessimistic) ÷ 6",
        "High cohesion + low coupling is the design goal",
        "Verification = are we building the product right (process); validation = right product",
        "Boundary value analysis tests min, min+1, nominal, max−1, max",
        "Spiral model is risk-driven; waterfall needs stable, clear requirements",
      ]),
      sec("Traps", [
        "Verification and validation definitions are the classic swap trap",
        "Cyclomatic complexity counts independent paths, not total paths",
        "Black box needs no code knowledge; white box needs the internal structure",
        "Critical path has zero slack — any delay there delays the project",
      ]),
    ],
    "M(IT)301": [
      sec("Do first", [
        "**Algebraic structures** — 12L: group, subgroup, cyclic, cosets, Lagrange, normal subgroup, permutation/symmetric group S3, ring, integral domain, field",
        "**Graph theory** — 12L: bipartite, complete/regular graph, Euler/Hamiltonian, adjacency/incidence matrix, tree, spanning tree, Dijkstra, Kruskal, Prim",
      ]),
      sec("Formulas and key points", [
        "**Lagrange:** subgroup order divides group order",
        "**Euler circuit** exists iff every vertex has even degree (connected graph)",
        "**Tree:** n vertices ⇒ n−1 edges",
        "**Complete graph K_n** has n(n−1)/2 edges",
        "**Handshaking:** sum of degrees = 2 × edges",
        "Only two modules in the IT syllabus — no relations/logic/recurrence/number theory; CSE Discrete sheet does not transfer whole",
        "Integral domain: commutative ring with unity and no zero divisors; every field is an integral domain",
      ]),
      sec("Traps", [
        "Eulerian (edges) vs Hamiltonian (vertices) — different trails, different conditions",
        "Cyclic group is always abelian; abelian need not be cyclic",
        "Normal subgroup: left coset = right coset for every element",
        "Bipartite iff no odd cycle",
      ]),
    ],
    "IT302": [
      sec("Do first", [
        "**FSM** — 10L: sequence detector, state equivalence, FSM minimisation (merger graph/table, compatibility), Moore vs Mealy",
        "**FA + regular languages** — 10L: DFA/NFA/ε-NFA, NFA→DFA, DFA minimisation, Myhill-Nerode, regular expressions, Arden's theorem, pumping lemma, regular grammars",
        "**CFG + PDA** — 10L: derivations, ambiguity, removing useless/null/unit productions, CNF/GNF, CFL pumping lemma, closure, PDA acceptance by final state vs empty stack",
        "**Turing machines** — 6L: TM design, recursive vs recursively enumerable, Church hypothesis, counter machine, universal TM, decidability, halting problem",
      ]),
      sec("Formulas and key points", [
        "**Arden's theorem:** R = Q + RP ⇒ R = QP* (when ε ∉ P)",
        "**Pumping lemma** proves a language is NOT regular — it never proves regular",
        "NFA and DFA have equal power; subset construction converts NFA→DFA (states can blow up to 2^n)",
        "PDA power = CFL; finite automaton power = regular; TM = recursively enumerable",
        "CNF: every production A → BC or A → a; GNF: A → a followed by variables",
        "Moore output depends on state; Mealy output depends on state + input",
        "Halting problem is undecidable — no TM decides it for all inputs",
      ]),
      sec("Traps", [
        "Regular languages are closed under union/intersection/complement; CFLs are not closed under intersection/complement",
        "Ambiguous grammar ≠ inherently ambiguous language",
        "Recursive (decidable) is strictly inside recursively enumerable",
        "ε-transitions add convenience, not power, to NFA",
      ]),
    ],
    "IT301": [
      sec("Do first", [
        "**Control + I/O + pipelining** — 8L: hardwired vs microprogrammed, RISC vs CISC, handshaking/polled/interrupt/DMA, data/control/structural hazards",
        "**Instruction + addressing** — 6L: fetch-decode-execute, instruction format, addressing modes",
        "**Arithmetic** — 6L: overflow, ripple vs carry-lookahead adder, ALU, Booth, restoring/non-restoring division, IEEE 754",
        "**Memory** — 6L: hierarchy, cache organisation + miss reduction, virtual memory, replacement policies, coherence/locality",
        "**ILP + multiprocessor** — 5L + 5L: superscalar/super-pipelined/VLIW/array/vector; Flynn taxonomy, shared memory, interconnection networks",
      ]),
      sec("Formulas and key points", [
        "**Address split:** tag + index/set + block offset; offset bits = log2(block size)",
        "**AMAT** = hit time + miss rate × miss penalty",
        "**IEEE 754 single:** 1 sign + 8 exponent (bias 127) + 23 mantissa, hidden leading 1",
        "**Booth** handles signed multiplication by recoding runs of 1s",
        "Relative addressing uses PC after fetch — the classic off-by-one trap",
        "DMA transfers without CPU per word; interrupt needs CPU per transfer block",
        "Flynn: SISD, SIMD, MISD, MIMD by instruction/data streams",
      ]),
      sec("Traps", [
        "Structural hazard = resource conflict; data hazard = dependency; control hazard = branch",
        "Hardwired control is faster, microprogrammed is flexible — do not swap",
        "Cache hit ratio up does not always mean AMAT down if hit time rises",
        "Virtual memory page fault is handled by OS, not by cache hardware alone",
      ]),
    ],
  },
  cst: {
    "EC(CT)301": [
      sec("Do first", [
        "**Sequential** — 12L, heaviest: SR/JK/master-slave/D/T flip-flops, characteristic + excitation tables, sync/async up-down counters, ring/Johnson, Mod-N design, registers",
        "**Boolean + K-map** — 8L: codes BCD/ASCII/Gray, minterm/maxterm, prime implicants, SOP/POS, K-map + algebraic minimisation",
        "**Combinational** — 8L: half/full adder-subtractor, serial/parallel + carry-lookahead adder, parity, encoder/decoder/MUX/DEMUX/comparator/code converters",
        "**ADC/DAC + logic families + PLD** — 8L: R-2R DAC, successive-approximation ADC, TTL/ECL/MOS/CMOS, PLA/PAL, sequential programmable devices",
      ]),
      sec("Formulas and key points", [
        "**Excitation table** answers: given present→next state, what input? Characteristic table is the reverse direction",
        "**Mod-N counter** needs ceil(log2 N) flip-flops",
        "**PLA:** both AND and OR planes programmable; **PAL:** only AND programmable; PROM: only OR",
        "Async (ripple) counter delay accumulates flip-flop by flip-flop; sync counters clock together",
        "Ring counter with n flip-flops has n states; Johnson counter has 2n states",
        "Carry-lookahead generates carry in parallel — faster, more gates",
        "ECL is the fastest logic family but power-hungry; CMOS is low power",
      ]),
      sec("Traps", [
        "Excitation ≠ characteristic table — direction matters in design questions",
        "JK with J=K=1 toggles; SR with S=R=1 is invalid",
        "K-map groups must be powers of two",
        "Master-slave removes race-around, it does not remove the need for clock discipline",
      ]),
    ],
    "CT302": [
      sec("Do first", [
        "**Design techniques** — 15L, heaviest: brute force TSP, Strassen, fractional knapsack, job sequencing, graph colouring, MST, bin packing; DP 0/1 knapsack, matrix chain, TSP; backtracking N-Queens, Knight's Tour",
        "**Complexity classes** — 6L: P, NP, reducibility, NP-completeness — SAT, 3-SAT, vertex cover, independent set, clique",
        "**Approximation + randomized** — 6L: set cover/vertex cover, k-center, hiring problem",
        "**Graph algorithms** — 5L: Dijkstra, Floyd-Warshall, network flow Ford-Fulkerson, push-relabel, min-cost flow",
        "**Complexity + recurrences** — 4L: asymptotic notation, substitution/tree/Master theorem",
      ]),
      sec("Formulas and key points", [
        "**Master Theorem:** T(n) = aT(n/b) + f(n) — compare f(n) with n^(log_b a); Strassen: T(n)=7T(n/2)+O(n²) ⇒ O(n^2.81)",
        "**Fractional knapsack** greedy by ratio; **0/1 knapsack** DP table",
        "**Job sequencing:** profit order, latest free slot before deadline",
        "**Matrix chain:** m[i,j] = min over k of m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j)",
        "**Max flow = min cut**; augmenting paths until none remains (Ford-Fulkerson)",
        "No KMP/string matching in the CST syllabus — CSE DAA sheet transfers only partly",
        "Vertex cover 2-approximation: take both endpoints of an uncovered edge",
      ]),
      sec("Traps", [
        "Dijkstra fails with negative edges",
        "NP-complete proof reduction direction: known-hard → yours",
        "Graph colouring decision (k colours?) is NP-complete; 2-colouring is polynomial (bipartite check)",
        "Bin packing heuristics (first fit) are approximations, not optimal",
      ]),
    ],
    "M(CT)301": [
      sec("Do first", [
        "**Set theory + counting + recurrence** — 8L: relations, equivalence, poset/lattice, inclusion-exclusion, pigeonhole, generating functions, recurrence solutions",
        "**Logic + proofs** — 8L: propositional/predicate logic, tautology, inference, proof by contradiction/contraposition",
        "**Algebraic structures** — 8L: groups, cyclic, cosets, normal, permutation, homomorphism, rings, fields, vector space",
        "**Graph theory** — 8L: Euler/Hamiltonian, matrix representation, shortest path, colouring/chromatic number, matching, trees, spanning tree, prefix codes",
        "**Number theory** — 4L: divisibility, fundamental theorem, GCD/Euclid, congruence, residue classes",
      ]),
      sec("Formulas and key points", [
        "**Equivalence** = reflexive + symmetric + transitive",
        "**Lagrange:** subgroup order divides group order",
        "**Inclusion-exclusion** sign alternates with intersection size",
        "**Chromatic number** of bipartite graph = 2; complete graph K_n = n",
        "**Handshaking:** odd-degree vertices are even in number",
        "Contrapositive of p→q is ¬q→¬p (equivalent); converse q→p is not",
        "Prefix codes: no codeword is a prefix of another — Huffman gives optimal",
      ]),
      sec("Traps", [
        "Function / one-one / onto are separate checks",
        "Transitive dies by one counterexample",
        "Euler trail (0 or 2 odd vertices) vs Euler circuit (all even)",
        "Homomorphism preserves operation; isomorphism also needs bijective",
      ]),
    ],
    "CT301": [
      sec("Do first", [
        "**Synchronisation + deadlock** — 11L, heaviest: critical section, classical problems, semaphores, monitors; deadlock prevention/avoidance/detection/recovery",
        "**Disk/file/I-O/security** — 8L: disk scheduling FCFS/SSTF/SCAN/C-SCAN/LOOK, allocation methods, DMA/polling/interrupts",
        "**Memory** — 6L: paging, segmentation, TLB, demand paging, page replacement FIFO/LRU/Optimal, thrashing, working set",
        "**Process/thread/scheduling** — 5L: PCB, states, IPC message passing, thread models, FCFS/SJF/SRTF/RR/priority/multilevel",
        "**Intro/system calls + Linux** — 4L + 2L: OS structure, system calls, industry/embedded/Linux",
      ]),
      sec("Formulas and key points", [
        "**Turnaround** = completion − arrival; **waiting** = turnaround − burst",
        "**Effective access time** with TLB hit ratio h: h×(TLB+memory) + (1−h)×(TLB+2×memory)",
        "Banker's algorithm checks safe state before granting a request",
        "First/best/worst fit not named in CST syllabus — CSE-source extra only",
        "Indexed allocation supports direct access; linked allocation does not",
        "SCAN vs LOOK: LOOK reverses at last request, SCAN goes to disk end",
      ]),
      sec("Traps", [
        "Belady anomaly only with FIFO",
        "RR quantum too large = FCFS, too small = context-switch overhead",
        "Deadlock four conditions must hold together",
        "LRU needs past-use tracking; Optimal needs future knowledge (benchmark only)",
      ]),
    ],
  },
});

Object.assign(DEEP_SECTIONS, {
  csbs: {
    "CB304": [
      sec("Do first", [
        "**Pipelining + hazards + ILP** — 10L: data/control/structural hazards, superscalar, VLIW",
        "**Instruction format + addressing** — 6L: fetch-decode-execute, addressing modes",
        "**Arithmetic** — 6L: Booth multiplication, restoring/non-restoring division, IEEE 754",
        "**Cache + memory** — 6L: hierarchy, mapping, virtual memory, replacement",
        "**Control + I/O** — 6L: hardwired vs microprogrammed, RISC vs CISC, DMA/interrupt",
      ]),
      sec("Formulas and key points", [
        "**Address split:** tag + index + offset; offset bits = log2(block size)",
        "**AMAT** = hit time + miss rate × miss penalty; simultaneous vs hierarchical access differ",
        "**IEEE 754 single:** sign 1 + exponent 8 (bias 127, hidden 1) + mantissa 23",
        "Relative addressing uses PC after fetch",
        "Control hazard comes from branches; data hazard from dependencies; structural from shared hardware",
        "No CPI/MIPS/Amdahl named in CSBS syllabus — CSE solved sheet is CSE-source extra",
      ]),
      sec("Traps", [
        "Booth recoding: 01 = add, 10 = subtract, 00/11 = shift only",
        "Hidden 1 exists only for normalised numbers",
        "DMA vs interrupt: DMA moves blocks without CPU per word",
        "VLIW packs independent operations in one long instruction — compiler does the scheduling",
      ]),
    ],
    "BS301": [
      sec("Do first", [
        "**Consumer behaviour + STP** — 6L: segmentation, targeting, positioning",
        "**Pricing + distribution** — 5L: pricing methods, channels and channel conflicts",
        "**Promotion mix** — 5L: advertising, sales promotion, personal selling, PR; high-tech/green marketing",
        "**Product** — 4L: product levels, life cycle, new product development",
        "**Marketing basics** — 4L: marketing vs selling, marketing myopia, core concepts",
      ]),
      sec("Formulas and key points", [
        "**STP order:** segmentation → targeting → positioning — never reverse it",
        "**4Ps:** product, price, place, promotion",
        "**PLC stages:** introduction, growth, maturity, decline — strategy changes each stage",
        "Selling starts from the product; marketing starts from customer need",
        "Marketing myopia: defining business by product, not by customer need (Levitt)",
        "Consumer behaviour factors: cultural, social, personal, psychological",
      ]),
      sec("Traps", [
        "Segmentation divides the market; targeting chooses segments; positioning fixes image in mind",
        "Skimming vs penetration pricing: high-first vs low-first",
        "Place = distribution, not location of the shop alone",
        "Green marketing claims must be real — greenwashing is the trap topic",
      ]),
    ],
    "M(CB)301": [
      sec("Do first", [
        "**Probability distributions** — 12L: binomial/Poisson/exponential/normal/chi-square/t/F + expectation",
        "**Descriptive + sampling** — 10L: measures, sampling, standard error, stratified sampling",
        "**Regression + ANOVA** — 7L: correlation, least squares, rank correlation, ANOVA",
        "**Estimation + testing** — 7L: MLE, hypothesis testing, Type I/II, Neyman-Pearson",
      ]),
      sec("Formulas and key points", [
        "**Binomial:** P(X=r) = C(n,r) p^r (1−p)^(n−r); mean np, variance np(1−p)",
        "**Poisson:** P(X=x) = e^(−m) m^x/x!; mean = variance = m",
        "**Normal:** z = (x − μ)/σ",
        "**Standard error** = σ/√n (finite population correction if without replacement)",
        "**Regression slope** b = r·σy/σx; two regression lines cross at (x̄, ȳ)",
        "**Spearman rank correlation:** ρ = 1 − 6Σd²/(n(n²−1))",
      ]),
      sec("Traps", [
        "Type I error = reject a true H0; Type II = accept a false H0",
        "Correlation is not causation",
        "t-test for small sample/unknown σ; z for large sample/known σ",
        "Poisson mean equals variance — if data variance is far bigger, Poisson fits badly",
      ]),
    ],
    "CB303": [
      sec("Do first", [
        "**ER + relational model** — 9L: ER diagrams, relational algebra/calculus, keys",
        "**Normalization** — 8L: FD, BCNF/3NF/4NF/5NF, decomposition",
        "**Transactions** — 7L: serializability, 2PL, deadlock, query optimization",
        "**SQL** — 6L: DDL/DML, aggregate, nested queries, triggers",
        "**Indexing** — 6L: primary/secondary/clustering/multi-level indexes",
      ]),
      sec("Formulas and key points", [
        "**Candidate key** = minimal superkey; prime attributes belong to some candidate key",
        "**BCNF:** every determinant is a candidate key; **3NF** relaxes for prime attributes",
        "**2PL:** growing phase (acquire locks) then shrinking (release) — never re-acquire",
        "**ACID:** atomicity, consistency, isolation, durability",
        "Lossless decomposition test via FD chase / binary decomposition condition",
        "Conflict serializable iff precedence graph is acyclic",
      ]),
      sec("Traps", [
        "BCNF decomposition may not preserve dependencies; 3NF synthesis does",
        "WHERE filters rows before grouping; HAVING filters groups after",
        "NULL in comparisons gives UNKNOWN, not true/false",
        "Secondary index is dense; primary index can be sparse",
      ]),
    ],
    "CB302": [
      sec("Do first", [
        "**Classes + objects** — 8L: constructors/destructors, static, friend functions",
        "**Inheritance + polymorphism** — 8L: inheritance types, virtual base, virtual functions, overloading",
        "**File handling** — 7L: text/binary files, mini-project",
        "**OOP basics** — 6L: OOP vs procedural, tokens/operators",
        "**Templates + STL** — templates, exceptions, STL vector/list/stack/queue",
      ]),
      sec("Formulas and key points", [
        "**Overloading** = compile-time; **virtual overriding** = runtime polymorphism",
        "Virtual base class solves multiple-inheritance diamond ambiguity",
        "friend breaks encapsulation by design — deliberate, named access",
        "Destructor order is reverse of constructor order in inheritance",
        "Templates = generic programming; STL containers + iterators + algorithms",
        "Reference must be initialised; pointer can be null and reseated",
      ]),
      sec("Traps", [
        "Pure virtual function makes the class abstract — cannot instantiate",
        "Static member is shared by all objects, defined once outside class",
        "Copy constructor vs assignment operator: creation vs overwriting",
        "Exception handling: throw, try, catch — catch by reference to avoid slicing",
      ]),
    ],
    "CB301": [
      sec("Do first", [
        "**NP-completeness + approximation** — 7L: SAT/3SAT/clique/vertex cover; approximation vertex cover/metric TSP/set cover",
        "**Greedy + DSU + MST** — 6L: Huffman, fractional knapsack, job sequencing, union-rank/path compression, Prim/Kruskal",
        "**Dynamic programming** — 6L: 0/1 knapsack, LCS, matrix chain, Floyd, Bellman-Ford",
        "**Divide & conquer** — 5L: recurrence/Master theorem, merge/quick sort, Strassen",
        "**Graph + backtracking** — 4L + 3L: DFS/BFS/topological/Dijkstra; N-Queens, graph coloring, Hamiltonian",
      ]),
      sec("Formulas and key points", [
        "**Master Theorem:** compare f(n) with n^(log_b a)",
        "**Huffman:** merge two smallest frequencies repeatedly",
        "**DSU** with union by rank + path compression ≈ almost O(1) amortised",
        "**LCS** DP: match ⇒ 1 + diagonal; else max of top/left",
        "KMP/string matching is NOT in CSBS syllabus — do not revise CSE KMP as CSBS topic",
        "CSBS extras vs CSE: DSU, LCS, Strassen, set cover, graph coloring/Hamiltonian",
      ]),
      sec("Traps", [
        "Fractional knapsack greedy, 0/1 knapsack DP",
        "Dijkstra fails on negative edges; Bellman-Ford handles them",
        "Topological order exists only for DAGs",
        "Metric TSP approximation needs triangle inequality",
      ]),
    ],
  },
  ee: {
    "EE302": [
      sec("Do first", [
        "**Analog devices** — 8L: PN/Zener diode, BJT biasing, CE/CS amplifiers, FET, feedback/oscillator",
        "**Digital combinational** — 8L: logic gates, Boolean/K-map, adder/subtractor/MUX/DEMUX/encoder/decoder",
        "**Sequential + memory** — 8L: flip-flops SR/JK/D/T, counters, shift registers, RAM/ROM, ADC/DAC intro",
        "**Op-amp** — 7L: inverting/non-inverting/follower/summing/integrator/differentiator/comparator, active filters",
        "**Number systems** — 5L: codes BCD/Gray/ASCII, complements",
      ]),
      sec("Formulas and key points", [
        "**Inverting gain** = −Rf/Rin; **non-inverting** = 1 + Rf/Rin; follower gain = 1",
        "**β = α/(1−α)**; α is slightly less than 1, β is large",
        "**Integrator** output ∝ −∫input dt; differentiator ∝ −d(input)/dt",
        "K-map groups are powers of two",
        "Zener diode works in reverse breakdown for voltage regulation",
        "Negative feedback stabilises gain and widens bandwidth",
      ]),
      sec("Traps", [
        "Virtual ground only with negative feedback in linear region",
        "JK toggle at J=K=1; SR invalid at S=R=1",
        "Comparator has no feedback — output saturates, not linear",
        "Gray code changes one bit at a time",
      ]),
    ],
    "CS(EE)302": [
      sec("Do first", [
        "**Trees + graphs** — 5L: BST/AVL/B-tree traversals, DFS/BFS, shortest path intro",
        "**Searching + sorting** — 5L: bubble/selection/insertion/merge/quick/heap, stability",
        "**Hashing + heaps** — 5L: hashing, priority queue, tries",
        "**Complexity + recursion** — 5L: Big-O/Omega/Theta, recursion",
        "**Linear structures** — 4L: arrays, linked lists, stack, queue",
      ]),
      sec("Formulas and key points", [
        "This is DSA, not CSE DAA — no Master theorem/job sequencing/matrix chain/NP in the syllabus",
        "**BST inorder traversal** gives sorted order",
        "**Heap:** parent ≥ children (max-heap); build-heap is O(n), heapsort O(n log n)",
        "Merge sort stable O(n log n) always; quicksort average O(n log n), worst O(n²)",
        "Hashing average O(1); worst O(n) with bad collisions",
        "AVL keeps height balanced: balance factor −1, 0 or 1",
      ]),
      sec("Traps", [
        "Circular queue full condition wastes one slot in the simple design",
        "Linked list insertion is O(1) only when you already hold the node",
        "Binary search needs sorted data",
        "Stack = LIFO, queue = FIFO — application questions test this",
      ]),
    ],
    "CS(EE)301": [
      sec("Do first", [
        "**OOP + libraries** — 8L: classes/inheritance/encapsulation/polymorphism, NumPy/Pandas/Matplotlib intro",
        "**Syntax + types** — 7L: types, operators, PEP8",
        "**Control + functions** — 7L: loops, functions, lambda, recursion, scope, debugging",
        "**Data structures** — 7L: lists/tuples/sets/dicts, searching/sorting",
        "**Files + exceptions** — 7L: CSV/JSON/XML, exceptions, pickle/JSON serialization",
      ]),
      sec("Formulas and key points", [
        "List mutable, tuple immutable; dict keys unique and hashable; set unordered unique",
        "Indentation is syntax in Python",
        "lambda = small anonymous function; map/filter use it well",
        "try/except/else/finally: else runs when no exception, finally always",
        "LEGB scope: Local, Enclosing, Global, Built-in",
        "Slicing list[a:b] excludes index b",
      ]),
      sec("Traps", [
        "Mutable default argument is shared across calls — classic trap",
        "== compares values, is compares identity",
        "Integer division // floors toward negative infinity",
        "String is immutable — methods return new strings",
      ]),
    ],
    "EE303": [
      sec("Do first", [
        "**Maxwell equations** — 8L: integral/differential forms, displacement current, continuity, Faraday",
        "**Electrostatics** — 7L: vector/coordinate systems, Gauss law, capacitance/dielectrics",
        "**Magnetostatics** — 7L: Biot-Savart/Ampere, flux density, boundary conditions, force/torque",
        "**EM waves** — 7L: free space/conductor/dielectric, attenuation/reflection/skin depth/Poynting",
        "**Transmission lines** — 7L: lossless/lossy, impedance matching, waveguides/modes",
      ]),
      sec("Formulas and key points", [
        "**∇·D = ρv; ∇·B = 0; ∇×E = −∂B/∂t; ∇×H = J + ∂D/∂t**",
        "**c = 1/√(μ0ε0)** in free space",
        "**Skin depth** δ = √(2/(ωμσ)) — only meaningful in good conductors",
        "**Poynting vector** S = E × H gives power flow direction/density",
        "Gauss law applications need symmetry: spherical, cylindrical, planar",
        "Boundary conditions: tangential E continuous; normal D jumps by surface charge",
      ]),
      sec("Traps", [
        "D = εE and B = μH — mixing D/E or B/H loses numericals",
        "Displacement current is what makes Ampere's law work for capacitors",
        "Waveguide modes have a cutoff frequency — below it, no propagation",
        "VSWR ≥ 1 always; VSWR = 1 means perfect matching",
      ]),
    ],
    "HU(EE)301": [
      sec("Do first", [
        "**Demand/supply + cost** — 5L: cost types, estimation, allocation",
        "**Time value of money** — 5L: cash-flow diagram, present/future/annual worth, rate of return",
        "**Cost-benefit + break-even** — 5L: break-even chart, sensitivity analysis",
        "**Depreciation + tax** — 5L: straight-line/declining/sum-of-years, taxation, inflation",
        "**Budgets + capital budgeting** — 4L: financial statements, risk",
      ]),
      sec("Formulas and key points", [
        "**Break-even units** = fixed cost ÷ (price − variable cost per unit)",
        "**Straight-line depreciation** = (cost − salvage) ÷ life",
        "**Present worth** PW = Σ CF/(1+i)^t; accept if PW > 0",
        "Accept project if IRR > MARR, or benefit-cost ratio > 1",
        "Future worth F = P(1+i)^n",
        "Sunk cost is ignored in decisions — only future costs matter",
      ]),
      sec("Traps", [
        "Nominal vs effective interest rate with compounding periods",
        "Inflation: real rate ≈ nominal − inflation",
        "Break-even rises when fixed cost rises or contribution falls",
        "Depreciation is non-cash but affects tax",
      ]),
    ],
    "EE301": [
      sec("Do first", [
        "**Electrical measurement** — 8L: V/I/R/power, moving coil/iron/dynamometer, energy meter, CT/PT",
        "**IoT** — 8L: architecture, MQTT/CoAP/HTTP, sensors+microcontroller+cloud, smart metering, security",
        "**Measurement basics** — 7L: accuracy/precision/sensitivity/resolution/error, calibration/traceability/standards",
        "**Electronic instruments** — 7L: voltmeter/DMM/oscilloscope, frequency/time/C/L measurement, signal conditioning/DAQ",
        "**Transducers** — 6L: resistive/capacitive/inductive/piezoelectric/temperature sensors",
      ]),
      sec("Formulas and key points", [
        "Accuracy = closeness to true value; precision = repeatability — not the same",
        "CT secondary must never be open-circuited; PT secondary never short-circuited",
        "MQTT is publish-subscribe, lightweight — made for IoT",
        "PMMC measures DC only; moving iron works on AC and DC",
        "Sensitivity = output change ÷ input change; resolution = smallest detectable change",
        "Calibration compares against a standard; traceability chains to national standards",
      ]),
      sec("Traps", [
        "CT/PT safety rules are opposite — the classic swap trap",
        "Loading effect: voltmeter resistance too low changes the circuit it measures",
        "Precision without accuracy = consistent but wrong",
        "Piezoelectric sensors suit dynamic pressure, not static",
      ]),
    ],
  },
});

Object.assign(DEEP_SECTIONS, {
  ece: {
    "M(EC)301": [
      sec("Do first", [
        "**Root finding** — 8L: Newton-Raphson, bisection, regula-falsi, secant, fixed point — one numerical each",
        "**Matrix / linear equations** — 8L: Gauss elimination, LU factorization, Gauss-Seidel, tridiagonal",
        "**Eigenvalues** — power method",
        "**ODE numerical** — 8L: Taylor series, Adams-Bashforth-Moulton, Milne predictor-corrector, finite difference",
        "**PDE numerical** — finite difference, Crank-Nicolson",
      ]),
      sec("Formulas and key points", [
        "**Newton-Raphson:** x(n+1) = x(n) − f(x)/f'(x); quadratic convergence near root",
        "**Bisection:** root stays bracketed, interval halves each step — slow but sure",
        "**Regula-falsi** uses chord intercept; secant needs no bracket",
        "Gauss-Seidel needs diagonal dominance to converge reliably",
        "Not in syllabus: interpolation, Simpson/trapezoidal integration — skip in generic videos",
        "Predictor-corrector: predict with explicit formula, correct with implicit",
      ]),
      sec("Traps", [
        "Newton fails or jumps when f'(x) = 0 or near zero",
        "Bisection needs sign change f(a)·f(b) < 0 to start",
        "Convergence order: bisection linear, secant ~1.618, Newton quadratic",
        "Gauss-Seidel uses newest values immediately — that is the point",
      ]),
    ],
    "CS(EC)301": [
      sec("Do first", [
        "**Array + linked list** — 9L: linked list types, polynomial, sparse matrix",
        "**Stack + queue** — 6L: infix→postfix + evaluation, recursion/Tower of Hanoi, circular queue/deque",
        "**Trees + heap** — 7L: BST insert/delete/search, traversals, AVL/B/B+ examples, heap/priority queue",
        "**Sorting + searching** — 8L: bubble/insertion/selection/quick/merge/radix + complexity, binary/interpolation search",
        "**Hashing + asymptotic** — hash functions, collision resolution, notations (intro 4L)",
      ]),
      sec("Formulas and key points", [
        "**Tower of Hanoi:** 2^n − 1 moves minimum",
        "Inorder traversal of BST = sorted order",
        "Heapify direction: build from last non-leaf up; extract-max sifts down",
        "Quicksort worst O(n²), average O(n log n); merge sort always O(n log n), extra space",
        "Circular queue full: (rear+1) % size == front",
        "Graph chapter is not in ECE syllabus — skip in DS videos",
      ]),
      sec("Traps", [
        "Postfix evaluation: pop order matters for − and ÷ (second popped is left operand)",
        "BST deletion with two children: replace with inorder successor/predecessor",
        "Interpolation search assumes uniform distribution",
        "Hash collision: chaining vs open addressing — different worst cases",
      ]),
    ],
    "EC303": [
      sec("Do first", [
        "**Convolution + LTI** — 7L: convolution integral/sum graphical, LTI properties from impulse response",
        "**Fourier series** — 6L: CTFS/DTFS coefficients, Parseval, Dirichlet conditions, Gibbs phenomenon",
        "**Fourier transform** — 6L: CTFT/DTFT properties, ESD/PSD, filters/bandwidth",
        "**Z-transform + sampling** — 6L: ROC, poles-zeros, inverse Z, sampling theorem/aliasing",
        "**Signal basics** — 8L + 3L: classification, shifting/scaling/reversal, energy/power, correlation; random variables",
      ]),
      sec("Formulas and key points", [
        "**Sampling theorem:** fs ≥ 2fm to avoid aliasing",
        "**Energy signal:** finite energy, zero power; power signal: finite power, infinite energy",
        "ROC decides causality/stability for Z/Laplace — same expression, different ROC, different signal",
        "Convolution in time = multiplication in frequency, and reverse",
        "Parseval: energy in time = energy in frequency",
        "LTI system stable iff impulse response absolutely summable/integrable",
      ]),
      sec("Traps", [
        "Time scaling x(2t) compresses; x(t/2) expands — reverse of intuition",
        "Aliasing when fs < 2fm — high frequencies masquerade as low",
        "Gibbs overshoot does not vanish with more terms, only narrows",
        "Causal + stable ROC must include unit circle (Z) / jω axis (Laplace)",
      ]),
    ],
    "EC302": [
      sec("Do first", [
        "**Op-amp + active filters** — 10L: applications, LPF/HPF/BPF, Schmitt/comparator",
        "**BJT biasing + small signal** — 9L: stability factor, load line/Q-point, hybrid-pi CE gain/impedance",
        "**Feedback + oscillators** — 6L: topologies, Barkhausen criterion, RC/LC/crystal oscillator frequency",
        "**555 timer** — 5L: astable duty cycle, monostable pulse width",
        "**Power + tuned + FET** — 6L: Class A/B/AB efficiency, tuned amp Q, JFET/MOSFET configs",
      ]),
      sec("Formulas and key points", [
        "**555 monostable** pulse width = 1.1·R·C",
        "**555 astable** f = 1.44/((RA + 2RB)·C); standard circuit duty cycle > 50%",
        "**Barkhausen:** loop gain = 1 and phase shift 0°/360° for sustained oscillation",
        "Emitter follower (CC) voltage gain ≈ 1, high input impedance, low output",
        "Q-point must sit in active region for linear amplification",
        "Thermal runaway: heat → more collector current → more heat",
      ]),
      sec("Traps", [
        "Virtual ground only with negative feedback, linear region",
        "Stability factor S lower is better (closer to 1)",
        "Class B needs push-pull and suffers crossover distortion without bias",
        "Tuned amplifier selects one frequency — Q decides bandwidth",
      ]),
    ],
    "EC301": [
      sec("Do first", [
        "**Transmission line** — 12L: equations, Z0, VSWR, Smith chart, quarter-wave/L-network matching, lattice diagram",
        "**Antenna parameters** — 12L: gain/directivity/efficiency/effective area, Friis equation, Hertzian dipole",
        "**Antenna types** — half-wave dipole/monopole/loop/parabolic/corner/microstrip/Yagi-Uda/log-periodic",
        "**Plane wave** — 10L: lossy/lossless/good conductor, skin depth, Poynting, reflection normal/oblique",
        "**Maxwell + boundary** — time-varying equations, Helmholtz, boundary conditions; antenna design software 2L",
      ]),
      sec("Formulas and key points", [
        "**VSWR** = (1 + |Γ|)/(1 − |Γ|) ≥ 1; Γ = (ZL − Z0)/(ZL + Z0)",
        "**Gain = efficiency × directivity** — gain ≤ directivity",
        "**Friis:** Pr = Pt·Gt·Gr·(λ/(4πR))²",
        "Half-wave dipole input impedance ≈ 73 Ω",
        "Smith chart: normalise impedance by Z0 before plotting",
        "Quarter-wave transformer: Zin = Z0²/ZL",
      ]),
      sec("Traps", [
        "Gain vs directivity differ by efficiency — do not use as synonyms",
        "VSWR can never be below 1",
        "Skin depth shrinks with frequency — RF current hugs the surface",
        "Monopole over ground is half a dipole: impedance ≈ 36.5 Ω",
      ]),
    ],
  },
  ecs: {
    "EC(ECS)301": [
      sec("Do first", [
        "**Maxwell + time-varying fields** — 11L: displacement current, Poynting vector/theorem",
        "**Plane wave** — lossy/lossless/free space/good conductor, skin depth",
        "**Transmission line** — 9L: Z0, propagation constant, VSWR, reflection coefficient, Smith chart, matching; waveguide/antenna basics",
        "**Statics** — 10L: Gauss law + Ampere law applications, boundary conditions",
        "**Vector calculus** — 6L: gradient/divergence/curl, divergence/Stokes theorems, coordinate systems",
      ]),
      sec("Formulas and key points", [
        "**∇·D = ρv; ∇·B = 0; ∇×E = −∂B/∂t; ∇×H = J + ∂D/∂t**",
        "**VSWR** = (1 + |Γ|)/(1 − |Γ|)",
        "**Skin depth** δ = √(2/(ωμσ)) — good conductor only",
        "D = εE, B = μH, P is polarization — keep the pairs straight",
        "Smith chart: normalise by Z0 first",
        "Poynting S = E × H",
      ]),
      sec("Traps", [
        "Divergence of B is always zero — no magnetic monopoles",
        "Displacement current exists in capacitors where conduction current does not",
        "Lossless line: Z0 real; lossy line: Z0 complex",
        "Boundary: tangential E continuous, normal D jumps by surface charge",
      ]),
    ],
    "ECS303": [
      sec("Do first", [
        "**Boolean minimisation** — 11L: K-map + Quine-McCluskey, SOP/POS, number systems",
        "**Sequential** — 10L: flip-flops SR/JK/D/T, excitation table, conversion, counters sync/async/irregular",
        "**Combinational** — 7L: MUX/DEMUX, encoder/decoder, comparator, adder/subtractor, BCD",
        "**Codes** — 1's/2's complement, BCD/Gray/Excess-3, error codes",
        "**Memory + ADC/DAC** — 8L: successive approx/dual slope/flash ADC, weighted R/R-2R DAC, PLA/PAL/PROM, TTL/ECL/CMOS specs",
      ]),
      sec("Formulas and key points", [
        "K-map groups: power of two, don't-cares usable but not required",
        "Mod-N counter flip-flops = ceil(log2 N)",
        "Master-slave JK removes race-around",
        "Flash ADC fastest, most comparators (2^n − 1); dual slope slowest, accurate",
        "Excess-3 is self-complementing; Gray changes one bit",
        "PLA both planes programmable, PAL only AND, PROM only OR",
      ]),
      sec("Traps", [
        "Excitation table direction vs characteristic table",
        "Async counter ripple delay adds up",
        "CMOS low static power; ECL fastest, hungry",
        "2's complement range asymmetry",
      ]),
    ],
    "M(ECS)301": [
      sec("Do first", [
        "**Set/relation/counting/recurrence** — 11L: relations, equivalence, poset/lattice, inclusion-exclusion, pigeonhole, generating functions, recurrence",
        "**Groups** — 8L: subgroups, cyclic, cosets, Lagrange, normal, permutation",
        "**Graph theory** — 8L: Euler/Hamiltonian, trees, spanning tree, Kruskal/Prim/Dijkstra, matrices",
        "**Logic** — 5L: truth tables, tautology, equivalence, DNF/CNF, inference",
        "**Number theory** — 4L: divisibility, GCD/Euclid, congruence, residue classes",
      ]),
      sec("Formulas and key points", [
        "Syllabus nearly identical to CSE Discrete — CSE PYQ repeats are CSE-paper counts, not ECS",
        "**Lagrange:** subgroup order divides group order",
        "**Equivalence** = reflexive + symmetric + transitive",
        "**Tree:** n vertices, n−1 edges",
        "**Handshaking:** odd-degree vertices even in number",
        "Recurrence by generating functions is named — practise the method steps",
      ]),
      sec("Traps", [
        "Function/one-one/onto separate checks",
        "DNF = OR of ANDs; CNF = AND of ORs",
        "Euler circuit all even degrees; trail 0 or 2 odd",
        "Congruence means difference divisible by modulus",
      ]),
    ],
    "ECS302": [
      sec("Do first", [
        "**Op-amp + applications + 555** — 12L: adder/subtractor/integrator/differentiator/comparator/Schmitt, CMRR, instrumentation amp; 555 monostable/astable",
        "**Feedback + oscillators** — 8L: topologies, Barkhausen, Colpitts/Hartley/phase-shift/Wien/crystal",
        "**Small-signal amps** — 8L: BJT re/hybrid model, RC-coupled gain/impedance/bandwidth, FET small signal",
        "**Power amp + filter + regulator** — 8L: Class A/B/AB, rectifier filters C/LC/CLC, series/shunt regulator",
      ]),
      sec("Formulas and key points", [
        "**Inverting** −Rf/Rin; **non-inverting** 1 + Rf/Rin",
        "**555 monostable** 1.1RC; **astable** f = 1.44/((RA + 2RB)C)",
        "**Barkhausen:** loop gain 1, phase 0°",
        "Negative feedback: gain down, bandwidth up, distortion down; positive feedback makes oscillators/Schmitt",
        "CMRR = differential gain ÷ common-mode gain — higher is better",
        "Instrumentation amp: high input impedance, precise differential gain",
      ]),
      sec("Traps", [
        "Virtual ground only negative feedback, linear region",
        "Comparator output saturates — it is not a linear amplifier",
        "Integrator drifts with DC offset — practical circuits add feedback resistor",
        "Regulator series element dissipates the dropped voltage as heat",
      ]),
    ],
    "ECS301": [
      sec("Do first", [
        "**Memory + cache** — 11L: mapping direct/associative/set-associative, performance, coherence, virtual memory, page replacement",
        "**Multiprocessor** — 8L: PRAM EREW/CREW/CRCW, Omega/Butterfly/Crossbar networks, Flynn",
        "**Pipelining** — 7L: hazards data/control/structural + handling",
        "**Intro + performance** — 5L: RISC vs CISC, Amdahl, MIPS, Von Neumann vs Harvard",
        "**ILP** — 5L: superscalar, VLIW, vector processing",
      ]),
      sec("Formulas and key points", [
        "**AMAT** = hit time + miss rate × miss penalty",
        "**Amdahl:** speedup = 1/((1−p) + p/s) — serial part caps everything",
        "**MIPS** = instruction count ÷ (execution time × 10^6)",
        "ECS syllabus has NO Booth/IEEE754/instruction-format module — skip those CSE chapters",
        "Overlap with CSE: cache, virtual memory, hazards, Amdahl/MIPS, Flynn",
        "PRAM models differ by concurrent read/write permission",
      ]),
      sec("Traps", [
        "Amdahl: improving 10% of runtime can never give more than ~1.11× overall",
        "Fully associative = any block anywhere, costly tag compare",
        "Control hazard is branch-caused; flushing wastes fetched instructions",
        "VLIW scheduling is compiler's job; superscalar decides in hardware",
      ]),
    ],
  },
});

Object.assign(DEEP_SECTIONS, {
  ce: {
    "CS(CE)301": [
      sec("Do first", [
        "**Programming foundations** — 9h: algorithm, flowchart/pseudocode, compiler vs interpreter, debugging/profiling",
        "**Arrays, pointers, strings** — 5h: dynamic memory malloc/calloc/realloc/free, dangling pointer, memory leak",
        "**Advanced C** — 5h: data types, operators, type casting, scanf/printf",
        "**Branching + loops** — 5h: if/switch, while/for/do-while, break/continue/goto",
        "**Structures + functions + files** — 5h + 4h + 3h: unions, enums, stack/queue/linked list basics; recursion, storage classes, macros; file handling",
      ]),
      sec("Formulas and key points", [
        "malloc leaves memory uninitialised; calloc zeroes it",
        "free() then using the pointer = dangling pointer",
        "Integer division truncates: 5/2 = 2 in C integer arithmetic",
        "Array index starts at 0; arr[i] = *(arr + i)",
        "switch falls through without break",
        "Pointer arithmetic scales by data-type size",
      ]),
      sec("Traps", [
        "== compares, = assigns — in if condition this compiles and bites",
        "String needs space for '\\0' terminator",
        "Recursion needs a base case or stack overflow",
        "Structure padding makes sizeof bigger than sum of members",
      ]),
    ],
    "CE305": [
      sec("Do first", [
        "**Fibres + matrices** — Module 1, 10h: glass/carbon/ceramic/aramid fibres; polymer/metal/ceramic matrices, characteristics",
        "**Lamina** — Module 1: generalised Hooke's law, orthotropic stiffness matrix, rule of mixtures, transformation matrix",
        "**Laminates + failure** — Module 2, 10h: symmetric/angle-ply/cross-ply, lamina stresses, max stress/strain, Tsai-Hill, Hill criteria",
        "**Laminated plate analysis** — Module 3, 8h: equilibrium, bending, buckling, free vibration",
        "**Fabrication** — Module 4, 8h: bag moulding, compression moulding, pultrusion, filament winding; applications",
      ]),
      sec("Formulas and key points", [
        "**Along fibres:** E1 = Ef·Vf + Em·Vm (rule of mixtures)",
        "**Across fibres:** 1/E2 = Vf/Ef + Vm/Em",
        "**Vf + Vm = 1** (voids neglected)",
        "Lamina = one layer; laminate = stack of laminae",
        "Tsai-Hill is a composite failure criterion; von Mises is for isotropic materials",
      ]),
      sec("Traps", [
        "E1 formula is not for transverse direction — that is the inverse rule",
        "Angle-ply vs cross-ply layup definitions",
        "Fibre carries load, matrix transfers load and protects fibres",
        "Symmetric laminate avoids bending-extension coupling",
      ]),
    ],
    "CE304": [
      sec("Do first", [
        "**Fluid statics** — Module II, 9L: force on submerged surfaces, centre of pressure, floating-body stability",
        "**Kinematics + dynamics** — Module II: continuity 1D/3D, stream function, Euler, Navier-Stokes, Bernoulli + applications",
        "**Viscous/turbulent flow** — Module III, 5L: pipe flow, parallel plates, Reynolds experiment, velocity distribution",
        "**Flow through pipes** — Module IV, 4L: Darcy-Weisbach, Moody chart, minor losses, HGL/TEL",
        "**Boundary layer + rest** — 3–4L each: orifices/notches/weirs, drag/lift, dimensional analysis Buckingham pi, compressible flow Mach number",
      ]),
      sec("Formulas and key points", [
        "**Bernoulli:** p/ρg + v²/2g + z = constant along a streamline",
        "**Continuity:** A1V1 = A2V2 for incompressible flow",
        "**Reynolds:** Re = ρVD/μ; pipe flow laminar below ~2000, turbulent above ~4000",
        "**Head loss:** hf = f(L/D)(V²/2g) (Darcy-Weisbach)",
        "Centre of pressure lies below the centroid of the submerged surface",
        "Buckingham pi: n variables, m fundamental dimensions ⇒ n−m pi groups",
      ]),
      sec("Traps", [
        "Bernoulli needs steady, incompressible, along-streamline conditions",
        "Minor losses are not friction losses — separate terms",
        "Metacentre above centre of gravity = stable floating",
        "Mach number > 1 is supersonic; compressibility matters there",
      ]),
    ],
    "CE303": [
      sec("Do first", [
        "**Thin shells** — Module 4, 11L: hoop + meridional stress, volume change, cylindrical/spherical",
        "**Torsion + columns** — Module 4: solid/hollow shafts, torsional equation, helical springs; Euler buckling, end conditions, secant formula",
        "**Trusses** — Module 3, 10L: method of joints and sections",
        "**Principal stress** — Module 3: Mohr's circle",
        "**Beams + basics** — Module 2, 9L + Module 1, 6L: bending/shear stress, deflection by integration; stress-strain, SFD/BMD",
      ]),
      sec("Formulas and key points", [
        "**σ = P/A; bending σ = My/I**",
        "**Torsion:** T/J = τ/r = Gθ/L",
        "**Euler:** Pcr = π²EI/Le² — Le depends on end conditions",
        "**Hoop stress** = pd/2t; longitudinal = pd/4t (thin cylinder)",
        "Mohr's circle radius = maximum shear stress",
        "State SFD sign convention before drawing",
      ]),
      sec("Traps", [
        "Euler formula valid only for long columns (slenderness high)",
        "Hoop stress is double longitudinal stress in thin cylinder",
        "Zero-force members in trusses: identify before solving joints",
        "Deflection by integration: constants from boundary conditions",
      ]),
    ],
    "CE302": [
      sec("Do first", [
        "**Bricks, cement, concrete** — Module 1: aggregates, lime, OPC/PPC, W/C ratio, workability, grades, tests",
        "**Mortars, timber** — Module 2: seasoning, defects, preservation, plywood/boards",
        "**Paints + materials** — Module 2: paints/enamels/varnishes, gypsum, plaster of Paris, insulating materials, geo-synthetics",
        "**Foundations + masonry** — Module 3: shallow vs deep, spread/pile/well; English vs Flemish bonds",
        "**Stairs, floors, roofs** — Module 4: dog-legged stair design, flooring, plastering/pointing, roofs and trusses",
      ]),
      sec("Formulas and key points", [
        "W/C ratio up ⇒ workability up, strength down",
        "English bond stronger; Flemish bond better appearance — classic comparison",
        "Seasoning removes moisture; preservation protects against decay/insects — different jobs",
        "Concrete grade M20 means 20 N/mm² characteristic strength at 28 days",
        "Pile foundation for weak soil/deep load transfer; spread footing for good shallow soil",
      ]),
      sec("Traps", [
        "OPC vs PPC setting/strength gain difference",
        "Plaster of Paris sets by hydration — do not confuse with lime plaster",
        "Dog-legged stair: two flights opposite directions with landing",
        "Pointing finishes joints; plastering covers whole surface",
      ]),
    ],
    "CE301": [
      sec("Do first", [
        "**Chain + compass** — Module 2, 9L: offsets, obstacles, area computation, errors; bearings, local attraction, traverse adjustment; EDM",
        "**Levelling** — Module 4, 9L: dumpy level, differential/profile/fly levelling, curvature-refraction, sections, area/volume",
        "**Contouring** — Module 4: characteristics, interval, locating/interpolation",
        "**Theodolite + tacheometry** — Module 5, 9L: horizontal/vertical angles, traverse coordinates; stadia, staff vertical/normal",
        "**Plane table + curves** — 3L + 3L: three-point problem; simple/transition curves, Rankine method; Total Station",
      ]),
      sec("Formulas and key points", [
        "Fore bearing − back bearing = 180° when no local attraction",
        "**Curvature correction** = 0.0785 d² (d in km, correction in m), subtractive",
        "**Combined correction** = 0.0673 d²",
        "Check local attraction before plotting traverse",
        "Whole-circle bearing 0–360°; quadrantal bearing 0–90° with quadrant letters",
        "Contour lines never cross (except overhanging cliff)",
      ]),
      sec("Traps", [
        "Curvature correction subtractive, refraction additive — signs matter",
        "Height of instrument vs rise-and-fall: arithmetic check differs",
        "Tacheometric distance constant K = f/i, normally 100",
        "Transition curve eases curvature change — not a circular arc",
      ]),
    ],
  },
  me: {
    "CS(ME)301": [
      sec("Do first", [
        "**Computer fundamentals + number systems** — 9h, heaviest: complements, conversions",
        "**Arrays, pointers, strings** — 7h: dynamic memory",
        "**C basics** — 5h: operators, printf/scanf",
        "**Branching + loops** — 5h",
        "**Functions + structures + files** — 4h + 3h + 3h: recursion, storage classes; unions, enums; file handling",
      ]),
      sec("Formulas and key points", [
        "**2's complement range** n bits: −2^(n−1) to 2^(n−1)−1",
        "1's complement subtraction needs end-around carry; 2's complement does not",
        "Pointer arithmetic scales by data-type size",
        "ME has the number-systems block CE programming does not list — do not copy CE sheet",
        "Storage classes: auto, register, static, extern — lifetime + scope differ",
      ]),
      sec("Traps", [
        "Signed magnitude has two zeros; 2's complement has one",
        "Integer division truncates in C",
        "Dangling pointer after free()",
        "Array index starts at 0",
      ]),
    ],
    "ME304": [
      sec("Do first", [
        "**Casting** — 10h: sand mould, gating sprue/runner/ingate/riser, patterns/cores, centrifugal/investment/die casting, defects",
        "**Forming** — 10h: forging, rolling, wire drawing, extrusion, sheet forming",
        "**Joining** — 10h: gas/arc welding, GTAW/GMAW/SAW/FSW, resistance welding, defects, NDT",
        "**Press-tool works** — 3h",
        "**Powder metallurgy** — 3h",
      ]),
      sec("Formulas and key points", [
        "Riser feeds shrinkage during solidification; it is not a gate",
        "Hot vs cold working boundary = recrystallisation temperature",
        "GTAW = TIG (tungsten, inert gas); GMAW = MIG (consumable wire)",
        "Investment casting = lost-wax, fine finish; die casting for mass production",
        "NDT: dye penetrant surface, ultrasonic/radiography internal defects",
      ]),
      sec("Traps", [
        "Sprue/runner/ingate order in gating system",
        "Cold working strengthens but reduces ductility (strain hardening)",
        "FSW is solid-state joining — no melting",
        "Pattern allowances: shrinkage, machining, draft",
      ]),
    ],
    "ME303": [
      sec("Do first", [
        "**Beams** — 8h, heaviest: SFD/BMD, bending stress, shear stress",
        "**Deformation + principal stress** — 6h: elastic constants, Mohr's circle",
        "**Moment of inertia + deflection** — 6h: Maxwell reciprocal theorem",
        "**Torsion + springs** — 6h: shafts, helical springs",
        "**Pressure vessels** — 6h: thick/thin cylinders, spherical shells; **failure theories** 4h: Tresca, von Mises, Mohr-Coulomb",
      ]),
      sec("Formulas and key points", [
        "**Bending σ = My/I; torsion T/J = τ/r**",
        "**Hoop stress** pd/2t — thin cylinder only; thick cylinder needs Lame equations",
        "**E = 2G(1+ν) = 3K(1−2ν)**",
        "ME has failure theories + pressure vessels; CE has trusses + columns — sheets are not interchangeable",
        "Tresca: max shear stress theory; von Mises: distortion energy theory",
        "Mohr's circle radius = max shear stress",
      ]),
      sec("Traps", [
        "pd/2t applied to thick cylinder is wrong",
        "Von Mises is less conservative than Tresca for ductile materials",
        "SFD/BMD sign convention — state it first",
        "Spring index and Wahl factor in helical spring stress",
      ]),
    ],
    "ME302": [
      sec("Do first", [
        "**Mechanical properties + hardness** — 7h: tensile, hardness tests",
        "**Heat treatment** — 7h: annealing/normalising/tempering, TTT/CCT diagrams, austempering/martempering, case hardening",
        "**Crystal structure + defects** — 6h: dislocations, slip",
        "**Phase diagrams** — 6h: Fe-Fe3C, cast iron/steel microstructure",
        "**Alloys + advanced materials** — 5h + 5h: alloy steels, Cu/Al/Ni/Ti alloys; ceramics, composites, smart/nano/biomaterials",
      ]),
      sec("Formulas and key points", [
        "**Eutectoid:** 0.8% C at 727°C (pearlite); **eutectic:** 4.3% C at 1147°C",
        "Annealing = furnace cool, softest; normalising = air cool, finer grain",
        "Quenching gives martensite; tempering after quenching restores toughness",
        "Hardness tests Brinell/Rockwell/Vickers are not interchangeable",
        "ME302 is metallurgy; CE305 composites and CE302 building materials are different subjects",
        "Lever rule gives phase fractions in two-phase region",
      ]),
      sec("Traps", [
        "TTT vs CCT: isothermal vs continuous cooling diagrams",
        "Austempering gives bainite; martempering reduces quench distortion",
        "Case hardening hardens surface only — core stays tough",
        "Pearlite = ferrite + cementite lamellae",
      ]),
    ],
    "ME301": [
      sec("Do first", [
        "**Entropy + exergy** — 8h, heaviest: availability, isentropic efficiency",
        "**Pure substances + gases** — 7h: steam tables, Mollier chart, ideal/real gases",
        "**First law, flow processes** — 5h: steady-flow devices, throttling",
        "**Fundamentals + laws** — 4h + 4h: system/control volume, work types; zeroth/first law, internal energy, enthalpy",
        "**Second law + cycles** — 4h + 4h: Kelvin-Planck/Clausius, Carnot; Rankine, Brayton, vapour compression",
      ]),
      sec("Formulas and key points", [
        "**Carnot η = 1 − T2/T1**, temperatures in kelvin only",
        "**COP refrigerator** = T2/(T1−T2); heat pump COP = refrigerator COP + 1",
        "**SFEE:** m(h1 + V1²/2 + gz1) + Q = m(h2 + V2²/2 + gz2) + W",
        "Throttling is isenthalpic (h constant), not isentropic",
        "Entropy of universe never decreases; entropy of a system can",
        "Rankine = steam cycle; Brayton = gas turbine cycle",
      ]),
      sec("Traps", [
        "Celsius in Carnot formula is the classic fatal error — convert to kelvin",
        "Kelvin-Planck vs Clausius statements are equivalent, not identical",
        "Dryness fraction applies in wet region only",
        "Isentropic efficiency: actual vs ideal work — turbine and compressor ratios invert",
      ]),
    ],
  },
});

// CSE Solved tab for the five subjects that had none (COA already had
// 7). Standard textbook numericals on the exact topics counted from
// the CSE past papers; IoT items are syllabus-module questions since
// no IoT past paper exists. Answers verified by hand calculation.
export interface SolvedItem {
  q: string;
  shortcut: string;
  answer: string;
  trap?: string;
}

export const CSE_SOLVED: Record<string, SolvedItem[]> = {
  daa: [
    {
      q: "Master Theorem — T(n) = 2T(n/2) + n. Complexity?",
      shortcut: "a=2, b=2, n^(log_b a) = n. f(n)=n matches it exactly → middle case, multiply by log n.",
      answer: "Θ(n log n) — same as merge sort.",
      trap: "Equal case adds a log factor; do not answer Θ(n).",
    },
    {
      q: "Master Theorem — T(n) = 9T(n/3) + n. Complexity?",
      shortcut: "n^(log_3 9) = n². f(n)=n is polynomially smaller → leaf work dominates.",
      answer: "Θ(n²).",
      trap: "Compare f(n) with n^(log_b a), not with n.",
    },
    {
      q: "Job sequencing — profits/deadlines: J1 (100, 2), J2 (19, 1), J3 (27, 2), J4 (25, 1). Max profit?",
      shortcut: "Sort by profit: J1, J3, J4, J2. Place each in latest free slot before deadline.",
      answer: "J1 in slot 2, J3 in slot 1 → profit 100 + 27 = 127. J4, J2 rejected (no free slot).",
      trap: "Latest free slot, not earliest — earliest blocks later jobs.",
    },
    {
      q: "Fractional knapsack — capacity 50; items (value, weight): (60,10), (100,20), (120,30). Max value?",
      shortcut: "Ratio value/weight: 6, 5, 4. Take in ratio order, break the last item.",
      answer: "Take item1 (10) + item2 (20) + 20/30 of item3 → 60 + 100 + 80 = 240.",
      trap: "Greedy works only because fraction is allowed; 0/1 knapsack needs DP.",
    },
    {
      q: "Matrix chain — dimensions p = [10, 30, 5, 60]. Minimum multiplications?",
      shortcut: "Two splits: (A1A2)A3 = 10·30·5 + 10·5·60 = 1500 + 3000. A1(A2A3) = 30·5·60 + 10·30·60 = 9000 + 18000.",
      answer: "(A1A2)A3 with 4500 multiplications.",
      trap: "Count all three numbers p(i−1)·p(k)·p(j) in every cell.",
    },
    {
      q: "KMP — pattern \"ABABC\". Prefix function (pi) table?",
      shortcut: "pi[i] = length of longest proper prefix of pattern[0..i] that is also suffix.",
      answer: "A→0, B→0, A→1, B→2, C→0. pi = [0, 0, 1, 2, 0].",
      trap: "Proper prefix: whole string never counts as its own prefix.",
    },
    {
      q: "Vertex cover approximation — why is taking both endpoints of an uncovered edge a 2-approximation?",
      shortcut: "Chosen edges are disjoint, so optimal cover needs at least one endpoint from each.",
      answer: "If k disjoint edges chosen, OPT ≥ k and we take 2k vertices → at most 2×OPT.",
      trap: "Edges must be disjoint; reusing a covered edge breaks the proof.",
    },
  ],
  discrete: [
    {
      q: "Recurrence — a(n) = 5a(n−1) − 6a(n−2), a(0)=1, a(1)=4. Closed form?",
      shortcut: "Characteristic x² − 5x + 6 = 0 → roots 2 and 3. a(n) = A·2^n + B·3^n; use initial values.",
      answer: "A+B=1, 2A+3B=4 → A=−1, B=2. a(n) = 2·3^n − 2^n.",
      trap: "Repeated root r needs (A + Bn)·r^n form instead.",
    },
    {
      q: "Onto functions — from a 3-element set to a 2-element set, how many onto functions?",
      shortcut: "Total 2³ minus functions missing one value: 2³ − C(2,1)·1³.",
      answer: "8 − 2 = 6 onto functions.",
      trap: "Total functions is |codomain|^|domain| = 2³, not 3².",
    },
    {
      q: "Group — order of element 2 in (Z₁₂, +)?",
      shortcut: "Order = 12 / gcd(12, 2).",
      answer: "12/2 = 6. Check: 2,4,6,8,10,0 — six steps back to identity.",
      trap: "Additive group: identity is 0, not 1.",
    },
    {
      q: "Logic — is (p → q) equivalent to (¬q → ¬p)? Truth table shortcut?",
      shortcut: "Contrapositive always matches the original; converse (q → p) does not.",
      answer: "Yes, equivalent. Both are false only when p true and q false.",
      trap: "p → q is false in exactly one row: T → F.",
    },
    {
      q: "Graph — tree with 15 vertices. Edges? Vertices of odd degree?",
      shortcut: "Tree edges = n − 1. Handshaking: odd-degree vertices are even in number.",
      answer: "14 edges. Odd-degree count must be even (exact count needs the tree).",
      trap: "Adding one edge to a tree creates exactly one cycle.",
    },
    {
      q: "Number theory — gcd(252, 105) by Euclid, and 7 inverse mod 26?",
      shortcut: "252 = 2·105 + 42; 105 = 2·42 + 21; 42 = 2·21 + 0. Inverse: 7x ≡ 1 (mod 26), try x=15: 105 = 4·26 + 1.",
      answer: "gcd = 21. Inverse of 7 mod 26 is 15.",
      trap: "Inverse exists only when gcd(a, m) = 1.",
    },
    {
      q: "Pigeonhole — minimum people to guarantee two share a birth month?",
      shortcut: "12 months = 12 boxes; guarantee needs boxes + 1.",
      answer: "13 people.",
      trap: "Guarantee, not probability — worst case decides.",
    },
  ],
  os: [
    {
      q: "SJF (non-preemptive) — bursts P1=6, P2=8, P3=7, P4=3, all arrive at 0. Average waiting time?",
      shortcut: "Order by burst: P4, P1, P3, P2. Waiting: 0, 3, 9, 16.",
      answer: "Average waiting = (0+3+9+16)/4 = 7. Turnaround avg = 7 + avg burst 6 = 13.",
      trap: "Waiting = start − arrival; turnaround = completion − arrival.",
    },
    {
      q: "Round robin, quantum 2 — P1=5, P2=3 arrive at 0. Completion times?",
      shortcut: "Timeline: P1(0–2), P2(2–4), P1(4–6), P2(6–7), P1(7–8).",
      answer: "P2 completes at 7, P1 at 8. Waiting: P1 = 3, P2 = 4.",
      trap: "Requeue goes to the back of the ready queue.",
    },
    {
      q: "Page replacement — frames 3, string 1 2 3 4 1 2 5. Faults with FIFO vs LRU vs Optimal?",
      shortcut: "Simulate each. FIFO evicts oldest loaded; LRU evicts least recently used; Optimal evicts farthest future use.",
      answer: "FIFO: 7 faults. LRU: 7 faults. Optimal: 5 faults — at 4 it evicts 3 (never used again), so 1 and 2 hit.",
      trap: "Optimal is a benchmark — it needs future knowledge no real OS has.",
    },
    {
      q: "First / Best / Worst fit — holes 100, 500, 200, 300, 600; request 212. Which hole each?",
      shortcut: "First = first hole that fits scanning in order. Best = smallest that fits. Worst = largest hole.",
      answer: "First fit: 500. Best fit: 300. Worst fit: 600.",
      trap: "Best fit leaves the smallest leftover, which can become unusable fragment.",
    },
    {
      q: "TLB — hit ratio 80%, TLB 20 ns, memory 100 ns. Effective access time?",
      shortcut: "Hit: 20+100. Miss: 20+100+100 (page table + data). Weight by ratio.",
      answer: "0.8×120 + 0.2×220 = 96 + 44 = 140 ns.",
      trap: "Miss costs two memory accesses, not one.",
    },
    {
      q: "Disk SCAN — head at 50, moving up, requests 82, 170, 43, 140, 24, 16, 190. Total movement (disk 0–199)?",
      shortcut: "SCAN goes to the end (199) then reverses: up 82,140,170,190,199; down 43,24,16.",
      answer: "Movement = (199−50) + (199−16) = 149 + 183 = 332 cylinders. LOOK would stop at 190: 140 + 174 = 314.",
      trap: "SCAN visits the physical end; LOOK turns at last request.",
    },
    {
      q: "Banker's algorithm — what makes a state safe?",
      shortcut: "Safe = there is an order in which every process can get its max claim and finish.",
      answer: "Find a process whose remaining need ≤ available; assume it finishes and releases allocation; repeat. If all finish, state is safe and request can be granted.",
      trap: "Unsafe is not deadlock — it only means deadlock is possible.",
    },
  ],
  ai: [
    {
      q: "A* — node g=4, h=3; rival node g=2, h=6. Which expands first?",
      shortcut: "f = g + h. Compare f values only.",
      answer: "First node f=7, rival f=8 → expand the g=4, h=3 node first.",
      trap: "A* expands lowest f, not lowest h (that is greedy best-first).",
    },
    {
      q: "A* admissibility — when is A* guaranteed optimal?",
      shortcut: "Heuristic must never overestimate true remaining cost (admissible); consistency gives efficiency too.",
      answer: "h(n) ≤ h*(n) for all n. Manhattan distance on 8-puzzle is admissible; misplaced tiles also.",
      trap: "Overestimating h can return a suboptimal path faster.",
    },
    {
      q: "8-puzzle — Manhattan vs misplaced-tiles heuristic, which is stronger?",
      shortcut: "Manhattan sum ≥ misplaced count always, since each misplaced tile is at least 1 away.",
      answer: "Manhattan dominates misplaced tiles → expands fewer or equal nodes.",
      trap: "Dominance: h2 ≥ h1 everywhere and both admissible → h2 better.",
    },
    {
      q: "PEAS — taxi driver agent. Fill the four parts.",
      shortcut: "Performance, Environment, Actuators, Sensors — standard Russell & Norvig example.",
      answer: "P: safe, fast, legal, comfortable, profit. E: roads, traffic, pedestrians, weather. A: steering, accelerator, brake, horn, display. S: cameras, GPS, speedometer, odometer.",
      trap: "Actuators act on environment; sensors perceive it — do not swap.",
    },
    {
      q: "CSP — map colouring, 3 colours, two adjacent regions. Constraint type?",
      shortcut: "Variables = regions, domains = colours, constraint = adjacent regions differ.",
      answer: "Binary inequality constraint between neighbours; arc consistency prunes domains before search.",
      trap: "CSP goal is a complete consistent assignment, not a path.",
    },
    {
      q: "Search — BFS vs DFS vs UCS on unit-cost tree, depth d, branching b?",
      shortcut: "BFS/UCS complete and optimal (unit cost); DFS complete only in finite spaces, not optimal.",
      answer: "BFS space O(b^d); DFS space O(b·d); UCS expands by path cost g.",
      trap: "DFS memory advantage is its main exam point.",
    },
  ],
  iot: [
    {
      q: "MQTT vs HTTP for a battery sensor sending small readings — which and why?",
      shortcut: "MQTT: publish-subscribe, tiny header, persistent connection, QoS levels. HTTP: request-response, heavy headers.",
      answer: "MQTT — lower power and bandwidth, broker decouples sender/receiver, last-will and retained messages help.",
      trap: "MQTT needs a broker; it is not peer-to-peer.",
    },
    {
      q: "CoAP — what transport and model does it use?",
      shortcut: "CoAP runs over UDP, REST-like request/response for constrained devices.",
      answer: "UDP + confirmable/non-confirmable messages; observe option for subscriptions; DTLS for security.",
      trap: "CoAP is not MQTT-over-UDP; different model entirely.",
    },
    {
      q: "IoT layers — name the standard architecture layers bottom to top.",
      shortcut: "Perception/sensing → network/transport → processing/middleware → application (business layer in 5-layer model).",
      answer: "Perception (sensors/RFID), Network (Wi-Fi/LoRa/5G), Middleware/Processing (cloud, analytics), Application (smart home/city/health).",
      trap: "RFID belongs to perception/identification, not application.",
    },
    {
      q: "6LoWPAN — what problem does it solve?",
      shortcut: "IPv6 packets are big; IEEE 802.15.4 frames are 127 bytes. Adaptation layer compresses headers and fragments.",
      answer: "Header compression + fragmentation so IPv6 runs over low-power wireless sensor networks.",
      trap: "It adapts IPv6, it does not replace IP.",
    },
    {
      q: "Edge vs cloud computing in IoT — one-line difference with example.",
      shortcut: "Edge processes near the device (low latency); cloud processes centrally (heavy analytics).",
      answer: "Edge: factory camera stops machine instantly. Cloud: monthly trend analysis across all factories.",
      trap: "Edge does not remove cloud; they split work by latency need.",
    },
    {
      q: "Sensor vs actuator — give one example each in smart irrigation.",
      shortcut: "Sensor measures; actuator acts.",
      answer: "Soil-moisture sensor measures; water pump/valve actuator irrigates when dry.",
      trap: "A display/LED is an actuator (output), not a sensor.",
    },
  ],
};
