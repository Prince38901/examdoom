// Full CSE subject content, served on demand by the getSubject action so
// the phone's first download stays light (meta index only). Types mirror
// client/src/data.ts; this file is self-contained for the server bundle.
export interface Topic {
  id: string;
  name: string;
  stars: 1 | 2 | 3;
  note?: string;
  questions: string[];
}

export interface SyllabusModule {
  title: string;
  lectures: string;
  items: string[];
}

export interface SheetSection {
  title: string;
  lines: string[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  short: string;
  examISO: string; // start, Asia/Kolkata
  papers: { label: string; url: string }[];
  paperNote?: string;
  topics: Topic[];
  syllabus: SyllabusModule[];
  solvedItems?: { q: string; shortcut: string; answer: string; trap?: string }[];
  revision?: SheetSection[];
}


export const SUBJECTS: Subject[] = [
  {
    id: "coa",
    code: "CS301",
    name: "Computer Architecture",
    short: "COA",
    examISO: "2027-01-06T14:00:00+05:30",
    papers: [
      { label: "2025 paper", url: "https://drive.google.com/file/d/1AErGSvyjQy7XaWkpmMsoXatQZH81AxKY/view?usp=drivesdk" },
      { label: "2024 paper", url: "https://drive.google.com/file/d/1iBACr1TUz2yjEg-ZpuZdUG5JqlU5Dey9/view?usp=drivesdk" },
    ],
    paperNote: "On the paper, the subject name is written as Computer Organization and Architecture.",
    topics: [
      {
        id: "cache", name: "Cache + Memory Hierarchy", stars: 3,
        note: "Big numericals came in both years. Do this first.",
        questions: [
          "[2025 · 15] Direct mapped cache, block size 4 KB, main memory 16 GB, tag 10 bits. Find the cache size and tag directory size.",
          "[2025 · 15] 8-way set associative cache 512 KB, block size 1 KB, tag 7 bits. Find the main memory size and tag directory size.",
          "[2025 · 15] Cache hit rate 80%, cache access 5 ns, main memory 100 ns. Average memory access time — simultaneous and hierarchical?",
          "[2025 · 5] Direct mapped cache, 8 blocks (0-7). Requests: 3, 5, 2, 8, 0, 6, 3, 9, 16, 20, 17, 25, 18, 30, 24, 2, 63, 5, 82, 17, 24. Which blocks will not be in cache at the end? Hit/miss ratio?",
          "[2025 · 5] Explain memory hierarchy.",
          "[2025 · 5] Describe a cache coherency technique.",
          "[2024 · 5] Main memory 256 MB, cache 1 MB, block size 128 bytes. Address field sizes in direct mapping and associative mapping?",
          "[2024 · 5] Fully associative cache, 8 blocks. Requests: 4, 3, 25, 8, 19, 6, 25, 8, 16, 35, 45, 22, 8, 3, 16, 25, 7. With LRU, in which cache block will memory block 7 go? Hit ratio?",
          "[2024 · 15] Explain the properties of memory hierarchy.",
          "[2024 · 15] Cache access 50 ns, main memory 500 ns, 80% read, read hit ratio 0.9, write-through. (a) Average access time for read only (b) for read + write.",
          "[2024 · 15] Build 1Kx8 RAM from 256x4 chips — how many chips? Block diagram with a CPU with 16-address bus and 8 data bus.",
          "[MCQ both years] Associative memory = content addressable memory.",
          "[MCQ 2025] Which memory is volatile? — RAM. Fastest access in the hierarchy? What does a tri-state bus buffer do?",
          "[MCQ 2024] Main 128 KB, cache 16 KB, block 256 B, direct mapping — how many tag bits?",
          "[MCQ 2024] Cache 200 ns, main memory 2000 ns, hit ratio 0.9 — average memory access time?",
        ],
      },
      {
        id: "pipeline", name: "Pipeline + Hazards", stars: 3,
        note: "Control hazard came in both years.",
        questions: [
          "[2025 · 15] Reservation table of a 4-stage nonlinear dynamic pipeline: forbidden latencies, permissible latencies, collision vector, state transition diagram, latency cycles, simple cycles, greedy cycles, MAL.",
          "[2025 · 5] What is pipelining? Explain its different types.",
          "[2025 · 5] Explain arithmetic pipeline.",
          "[2025 · 5] Control hazard and the technique to remove it.",
          "[2024 · 2+3] What are control hazards? What are the solution methodologies?",
          "[MCQ 2025] What does ILP exploit? Definition of hazard. Control hazard happens due to branch/jump.",
          "[MCQ 2024] Major drawback of pipelining — pipeline hazards.",
        ],
      },
      {
        id: "performance", name: "Performance: CPI, MIPS, Speedup", stars: 3,
        questions: [
          "[2025 · 5] Average CPI: ALU 40% (1 cycle), Load/Store 30% (3 cycles), Branch 30% (4 cycles).",
          "[2025 · 1+2] What is throughput? What is a prefetch buffer?",
          "[2025 · 2] An enhancement is 10x faster but is used only 40% of the time. Overall speedup?",
          "[2024 · 4] What is CPI? What is the CPI of a RISC processor?",
          "[2024 · 6-7] Clock 50 MHz. ALU 40 (1 cycle), Load 20 (2), Store 10 (2), Branch 30 (2). Find MIPS.",
          "[2024 · 15] Throughput, latency, utilization; benchmarks; effect of pipelining/cache on performance.",
          "[MCQ 2025] SPECint is a benchmark for what?",
        ],
      },
      {
        id: "ieee", name: "IEEE 754", stars: 3,
        note: "Numerical came in both years. Make it solid.",
        questions: [
          "[2025 · 5] Decode the single-precision number 42AA4000H.",
          "[2025 · 5] Write -0.75 in IEEE single precision.",
          "[2024 · 2] Write -7.5 in IEEE 754 single precision.",
          "[2024 · 3] 0 10000011 010100000000000000000000 — what is the value?",
        ],
      },
      {
        id: "instruction", name: "Instruction Format, Addressing, RISC-CISC", stars: 2,
        note: "Addressing modes 5 marks in 2024, instruction format 5 marks in 2025.",
        questions: [
          "[2025 · 5] Explain the basic instruction format and the work of each field.",
          "[2024 · 5] Write addressing modes in brief.",
          "[2024 · 5] Compare RISC and CISC.",
          "[MCQ 2024] 24-bit instruction, 32 registers, 49 instructions, 2 register + 1 immediate. If the immediate is signed, minimum value?",
          "[MCQ 2024] In which register is the address of the next instruction? — PC.",
        ],
      },
      {
        id: "parallel", name: "Parallel Processing + Interconnection", stars: 2,
        questions: [
          "[2024 · 5] Multiprocessor vs multicomputer.",
          "[2024 · 5] NUMA vs COMA architecture.",
          "[2024 · 5] Draw and explain the shuffle-exchange interconnection network.",
          "[MCQ] Flynn category for a general-purpose multiprocessor — MIMD. Blocking network — Omega. Organization with a common control unit — SIMD.",
        ],
      },
      {
        id: "virtual-memory", name: "Virtual Memory + Paging", stars: 2,
        questions: [
          "[2025 · 5] Single-level paging: page size 4 KB, page table entry 4 bytes, page table size 4 KB. Bits of the virtual address (page number + offset)?",
          "[2025 · 10] Page references 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 3, frames 4. Page faults in FIFO, LRU, Optimal?",
          "[MCQ 2024] What is the purpose of virtual memory?",
        ],
      },
      {
        id: "basic-cpu", name: "Basic CPU (MCQ)", stars: 1,
        questions: [
          "[MCQ 2025] Primary function of ALU? Identity of Harvard architecture — separate memory for data and instruction.",
          "[MCQ 2024] Bulk binary information is in memory, computation happens in processor registers.",
        ],
      },
    ],
    syllabus: [
      { title: "Module 1", lectures: "8L", items: ["CPU and ALU concepts", "Instruction format and Instruction Cycle", "Addressing Modes", "Fixed-point multiplication — Booth's algorithm", "Fixed-point division — Restoring and non-restoring", "Floating-point IEEE 754 and arithmetic"] },
      { title: "Module 2", lectures: "7L", items: ["Basic computer architecture", "Stored Program: Von Neumann vs Harvard", "RISC vs CISC", "Amdahl's law", "Performance: MIPS, MFLOPS, SPEC, CPI", "Microprogrammed vs hardwired control unit"] },
      { title: "Module 3", lectures: "8L", items: ["Memory: RAM and ROM", "Register transfer, memory transfer, tri-state bus buffer", "Memory Hierarchy: secondary, main, cache", "Cache mapping: Direct, Fully Associative, Set Associative", "Cache performance implementation", "Virtual memory concepts", "Page replacement policies"] },
      { title: "Module 4", lectures: "9L", items: ["Pipelining: instruction and arithmetic pipeline", "Data, control, structural hazards + handling techniques", "Pipeline vs Parallelism, levels of parallelism", "ILP: Superscalar, Super Pipelined, VLIW", "Array and Vector Processors"] },
      { title: "Module 5", lectures: "4L", items: ["Multiprocessor architecture, Flynn Classification", "Centralized and Shared-memory architecture, synchronization", "Interconnection Network: Omega, Baseline, Butterfly, Crossbar"] },
    ],
    solvedItems: [
      { q: "2025 · 15 marks — Direct mapped cache, block 4 KB, main memory 16 GB, tag 10 bits. Cache size + tag directory?",
        shortcut: "Address bits = Tag + Index + Offset. Offset = log2(block), Index = address − tag − offset.",
        answer: "Offset 12, address 34 bits, index 12 → 4096 lines. Cache = 16 MB, tag directory = 5 KB.",
        trap: "Tag directory = lines × tag bits, not cache size." },
      { q: "2025 · 15 marks — 8-way set associative, cache 512 KB, block 1 KB, tag 7 bits. Main memory + tag directory?",
        shortcut: "Blocks = cache ÷ block. Sets = blocks ÷ ways. Index = log2(sets).",
        answer: "512 blocks, 64 sets, index 6, offset 10 → address 23 bits. Main memory = 8 MB, tag directory = 448 bytes.",
        trap: "Index counts sets, not blocks, in set-associative cache." },
      { q: "2025 · 15 marks — Hit rate 80%, cache 5 ns, main memory 100 ns. AMAT, simultaneous and hierarchical?",
        shortcut: "Simultaneous: h×Tc + (1−h)×Tm. Hierarchical: Tc + (1−h)×Tm.",
        answer: "Simultaneous 24 ns, hierarchical 25 ns.",
        trap: "Do not mix the two formulas — hierarchical always adds Tc first." },
      { q: "2025 · 5 marks — Average CPI: ALU 40% (1 cycle), Load/Store 30% (3), Branch 30% (4).",
        shortcut: "CPI = sum of (frequency × cycles). MIPS = clock MHz ÷ CPI.",
        answer: "CPI = 0.4 + 0.9 + 1.2 = 2.5. (2024: CPI 1.6 at 50 MHz → MIPS 31.25.)",
        trap: "Frequencies must add to 100% before multiplying." },
      { q: "2025 · 5 + 5 marks — Decode 42AA4000H; write −0.75 in IEEE single precision.",
        shortcut: "1 sign + 8 exponent (bias 127) + 23 mantissa, with hidden 1.",
        answer: "42AA4000H = 85.125. −0.75 = BF400000H. (−7.5 = C0F00000H.)",
        trap: "Forgetting the hidden 1 is the commonest mark loss." },
      { q: "2025 · 10 marks — Page references 7,0,1,2,0,3,0,4,2,3,0,3,2,3 with 4 frames. Faults in FIFO, LRU, Optimal?",
        shortcut: "Simulate frame by frame; Optimal replaces the page used latest in future.",
        answer: "FIFO = 7, LRU = 6, Optimal = 6.",
        trap: "Count a fault only when the page is not already in a frame." },
      { q: "2024 · 2 marks — Enhancement 10x faster, used 40% of the time. Overall speedup?",
        shortcut: "Amdahl: speedup = 1 ÷ [(1−f) + f/s].",
        answer: "1 ÷ [0.6 + 0.04] = 1.56x.",
        trap: "Answer is never 10x unless the enhancement is used 100% of the time." },
    ],
    revision: [
      { title: "Do first", lines: [
        "**Cache numerical** — tag bits, cache size, AMAT",
        "**Pipeline** — control hazard + solution",
        "**CPI / MIPS / Amdahl** numerical",
        "**IEEE 754** — encode + decode",
        "**Instruction format + addressing modes** — 5 marks both years",
      ]},
      { title: "Ready answers: control hazard + reservation table", lines: [
        "**Source:** Based on 2 papers (2025 + 2024). Not a guarantee. Control hazard came in both papers — 2025 Q21(c) 5 marks, 2024 Q3 2+3 marks, plus a 2025 MCQ. Reservation table was 2025 Q20 (15 marks), table read from that paper's figure.",
        "**Control hazard (5 marks) — definition:** the pipeline does not know which instruction to fetch next because a branch or jump has not yet decided taken/not-taken, or its target address, so the next PC is unknown. Wrong-path instructions already fetched are flushed (discarded), wasting clock cycles as bubbles.",
        "**Why it happens:** in a 5-stage pipeline (IF, ID, EX, MEM, WB) the branch outcome is known only in ID/EX, but the following instructions have already been fetched — if the branch is taken they are flushed and the correct target instruction starts late.",
        "**Branch penalty:** the wasted cycles. Extra CPI ≈ branch frequency × penalty in cycles × probability of flush. E.g. 30% branches, penalty 2, always flushed → CPI increases by 0.6.",
        "**Removal techniques — write any 4–5, one line each:**",
        "**1. Stall / flush:** freeze fetching until the branch is resolved, or flush wrong-path instructions — correct but slowest; this is the penalty itself, not a cure.",
        "**2. Branch prediction:** guess taken/not-taken and keep fetching on the guessed path; flush only on a wrong guess. Static (always taken, or backward-taken-forward-not-taken, good for loops) or dynamic (1-bit / 2-bit saturating counter per branch in a Branch History Table; a Branch Target Buffer also stores the target address so fetching can restart immediately).",
        "**3. Early branch resolution:** move the branch comparison and target calculation from EX to ID stage (extra adder/comparator in ID), so the penalty drops, e.g. from 2 cycles to 1.",
        "**4. Delayed branch (delay slot):** the compiler places a useful instruction in the slot(s) after the branch; it always executes, so no cycle is wasted (classic MIPS).",
        "**5. Predicated execution:** convert a short branch into conditional instructions (execute if condition true), removing the branch itself (ARM / IA-64 style).",
        "**6. Software help:** loop unrolling and code layout (most likely path straight after the branch) reduce how often the penalty is paid.",
        "**Conclusion:** control hazards cannot be removed completely because the next PC depends on a decision made inside the pipeline; prediction + early resolution + compiler scheduling only reduce the penalty, and a misprediction still costs a flush.",
        "**Short version (2+3 marks, 2024 style):** What (2) = definition + cause (branch/jump, next PC unknown, wrong-path fetch, flush/bubbles) in 3–4 lines. Solutions (3) = stall/flush; static and dynamic branch prediction (1-bit, 2-bit, BTB); delayed branch; early resolution in ID; predicated execution — one line each.",
        "**Trap:** data dependency causes a data hazard, not a control hazard — control hazard is caused by branch and jump instructions (2025 MCQ answer).",
        "**Trap:** branch prediction does not remove the hazard — it only reduces the penalty; a misprediction still flushes the pipeline.",
        "**Trap:** unconditional jumps/calls also redirect the PC and cost fetch cycles (usually less, since the target is known earlier) — not only conditional branches.",
        "**Trap:** flushed instructions are killed before they write any result — only time is lost, not correctness.",
        "**Reservation table (2025 Q20, 15 marks):** table read from that paper's figure; X = stage is used in that clock. S1 clocks 1, 7 · S2 clocks 2, 4 · S3 clocks 3, 5 · S4 clock 6.",
        "**S1 (clocks 1–7):** X · – · – · – · – · – · X",
        "**S2 (clocks 1–7):** – · X · – · X · – · – · –",
        "**S3 (clocks 1–7):** – · – · X · – · X · – · –",
        "**S4 (clocks 1–7):** – · – · – · – · – · X · –",
        "**Method:** in each row, subtract the clock numbers of every pair of X's — each difference is a latency at which a new initiation would collide in that stage.",
        "**Forbidden latencies:** S1: 7 − 1 = 6 · S2: 4 − 2 = 2 · S3: 5 − 3 = 2 · S4: only one X, no difference. **Forbidden = {2, 6}** — a new task must never be initiated 2 or 6 clocks after the previous one.",
        "**Permissible latencies:** all positive latencies except 2 and 6 = **{1, 3, 4, 5, 7, 8, 9, …}** (every latency ≥ 7 is always safe; in the state diagram only 1, 3, 4, 5 are drawn, and latency 7 or more always returns to the initial state).",
        "**Initial collision vector:** one bit per latency, written in latency 6 → 1 order, bit = 1 if that latency is forbidden: latencies 6 5 4 3 2 1 → bits 1 0 0 0 1 0, so **C0 = 100010**.",
        "**State transitions — rule:** from a state, latency p is allowed only if bit p of the state is 0; new state = (state shifted right by p) OR C0. Only 4 states are reachable.",
        "**From 100010 (initial):** →1: 110011 · →3: 100110 · →4: 100010 · →5: 100011 · →7: 100010",
        "**From 110011:** →1: ✗ · →3: 100110 · →4: 100011 · →5: ✗ · →7: 100010",
        "**From 100110:** →1: 110011 · →3: ✗ · →4: 100010 · →5: 100011 · →7: 100010",
        "**From 100011:** →1: ✗ · →3: 100110 · →4: 100010 · →5: 100011 · →7: 100010 (✗ = that latency is forbidden in this state; draw 4 circles with these labelled arrows — that is the state transition diagram.)",
        "**Simple cycles:** a closed walk with no state repeated; average latency = sum ÷ number of latencies. (4) avg 4 · (5) avg 5 · **(1, 3) avg 2** · (3, 4) avg 3.5 · (4, 5) avg 4.5 · (3, 5) avg 4",
        "**More simple cycles:** (1, 3, 4) avg 2.67 · (1, 4, 4) avg 3 · (3, 1, 4) avg 2.67 · (3, 5, 4) avg 4 · (4, 5, 3) avg 4 · (1, 3, 5, 4) avg 3.25 · (1, 4, 3, 4) avg 3 · (3, 1, 4, 4) avg 3. Rotations like (3, 1) are the same cycle as (1, 3); any longer latency cycle combines simple cycles, so its average can never beat the best simple cycle.",
        "**Greedy cycle:** always take the smallest allowed latency from each state — from every state this leads into 100110 —1→ 110011 —3→ 100110, i.e. greedy cycle **(1, 3)**, average latency 2. This is the only greedy cycle.",
        "**MAL = 2 clocks:** minimum average latency, from cycle (1, 3) — initiate, wait 1, initiate, wait 3, repeat. Lower-bound check: the busiest row has 2 X's, so MAL ≥ 2; MAL = 2 reaches the bound, so this schedule is optimal. **Maximum throughput = 1/MAL = 0.5 initiations per clock.**",
        "**Trap:** subtract X positions within the same row only — never between different rows.",
        "**Trap:** state the collision-vector order (here 6 → 1); written 1 → 6, the same vector is 010001. Pick one order and keep it.",
        "**Trap:** latency 2 is forbidden even though it is small — the fastest pattern is 1 then 3, average 2, never 2, 2, 2.",
        "**Trap:** MAL is not the smallest permissible latency (1) — it is the smallest average over a full cycle; latency 1 cannot repeat every time.",
        "**Trap:** (3, 1) and (1, 3) are one cycle, not two — same cycle, different starting point.",
        "**If the table changes — 5-step shortcut:** 1) Row-wise X differences → forbidden set F. 2) Permissible = positive integers not in F. 3) Collision vector: bit p = 1 iff p is in F (write max latency → 1). 4) Transitions: allowed p has bit 0; new state = (state >> p) OR C0. 5) MAL = minimum average over simple cycles; sanity check MAL ≥ max X's in any row. Greedy cycle = always smallest allowed latency.",
      ]},
      { title: "Formulas and shortcuts", lines: [
        "Cache bits asked → offset = log2(block size), index = log2(sets), tag = address − index − offset. E.g. 32-bit address, 32 KB cache, 64 B block, 4-way: sets = 128, offset 6, index 7, tag 19.",
        "AMAT asked → simultaneous: h×Tc + (1−h)×Tm; hierarchical: Tc + (1−h)×Tm. E.g. h = 80%, Tc = 5 ns, Tm = 100 ns → 24 ns simultaneous, 25 ns hierarchical.",
        "CPI / MIPS asked → CPI = Σ(frequency × cycles), MIPS = clock (MHz) ÷ CPI. E.g. CPI 1.6 at 50 MHz → 31.25 MIPS.",
        "Speedup / Amdahl asked → speedup = 1 ÷ [(1−f) + f/s]. E.g. f = 40% made 10× faster → 1.56×.",
        "IEEE 754 single asked → 1 sign + 8 exponent (bias 127) + 23 stored fraction bits; leading 1 hidden, precision 24 bits. E.g. −0.75 → BF400000H. Never write \"24-bit mantissa\".",
        "Page fault / EAT asked → EAT = (1−p)×memory time + p×fault service time. E.g. memory 100 ns, p = 1/10000, service 8 ms → about 900 ns.",
        "Pipeline hazard asked → data: forwarding, else stall; control: branch prediction / delay slot; structural: separate instruction and data memory. Ideal speedup k stages, n instructions: kn ÷ (n + k − 1).",
        "Cache sequence asked → direct-mapped line = block number mod number of lines; hit only if same block still there. E.g. 8 lines, block 24 → line 0.",
      ]},
      { title: "Instruction format + addressing modes", lines: [
        "**Instruction bits:** opcode 49 instructions → **6 bits** · register box 32 registers → **5 bits** · immediate = total − opcode − register boxes (2024: 24−6−5−5 = **8 bits, −128 to +127**)",
        "**EA (effective address)** = where the operand actually is · **Immediate:** number in the instruction · **Direct:** EA = address field · **Indirect:** EA = M[address], memory twice",
        "**Register:** operand in register · **Register indirect:** EA = register value · **Indexed:** EA = address + index (array A[i]) · **Base:** EA = address + base · **Relative:** EA = PC + address (branch)",
        "**Auto inc/dec:** EA = register, then register ± operand size (byte=1, word=2, long=4) · **Implied:** operand already known (accumulator) — CMA",
      ]},
      { title: "Traps", lines: [
        "32 registers ≠ 32-bit register — only the name goes on the slip, box is **5 bits**",
        "2 register boxes ≠ 64 registers — both pick from the same list of 32",
        "Indirect mode reads memory **twice**: M[500]=700, M[700]=42 → direct **700**, indirect **42**",
        "Relative mode: take the PC **after** fetch",
        "IEEE 754: do not forget the **hidden 1**",
      ]},
    ],
  },
  {
    id: "daa",
    code: "CS302",
    name: "Design and Analysis of Algorithms",
    short: "DAA",
    examISO: "2027-01-13T14:00:00+05:30",
    papers: [
      { label: "2025 paper", url: "https://drive.google.com/file/d/1NEzQ-whuuGIbpYDNz_GsuT5qavUBWjCr/view?usp=drivesdk" },
      { label: "2024 paper", url: "https://drive.google.com/file/d/1OWLnX3vskIXnfABHSGpuf_XRwLPLmT3y/view?usp=drivesdk" },
    ],
    paperNote: "Only 2 papers were found — the repeat idea is from these only, not a guarantee. Open the paper for graph/figure questions.",
    topics: [
      {
        id: "recurrence", name: "Recurrence + Master Theorem", stars: 3,
        questions: [
          "[2025 · 5] State Master's theorem, find the complexity of T(n) = 3T(n/4) + n log n.",
          "[2025 · 6] Solve T(n) = 2T(n/2) + n by the recurrence method.",
          "[2025 · 5] Analyse the complexity of Merge Sort by recurrence tree.",
          "[2024 · 2+3] What is recurrence? Methods to solve it? T(n) = 2T(n/2) + n² by recursion tree.",
          "[2024 · 10] Solve the recurrence by substitution method (recurrence was in the paper).",
          "[MCQ] Result of the second case of Master theorem. Master theorem is for solving recurrences.",
        ],
      },
      {
        id: "greedy", name: "Greedy: Job Sequencing + Knapsack", stars: 3,
        note: "Job sequencing came in both years.",
        questions: [
          "[2025 · 9] Job Sequencing: A (deadline 2, profit 60), B (1, 100), C (3, 20), D (2, 40), E (1, 80). Sequence and total profit?",
          "[2024 · 5] Job sequencing: J1–J5, profit 20, 15, 10, 5, 1, deadline 2, 2, 1, 3, 3. Optimal schedule?",
          "[2025 · 5] Fractional knapsack: bag 50 kg, value 60, 40, 30, 50, 20, 70, weight 15, 10, 20, 25, 10, 30. Which supplies, in what fraction?",
          "[2024 · 5] Difference between fractional knapsack and 0/1 knapsack.",
          "[MCQ] Fractional knapsack = Greedy. Time of the simple knapsack approach = O(2^n).",
        ],
      },
      {
        id: "matrix-chain", name: "Matrix Chain + Matrix Multiplication", stars: 3,
        note: "Matrix chain came in both years.",
        questions: [
          "[2025 · 5] Matrix-chain optimal parenthesisation, dimension sequence (5, 10, 3, 12, 4, 50).",
          "[2024 · 5+10] M1 2×3, M2 3×6, M3 6×4, M4 4×2, M5 2×7 — minimum scalar multiplications and parenthesized expression.",
          "[2025 · 5] Pseudocode and time complexity of matrix multiplication.",
          "[2024 · 5] Multiply two matrices by Strassen's matrix multiplication (matrices were in the paper).",
        ],
      },
      {
        id: "np-complete", name: "NP-Complete, Clique, 3-SAT", stars: 3,
        note: "Clique NP-complete came in both years.",
        questions: [
          "[2025 · 5] Validate: Clique decision problem is NP-Complete.",
          "[2024 · 5] Prove that the clique decision problem is NP-Complete.",
          "[2025 · 3] Explain the 3-SAT problem with an example.",
          "[2024 · 5] Short note: Satisfiability Problems.",
          "[MCQ] NP-complete problem — TSP (decision version). P is subset of NP.",
        ],
      },
      {
        id: "shortest-path", name: "Shortest Path: Dijkstra, Floyd-Warshall, Bellman-Ford", stars: 3,
        questions: [
          "[2025 · 5] Graph was given — Dijkstra step-by-step, shortest path from A to all vertices, lowest-cost path from A to F.",
          "[2025 · 5] Explain Dijkstra algorithm for single-source shortest path.",
          "[2025 · 8] Length and shortest path from a to z by greedy method (graph was in the paper).",
          "[2025 · 5] Compute all-pairs shortest paths (graph was in the paper).",
          "[2025 · 7] Negative weight can also be there — efficient algorithm and time complexity?",
          "[MCQ both years] All-pairs = Floyd-Warshall. Dijkstra = single-source.",
        ],
      },
      {
        id: "kmp", name: "String Matching: KMP", stars: 3,
        note: "KMP came in both years.",
        questions: [
          "[2025 · 3] Explain the concept of prefix, suffix and Π-table in KMP.",
          "[2024 · 5] Apply KMP: S = a b c d a b c a b c d f, P = a b c d f.",
          "[2024 · 5] Write the pseudocode of naïve string matching.",
        ],
      },
      {
        id: "approximation", name: "Approximation: Vertex Cover + TSP", stars: 2,
        questions: [
          "[2025 · 5] Approximation algorithm and approximation ratio of Vertex Cover.",
          "[2025 · 3] What does approximation algorithm mean?",
          "[2024 · 10] Solve TSP by Dynamic Programming (table/graph was in the paper).",
          "[MCQ] Vertex Cover approximation ratio ≈ 2. Every city once, back to start — TSP.",
        ],
      },
      {
        id: "asymptotic", name: "Asymptotic Notation + Sorting", stars: 2,
        questions: [
          "[2024 · 5] Define asymptotic notation (Θ, O, Ω) with examples.",
          "[2024 · 5] Short note: Asymptotic Notations.",
          "[2024 · 5] Find the complexity of f(n) = 2n + 3 in Big-Θ(n).",
          "[2025 · 4] Explain heap sort with an example.",
          "[MCQ] Comparison-based sorting lower bound is Ω(n log n); merge/heap sort achieve Θ(n log n). Big-O is an upper bound on growth, not \"longest time\". 2^n grows fastest among the options.",
        ],
      },
      {
        id: "daa-baaki", name: "Other Important Topics", stars: 1,
        questions: [
          "[2025 · 7] Maximum flow by Push-Relabel algorithm (network was in the paper).",
          "[2024 · 5] Explain algorithm designing strategies.",
          "[2024 · 5] Short notes: N-Queen's Problem; Prim's vs Kruskal's (MST); Hiring problem.",
          "[MCQ] Maximum flow = Ford-Fulkerson. Optimal substructure = Dynamic Programming. N-Queens = Backtracking.",
        ],
      },
    ],
    syllabus: [
      { title: "Module 1", lectures: "6L", items: ["Stages of algorithm development", "Time and Space Complexity", "Asymptotic notations — mathematical significance", "Recurrence: Substitution Method", "Recurrence: Recurrence Tree Method", "Master Theorem (statement only)"] },
      { title: "Module 2", lectures: "12L", items: ["Brute force — Travelling Salesman Problem", "Divide and Conquer — Strassen matrix multiplication", "Greedy — Fractional Knapsack", "Greedy — Job Sequencing with Deadline", "Greedy — Graph Coloring", "MST: Prim's and Kruskal's", "Huffman coding", "DP — 0/1 Knapsack", "DP — Matrix chain multiplication", "DP — Travelling Salesman Problem", "Backtracking — N-Queens, Subset Sum"] },
      { title: "Module 3", lectures: "3L", items: ["Naive string matching", "KMP algorithm + complexities"] },
      { title: "Module 4", lectures: "5L", items: ["Dijkstra Algorithm", "Bellman-Ford Algorithm", "Floyd-Warshall Algorithm", "Network Flows: Ford-Fulkerson", "Push Relabel Algorithm"] },
      { title: "Module 5", lectures: "10L", items: ["Class P and Class NP", "Reducibility and NP-completeness", "SAT, 3-SAT", "Vertex Cover, Independent Set, Maximum Clique", "Reduction of Clique Decision problem", "Approximation and Randomized Algorithms overview"] },
    ],
    revision: [
      { title: "Do first (came both years)", lines: [
        "**Recurrence + Master Theorem** — 2025: 5+6+5 marks + MCQ · 2024: 2+3+10 marks + MCQ",
        "**Job sequencing + knapsack** — 2025: 9+5 · 2024: 5+5 + MCQ",
        "**Matrix chain** — 2025: 5 · 2024: 5+10. Matrix multiplication/Strassen also both years",
        "**Clique NP-complete** — 5 marks both years · 3-SAT/SAT both years",
        "**Shortest paths** — 2025: several long questions · Floyd-Warshall/Dijkstra MCQ both years",
        "**KMP** — 2025: 3 · 2024: 5+5 naive matching",
        "Also: vertex cover approximation (2025), TSP DP (2024, 10), asymptotic notation (2024), heap sort (2025, 4), max flow (2025, 7)",
      ]},
      { title: "Ready answers: Clique NP-complete + KMP", lines: [
        "**Source:** Based on 2 papers (2025 + 2024). Not a guarantee. Clique NP-complete came for 5 marks in both 2025 and 2024. KMP came in 2025 (prefix/suffix and the π-table, 3 marks) and 2024 (apply KMP, 5 marks).",
        "**Clique NP-complete (5 marks) — step 1, CLIQUE is in NP:** the certificate is a set of k vertices. Verify in polynomial time: check there are exactly k vertices and every pair among them is joined by an edge — O(k²) pair checks. So a yes-answer can be checked fast, hence CLIQUE ∈ NP.",
        "**Step 2, reduce 3-SAT to CLIQUE (3-SAT ≤p CLIQUE):** given φ = C1 ∧ C2 ∧ … ∧ Ck, where each clause has 3 literals, build a graph: one vertex for every literal occurrence (3k vertices, grouped by clause). Join two vertices by an edge only if they are in **different clauses** AND the literals are **not complementary** (not x and ¬x). Ask: does this graph have a clique of size k?",
        "**Direction trap:** reduce the known NP-complete problem (3-SAT) **to** CLIQUE — 3-SAT ≤p CLIQUE, never CLIQUE ≤p 3-SAT. The construction must turn every 3-SAT instance into a CLIQUE instance in polynomial time (3k vertices, edges checked pair by pair).",
        "**Proof, forward (φ satisfiable → k-clique exists):** take a satisfying assignment. In each clause at least one literal is true — pick one true literal from each of the k clauses. Any two picked literals are in different clauses and cannot be complementary (both are true under one assignment, so x and ¬x cannot both be picked), so every pair is joined by an edge: the k picked vertices form a k-clique.",
        "**Proof, reverse (k-clique exists → φ satisfiable):** a k-clique can contain at most one vertex from each clause, because vertices inside one clause have no edges between them. With k vertices and k clauses, it contains **exactly one literal from every clause**. Set each of those literals true. No two are complementary (complementary pairs have no edge), so the assignment is consistent, and every clause has a true literal — φ is satisfied.",
        "**Conclusion:** CLIQUE is in NP and 3-SAT ≤p CLIQUE, so CLIQUE is NP-complete. **Skeleton to write:** certificate = k vertices, verify O(k²) → vertex per literal occurrence → edge = different clause + non-complementary → ask for k-clique → prove both directions.",
        "**KMP π-table (3 marks) — definition:** π[i] = length of the longest **proper** prefix of P[0..i] that is also a suffix of P[0..i]. Proper means shorter than the whole string, so π[0] = 0 always. On a mismatch after q characters matched, fall back with q ← π[q−1] instead of restarting — the text pointer never moves back. Preprocessing O(m) + scanning O(n) = **O(n + m)**, against naive O(nm).",
        "**π-table example, P = A B A B A C A:** π = 0, 0, 1, 2, 3, 0, 1. Read it as: ABAB → prefix AB = suffix AB, π = 2 · ABABA → ABA = ABA, π = 3 · ABABAC → no prefix is a suffix, π = 0 · ABABACA → A = A, π = 1.",
        "**KMP 2024 PYQ (5 marks):** text S = a b c d a b c a b c d f, pattern P = a b c d f. π for P: a→0, ab→0, abc→0, abcd→0, abcdf→0 — **π is all zero**, and that is correct here because no prefix of abcdf is also a suffix.",
        "**Trace:** start at position 1 — a b c d match, then S has a but P wants f: mismatch after q = 4, fall back q ← π[3] = 0, so shift the pattern by 4. Start at position 5 — a b c match, then S has a but P wants d: mismatch after q = 3, fall back q ← π[2] = 0, shift by 3. Start at position 8 — a b c d f all match: **match at position 8 (1-based)**, i.e. S[8..12] = abcdf. Total work stays O(n + m); the text pointer never went back.",
        "**Trap:** π[i] is a **length**, not an index or a character.",
        "**Trap:** proper prefix only — the full string itself never counts, which is why π[0] = 0.",
        "**Trap:** on mismatch use π[q−1], not π[q] — q is the number matched so far, so the last matched index is q−1.",
        "**Trap:** an all-zero π-table is not a mistake — it just means no prefix repeats as a suffix, so every mismatch restarts the pattern from 0 while the text pointer keeps moving forward.",
      ]},
      { title: "Worked methods: Matrix chain + Strassen + TSP DP", lines: [
        "Worked methods for revision. Not a guarantee these exact questions will repeat.",
        "**Matrix chain — setup:** A(i) is p(i-1) × p(i); multiplying p × q by q × r costs p·q·r scalar multiplications. m[i,j] = minimum cost of A(i)…A(j), last split after k. **Recurrence: m[i,j] = min over k of m[i,k] + m[k+1,j] + p(i-1)*p(k)*p(j)**, with m[i,i] = 0. Store the winning split in s[i,j] = k. **Fill by increasing chain length** (length 2, 3, …, n — short chains first, every cell needs shorter chains). **Time O(n^3), space O(n^2).**",
        "**Worked example:** p=<30,35,15,5,10,20,25>, so A1: 30×35 · A2: 35×15 · A3: 15×5 · A4: 5×10 · A5: 10×20 · A6: 20×25.",
        "**m table (rows i=1..6):** i=1: 0 · 15750 · 7875 · 9375 · 11875 · **15125** — i=2: 0 · 2625 · 4375 · 7125 · 10500 — i=3: 0 · 750 · 2500 · 5375 — i=4: 0 · 1000 · 3500 — i=5: 0 · 5000 — i=6: 0.",
        "**One cell in full, m[1,3]:** k=1 → 0 + 2625 + 30·35·5 = 7875 · k=2 → 15750 + 0 + 30·15·5 = 18000. Smaller wins: m[1,3] = 7875, s[1,3]=1 — compute A2A3 first, then A1(A2A3).",
        "**Final cell m[1,6], all five splits:** k=1 → 36750 · k=2 → 32375 · **k=3 → 7875 + 3500 + 30·5·25 = 15125 (minimum)** · k=4 → 21875 · k=5 → 26875. **Minimum cost 15125** scalar multiplications.",
        "**Reconstruction by following s[i,j] interval by interval:** s[1,6]=3 → split (A1A2A3)(A4A5A6). Then s[1,3]=1 → (A1(A2A3)). Then s[4,6]=5 → ((A4A5)A6). **Optimal order ((A1(A2A3))((A4A5)A6)).** Split, then solve the left interval, then the right — never guess the brackets.",
        "**Matrix chain traps:** last term always has **three** numbers p(i-1)·p(k)·p(j), never two · fill by chain length, not row by row · greedy smallest-pair-first is not always optimal, that is why DP is needed.",
        "**Strassen — idea:** split each n×n matrix into four (n/2)×(n/2) blocks. Naive block multiplication needs 8 block multiplications; Strassen needs only **7 products**, paying extra additions/subtractions (only O(n^2) work per level).",
        "**The 7 products** (A = [[a,b],[c,d]], B = [[e,f],[g,h]]): M1 = (a+d)(e+h) · M2 = (c+d)e · M3 = a(f-h) · M4 = d(g-e) · M5 = (a+b)h · M6 = (c-a)(e+f) · M7 = (b-d)(g+h).",
        "**Combine:** C11 = M1 + M4 - M5 + M7 · C12 = M3 + M5 · C21 = M2 + M4 · C22 = M1 - M2 + M3 + M6.",
        "**Recurrence: T(n) = 7T(n/2) + Theta(n^2) = Theta(n^log2 7) approx Theta(n^2.81)** — Master Theorem: n^log2(7) ≈ n^2.81 dominates n^2, so it beats naive Theta(n^3).",
        "**Worked 2×2 example:** A = [[1,2],[3,4]], B = [[5,6],[7,8]]. M1 = 65 · M2 = 35 · M3 = -2 · M4 = 8 · M5 = 24 · M6 = 22 · M7 = -30. C11 = 65 + 8 - 24 - 30 = 19 · C12 = -2 + 24 = 22 · C21 = 35 + 8 = 43 · C22 = 65 - 35 - 2 + 22 = 50. **Result [[19,22],[43,50]]** — same as direct multiplication, 7 multiplications instead of 8.",
        "**Strassen traps:** it is Theta(n^2.81), not O(n^2) — n^2 is only the addition work · sign slips in M3, M4, M6, M7 and C11, C22: write all 7 products first, verify one entry directly · n not a power of 2: pad with zero rows/columns · faster only for large n, naive wins on small matrices.",
        "**TSP Held-Karp DP — state:** g(i,S) = minimum cost starting from city i, visiting every city in set S exactly once, then returning to 0 (i not in S). g(i,S) = min over j in S of c[i,j] + g(j, S without j); base g(i, empty) = c[i,0]. Answer = g(0, {1,…,n-1}). **Time O(n^2 2^n), space O(n 2^n)** — still exponential, it only beats brute-force O(n!).",
        "**Worked example, 4 cities:** costs c: 0-1 = 10 · 0-2 = 15 · 0-3 = 20 · 1-2 = 35 · 1-3 = 25 · 2-3 = 30 (symmetric). Base: g(1,empty) = 10 · g(2,empty) = 15 · g(3,empty) = 20.",
        "**One city left:** g(1,{2}) = 35 + 15 = 50 · g(1,{3}) = 45 · g(2,{1}) = 45 · g(2,{3}) = 50 · g(3,{1}) = 35 · g(3,{2}) = 45. **Two left:** g(1,{2,3}) = min(35 + 50, 25 + 45) = 70 · g(2,{1,3}) = min(35 + 45, 30 + 35) = 65 · g(3,{1,2}) = min(25 + 50, 30 + 45) = 75.",
        "**Answer: g(0,{1,2,3}) = min(10 + 70, 15 + 65, 20 + 75) = 80.** **Tour 0→1→3→2→0**, cost 10 + 25 + 30 + 15 = **80** (reverse tour 0→2→3→1→0 also costs 80).",
        "**TSP traps:** never forget the return leg — base case is c[i,0], not 0 · DP does not make TSP polynomial · nearest-neighbour greedy is a heuristic, not the DP answer · the set S is part of the state: same city, different remaining set = different subproblem.",
      ]},
      { title: "Formulas and shortcuts", lines: [
        "Master Theorem T(n)=aT(n/b)+f(n): compare f(n) with n^(log_b a) — smaller → Θ(n^(log_b a)); equal → Θ(n^(log_b a)·log n); bigger + regularity → Θ(f(n)).",
        "Master examples: 2T(n/2)+n → Θ(n log n); 2T(n/2)+n² → Θ(n²); 3T(n/4)+n log n → n^(log₄3)=n^0.79, f bigger → Θ(n log n).",
        "Job sequencing: sort by profit descending, give each job the latest free slot on/before its deadline (2025 paper: B-A-C, profit 180).",
        "Fractional knapsack: sort by value/weight, take whole items then a fraction of the next (2025 paper: 60+40+(25/30)×70 = 158.33); 0/1 knapsack needs DP, greedy fails.",
        "Matrix chain split cost = left + right + p(i−1)·p(k)·p(j), fill by increasing length (2025 dims 5,10,3,12,4,50 → minimum 1354).",
        "Shortest paths: Dijkstra = non-negative weights only; Bellman-Ford = negative edges OK, relax all edges V−1 times, O(VE); Floyd-Warshall = all pairs, O(V³), intermediate vertex outermost.",
        "KMP: π[i] = longest proper prefix of pattern[0..i] that is also a suffix; on mismatch shift by π, text pointer never moves back → O(n+m), naive is O(nm).",
        "Bounds & ratios: comparison sort Ω(n log n), heap build O(n); vertex-cover approximation ratio 2; NP-complete proof = in NP + reduce 3-SAT TO the problem, never reverse.",
      ]},
      { title: "Traps", lines: [
        "Fractional knapsack greedy works; **0/1 knapsack greedy fails — use DP**",
        "Activity selection: earliest finish time for maximum number; profit version is different",
        "**Dijkstra fails with negative edges**, even without a negative cycle",
        "Master Theorem does not apply when a or b is not constant, or f(n) is not polynomially comparable",
        "Matrix chain: count **all three** dimensions in every multiplication; reconstruct the order by following split intervals, not by counting splits",
        "**NP-complete proof:** show the problem is in NP, then reduce 3-SAT **to** clique, not the reverse",
        "P ⊆ NP. TSP decision version is NP-complete; optimisation version is NP-hard",
      ]},
    ]
  },
  {
    id: "discrete",
    code: "M(CS)301",
    name: "Discrete Mathematics",
    short: "Discrete",
    examISO: "2027-01-15T14:00:00+05:30",
    papers: [
      { label: "2025 paper", url: "https://drive.google.com/file/d/1qJCm9KHhIq-8Y9c528eSZh2D3LdmNvps/view?usp=drivesdk" },
      { label: "2024 paper", url: "https://drive.google.com/file/d/1IIw69wTLp-dmNArdarwq9A7RY-E7qVlN/view?usp=drivesdk" },
    ],
    paperNote: "It is only 2 days after DAA — keep it ready in advance. Some 2024 questions were in figures, open the paper to see them.",
    topics: [
      {
        id: "recurrence-gf", name: "Recurrence + Generating Function", stars: 3,
        note: "The same recurrence came in both years, only the right side differs: 2 and 0. Make this solid.",
        questions: [
          "[2025 · 5] Solve by generating function: a_n − 7a_(n−1) + 10a_(n−2) = 2, a_0 = 3, a_1 = 3.",
          "[2024 · 8] Solve by generating function: a_n − 7a_(n−1) + 10a_(n−2) = 0, a_0 = 3, a_1 = 3.",
        ],
      },
      {
        id: "group", name: "Group Theory", stars: 3,
        questions: [
          "[2025 · 5] A group (G, *) is abelian if and only if (a*b)² = a²*b² — show this.",
          "[2024 · 5] Prove (ab)⁻¹ = a⁻¹b⁻¹ if and only if (ab)² = a²b².",
          "[2025 · 5] State and prove Lagrange's theorem.",
          "[2025 · 5] Intersection of two normal subgroups is also a normal subgroup — show this.",
          "[2025 · 5] If G is abelian, S = {p ∈ G : p = p⁻¹} is a subgroup — show this.",
          "[2024 · 7] Identity element and inverse are unique — prove this.",
          "[MCQ] If o(a) = 20, o(a⁴) = ? Cyclic group with 11 elements — how many generators?",
        ],
      },
      {
        id: "relation", name: "Relation", stars: 3,
        questions: [
          "[2025 · 5] On Z, R = {(a, b) : |a − b| ≤ 5}. Is it reflexive, symmetric, transitive or not?",
          "[2024 · 5] On Z, ρ = {(a, b) : a² + b² is a multiple of 2}. Is it reflexive, symmetric, transitive or not?",
        ],
      },
      {
        id: "logic", name: "Logic + Tautology", stars: 3,
        questions: [
          "[2025 · 5] Show the tautology: (p→q) ∧ (q→r) → (p→r).",
          "[2024 · 7] A statement is a tautology — show this (statement was in a figure).",
          "[2024 · 5] Truth table: (p→q) ∨ (p→r) ≡ p→(q∨r).",
          "[2025 · 5] Check the validity of the argument (the program/project/exam one).",
          "[2025 · 5] Converse, contrapositive, inverse: If a triangle is not isosceles, then it is not equilateral.",
          "[2025 · 5] Find the DNF: (p ∧ ¬(q ∧ r)) ∨ (p → q).",
          "[MCQ] Which statement is a contradiction? Writing a proposition in logic.",
        ],
      },
      {
        id: "graph", name: "Graph Theory", stars: 3,
        questions: [
          "[2025 · 5] Simple graph, n vertices, k components — show maximum edges (n−k)(n−k+1)/2.",
          "[2024 · 7] Edges of a complete graph (n vertices) are n(n−1)/2 — prove this.",
          "[2025 · 5] 12 edges, 6 vertices of degree 3, the rest degree less than 3 — minimum vertices?",
          "[2025 · 4] 2^n vertices, each vertex a subset of an n-size set, joined when intersection is exactly 2 — degree zero ones, maximum degree, components.",
          "[2025 · 6] What do we get from Kruskal's algorithm? Write the algorithm.",
          "[2024 · 8+8] Shortest path and distance by Dijkstra (graph was in the paper, twice).",
          "[2024 · 8+7] Find the incidence and adjacency matrix (graph was in the paper).",
          "[MCQ] Tree with 10 vertices — edges 9. Edges of K₂,₃ are 6. Cut-vertex, condition for bipartite graph.",
        ],
      },
      {
        id: "number-theory", name: "Number Theory: GCD, Mod, Prime", stars: 2,
        questions: [
          "[2025 · 5] If gcd(a, b) = 1 then gcd(a+b, a²−ab+b²) = 1 or 3 — prove this.",
          "[2024 · 5] Find u, v such that gcd(272, 179) = 272u + 179v.",
          "[2025 · 5] Positive integer solutions of 5x + 3y = 52.",
          "[2025 · 5] Prime numbers are infinite — show this.",
          "[2025 · 5] Show that 3^302 ≡ 4 (mod 5).",
          "[MCQ] When is a residue class an integral domain — n prime. lcm(8,20)=40 so gcd=4. Unit digit of 3^10?",
        ],
      },
      {
        id: "counting", name: "Counting + Pigeonhole", stars: 2,
        questions: [
          "[2025 · 5] How many integers between 1 and 1000 are neither perfect square nor perfect cube?",
          "[2025 · 5] Minimum points in a square of side 2 inches so that the distance between two points is less than 2 inches?",
          "[MCQ] Minimum people so that 4 have birthday on the same day of the week? Team of 3 from 8 people — C(8,3) = 56 ways.",
        ],
      },
      {
        id: "discrete-baaki", name: "Other", stars: 1,
        questions: [
          "[MCQ 2025] f(x) = |x|, f: R → R — injective, surjective, bijective, or none?",
          "[2024 · 5] Are permutations AB and BA equal or not, order of each (was in a figure).",
          "[2024 · 8+7] Two questions were in figures — you will have to open the paper.",
        ],
      },
    ],
    syllabus: [
      { title: "Module I: Set Theory", lectures: "11L", items: ["Types of relation, properties of binary relation", "Equivalence Relation", "Partial Ordering Relation and Posets", "Lattices", "Inclusion-Exclusion Principle", "Pigeon Hole Principle", "Generating functions", "Recurrence relations — solution by generating function method"] },
      { title: "Module II: Propositional Logic", lectures: "5L", items: ["Boolean Logic, Propositional Logic basics", "Well-formed formula, Logical Connectives", "Truth tables, Tautology, Contradiction", "Algebra of proposition, Logical Equivalence", "Normal Forms: DNF and CNF"] },
      { title: "Module III: Number Theory", lectures: "4L", items: ["Well-Ordering Principle", "Divisibility theory and properties", "Fundamental theorem of Arithmetic", "Prime and Composite Numbers", "GCD and Euclidean Algorithm", "Congruence, Residue Classes"] },
      { title: "Module IV: Algebraic Structures", lectures: "8L", items: ["Groups, Subgroups and Order", "Cyclic Groups, Cosets", "Lagrange's theorem", "Normal Subgroups", "Permutation Groups, Symmetric Groups", "Definition of Ring and Field"] },
      { title: "Module V: Graph Theory", lectures: "8L", items: ["Graph theory theorems (statement only)", "Digraphs, Weighted Graph", "Walk, Path, Circuit", "Connected/Disconnected, Bipartite, Complement, Regular, Complete Graph", "Adjacency and Incidence matrices", "Dijkstra's algorithm", "Tree, Binary Tree theorems", "Spanning Tree, Minimal Spanning Tree", "Kruskal's and Prim's Algorithm"] },
    ],
    // One-page sheet from ~/workspace/proactivity/daa-discrete-revision-sheets.md
    // (Discrete half), embedded verbatim in meaning.
    revision: [
      { title: "Do first (came both years)", lines: [
        "**1. Generating-function recurrence** — same recurrence both years: 2025 (5 marks, RHS 2), 2024 (8 marks, RHS 0)",
        "**2. Group theory proofs** — several 5-mark proofs both years; Lagrange 2025; identity/inverse uniqueness 2024 (7)",
        "**3. Relation reflexive/symmetric/transitive** — 5 marks both years, only relation changed",
        "**4. Logic tautology/validity/DNF** — both years",
        "**5. Graph theory** — edge-count proofs, Kruskal/Dijkstra, matrices, tree MCQs both years",
        "Also: number theory (2025 many 5-mark), counting/pigeonhole (2025)",
      ]},
      { title: "Formulas and shortcuts", lines: [
        "Recurrence aₙ−7aₙ₋₁+10aₙ₋₂=0, a₀=3, a₁=3: roots 2 and 5 → aₙ=4·2ⁿ−5ⁿ; with RHS 2, particular solution ½ → aₙ=(10/3)2ⁿ−(5/6)5ⁿ+½.",
        "Generating function: multiply by xⁿ, sum with A(x)=Σaₙxⁿ, solve for A(x), partial fractions, read the coefficient of xⁿ.",
        "Groups: subgroup order divides group order (Lagrange); o(aᵏ)=o(a)/gcd(o(a),k), e.g. o(a)=20 → o(a⁴)=20/gcd(20,4)=5; cyclic group of order n has φ(n) generators.",
        "Abelian test: (ab)²=a²b² for all a,b ⇔ abelian — expand abab=aabb, cancel a on the left and b on the right to get ba=ab.",
        "Relation check: reflexive (a,a) always? symmetric (a,b)⇒(b,a)? transitive (a,b),(b,c)⇒(a,c)? One counterexample kills a property (|a−b|≤5 fails transitive: 0~5, 5~10, 0≁10).",
        "Logic: p→q ≡ (¬p)∨q; contrapositive ¬q→¬p has the same truth; converse q→p and inverse ¬p→¬q are NOT equivalent.",
        "Graphs: Σdegrees = 2×edges; Kₙ has n(n−1)/2 edges; tree on n vertices has n−1 edges; Kₘ,ₙ has mn edges; bipartite ⇔ no odd cycle; Kruskal sorts edges, Prim grows one tree.",
        "Number theory & counting: gcd(a,b)·lcm(a,b)=a·b; Fermat a^(p−1)≡1 (mod p), e.g. 3³⁰² mod 5 = 3² = 4; pigeonhole — (k−1)×boxes+1 items force k in one box.",
      ]},
      { title: "Worked methods: Generating function + Lagrange + DNF/CNF", lines: [
        "Basis: Narula Semester 3 papers 2025 + 2024. Based on 2 papers, not a guarantee.",
        "**1. Generating function — same recurrence both years:** aₙ − 7aₙ₋₁ + 10aₙ₋₂, a₀=3, a₁=3. 2024 (8 marks) right side 0; 2025 (5 marks) right side 2.",
        "**Method in 5 steps:** (1) A(x)=Σaₙxⁿ. (2) Multiply the recurrence by xⁿ and sum over n≥2. (3) Replace shifted sums using A(x), keeping a₀,a₁ separate. (4) Solve for A(x), split into partial fractions. (5) 1/(1−cx)=Σcⁿxⁿ — read the coefficient of xⁿ.",
        "**Shifted sums first (they prevent most errors):** Σₙ≥₂aₙxⁿ = A(x)−3−3x · Σₙ≥₂aₙ₋₁xⁿ = x(A(x)−3) · Σₙ≥₂aₙ₋₂xⁿ = x²A(x).",
        "**Case RHS 0 (2024):** [A(x)−3−3x] − 7x[A(x)−3] + 10x²A(x) = 0, so A(x)(1−7x+10x²)=3−18x. Since 1−7x+10x²=(1−2x)(1−5x): A(x)=(3−18x)/((1−2x)(1−5x)) = 4/(1−2x) − 1/(1−5x). Check: 4(1−5x)−(1−2x)=3−18x ✓",
        "**Answer RHS 0: aₙ = 4·2ⁿ − 5ⁿ.** Check a₀=4−1=3, a₁=8−5=3, a₂=16−25=−9; recurrence 7a₁−10a₀=21−30=−9 ✓",
        "**Case RHS 2 (2025):** only the right sum changes: Σₙ≥₂2xⁿ = 2x²/(1−x). So A(x)(1−7x+10x²)=3−18x+2x²/(1−x), giving A(x)=(10/3)/(1−2x) − (5/6)/(1−5x) + (1/2)/(1−x).",
        "**Answer RHS 2: aₙ = (10/3)2ⁿ − (5/6)5ⁿ + 1/2.** Check a₀=10/3−5/6+1/2=3, a₁=20/3−25/6+1/2=3, a₂=40/3−125/6+1/2=−7; recurrence 7(3)−10(3)+2=−7 ✓",
        "**Fast recognition:** denominator (1−2x)(1−5x) means homogeneous part C₁2ⁿ+C₂5ⁿ (roots 2,5 from r²−7r+10=0). Constant RHS 2 adds constant particular solution: aₙ=k gives k−7k+10k=4k=2, so k=1/2 — that is the +1/2. Always test a₀,a₁,a₂ at the end.",
        "**GF traps:** Σₙ≥₂aₙ₋₁xⁿ is x(A(x)−a₀), not xA(x) — the shifted sum starts at a₁. Coefficient of 1/(1−2x) is 2ⁿ, not (−2)ⁿ. Do not drop the RHS geometric sum 2x²/(1−x) in the 2025 form.",
        "**2. Lagrange's theorem (2025, 5 marks — state and prove):** if G is a finite group and H a subgroup, then |H| divides |G|, and |G| = [G:H]·|H|, where [G:H] is the number of distinct left cosets.",
        "**Proof — cosets partition G:** left coset aH={ah : h∈H}. (1) Every coset has |H| elements: h↦ah is one-to-one by left cancellation and onto by definition. (2) Two cosets are equal or disjoint: if x∈aH∩bH then a∈bH, so aH⊆bH, and symmetrically bH⊆aH. (3) Cosets cover G: a∈aH since a=ae. So G is a disjoint union of [G:H] cosets of size |H| — counting gives |G|=[G:H]|H|, hence |H| | |G|. ∎",
        "**Corollaries, one line each:** order of any element a divides |G| (⟨a⟩ is a subgroup), so a^|G|=e. Prime-order group has no proper nontrivial subgroup, so it is cyclic and every non-identity element generates it. o(aᵏ)=o(a)/gcd(o(a),k) — paper example o(a)=20 gives o(a⁴)=20/gcd(20,4)=5. Cyclic group of order n has φ(n) generators — n=11 gives φ(11)=10.",
        "**Worked check:** G=Z₆ under addition, H={0,3}. Cosets: 0+H={0,3}, 1+H={1,4}, 2+H={2,5}. Three cosets of size 2: 6=3×2. Note 3+H={3,0}=0+H — cosets repeat; count only distinct ones.",
        "**Lagrange traps:** G must be finite. Converse is false: d | |G| does not guarantee a subgroup of order d (A₄, order 12, has no subgroup of order 6). Cosets aH are usually not subgroups unless a∈H — do not claim closure for a coset.",
        "**3. Logic DNF/CNF (DNF came 2025, 5 marks):** literal = variable or its negation. Minterm = AND of literals, each variable once, true in exactly one row. Maxterm = OR of literals, each variable once, false in exactly one row. DNF = OR of ANDs; CNF = AND of ORs. Principal DNF = OR of minterms of all true rows; principal CNF = AND of maxterms of all false rows.",
        "**Method:** (1) Remove → and ↔: p→q ≡ ¬p∨q; p↔q ≡ (p→q)∧(q→p). (2) Push negations in with De Morgan: ¬(p∧q)≡¬p∨¬q, ¬(p∨q)≡¬p∧¬q, ¬¬p≡p. (3) DNF: distribute AND over OR; CNF: distribute OR over AND. (4) Principal forms from the truth table: true rows give minterms, false rows give maxterms — in a maxterm write the literal that is false in that row (p false ⇒ write p; p true ⇒ write ¬p).",
        "**2025 question, corrected brackets:** the paper line is printed with a missing bracket, so this reading is corrected, not verbatim paper text. Read as (p ∧ ¬(q ∧ r)) ∨ (p → q). Simplify: p→q ≡ ¬p∨q and ¬(q∧r) ≡ ¬q∨¬r, giving (p∧(¬q∨¬r))∨¬p∨q. Cases: p false ⇒ ¬p true; p,q true ⇒ q true; p true, q false ⇒ ¬q true so p∧(¬q∨¬r) true. Every case true — it is a tautology (all 8 rows true).",
        "**Tautology answer:** simplest DNF and CNF = p∨¬p (constant true T). Principal DNF = OR of all 8 minterms: (p∧q∧r)∨(p∧q∧¬r)∨(p∧¬q∧r)∨(p∧¬q∧¬r)∨(¬p∧q∧r)∨(¬p∧q∧¬r)∨(¬p∧¬q∧r)∨(¬p∧¬q∧¬r). Principal CNF: no false rows, no maxterms — the empty AND, i.e. T. In the exam write the simplification and state tautology; give principal DNF only if asked for principal/full form.",
        "**Non-tautology example (p∧q)∨r:** true rows (p,q,r) = (0,0,1),(0,1,1),(1,0,1),(1,1,0),(1,1,1); false rows (0,0,0),(0,1,0),(1,0,0). Principal DNF: (¬p∧¬q∧r)∨(¬p∧q∧r)∨(p∧¬q∧r)∨(p∧q∧¬r)∨(p∧q∧r). Principal CNF: (p∨q∨r)∧(p∨¬q∨r)∧(¬p∨q∨r). Shorter forms: DNF is (p∧q)∨r itself; CNF by distribution is (p∨r)∧(q∨r).",
        "**Logic traps:** DNF/CNF contain only ∧,∨,¬ — any → left means unfinished. Principal form: every variable in every term ((p∧q)∨r is DNF, not principal DNF). Maxterm signs are reversed vs minterm — use the literal-false-in-that-row rule. Tautology principal CNF = T; contradiction principal DNF = F; do not invent terms. Contrapositive ¬q→¬p ≡ p→q; converse and inverse are not.",
        "**One-line revision:** GF — shifted sums, solve A(x), partial fractions, coefficient cⁿ from 1/(1−cx), test a₀,a₁,a₂. Lagrange — cosets equal-or-disjoint, each size |H|, so |G|=[G:H]|H|. DNF = OR of minterms of true rows; CNF = AND of maxterms of false rows, maxterm literals reversed.",
      ]},
      { title: "Traps", lines: [
        "Function vs one-one vs onto: every input exactly one output = function; different inputs never share output = one-one; every output used = onto",
        "Transitive fails with one chain counterexample; do not test only small values",
        "Identity and inverse uniqueness: assume two, show equal using associativity",
        "Normal subgroup: gHg^-1=H for all g; intersection proof must check closure, inverse, normality separately",
        "Degree sum is even; odd-degree vertices are even in number",
        "Mod arithmetic: reduce exponent using cycle/Fermat first, do not compute the huge power",
      ]},
    ]
  },
  {
    id: "os",
    code: "CS303",
    name: "Operating Systems",
    short: "OS",
    examISO: "2027-01-18T14:00:00+05:30",
    papers: [
      { label: "2026 paper", url: "https://drive.google.com/file/d/17J_8PAYtUpS445Ota7WDDETUs28CSq_l/view?usp=drivesdk" },
      { label: "2025 paper", url: "https://drive.google.com/file/d/1QFEMfFUx-_F0vRp7a5iLzS7ezbtgHjeX/view?usp=drivesdk" },
    ],
    paperNote: "In the old papers the code was CS401 (Sem 4). Only 2 papers were found — the repeat idea is from these only.",
    topics: [
      {
        id: "scheduling", name: "CPU Scheduling", stars: 3,
        note: "Scheduling numerical came in both years.",
        questions: [
          "[2025 · 5] P1–P5, burst 10, 1, 2, 1, 5, priority 3, 1, 3, 4, 2, all at time 0. Gantt chart, turnaround/waiting time for FCFS, SJF, non-preemptive priority, RR (quantum 1); least average waiting in which?",
          "[2026 · 6] Processes in a table: average turnaround and waiting time in RR (quantum 2) and SRTF. (Table was in the paper.)",
          "[2026 · 5] Compare SJF and SRTF.",
          "[2026 · 4+5] Multi-level feedback scheduling. List scheduling criteria.",
          "[2026 · 6] In RR, what happens if the time quantum is very small or very large?",
          "[2026 · 2+3] Define context switch. Preemptive vs non-preemptive.",
          "[2026 · 5] Explain different types of schedulers.",
          "[MCQ] In RR, when the quantum ends the process goes to the end of the ready queue.",
        ],
      },
      {
        id: "page-replacement", name: "Page Replacement + Virtual Memory", stars: 3,
        questions: [
          "[2025 · 5] Reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1, frames 3. Compare page faults of LRU, FIFO, OPTIMAL.",
          "[2025 · 10] Reference string 2, 7, 4, 7, 6, 1, 7, 6, 1, 2, 7, 2 — Optimal and LRU page faults. (Frames were not clear in the paper.)",
          "[2025 · 5] Instructions 89, 101, 212, 342, 421, 198, 287, 521, 101, 232, 376, 432, 543. 100 instructions in a page, frames 4. OPT and LRU page faults?",
          "[2026 · 5+5] Merits/demerits of virtual memory. Explain Belady's anomaly.",
          "[2025 · 5] Address translation of paging with diagram.",
          "[2025 · 5] 64 MB physical memory, 32-bit virtual address, page size 2 KB — page table size? Why is page size a power of 2?",
          "[MCQ] Demand paging, thrashing = high page fault rate.",
        ],
      },
      {
        id: "memory-allocation", name: "Memory Allocation: First / Best / Worst Fit", stars: 3,
        questions: [
          "[2025 · 6] Partitions 100, 500, 200, 300, 600 KB, processes 212, 417, 112, 426 KB. First-fit, best-fit, worst-fit placement — which is best?",
          "[2025 · 5] Holes 15K, 10K, 5K, 25K, 30K, 40K, processes 12K, 2K, 25K, 20K. Placement + internal/external fragmentation.",
          "[2026 · 5] Compare best fit and first fit.",
          "[2025 · short notes] Segmentation, Page table, Compaction, Working set model, Fragmentation — this same list came twice in one paper.",
        ],
      },
      {
        id: "semaphore", name: "Critical Section + Semaphore", stars: 3,
        note: "Semaphore came in both years.",
        questions: [
          "[2026 · 3+6+6] Define critical section. Access control mechanism. How do semaphores guarantee mutual exclusion?",
          "[2025 · 5] Basic requirements of a solution to the critical section problem?",
          "[2026 · 5] Explain semaphores with an example.",
        ],
      },
      {
        id: "process-thread", name: "Process, Thread, PCB", stars: 2,
        questions: [
          "[2026 · 2+3] Define process, process states with diagram.",
          "[2026 · 4+3+2] Thread vs process. Why is PCB needed? Define context switching.",
          "[2026 · 3+6] Explain forking. Orphan, zombie, daemon process.",
          "[MCQ] exec() replaces the process image. Threads share the same memory. Dispatcher gives CPU to a ready process.",
        ],
      },
      {
        id: "deadlock", name: "Deadlock + Banker's Algorithm", stars: 2,
        questions: [
          "[2025 · 5] What does the Need matrix represent in Banker's Algorithm?",
          "[2025 · 3] Resource graph P1 → R1 → P2 → R2 → P3 → R3 → P1 — deadlock or not?",
          "[2025 · 7] From the snapshot table, instances and Need matrix; safe state or not. (Table was in the paper.)",
          "[MCQ] Deadlock avoidance stops circular wait.",
        ],
      },
      {
        id: "disk-baaki", name: "Disk Scheduling + Other", stars: 1,
        questions: [
          "[2025 · 7] Disk queue 23, 89, 132, 42, 187, cylinders 0–199, head at 100. Head movement in FCFS, SSTF, SCAN, C-SCAN, LOOK?",
          "[2026 · 4+2] Shell and kernel. Process of booting.",
          "[2025 · 2] What are boot block and bad block?",
          "[MCQ] OS services through system calls. Time-sharing, batch OS. OS X hybrid kernel. Palm OS is not real-time.",
        ],
      },
    ],
    syllabus: [
      { title: "Module I", lectures: "4L", items: ["OS concepts and evolution", "Types of Operating System", "Structural overview, OS services"] },
      { title: "Module II", lectures: "8L", items: ["Process concept, process states, PCB", "Process scheduling, co-operating/independent/suspended process", "Threads: overview, benefits, user/kernel level threads", "CPU scheduling criteria, preemptive vs non-preemptive", "FCFS, SJF, SRTF, RR, priority, multilevel queue/feedback", "Real Time scheduling: RM and EDF", "IPC: Message passing, thread models"] },
      { title: "Module III", lectures: "8L", items: ["Critical section problem, synchronization hardware", "Peterson's Solution", "Producer Consumer Problem, Semaphores", "Reader's & Writer Problem, Dining Philosopher", "Monitors"] },
      { title: "Module IV", lectures: "4L", items: ["Deadlock definition, necessary/sufficient conditions", "Deadlock prevention", "Deadlock avoidance: Banker's algorithm", "Deadlock detection and recovery"] },
      { title: "Module V", lectures: "6L", items: ["Logical vs physical address space, swapping", "Contiguous memory allocation, paging, segmentation, TLB", "Virtual Memory, demand paging", "Page replacement: FCFS, LRU, Optimal", "Thrashing, Working set model"] },
      { title: "Module VI", lectures: "6L", items: ["I/O Hardware: polling, interrupts, DMA, caching, buffering", "Disk structure, disk scheduling: FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK", "Disk reliability, formatting, boot block, bad blocks", "File concept, access methods, directory structure", "UNIX file structure, allocation methods, free-space management"] },
    ],
    // One-page sheet from ~/workspace/proactivity/os-ai-iot-revision-sheets.md
    // (OS section only), embedded verbatim in meaning.
    revision: [
      { title: "Do first", lines: [
        "**CPU scheduling numericals** — both papers, 5–6 marks each",
        "**Page replacement (LRU / FIFO / Optimal)** — 2025 three sets, 5–10 marks",
        "**First fit / Best fit / Worst fit** — 2025 two numericals, 2026 compare",
        "**Critical section + semaphore** — both papers, up to 3+6+6 marks",
        "**Virtual memory, Belady's anomaly, paging** — 2025 + 2026, 5+5 marks",
      ]},
      { title: "Formulas and shortcuts", lines: [
        "**Turnaround = Completion − Arrival; Waiting = Turnaround − Burst.** Arrival 0 for all: waiting = start time.",
        "2025 scheduling answer: average waiting — **FCFS 9.6, SJF 3.2, Priority 8.2, RR (q=1) 5.4.** SJF is lowest.",
        "Page faults, string 1,2,3,2,4,1,3,2,4,1 with 3 frames: **FIFO 6, Optimal 5, LRU 9.**",
        "Allocation: **First fit** = first hole that fits; **Best fit** = smallest hole that fits; **Worst fit** = largest hole.",
        "Semaphore: **wait/P decrements, signal/V increments;** mutex initialised to 1 gives mutual exclusion.",
        "**Need (Banker's) = Maximum − Allocation.** Safe state = an order exists where every process can finish.",
        "Disk head movement (2025 queue 23, 89, 132, 42, 187; cylinders 0–199; head 100, moving toward higher cylinders): **FCFS 421, SSTF 273, SCAN 275, C-SCAN 387, LOOK 251.**",
      ]},
      { title: "Worked numericals: Scheduling + Page replacement", lines: [
        "Based on the 2025 paper. Not a guarantee.",
        "**Formulas first:** Turnaround = Completion − Arrival; Waiting = Turnaround − Burst.",
        "**1. Scheduling (2025):** all arrive at 0 — P1 burst 10 priority 3, P2 burst 1 priority 1, P3 burst 2 priority 3, P4 burst 1 priority 4, P5 burst 5 priority 2. Smaller priority number = higher priority here.",
        "**FCFS** order P1, P2, P3, P4, P5 — average waiting **9.6**.",
        "**SJF** order P2, P4, P3, P5, P1 — average waiting **3.2**.",
        "**Priority** order P2, P5, P1, P3, P4 — average waiting **8.2**.",
        "**Round Robin (quantum 1)** — average waiting **5.4**.",
        "**Answer: SJF minimum, 3.2.** Order: SJF 3.2 < RR 5.4 < Priority 8.2 < FCFS 9.6.",
        "**Scheduling traps:** waiting is not completion (subtract burst; arrival 0 means waiting = start time for non-preemptive order). Priority 1 is highest here — read the paper's rule first. In Round Robin, a process finishing inside its quantum does not rejoin the queue.",
        "**2. Page replacement (2025):** reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 with 3 frames — **FIFO 6 faults, LRU 9 faults, Optimal 5 faults.**",
        "**Trap:** LRU does not always beat FIFO — on this string LRU (9) is worse than FIFO (6). Never assume; simulate frame by frame.",
        "**3. Instruction string (2025):** 89, 101, 212, 342, 421, 198, 287, 521, 101, 232, 376, 432, 543 with page size 100 → pages 0, 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5. With 4 frames: **Optimal 7 faults, LRU 9 faults.**",
        "**Trap:** convert instructions to page numbers first (divide by page size), then run the replacement algorithm on the page string.",
      ]},
      { title: "Traps", lines: [
        "Priority: **smaller number = higher priority** in the 2025 paper. Read the paper's rule first.",
        "**LRU can give more faults than FIFO** on some strings. Never assume LRU always wins.",
        "Belady's anomaly: more frames can mean more faults — **only for FIFO**, not LRU/Optimal.",
        "RR quantum too small = context-switch overhead; too large = behaves like FCFS.",
        "Critical section solution needs all three: **mutual exclusion, progress, bounded waiting.**",
      ]},
    ]
  },
  {
    id: "ai",
    code: "CS304",
    name: "Advanced Artificial Intelligence",
    short: "AI",
    examISO: "2027-01-20T14:00:00+05:30",
    papers: [
      { label: "2025 paper", url: "https://drive.google.com/file/d/13ky_KmEL9TWdPVU_8FKen4natNBJo2Jl/view?usp=drivesdk" },
    ],
    paperNote: "Only 1 paper was found (old code CS501). The topic that came again and again in that one paper is kept on top.",
    topics: [
      {
        id: "astar", name: "A* Search", stars: 3,
        note: "Came at 3 places in one paper. This first.",
        questions: [
          "[2025 · 4+3+3] A* search with diagram. Heuristic function with example. Why is A* optimal?",
          "[2025 · 5] A* evaluation tree — g(n), h(n), f(n) of every node, how is the optimal path chosen?",
          "[2025 · 5] Discuss A* and AO* algorithm, write observations also.",
          "[2025 · 5] Graph S→A (5), S→B (2), A→C (4), B→C (6) — shortest path to C by Uniform Cost Search, every step.",
          "[MCQ] h(n) = estimated cost of the cheapest path to the goal. Blind search = uninformed. BFS optimal when step costs are equal.",
        ],
      },
      {
        id: "state-space", name: "State Space + 8-Puzzle", stars: 3,
        note: "Came at 2 places in the paper.",
        questions: [
          "[2025 · 5] Concept of state space search. Representing a problem in state space, with example.",
          "[2025 · 1+4] State space tree of 8-Puzzle — initial 2 8 3 / 1 6 4 / _ 7 5, goal 1 2 3 / 8 _ 4 / 7 6 5.",
          "[2025 · 5] Uniform Cost Search: S→A(2), B(4); A→C(7), D(3); B→E(2); E→G(3). Path from S to G, priority queue at every step, total cost.",
          "[MCQ] Problem = initial state + goal test + intermediate states.",
        ],
      },
      {
        id: "peas", name: "PEAS + Agent", stars: 3,
        note: "Came in MCQ and long question both.",
        questions: [
          "[2025 · 5] PEAS framework. Design PEAS for Robotic Vacuum Cleaner, Online Shopping Recommendation Agent, Chess Playing Agent.",
          "[MCQ] PEAS = Performance, Environment, Actuators, Sensors. Agent architecture = Perception–Action cycle.",
        ],
      },
      {
        id: "nlp", name: "NLP", stars: 3,
        note: "Came in long question and short note both.",
        questions: [
          "[2025 · 5+5+5] NLP pipeline in detail. Steps: Morphological, Syntactic, Semantic, Discourse Integration, Pragmatic Analysis. At least 5 applications.",
          "[2025 · short note 5] Morphological, Syntactic and Semantic Analysis in NLP.",
        ],
      },
      {
        id: "csp-baaki", name: "CSP, Logic, Learning, Other Search", stars: 2,
        questions: [
          "[2025 · 5+5+5] Define CSP. Backtracking and forward checking. AC-3 algorithm and applications.",
          "[2025 · short notes] BFS vs DFS; First Order Predicate Logic; Particle Swarm Optimization; Supervised, Unsupervised, Reinforcement Learning.",
          "[2025 · 5+5] Iterative Deepening Search and advantages. Bayesian Belief Networks and advantages.",
          "[MCQ] Supervised learning, backpropagation, simulated annealing, hierarchical clustering.",
        ],
      },
    ],
    syllabus: [
      { title: "Module 1: Basics of AI", lectures: "6L", items: ["AI overview: problems, technique, Tic-Tac-Toe problem", "Intelligent Agents: environment, structure, goal/utility/learning agents", "Learning: inductive, decision trees, explanation based, relevance, neural net, genetic"] },
      { title: "Module 2: Searching Algorithms", lectures: "14L", items: ["State space search, production system, CSP", "Uniform search: BFS, DFS, depth limited, bidirectional", "Greedy best-first search, A* search", "Local search: hill climbing, simulated annealing, local beam, genetic algorithms", "Local search for CSP", "Adversarial search: minimax, alpha-beta pruning, iterative deepening"] },
      { title: "Module 3: Knowledge & Reasoning", lectures: "12L", items: ["Knowledge representation issues and approaches", "Predicate logic: facts, instant/ISA, resolution, natural deduction", "Rules: procedural vs declarative, logic programming, forward/backward reasoning", "Probabilistic reasoning: Bayesian networks, Dempster Shafer, Fuzzy sets/logics"] },
      { title: "Module 4: Fields of AI", lectures: "4L", items: ["NLP: syntactic, semantic, discourse, pragmatic processing", "Expert Systems: domain knowledge, shells, knowledge acquisition", "Basic knowledge of Python"] },
    ],
    // One-page sheet from ~/workspace/proactivity/os-ai-iot-revision-sheets.md
    // (AI section only), embedded verbatim in meaning.
    revision: [
      { title: "Do first", lines: [
        "**A* search** — asked 3 times in the 2025 paper (4+3+3, 5, 5 marks)",
        "**State space + 8-puzzle** — 2 questions, 5 + 1+4 marks",
        "**NLP pipeline and analysis levels** — 5+5+5 marks + 5-mark short note",
        "**PEAS framework + agents** — 5 marks + MCQ",
        "**Uniform Cost Search numerical** — 2 questions, 5 marks each",
      ]},
      { title: "Formulas and shortcuts", lines: [
        "**A*:** f(n) = g(n) + h(n). g = cost so far, h = estimated cost to goal. Expand smallest f first.",
        "A* is optimal when h never overestimates (admissible heuristic).",
        "**UCS** = expand smallest path cost g first.",
        "UCS tree answer: S→B→E→G, total cost 9 (4+2+3).",
        "**PEAS** = Performance measure, Environment, Actuators, Sensors.",
        "NLP levels in order: Morphological → Syntactic → Semantic → Discourse → Pragmatic.",
        "BFS is optimal only when all step costs are equal; blind search = uninformed search.",
        "CSP: backtracking + forward checking; AC-3 removes values with no support in a neighbour.",
      ]},
      { title: "Ready answers: UCS + A* + PEAS + NLP", lines: [
        "**Based on 1 past paper (2025, old code CS501). Not a guarantee.**",
        "**UCS one line:** Uniform Cost Search always expands the node with the smallest path cost g(n) from the start. It is optimal when all step costs are positive.",
        "**UCS tree (2025, 5 marks):** S→A (2), S→B (4); A→C (7), A→D (3); B→E (2); E→G (3). Find S to G.",
        "**UCS tree queue:** Expand S (0) → A:2, B:4 · Expand A (2) → B:4, D:5, C:9 · Expand B (4) → D:5, E:6, C:9 · Expand D (5) → E:6, C:9 · Expand E (6) → C:9, G:9 · Expand C (9), then G (9) — goal reached.",
        "**UCS tree answer: S → B → E → G, total cost = 4 + 2 + 3 = 9.**",
        "**UCS tree trap:** forgetting the S→B edge (4) gives 2 + 3 = 5, which is wrong — always add every edge on the path. D (g=5) is expanded before E (g=6) even though D is a dead end; UCS does not know that in advance.",
        "**UCS graph (2025, 5 marks):** S→A (5), S→B (2), A→C (4), B→C (6). Shortest path S to C.",
        "**UCS graph steps:** Expand S → queue A:5, B:2 · Expand B first (g=2) → queue A:5, C:8 · Expand A (g=5): C via A costs 5+4=9, worse than 8, so C stays 8 · Expand C (g=8) — goal.",
        "**UCS graph answer: S → B → C, total cost = 2 + 6 = 8** (S→A→C = 9 loses).",
        "**UCS trap:** UCS is not BFS. BFS counts edges (both paths have 2 edges); UCS counts cost. BFS is optimal only when all step costs are equal.",
        "**A* definition:** A* is a best-first search that expands the node with the smallest **f(n) = g(n) + h(n)**, where g(n) = actual cost from start to n, and h(n) = heuristic estimate of cost from n to goal.",
        "**A* steps (write these 5):** 1) Put start node in OPEN list with f = g + h. 2) Pick the node with smallest f from OPEN; move it to CLOSED. 3) If it is the goal, stop and trace back the path. 4) Generate its successors; for each, compute g, h, f — if a successor is already seen with a smaller g, keep the smaller one. 5) Repeat from step 2 until goal is expanded or OPEN is empty.",
        "**Why A* is optimal:** if h(n) never overestimates the true remaining cost (admissible heuristic), the first time A* expands the goal, its g is the cheapest possible path cost. Overestimating h can make A* return a costlier path.",
        "**A* worked example (practice graph):** edges S→A 1, S→B 4, A→B 2, A→G 6, B→G 3. Heuristic h(S)=5, h(A)=4, h(B)=2, h(G)=0.",
        "**A* example steps:** Expand S, f=0+5=5 → OPEN A: 1+4=5, B: 4+2=6 · Expand A, f=5 → B: min(6, 3+2=5)=5, G: 7+0=7 · Expand B, f=5 (via A, g=3) → G: min(7, 6+0=6)=6 · Expand G, f=6 — goal.",
        "**A* example answer: S → A → B → G, cost = 1 + 2 + 3 = 6.** B was first reached with g=4 (direct) and later improved to g=3 (via A) — always keep the smaller g.",
        "**A* vs AO* (2025, 5 marks):** A* = OR graph, one path to goal is enough; AO* = AND-OR graph, a node may need all subproblems solved together. A* chooses the node with smallest f = g + h; AO* chooses the best partial solution graph and revises costs upward. A* is used for path finding and the 8-puzzle; AO* for problem decomposition and game/problem solving with subgoals. Both are optimal when h is admissible.",
        "**A* trap:** h(n) is an estimate, not the real cost. Writing “h = actual cost to goal” loses marks.",
        "**PEAS definition:** PEAS describes an agent's task environment before designing the agent: **P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors. Sensors take input from the environment; actuators act on it. Do not swap them.",
        "**PEAS — Robotic Vacuum Cleaner:** Performance: cleanliness, area covered, time taken, battery used, no damage · Environment: room, floor, furniture, dirt, stairs · Actuators: wheels/motors, suction, brushes · Sensors: dirt sensor, bump sensor, cliff sensor, camera, battery level.",
        "**PEAS — Online Shopping Recommendation Agent:** Performance: clicks, purchases, user satisfaction, relevant suggestions · Environment: website/app, product catalogue, user history, other users · Actuators: display of recommendations, ranking, offers/notifications · Sensors: clicks, searches, cart actions, ratings, browsing history.",
        "**PEAS — Chess Playing Agent:** Performance: win/loss/draw, rating, moves quality · Environment: chess board, opponent, clock · Actuators: move display / robotic arm moving pieces · Sensors: board position input, opponent's move, time remaining.",
        "**PEAS closing line:** a good PEAS description makes the agent's goal measurable (P), bounds its world (E), and fixes how it senses (S) and acts (A) — the agent program is designed only after this.",
        "**NLP definition:** Natural Language Processing lets computers understand and generate human language. Text passes through five analysis levels, in this fixed order: **Morphological → Syntactic → Semantic → Discourse → Pragmatic**.",
        "**NLP 1. Morphological:** breaks words into smallest meaning units (morphemes); finds root + suffix. Example “The cats are running.”: cats = cat + s (plural), running = run + ing.",
        "**NLP 2. Syntactic:** checks grammar/structure; builds parse tree. Example: “The cats” = noun phrase, “are running” = verb phrase.",
        "**NLP 3. Semantic:** finds literal meaning of words/sentence; removes ambiguity. Example: cats (animals) are moving fast — not “cat” as a machine part.",
        "**NLP 4. Discourse:** connects sentences; resolves references across sentences. Example: “They are fast.” → “They” = the cats.",
        "**NLP 5. Pragmatic:** understands intent in context, beyond literal words. Example: “Can you open the window?” = a request, not a yes/no question.",
        "**NLP short note (3 levels):** Morphological = word structure, Syntactic = sentence grammar, Semantic = literal meaning — one example line each, as above.",
        "**NLP applications (write any 5):** machine translation (Google Translate); chatbots and virtual assistants (Siri, Alexa); sentiment analysis of reviews/social media; spam filtering and email classification; speech recognition and text-to-speech; search engines and question answering; text summarisation.",
        "**NLP trap:** order matters — semantic before syntactic, or pragmatic before discourse, is marked wrong. Remember: **M**orphology (word) → **S**yntax (grammar) → **S**emantics (meaning) → **D**iscourse (sentences together) → **P**ragmatics (intent).",
        "**Last 5 minutes:** A*: f = g + h, expand smallest f, optimal if h never overestimates · UCS: expand smallest g; tree S→B→E→G = **9**, graph S→B→C = **8** · PEAS: Performance, Environment, Actuators, Sensors — sensors in, actuators out · NLP order: Morphological → Syntactic → Semantic → Discourse → Pragmatic.",
      ]},
      { title: "Traps", lines: [
        "A* vs AO*: A* is for OR graphs (one path), AO* is for AND-OR graphs (subproblems together).",
        "h(n) is an estimate, not the real cost. Overestimating h can break A* optimality.",
        "State space answer needs all four: initial state, actions/operators, goal test, path cost.",
        "PEAS: sensors take input, actuators act on the environment. Do not swap them.",
        "Supervised learning maps inputs to desired outputs; neural network learning uses backpropagation.",
      ]},
    ]
  },
  {
    id: "iot",
    code: "EC(CS)301",
    name: "Internet of Things",
    short: "IoT",
    examISO: "2027-01-22T14:00:00+05:30",
    papers: [],
    paperNote: "No old IoT paper was found in the college Drive. The old EC(CS)301 papers are of Digital Logic, not IoT — so they are not shown here. The syllabus is below; study from it and keep ticking.",
    topics: [],
    syllabus: [
      { title: "Module I", lectures: "7L", items: ["IoT fundamentals: vision, convergence, applications", "Future Internet Technologies, Infrastructure, Networks", "Design, development, security challenges"] },
      { title: "Module II", lectures: "6L", items: ["Wireless Sensor Network", "Wireless medium access issues, MAC protocol", "Routing protocols", "Sensor deployment, node discovery", "Data aggregation and dissemination"] },
      { title: "Module III", lectures: "7L", items: ["IoT and M2M: definitions, value chains", "M2M to IoT architectural overview", "Design principles, capabilities, standards"] },
      { title: "Module IV", lectures: "7L", items: ["IoT Architecture Reference Model", "Functional, Information, Deployment views"] },
      { title: "Module V", lectures: "5L", items: ["Arduino and Raspberry Pi introduction", "Cloud Computing, Fog Computing", "Connected Vehicles, Smart Cities data aggregation", "Industry IoT: Future Factory, Brownfield, Smart Objects", "Healthcare, smart home applications"] },
      { title: "Module VI", lectures: "4L", items: ["IoT Privacy, Security and Governance", "Trust in IoT data platforms", "First steps of a secure platform, Smartie approach"] },
    ],
    // IoT sheet from ~/workspace/proactivity/os-ai-iot-revision-sheets.md
    // (IoT section), verbatim. No past paper exists for IoT: syllabus
    // modules only, no repeat counts, no marks estimate, and the old
    // EC(CS)301 Digital Logic papers are never shown as IoT papers.
    revision: [
      { title: "Do first (syllabus modules, by lecture weight)", lines: [
        "Module I — IoT fundamentals, vision, applications, design/security challenges (7L)",
        "Module III — M2M vs IoT, value chains, architecture principles (7L)",
        "Module IV — IoT reference model and reference architecture views (7L)",
        "Module II — Wireless sensor networks, MAC and routing protocols, data aggregation (6L)",
        "Module V — Arduino/Raspberry Pi, cloud/fog, smart city, healthcare, smart home (5L)",
      ]},
      { title: "Key points to revise", lines: [
        "IoT vs Internet: things with sensors/actuators connected and exchanging data, not only people/devices browsing.",
        "WSN basics: sensor nodes, deployment, node discovery, data aggregation and dissemination.",
        "MAC protocol decides who transmits when; routing protocol decides the path data takes.",
        "M2M = machine-to-machine communication; IoT is the wider system built on it with applications and value chains.",
        "Reference architecture views: Functional, Information, and Deployment & Operational (where things sit + how it runs).",
        "Arduino = microcontroller board for sensing/control; Raspberry Pi = small computer for heavier processing.",
        "Cloud = remote servers; Fog = processing near the devices, less delay.",
        "Module VI — privacy, security and governance: trust, secure platforms, smart-city data protection (4L).",
      ]},
      { title: "Ready answers: MAC vs routing, M2M vs IoT & Module VI security", lines: [
        "**Syllabus-based revision only — no IoT past paper found yet. Old EC(CS)301 papers are Digital Logic, not IoT, so no repeat count or marks estimate is shown. The R25 syllabus names MAC and routing protocols in general, not specific protocols such as MQTT or CoAP, so those are not presented here as syllabus topics.**",
        "**MAC vs routing — the one distinction:** MAC protocol decides who transmits, and when; routing protocol decides which path data takes. Exam line: **MAC = when to speak; routing = where to forward.**",
        "**MAC problem:** two nodes sending together cause collision and wasted energy; idle listening also drains battery. **Routing problem:** many hops to the sink, so the next hop must be chosen; node death breaks paths, so energy-aware routes are needed.",
        "**MAC families (concept-level explanation):** contention-based — nodes compete for the channel and typically listen before sending, backing off on collision; simple and flexible, but collisions and idle listening waste energy. Schedule-based — time is divided into slots and each node sends only in its slot, which avoids contention collisions (needs synchronisation); nodes sleep outside their slot.",
        "**Why WSN MAC is special:** battery is the limit. Biggest energy wastes: idle listening, collisions, overhearing others' packets, control-packet overhead. A good WSN MAC lets nodes sleep most of the time.",
        "**Routing families (concept-level explanation):** flat — all nodes equal, data moves hop by hop toward the sink. Hierarchical / cluster-based — cluster heads collect member data, aggregate it, forward one summary, saving energy. Data-centric — ask for data by attribute (“temperature > 40 in Zone A”), not by node address. Location-based — use node position to forward toward the sink region.",
        "**Energy-aware routing rule:** shortest path is not always best — repeatedly using one node kills it and splits the network.",
        "**WSN pieces:** sensor deployment = where nodes are placed (planned grid vs random drop) · node discovery = a new node finds neighbours and joins · data aggregation = combine many readings into one summary near the source, less traffic and energy · data dissemination = spread queries/commands from sink to nodes · sink / base station = collects all data and connects the WSN to the outside network.",
        "**M2M vs IoT:** M2M is machine-to-machine communication — one machine talking to another, often closed or point-to-point, e.g. a meter sending a reading to a utility server. IoT is the wider system: things + people + applications + value chains, open and internet-scale, data reused by many applications, e.g. a smart-city platform where meters, traffic and lights share data for many services.",
        "**M2M vs IoT syllabus angle:** M2M value chains vs IoT value chains, emerging industrial structure, global value chain and information monopolies; IoT architecture design principles, needed capabilities and standards considerations. **Trap: M2M is not the whole IoT — M2M is the communication part inside the bigger IoT system.**",
        "**Reference-model views (Module IV — three named views):** Functional view = what the system does (sensing, communication, data management, application functions). Information view = what data exists, its structure and flow. Deployment & Operational view = deployment is where things sit (devices, gateways, cloud) and operational is how it runs (management, monitoring, lifecycle) — two aspects of one combined view.",
        "**Reference-model skeleton:** definition → why a reference model (interoperability, standards) → the three named views, one line each → one smart-home or smart-city example mapped to the views.",
        "**Module VI — why IoT security is harder:** huge number of cheap devices, weak passwords, no updates, physical access to devices, and data about people's homes, health and location.",
        "**Privacy issues:** always-on sensing reveals habits; smart-city data can identify a person even after names are removed; consent is unclear when sensors are in public places.",
        "**Security issues:** device hijacking (botnets), data interception, fake data injection, unauthorised access to actuators such as locks and vehicles.",
        "**Governance:** who owns the data, who may use it, rules and laws, and accountability when a system acts wrongly.",
        "**Trust in IoT data platforms for smart cities:** citizens and departments share one platform only if data use is transparent, access is controlled, and misuse is auditable.",
        "**First steps towards a secure platform (concept-level explanation):** unique identity per device, authentication, encryption in transit, least-privilege access, secure updates, monitoring/logging, and privacy by design (collect minimum data).",
        "**Data aggregation + security link:** aggregating near the source sends summaries, not raw personal data — less exposure, less traffic. But the aggregator becomes a high-value target; protect it first.",
        "**Smartie Approach:** named in the syllabus as an approach for secure, trusted smart-city IoT — present it under steps towards a secure platform with trust + privacy + governance together; do not invent detailed steps not taught in class.",
        "**Module VI one line:** Privacy = people's data and consent. Security = stopping attacks. Governance = rules, ownership, accountability. All three together, not security alone.",
        "**Traps:** MAC ≠ routing (when to transmit vs which path) · M2M ≠ whole IoT · cloud ≠ fog (fog processes near devices with low delay, cloud is remote servers) · Arduino ≠ Raspberry Pi (Arduino is a microcontroller board for sensing/control, Pi is a small computer for heavier processing) · aggregation ≠ compression (it combines readings into a summary to save energy and bandwidth) · old EC(CS)301 Digital Logic papers ≠ IoT PYQs.",
        "**Syllabus-based answer skeletons — IoT vs Internet:** define both → things with sensors/actuators vs people/devices browsing → convergence and vision (Module I) → applications → challenges (design, development, security).",
        "**Syllabus-based answer skeletons — design/security challenges:** scale, heterogeneity, energy, interoperability, security/privacy — one line and one example each.",
        "**Syllabus-based answer skeletons — WSN architecture:** nodes → cluster/sink → gateway → user; then MAC, routing and aggregation in that order.",
        "**Syllabus-based answer skeletons — value-creation applications (pick 3):** Arduino/Pi, cloud/fog, connected vehicles, smart city, future factory, healthcare, smart home — for each: sensors → data → decision → value.",
      ]},
      { title: "Traps", lines: [
        "Do not present Digital Logic papers (old EC(CS)301 code) as IoT past papers. They are a different subject.",
        "MAC protocol and routing protocol solve different problems. Do not mix them in one answer.",
        "Cloud and fog are not the same: fog works close to the device, cloud works far away.",
        "M2M is not the whole IoT: M2M is device-to-device communication, IoT adds applications, data and value chains on top.",
        "No marks or repeat claim can be made for IoT until a real IoT paper is found.",
      ]},
    ],
  },
];


// Checked Hindi one-shot revision videos (31 Dec 2026,
// ~/workspace/proactivity/lastdaypadhai-oneshot-videos.md). One main video
// per subject. These are long, so each lists only the chapters worth
// watching on the last day; gaps are labelled honestly instead of calling
// any video complete.
export interface VideoInfo {
  title: string;
  duration?: string;
  url: string;
  watch: string[];
  gap?: string;
  extra?: { label: string; url: string }[];
}

export const VIDEOS: Record<string, VideoInfo> = {
  coa: {
    title: "COA one-shot — KnowledgeGATE (Hindi)",
    duration: "5h 55m",
    url: "https://www.youtube.com/watch?v=DsK35f8wyUw",
    watch: ["Cache + memory hierarchy", "Pipeline + hazards", "IEEE 754", "Instruction format + addressing modes"],
    gap: "Not in the video: CPI / MIPS / Amdahl, Flynn, VLIW. Do those from the Solved tab and this sheet.",
  },
  daa: {
    title: "DAA one-shot — KnowledgeGATE (Hindi)",
    duration: "9h 23m",
    url: "https://www.youtube.com/watch?v=z6DY_YSdyww",
    watch: ["Recurrence + Master Theorem", "Job sequencing + knapsack", "Shortest paths (Dijkstra, Floyd-Warshall, Bellman-Ford)", "Asymptotic notation"],
    gap: "Practice from past questions instead: matrix chain, KMP, and the clique NP-complete proof.",
  },
  discrete: {
    title: "Discrete Maths one-shot — KnowledgeGATE (Hindi)",
    duration: "6h 47m",
    url: "https://www.youtube.com/watch?v=3zOtLEeHygg",
    watch: ["Group theory", "Relation", "Logic + tautology", "Graph theory"],
    gap: "Weak in the video: recurrence by generating function (came both years) and number theory. Use the two short videos below for recurrence.",
    extra: [
      { label: "Recurrence supplement 1 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=vxExcsdey6w" },
      { label: "Recurrence supplement 2 — GATE Wallah (Hindi) ↗", url: "https://www.youtube.com/watch?v=JhvNvTzRAm0" },
    ],
  },
  os: {
    title: "OS one-shot — KnowledgeGATE (Hindi)",
    duration: "6h+",
    url: "https://www.youtube.com/watch?v=xw_OuOhjauw",
    watch: ["CPU scheduling", "Page replacement + virtual memory", "Critical section + semaphore", "Deadlock + Banker's algorithm", "Disk scheduling"],
  },
  ai: {
    title: "AI one-shot — 5 Minutes Engineering (Hindi)",
    duration: "5h 10m",
    url: "https://www.youtube.com/watch?v=y39OlGrVFD8",
    watch: ["A* search", "State space + 8-puzzle", "PEAS + agents", "NLP pipeline", "CSP"],
    gap: "Based on 1 past paper only — A* came three times in it, so watch that chapter first.",
  },
  iot: {
    title: "IoT one-shot (Hindi)",
    url: "https://www.youtube.com/watch?v=g1N7yQc0I5w",
    watch: ["IoT fundamentals", "Wireless sensor networks", "IoT architecture", "Arduino + Raspberry Pi"],
    gap: "Careful: this video follows the SBTE Bihar syllabus, not Narula's. Match every chapter against the Syllabus tab — do not treat it as complete.",
  },
};
