// Exam content for Narula CSE Sem 3, in simple English.
// Sources: college Drive PYQ papers sorted topic-wise (2024/2025, OS 2025/2026),
// COA solved-numericals + Module 1 revision sheets, and the R25 syllabus PDF
// uploaded by the student. Repeat stars = how the topic appeared in past
// papers. That is a past-paper count, never a guarantee.
// Structure is college -> branch -> semester -> subjects so other
// colleges/semesters can be added later without UI changes.

import type { SheetSection, VideoInfo } from "@space/server/data/schedule-data";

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

/** One verified syllabus-module checklist row. Null/absent means
 *  the module list is not verified for that subject — the UI must
 *  show the honest line, never invent rows from other content. */
export interface VerifiedSyllabusModule {
  id: string;
  number: number;
  title: string;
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

export const COLLEGE = "Narula Institute of Technology";
export const BRANCH_SEM = "CSE · 3rd Semester";

/** Lightweight subject index kept on the phone: enough for the home hero,
 * exam list, progress and calendar. Full subject content (topics, PYQs,
 * syllabus, revision, video) is fetched on demand via the getSubject
 * action, so first load does not download every subject. */
export interface SubjectMeta {
  id: string;
  code: string;
  name: string;
  short: string;
  examISO: string;
  total: number;
  label: "topics" | "syllabus points";
  /** Every topic in study order, most important first, from the
   * counted past papers (IoT: syllabus modules). The hero shows the
   * top 3; tapping it opens this full ranked list. */
  rankedTopics: string[];
}

export const SUBJECT_META: SubjectMeta[] = [
  { id: "coa", code: "CS301", name: "Computer Architecture", short: "COA", examISO: "2027-01-06T14:00:00+05:30", total: 8, label: "topics", rankedTopics: ["Cache + memory hierarchy", "Pipeline + hazards", "IEEE 754", "Performance: CPI, MIPS, speedup", "Instruction format + addressing modes", "Parallel processing + interconnection", "Virtual memory + paging", "Basic CPU (MCQ points)"] },
  { id: "daa", code: "CS302", name: "Design and Analysis of Algorithms", short: "DAA", examISO: "2027-01-13T14:00:00+05:30", total: 9, label: "topics", rankedTopics: ["Job sequencing + knapsack", "Matrix chain", "Recurrence + Master Theorem", "NP-complete + clique", "Shortest path: Dijkstra, Floyd-Warshall", "KMP string matching", "Approximation algorithms", "Asymptotic notation + sorting", "Other important topics"] },
  { id: "discrete", code: "M(CS)301", name: "Discrete Mathematics", short: "Discrete", examISO: "2027-01-15T14:00:00+05:30", total: 8, label: "topics", rankedTopics: ["Recurrence + generating function", "Group theory", "Relations", "Logic + tautology", "Graph theory", "Number theory: GCD, mod, prime", "Counting + pigeonhole", "Other topics"] },
  { id: "os", code: "CS303", name: "Operating Systems", short: "OS", examISO: "2027-01-18T14:00:00+05:30", total: 7, label: "topics", rankedTopics: ["CPU scheduling", "Page replacement", "Critical section + semaphore", "Memory allocation: first / best / worst fit", "Process, thread + PCB", "Deadlock + Banker's algorithm", "Disk scheduling + other"] },
  { id: "ai", code: "CS304", name: "Advanced Artificial Intelligence", short: "AI", examISO: "2027-01-20T14:00:00+05:30", total: 5, label: "topics", rankedTopics: ["A* search", "State space + 8-puzzle", "PEAS + agent", "NLP", "CSP, logic + learning"] },
  { id: "iot", code: "EC(CS)301", name: "Internet of Things", short: "IoT", examISO: "2027-01-22T14:00:00+05:30", total: 21, label: "syllabus points", rankedTopics: ["IoT architecture", "MQTT / CoAP", "Sensors + actuators", "IoT fundamentals + applications", "Wireless sensor networks", "M2M value chains", "Arduino / Raspberry Pi + cloud, fog", "Privacy, security + governance"] },
];

/** Other-branch sheet/paper shapes; the data itself is fetched on demand
 * via the getBranchData action (server/src/branch-data.ts). */
export interface BranchSheet {
  status?: "revision" | "syllabus" | "dates";
  label: string;
  sections: SheetSection[];
  video?: VideoInfo;
}

export interface BranchPapers {
  links: { label: string; url: string }[];
  note?: string;
}

/** One branch's sheets/papers only (5000-students plan: a student
 * downloads only their own branch, never all 10 non-CSE branches). */
export interface BranchData {
  revision: Record<string, BranchSheet>;
  papers: Record<string, BranchPapers>;
}

/** One lab's content, fetched on tap via getLab. */
export interface LabContent {
  experiments: string[];
  viva: { q: string; a: string }[];
  traps: string[];
}

// Exam schedule (branches, Sem 1 subjects/papers, solved codes)
// lives in server/src/data/schedule-data.ts, shared with the calendar
// action; re-exported here so client imports stay in one place.
export * from "@space/server/data/schedule-data";

/**
 * Lab exam status, one place for both semesters (Prince, 31 Dec 2026:
 * lab dates have not come yet — one clean line, no invented date,
 * labs stay out of the theory countdown/list until a date is pakki).
 * When the official notice arrives, replace the line here with the
 * real date/time and every home updates together.
 */
export const LAB_EXAM_STATUS: Record<1 | 3, string> = {
  1: "Lab exam dates not announced yet",
  3: "Lab exam dates not announced yet",
};

/**
 * Lab exams (Prince, 31 Dec 2026): every branch/semester home shows
 * only its own labs under the theory list. This is the light index —
 * code, name, credits where the syllabus is pakki (credit-mismatch
 * labs show no credits), proxy flag and any honest syllabus note.
 * Experiment lists + viva Q&A live server-side (lab-data.ts) and are
 * fetched one lab at a time on tap, so no student downloads every
 * branch's labs (5000-students plan). Sources:
 * ~/workspace/proactivity/sem3-lab-viva.md (Sem 3, all 11 branches;
 * IT/CST/ECE/EE/ME are JIS College R25 proxy) and
 * ~/workspace/proactivity/sem1-lab-viva.md (Sem 1; Group A
 * CSE/AIML/DS/CSBS/CST, Group B CE/ECE/EE/ECS/IT/ME — a student sees
 * only their own group's labs; EC191/EE191/ME191 and the CST codes
 * are proxy). Shared labs point at one stored content id.
 */
export interface LabMeta {
  /** Content id in server lab-data.ts (shared labs reuse one id). */
  id: string;
  code: string;
  name: string;
  /** Only where the syllabus credit is pakki; mismatch = omitted. */
  credits?: number;
  proxy?: boolean;
  note?: string;
}

export const LAB_PROXY_LABEL =
  "Syllabus from a similar R25 college. Your college syllabus may differ.";

/** Practical marks, Handbook 2026–27 (college-tab audit 31 Dec 2026). */
export const LAB_MARKS_LINE =
  "Practical marks: experiment 40 · viva 20 · continuous assessment 40";

export const LABS: Record<1 | 3, Record<string, LabMeta[]>> = {
  1: {
    "cse": [
      {"id": "cs191", "code": "CS191", "name": "Introduction to Programming and Problem-Solving Lab", "credits": 1.5},
      {"id": "ph191", "code": "PH191", "name": "Engineering Physics Lab", "credits": 1.5, "note": "College picks from this list: Module 1 is mandatory, then any 4 classical, any 2 quantum, and at least 1 of LCR / LED-LDR / band gap."},
      {"id": "me194", "code": "ME194", "name": "Engineering Graphics & Computer Aided Design Lab", "credits": 1.5},
      {"id": "hu191", "code": "HU191", "name": "Communication & Presentation Skill", "credits": 1.5},
    ],
    "cse-aiml": [
      {"id": "cs191", "code": "CS191", "name": "Introduction to Programming and Problem-Solving Lab", "credits": 1.5},
      {"id": "ph191", "code": "PH191", "name": "Engineering Physics Lab", "credits": 1.5, "note": "College picks from this list: Module 1 is mandatory, then any 4 classical, any 2 quantum, and at least 1 of LCR / LED-LDR / band gap."},
      {"id": "me194", "code": "ME194", "name": "Engineering Graphics & Computer Aided Design Lab", "credits": 1.5},
      {"id": "hu191", "code": "HU191", "name": "Communication & Presentation Skill", "credits": 1.5},
    ],
    "cse-ds": [
      {"id": "cs191", "code": "CS191", "name": "Introduction to Programming and Problem-Solving Lab", "credits": 1.5},
      {"id": "ph191", "code": "PH191", "name": "Engineering Physics Lab", "credits": 1.5, "note": "College picks from this list: Module 1 is mandatory, then any 4 classical, any 2 quantum, and at least 1 of LCR / LED-LDR / band gap."},
      {"id": "me194", "code": "ME194", "name": "Engineering Graphics & Computer Aided Design Lab", "credits": 1.5},
      {"id": "hu191", "code": "HU191", "name": "Communication & Presentation Skill", "credits": 1.5},
    ],
    "csbs": [
      {"id": "cs191", "code": "CS191", "name": "Introduction to Programming and Problem-Solving Lab", "credits": 1.5},
      {"id": "ph191", "code": "PH191", "name": "Engineering Physics Lab", "credits": 1.5, "note": "College picks from this list: Module 1 is mandatory, then any 4 classical, any 2 quantum, and at least 1 of LCR / LED-LDR / band gap."},
      {"id": "me194", "code": "ME194", "name": "Engineering Graphics & Computer Aided Design Lab", "credits": 1.5},
      {"id": "hu191", "code": "HU191", "name": "Communication & Presentation Skill", "credits": 1.5},
    ],
    "cst": [
      {"id": "cs191", "code": "CT191", "name": "Introduction to Programming and Problem-Solving Lab", "proxy": true},
      {"id": "ph191", "code": "PH(CT)191", "name": "Engineering Physics Lab", "proxy": true, "note": "College picks from this list: Module 1 is mandatory, then any 4 classical, any 2 quantum, and at least 1 of LCR / LED-LDR / band gap."},
      {"id": "me194", "code": "ME(CT)191", "name": "Engineering Graphics & Computer Aided Design Lab", "proxy": true},
      {"id": "hu191", "code": "HU(CT)191", "name": "Communication & Presentation Skill", "proxy": true},
    ],
    "ce": [
      {"id": "ce191", "code": "CE191", "name": "Intro Civil Engineering Lab-I"},
      {"id": "cs192", "code": "CS192", "name": "Artificial Intelligence Lab", "credits": 1.5},
      {"id": "ch191", "code": "CH191", "name": "Engineering Chemistry Lab", "credits": 1, "note": "College picks any 10 of these experiments."},
      {"id": "me193", "code": "ME193", "name": "IDEA Lab Workshop", "credits": 1.5},
    ],
    "ece": [
      {"id": "ec191", "code": "EC191", "name": "Basic Electrical & Electronics Lab", "proxy": true},
      {"id": "cs192", "code": "CS192", "name": "Artificial Intelligence Lab", "credits": 1.5},
      {"id": "ch191", "code": "CH191", "name": "Engineering Chemistry Lab", "credits": 1, "note": "College picks any 10 of these experiments."},
      {"id": "me193", "code": "ME193", "name": "IDEA Lab Workshop", "credits": 1.5},
    ],
    "ee": [
      {"id": "ee191", "code": "EE191", "name": "Intro Electrical Engineering Lab", "proxy": true},
      {"id": "cs192", "code": "CS192", "name": "Artificial Intelligence Lab", "credits": 1.5},
      {"id": "ch191", "code": "CH191", "name": "Engineering Chemistry Lab", "credits": 1, "note": "College picks any 10 of these experiments."},
      {"id": "me193", "code": "ME193", "name": "IDEA Lab Workshop", "credits": 1.5},
    ],
    "ecs": [
      {"id": "cs191", "code": "CS191", "name": "Introduction to Programming and Problem-Solving Lab", "credits": 1.5},
      {"id": "cs192", "code": "CS192", "name": "Artificial Intelligence Lab", "credits": 1.5},
      {"id": "ch191", "code": "CH191", "name": "Engineering Chemistry Lab", "credits": 1, "note": "College picks any 10 of these experiments."},
      {"id": "me193", "code": "ME193", "name": "IDEA Lab Workshop", "credits": 1.5},
    ],
    "it": [
      {"id": "cs191", "code": "CS191", "name": "Introduction to Programming and Problem-Solving Lab", "proxy": true},
      {"id": "cs192", "code": "CS192", "name": "Artificial Intelligence Lab", "credits": 1.5},
      {"id": "ch191", "code": "CH191", "name": "Engineering Chemistry Lab", "credits": 1, "note": "College picks any 10 of these experiments."},
      {"id": "me193", "code": "ME193", "name": "IDEA Lab Workshop", "credits": 1.5},
    ],
    "me": [
      {"id": "me191", "code": "ME191", "name": "Workshop & Manufacturing Practices Lab", "proxy": true, "note": "At least 6 modules are covered — the college picks."},
      {"id": "cs192", "code": "CS192", "name": "Artificial Intelligence Lab", "credits": 1.5},
      {"id": "ch191", "code": "CH191", "name": "Engineering Chemistry Lab", "credits": 1, "note": "College picks any 10 of these experiments."},
      {"id": "me193", "code": "ME192", "name": "IDEA Lab Workshop", "proxy": true},
    ],
  },
  3: {
    "cse": [
      {"id": "cs391", "code": "CS391", "name": "Computer Architecture Lab", "credits": 1.5},
      {"id": "cs392", "code": "CS392", "name": "Design and Analysis of Algorithms Lab", "credits": 1.5, "note": "Syllabus lists implementation areas A–H. Areas C (Branch & Bound) and H (real-life problems) name no specific problem — check which problem your lab did."},
      {"id": "cs393", "code": "CS393", "name": "Operating Systems Lab", "credits": 1.5},
      {"id": "cs394", "code": "CS394", "name": "Advanced Artificial Intelligence Lab", "note": "Credits differ inside the syllabus PDF — check with your college."},
      {"id": "cs395", "code": "CS395", "name": "Python Programming Lab", "credits": 2.5, "note": "Syllabus gives a topic list, not numbered experiments — actual lab programs may vary by teacher."},
      {"id": "ec-cs-391", "code": "EC(CS)391", "name": "Internet of Things Lab", "credits": 1.5},
    ],
    "cse-aiml": [
      {"id": "os-lab", "code": "AM391", "name": "Operating System Lab", "credits": 1.5},
      {"id": "daa-lab", "code": "AM392", "name": "Design and Analysis of Algorithms Lab", "credits": 1.5},
      {"id": "oop-java", "code": "AM393", "name": "Object Oriented Programming Lab (Java)", "credits": 1.5},
      {"id": "python-lab", "code": "AM394", "name": "IT Workshop (Python)", "credits": 1.5},
      {"id": "feee-lab", "code": "EC(AM)391", "name": "Fundamentals of Electrical and Electronics Engineering Lab", "credits": 1.5},
    ],
    "cse-ds": [
      {"id": "os-lab", "code": "DS391", "name": "Operating Systems Lab", "credits": 1.5},
      {"id": "daa-lab", "code": "DS392", "name": "Design and Analysis of Algorithms Lab", "credits": 1.5},
      {"id": "data-handling-lab", "code": "DS393", "name": "Data Handling and Visualization Lab", "credits": 1.5, "note": "Printed content under DS393 is basic Python + NumPy, while data-science practicals are printed under DS394. Viva here covers data handling — check which list your department follows."},
      {"id": "python-lab-ds", "code": "DS394", "name": "Introduction to Python Programming Lab", "credits": 2.5, "note": "Printed content under DS394 is data-science practicals, while basic Python is printed under DS393. Check which list your department follows."},
    ],
    "csbs": [
      {"id": "daa-lab", "code": "CB391", "name": "Design Analysis of Algorithms Lab", "credits": 1.5, "note": "No experiment list is printed in the CSBS syllabus; experiments here follow the DS/AIML DAA lab list."},
      {"id": "oop-cpp", "code": "CB392", "name": "Object-Oriented Programming Using C++ Lab", "credits": 1.5, "note": "The printed experiment list in the college PDF looks Java-based, while the lab title is C++. Viva here follows C++ — check your lab file."},
      {"id": "dbms-lab", "code": "CB393", "name": "Database Management Systems Lab", "credits": 1.5},
      {"id": "python-lab", "code": "CB394", "name": "Introduction to Python Lab", "credits": 1.5, "note": "The detailed section in the college PDF is mismatched, so experiments here follow the AIML Python lab list. Check your lab file."},
    ],
    "ecs": [
      {"id": "coa-lab-ecs", "code": "ECS391", "name": "Computer Organization and Architecture Lab", "note": "Credits differ inside the syllabus PDF — check with your college."},
      {"id": "analog-lab-ecs", "code": "ECS392", "name": "Analog Circuits Lab", "credits": 1.5},
      {"id": "digital-lab-ecs", "code": "ECS393", "name": "Digital Electronics Lab", "credits": 1.5},
      {"id": "numerical-lab-ecs", "code": "M(ECS)391", "name": "Numerical Methods Lab", "credits": 1},
      {"id": "seminar-ecs", "code": "HU(ECS)391", "name": "Technical Seminar Presentation & Group Discussion", "credits": 1},
    ],
    "it": [
      {"id": "it391", "code": "IT391", "name": "Computer Organization and Architecture Lab", "credits": 1.5, "proxy": true},
      {"id": "it392", "code": "IT392", "name": "Python Programming Lab", "credits": 1.5, "proxy": true},
      {"id": "it393", "code": "IT393", "name": "Software Engineering Lab", "credits": 1.5, "proxy": true},
      {"id": "ec-it-391", "code": "EC(IT)391", "name": "Analog and Digital Electronics Lab", "credits": 1.5, "proxy": true},
      {"id": "hu-it-391", "code": "HU(IT)391", "name": "Soft Skill and Aptitude", "credits": 1, "proxy": true},
    ],
    "cst": [
      {"id": "ct391", "code": "CT391", "name": "Operating System Lab", "credits": 1.5, "proxy": true},
      {"id": "ct392", "code": "CT392", "name": "Design and Analysis of Algorithms Lab", "credits": 1.5, "proxy": true},
      {"id": "ec-ct-391", "code": "EC(CT)391", "name": "Digital Logic and Electronics Lab", "credits": 1.5, "proxy": true},
      {"id": "ct393", "code": "CT393", "name": "IT Workshop Lab", "credits": 2.5, "proxy": true, "note": "Syllabus module list covers Python topics (NumPy/Pandas/Matplotlib/Tkinter/SQLite)."},
    ],
    "ece": [
      {"id": "ec391-sem3", "code": "EC391", "name": "EM Theory and Antenna Propagation Lab", "credits": 1.5, "proxy": true},
      {"id": "ec392-sem3", "code": "EC392", "name": "Analog Electronic Circuit Lab", "credits": 1.5, "proxy": true},
      {"id": "cs-ec-391", "code": "CS(EC)391", "name": "Data Structure Lab", "credits": 1.5, "proxy": true},
      {"id": "hu-ec-391", "code": "HU(EC)391", "name": "Technical Seminar Presentation and Group Discussion", "proxy": true, "note": "Credits differ inside the syllabus PDF — check with your college."},
    ],
    "ee": [
      {"id": "ee391-sem3", "code": "EE391", "name": "Measurement and IoT Lab", "credits": 1, "proxy": true},
      {"id": "ee392-sem3", "code": "EE392", "name": "Analog and Digital Electronics Lab", "credits": 1, "proxy": true},
      {"id": "cs-ee-391", "code": "CS(EE)391", "name": "Programming with Python Lab", "credits": 1, "proxy": true},
      {"id": "cs-ee-392", "code": "CS(EE)392", "name": "Data Structure and Algorithms Lab", "credits": 1, "proxy": true},
      {"id": "presentation-ee", "code": "HU(EE)391", "name": "Technical Presentation and Group Discussion", "credits": 1, "proxy": true},
    ],
    "ce": [
      {"id": "ce391-sem3", "code": "CE391", "name": "Surveying Lab", "credits": 1.5},
      {"id": "ce392-sem3", "code": "CE392", "name": "Fluid Mechanics Lab", "credits": 1.5},
      {"id": "c-lab-ce-me", "code": "CS(CE)391", "name": "Advanced Computer Programming Lab", "credits": 1.5},
      {"id": "ce393-sem3", "code": "CE393", "name": "Building Planning and Drawing Lab", "credits": 1},
      {"id": "ce394", "code": "CE394", "name": "Industrial Training", "note": "No experiment list in the syllabus. Credits differ inside the syllabus PDF — check with your college. Viva depends on where you trained."},
    ],
    "me": [
      {"id": "me391-sem3", "code": "ME391", "name": "Material Testing Lab", "credits": 1.5, "proxy": true},
      {"id": "me392-sem3", "code": "ME392", "name": "Manufacturing Process Lab", "credits": 1.5, "proxy": true},
      {"id": "c-lab-ce-me", "code": "CS(ME)391", "name": "Programming for Problem Solving Lab", "credits": 1.5, "proxy": true, "note": "Module list is the CE version; the ME list is near-identical for Modules 1–6 and also covers structures, pointers and files."},
      {"id": "presentation-me", "code": "HU(ME)391", "name": "Technical Seminar Presentation", "credits": 0.5, "proxy": true},
    ],
  },
};

/** College page, embedded (Prince, 31 Dec 2026: public information
 * inside the website, official link only as a small source line).
 * Content from ~/workspace/proactivity/lastdaypadhai-college-tab-content.md,
 * checked on nit.ac.in 31 Dec 2026. Only result/admit/fees and
 * scholarship applications leave the site (official login / government
 * portal). No deadlines, fines or rules are stated where the source
 * does not state them. */
export interface CollegeGroup {
  title: string;
  /** Short factual lines shown inside the site. */
  lines: string[];
  /** Small source link under the group. */
  source?: { label: string; url: string };
  /** One-tap official login links (own records only). */
  loginLinks?: { label: string; url: string }[];
}

export const COLLEGE_GROUPS: CollegeGroup[] = [
  {
    title: "Seating & Notices",
    lines: [
      "Seating arrangement not out yet — Semester 1 and Semester 3.",
      "Lab exam dates not announced yet.",
      "When the notice comes, room number is found from the notice QR/link by entering your student ID (as in the previous notice).",
      "Check the official examination notices before your paper.",
    ],
    source: {
      label: "Source: nit.ac.in examination notices",
      url: "https://www.nit.ac.in/examination/notices.php",
    },
  },
  {
    title: "Exam Schedule",
    lines: [
      "Your branch dates, subjects and times are on the Exam tab of this site.",
    ],
    source: {
      label: "Source: official notice, 15 Dec 2026 (PDF)",
      url: "https://www.nit.ac.in/uploads/6b2113352c47b-Exam%20Schedule%20(1,3).pdf",
    },
  },
  {
    title: "Result, Admit Card & Fees",
    lines: [
      "These are your own records, so the college asks for login.",
      "Never enter your college password on this website — only on the official portal.",
      "Exam form: after submitting, 3 approvals — accounts (semester fee clear), HOD (attendance), accounts (exam fee). Then download and print the admit card.",
      "Any mistake on the admit card? Tell the office before the exam.",
      "Result comes online; grade card is on the portal.",
      "PPS = marks check/total. PPR = re-checking of the answer book. Both within the notice date, with fee.",
    ],
    loginLinks: [
      {
        label: "Result / Admit card — official login",
        url: "https://www.jisexam.org/ExamSystemNew/forms/frmlogin.aspx",
      },
      {
        label: "Fees — official login",
        url: "https://www.jisgroup.net/erp/Forms/frmStudentLoginNit.aspx",
      },
    ],
  },
  {
    title: "Academic Calendar 2026–27",
    lines: [
      "General calendar only — never use it for exam or lab dates. Follow the official notice and your Exam tab.",
      "1 Jan 2027 — New Year holiday",
      "12 Jan 2027 — Swami Vivekananda's Birthday holiday",
      "18–22 Jan 2027 — Library book-bank submission",
      "23 Jan 2027 — Netaji's Birthday holiday",
      "26 Jan 2027 — Republic Day holiday",
      "5–6 Feb 2027 — NITCon 2027",
      "11 Feb 2027 — Saraswati Puja holiday",
      "16 Feb 2027 — Exam enrolment starts (even semester)",
    ],
    source: {
      label: "Source: Academic Calendar 2026–27 (PDF)",
      url: "https://nit.ac.in/pdf/Academic_Calendar_26-27.pdf",
    },
  },
  {
    title: "Library",
    lines: [
      "Bring your college ID card to use the library.",
      "Reading / Reference / Journal: 10 am–8 pm (as listed by the college).",
      "Internet / Lending: 10 am–5:45 pm (as listed by the college).",
      "Overdue fine ₹5/day · barcode damage ₹25 · lost book = replace with a new copy (as listed by the college).",
      "Text books: one title per subject · keep 180 days",
      "Reference books: 4 books · keep 15 days",
      "Previous-year question papers: 1 paper · keep 1 day",
      "Journals / magazines: 1 · keep 1 day",
      "Daily-purpose books and CD-ROM: 1 · keep 1 day",
      "E-resources: IEEE, J-Gate, Wiley, Elsevier, N-LIST e-journals and e-books",
      "Library repository holds syllabus copies and previous-year question papers.",
      "OPAC catalogue is online 24×7 — check books and due dates.",
      "Reading room: 150 seats.",
    ],
    source: {
      label: "Source: nit.ac.in library — services + know your library",
      url: "https://www.nit.ac.in/library/know-your-library.php",
    },
  },
  {
    title: "Scholarships",
    lines: [
      "No deadlines are stated on the college pages — apply as per government notification, on the government portal.",
      "Government: National Scholarship Portal (NSP), PMSS, SVMCM",
      "Government: Kanyashree · Aikyashree · e-Kalyan · Oasis · WB Freeship",
      "Government: Vidya Lakshmi · Vidyasaarathi · AICTE Pragati and Saksham",
      "Institute: Freeship (full/half) for poor economic background — not with external scholarship or TFW",
      "Institute: UG Scholarship ₹60,000 — for diploma completed at this institute",
      "Institute: Sikh Scholarship 50% tuition freeship, from 2nd semester",
      "Institute: North East Scholarship ₹40,000 — lateral-entry B.Tech",
      "Institute: Sibling Scholarship 20% off tuition fee",
      "Institute: Employee Scholarship 10–40% off for employees' children/siblings",
    ],
    source: {
      label: "Source: nit.ac.in scholarship schemes",
      url: "https://www.nit.ac.in/other-courses/government-scholarship-schemes.php",
    },
    loginLinks: [
      { label: "SVMCM — apply on official portal", url: "https://svmcm.wbhed.gov.in/" },
    ],
  },
  {
    title: "Clubs & Chapters",
    lines: [
      "12 clubs: Science & Technology · Mathematics · Literary & Speaking · Art & Designing",
      "Clubs: Coding · Robotics · Music · Dance · Drama · Environment · Sports · Photography",
      "Club registration is online, under the Student Life Centre.",
      "Chapters (Handbook 2026–27): IETE (ECE) · ICE + ASCE (Civil) · CSI (CSE/IT/MCA) · IEI (EE)",
      "NSS unit and NCC wing are active in the institute.",
    ],
    source: {
      label: "Source: Student Handbook 2026–27 (PDF)",
      url: "https://www.nit.ac.in/pdf/Student-Handbook-2026-27.pdf",
    },
  },
  {
    title: "Handbook Rules — Examinations",
    lines: [
      "Student Handbook 2026–27.",
      "R25 theory paper: 100 marks = end-semester exam 60 + internal 40.",
      "Internal 40 = best of two slot tests 15 + assignment/tutorial 10 + project 10 + seminar/presentation 5.",
      "Practical: 100 marks = experiment performance 40 + viva-voce 20 + continuous assessment 40.",
      "Experiment group: maximum 4 students.",
      "No entry to the exam hall without the admit card. Sit on your own seat.",
      "Phone and notes are not allowed in the exam hall.",
      "Reporting time is the one in the official notice.",
      "Minimum attendance: 75%.",
    ],
    source: {
      label: "Source: Student Handbook 2026–27 (PDF)",
      url: "https://www.nit.ac.in/pdf/Student-Handbook-2026-27.pdf",
    },
  },
  {
    title: "Contact",
    lines: [
      "Narula Institute of Technology, 81 Nilgunj Road, Agarpara, Kolkata – 700 109",
      "Phone: 033 2563 7777",
      "Email: info@nit.ac.in",
    ],
    loginLinks: [
      { label: "Call 033 2563 7777", url: "tel:+913325637777" },
      { label: "Mail info@nit.ac.in", url: "mailto:info@nit.ac.in" },
    ],
    source: { label: "Source: nit.ac.in", url: "https://www.nit.ac.in/" },
  },
];

/**
 * Unified light index (new architecture, 31 Dec 2026): every
 * college/semester/branch home renders from this one shape, so the
 * UI has a single exam-list code path. Adding a college or semester
 * later means adding its schedule data here — no component changes.
 * Heavy content (sheets, PYQs, solved, viva) stays server-side and
 * is fetched per subject/lab on tap.
 */
import { BRANCHES as ALL_BRANCHES, SEM1_EXAMS as ALL_SEM1_EXAMS, SEM1_SUBJECTS as ALL_SEM1_SUBJECTS, sourceStatusFor, type SourceStatus } from "@space/server/data/schedule-data";

// Explicit re-exports for the shared provenance claims helper
// (the export * above also carries these; naming them keeps the
// contract visible where the label is defined).
export { SOURCE_STATUS_LABELS, sourceStatusFor } from "@space/server/data/schedule-data";
export type { SourceStatus } from "@space/server/data/schedule-data";

export const COLLEGE_ID = "narula";
export const SEMESTERS = [1, 3] as const;
export type Semester = (typeof SEMESTERS)[number];

export interface ExamItem {
  code: string;
  name: string;
  short: string;
  iso: string; // start, Asia/Kolkata offset; every paper runs 3 hours
  timeLabel: string;
  startLabel: string;
  /** Per-subject source honesty, O(1) lookup; fails closed to
   *  "unverified" for any subject not in the verified table. */
  sourceStatus: SourceStatus;
  /** CSE Sem 3 only: ranked topics + tick totals live in the light
   *  index so the hero and progress need no fetch. */
  meta?: SubjectMeta;
}

const META_BY_CODE = new Map(SUBJECT_META.map((m) => [m.code, m]));
const META_BY_ID = new Map(SUBJECT_META.map((m) => [m.id, m]));

/** CSE Sem 3 tick metadata by subject id, O(1). */
export function subjectMetaById(id: string): SubjectMeta | undefined {
  return META_BY_ID.get(id);
}

// Prebuilt indexes, built once at load (11 branches × 2 semesters ×
// ≤6 papers): every lookup below is a direct Map get keyed
// "semester|branch" or "semester|branch|subject", never a scan over
// all branches/subjects. Only the selected panel is ever rendered,
// so DOM and per-render work stay O(subjects shown). The exam lists
// are stable references, so memoised rows do not recompute when an
// unrelated tick or clock minute re-renders the shell.
export const BRANCH_BY_ID = new Map(ALL_BRANCHES.map((b) => [b.id, b]));

function buildExamList(semester: Semester, branchId: string): ExamItem[] {
  const branch = BRANCH_BY_ID.get(branchId);
  if (!branch) return [];
  if (semester === 1) {
    return (ALL_SEM1_EXAMS[branchId] ?? []).map((exam) => ({
      code: exam.code,
      name: ALL_SEM1_SUBJECTS[exam.code] ?? exam.code,
      short: exam.code,
      iso: `${exam.date}T14:00:00+05:30`,
      timeLabel: "2–5 pm",
      startLabel: "2 pm",
      sourceStatus: sourceStatusFor(1, branchId, exam.code),
    }));
  }
  return branch.exams.map((exam) => {
    const meta = branchId === "cse" ? META_BY_CODE.get(exam.code) : undefined;
    return {
      code: exam.code,
      name: exam.subject,
      short: meta?.short ?? exam.code,
      iso: `${exam.date}T${String(branch.startHour).padStart(2, "0")}:00:00+05:30`,
      timeLabel: branch.timeLabel,
      startLabel: branch.startHour === 10 ? "10 am" : "2 pm",
      sourceStatus: sourceStatusFor(3, branchId, exam.code),
      meta,
    };
  });
}

const NO_EXAMS: ExamItem[] = [];
const EXAMS_BY_SELECTION = new Map<string, ExamItem[]>();
const EXAM_BY_KEY = new Map<string, ExamItem>();
const LAB_BY_KEY = new Map<string, LabMeta>();
for (const branch of ALL_BRANCHES) {
  for (const semester of SEMESTERS) {
    const exams = buildExamList(semester, branch.id);
    EXAMS_BY_SELECTION.set(`${semester}|${branch.id}`, exams);
    for (const exam of exams) {
      EXAM_BY_KEY.set(`${semester}|${branch.id}|${exam.code}`, exam);
    }
    for (const lab of LABS[semester][branch.id] ?? []) {
      LAB_BY_KEY.set(`${semester}|${branch.id}|${lab.code}`, lab);
    }
  }
}

/** One branch/semester's exams in date order, O(1) Map get. */
export function examsFor(semester: Semester, branchId: string): ExamItem[] {
  return EXAMS_BY_SELECTION.get(`${semester}|${branchId}`) ?? NO_EXAMS;
}

/** One subject in one semester+branch, O(1) Map get. */
export function examFor(
  semester: Semester,
  branchId: string,
  code: string,
): ExamItem | undefined {
  return EXAM_BY_KEY.get(`${semester}|${branchId}|${code}`);
}

/** One lab in one semester+branch, O(1) Map get. */
export function labFor(
  semester: Semester,
  branchId: string,
  code: string,
): LabMeta | undefined {
  return LAB_BY_KEY.get(`${semester}|${branchId}|${code}`);
}

/** Factual scope counts for one home subject card, fetched via
 *  getScopeCounts and computed server-side from the same payload
 *  the subject page shows. Zero = unavailable; omit that segment.
 *  moduleIds + topicTickKeys are the exact tickable rows that
 *  subject page renders, for the card's tick progress. checklist
 *  carries those rows in display order with labels and row
 *  anchors, for the card's Start/Continue line. */
export interface ScopeChecklistRow {
  kind: "module" | "point" | "pyq";
  key: string;
  label: string;
  anchor: string | null;
}

export interface SubjectScope {
  code: string;
  modules: number;
  topics: number;
  pyqs: number;
  /** Revision-sheet sections; 0 = no sheet, no pill on the card. */
  sheetSections: number;
  moduleIds: string[];
  topicTickKeys: string[];
  checklist: ScopeChecklistRow[];
}

/** One subject's full content, fetched lazily via getSubject. */
export interface SubjectPayload {
  code: string;
  name: string;
  /** Optional on the wire: absent/invalid renders "unverified". */
  sourceStatus?: SourceStatus;
  subjectId?: string;
  label: string | null;
  status: "revision" | "syllabus" | "dates";
  ranked: string[];
  sections: SheetSection[];
  video: VideoInfo | null;
  papers: { label: string; url: string }[];
  paperNote: string | null;
  topics: Topic[] | null;
  syllabusModules: VerifiedSyllabusModule[] | null;
  syllabus: {
    label: string;
    note: string | null;
    modules: SyllabusModule[];
  } | null;
  solved: { q: string; shortcut?: string; answer: string; trap?: string }[] | null;
  solvedCaveat: string | null;
}
