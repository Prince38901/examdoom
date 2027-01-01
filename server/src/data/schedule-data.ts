// Official exam schedule, shared by client and server (31 Dec 2026):
// the client renders it, and the calendar-file action builds the
// .ics from it, so the file a student adds always matches the dates
// on screen and never caller-supplied text. Pure data, no imports,
// so both bundles can include it. client/src/data.ts re-exports
// everything here; edit schedule facts only in this file.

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

// Verified B.Tech 3rd semester (Regulation 2025) exam schedule for all
// 11 branches, from the official college notice dated 15 Dec 2026
// (research: ~/workspace/proactivity/narula-all-branch-sem3-schedule-2027.md,
// verified 31 Dec 2026). CSE has full content above; other branches show
// only these verified exam dates until their syllabus/PYQ is researched.
// No UG 3rd semester seating arrangement notice was found on 31 Dec 2026.
export const OFFICIAL_SCHEDULE_PDF =
  "https://www.nit.ac.in/uploads/6b2113352c47b-Exam%20Schedule%20(1,3).pdf";

export interface BranchExam {
  date: string; // YYYY-MM-DD, January 2027
  code: string;
  subject: string;
}

export interface Branch {
  id: string;
  code: string; // as written in the official notice
  timeLabel: string;
  startHour: number; // IST, for days-left
  exams: BranchExam[];
}

export const BRANCHES: Branch[] = [
  {
    id: "cse", code: "CSE", timeLabel: "2–5 pm", startHour: 14,
    exams: [
      { date: "2027-01-06", code: "CS301", subject: "Computer Architecture" },
      { date: "2027-01-13", code: "CS302", subject: "Design and Analysis of Algorithms" },
      { date: "2027-01-15", code: "M(CS)301", subject: "Discrete Mathematics" },
      { date: "2027-01-18", code: "CS303", subject: "Operating Systems" },
      { date: "2027-01-20", code: "CS304", subject: "Advanced Artificial Intelligence" },
      { date: "2027-01-22", code: "EC(CS)301", subject: "Internet of Things" },
    ],
  },
  {
    id: "ce", code: "CE", timeLabel: "10 am–1 pm", startHour: 10,
    exams: [
      { date: "2027-01-06", code: "CS(CE)301", subject: "Advanced Computer Programming" },
      { date: "2027-01-13", code: "CE305", subject: "Composite Materials" },
      { date: "2027-01-15", code: "CE304", subject: "Fluid Mechanics" },
      { date: "2027-01-18", code: "CE303", subject: "Strength of Materials" },
      { date: "2027-01-20", code: "CE302", subject: "Building Materials and Construction" },
      { date: "2027-01-22", code: "CE301", subject: "Surveying" },
    ],
  },
  {
    id: "csbs", code: "CSBS", timeLabel: "2–5 pm", startHour: 14,
    exams: [
      { date: "2027-01-06", code: "CB304", subject: "Computer Architecture" },
      { date: "2027-01-13", code: "BS301", subject: "Marketing Management" },
      { date: "2027-01-15", code: "M(CB)301", subject: "Statistical Methods" },
      { date: "2027-01-18", code: "CB303", subject: "Database Management Systems" },
      { date: "2027-01-20", code: "CB302", subject: "OOP Using C++" },
      { date: "2027-01-22", code: "CB301", subject: "Design Analysis of Algorithms" },
    ],
  },
  {
    id: "cse-aiml", code: "CSE AIML", timeLabel: "2–5 pm", startHour: 14,
    exams: [
      { date: "2027-01-06", code: "EC(AM)301", subject: "Fundamentals of Electrical and Electronics Engineering" },
      { date: "2027-01-13", code: "AM302", subject: "Design and Analysis of Algorithms" },
      { date: "2027-01-15", code: "M(AM)301", subject: "Discrete Mathematics" },
      { date: "2027-01-18", code: "AM301", subject: "Operating System" },
      { date: "2027-01-20", code: "AM303", subject: "OOP Using Java" },
    ],
  },
  {
    id: "cse-ds", code: "CSE DS", timeLabel: "2–5 pm", startHour: 14,
    exams: [
      { date: "2027-01-06", code: "M(DS)301", subject: "Algebra and Differential Equations" },
      { date: "2027-01-13", code: "DS302", subject: "Design and Analysis of Algorithms" },
      { date: "2027-01-15", code: "DS303", subject: "Data Handling and Visualization" },
      { date: "2027-01-18", code: "DS301", subject: "Operating Systems" },
    ],
  },
  {
    id: "cst", code: "CST", timeLabel: "2–5 pm", startHour: 14,
    exams: [
      { date: "2027-01-06", code: "EC(CT)301", subject: "Digital Logic and Electronics" },
      { date: "2027-01-13", code: "CT302", subject: "Design and Analysis of Algorithms" },
      { date: "2027-01-15", code: "M(CT)301", subject: "Discrete Mathematics" },
      { date: "2027-01-18", code: "CT301", subject: "Operating System" },
    ],
  },
  {
    id: "ece", code: "ECE", timeLabel: "10 am–1 pm", startHour: 10,
    exams: [
      { date: "2027-01-06", code: "M(EC)301", subject: "Numerical Methods" },
      { date: "2027-01-13", code: "CS(EC)301", subject: "Data Structure" },
      { date: "2027-01-15", code: "EC303", subject: "Signals and Systems" },
      { date: "2027-01-18", code: "EC302", subject: "Analog Electronic Circuit" },
      { date: "2027-01-20", code: "EC301", subject: "EM Theory, Antenna and Propagation" },
    ],
  },
  {
    id: "ecs", code: "ECS", timeLabel: "10 am–1 pm", startHour: 10,
    exams: [
      { date: "2027-01-06", code: "EC(ECS)301", subject: "Electromagnetic Theory and Transmission Line" },
      { date: "2027-01-13", code: "ECS303", subject: "Digital Electronics Circuits" },
      { date: "2027-01-15", code: "M(ECS)301", subject: "Discrete Mathematics" },
      { date: "2027-01-18", code: "ECS302", subject: "Analog Electronic Circuits" },
      { date: "2027-01-20", code: "ECS301", subject: "Computer Organization and Architecture" },
    ],
  },
  {
    id: "ee", code: "EE", timeLabel: "10 am–1 pm", startHour: 10,
    exams: [
      { date: "2027-01-06", code: "EE302", subject: "Analog and Digital Electronics" },
      { date: "2027-01-13", code: "CS(EE)302", subject: "Data Structure and Algorithms" },
      { date: "2027-01-15", code: "CS(EE)301", subject: "Programming with Python" },
      { date: "2027-01-18", code: "EE303", subject: "Electromagnetic Field Theory" },
      { date: "2027-01-20", code: "HU(EE)301", subject: "Engineering Economics" },
      { date: "2027-01-22", code: "EE301", subject: "Measurement and IoT" },
    ],
  },
  {
    id: "it", code: "IT", timeLabel: "10 am–1 pm", startHour: 10,
    exams: [
      { date: "2027-01-06", code: "EC(IT)301", subject: "Analog and Digital Electronics" },
      { date: "2027-01-13", code: "IT303", subject: "Software Engineering" },
      { date: "2027-01-15", code: "M(IT)301", subject: "Discrete Mathematics" },
      { date: "2027-01-18", code: "IT302", subject: "Formal Language and Automata Theory" },
      { date: "2027-01-20", code: "IT301", subject: "Computer Organization and Architecture" },
    ],
  },
  {
    id: "me", code: "ME", timeLabel: "10 am–1 pm", startHour: 10,
    exams: [
      { date: "2027-01-06", code: "CS(ME)301", subject: "Programming for Problem Solving" },
      { date: "2027-01-13", code: "ME304", subject: "Manufacturing Process" },
      { date: "2027-01-15", code: "M(ME)301", subject: "Engineering Mathematics III" },
      { date: "2027-01-18", code: "ME303", subject: "Strength of Material" },
      { date: "2027-01-20", code: "ME302", subject: "Materials Engineering" },
      { date: "2027-01-22", code: "ME301", subject: "Engineering Thermodynamics" },
    ],
  },
];


/**
 * Semester 1 (Prince, 31 Dec 2026 evening: slowly add every Sem 3
 * feature for 1st-semester students too, all branches equal, clean).
 * Official B.Tech 1st semester schedule (Regulation 2025), college
 * notice dated 15 Dec 2026, same PDF as Semester 3 above; verified
 * 31 Dec 2026 (~/workspace/proactivity/narula-all-branch-sem1-schedule-2027.md).
 * All Semester 1 papers are 2–5 pm.
 *
 * Shared-subject model: the 13 unique subjects live once, keyed by
 * code, and each branch only lists (date, code) pairs. When revision
 * sheets / PYQs / videos arrive they attach to the subject code in
 * one place (server-side, fetched on demand like Sem 3 branch data,
 * so a Sem 3 student never downloads Sem 1 content) and every branch
 * with that subject sees the same sheet — never duplicated per branch.
 * This schedule itself is tiny, so it stays in the light client index.
 */
export const SEM1_SUBJECTS: Record<string, string> = {
  CE101: "Introduction to Civil Engineering - I",
  CH101: "Engineering Chemistry",
  M101: "Engineering Mathematics - I",
  HU103: "Design Thinking and Innovation",
  HU105: "Constitution of India and Professional Ethics",
  CS102: "Introduction to Artificial Intelligence",
  CS101: "Introduction to Programming and Problem Solving",
  PH101: "Engineering Physics",
  HU101: "Environmental Science",
  HU102: "Indian Knowledge System",
  EC101: "Basic Electrical and Electronics Engineering",
  EE101: "Introduction to Electrical Engineering",
  ME101: "Engineering Mechanics",
};

/**
 * Subject codes whose official Narula R25 syllabus is verified
 * (31 Dec 2026, ~/workspace/proactivity/sem1-syllabus-verified.md).
 * The syllabus itself is fetched on demand via getSem1Subject.
 * EC101 and EE101 official R25 is confirmed (31 Dec 2026, Solved
 * Pack C round), so they carry no proxy label. Only ME101 has no
 * official Narula R25 syllabus found; it uses a JIS College R25
 * proxy (exact code/name match), labelled "Syllabus from a similar
 * R25 college. Your college syllabus may differ." — never shown as
 * official.
 */
export const SEM1_SYLLABUS_PROXY = new Set(["ME101"]);
export const SEM1_SYLLABUS_VERIFIED = new Set([
  "CS101", "CS102", "M101", "PH101", "CH101",
  "HU101", "HU102", "HU103", "HU105", "CE101",
  "EC101", "EE101",
]);

/**
 * Per-subject source honesty (31 Dec 2026): every subject carries
 * exactly one sourceStatus, shown as one slim label under the
 * subject title on every branch/semester. Provenance is per subject,
 * never flattened by branch — the table below lists each subject
 * explicitly from the verified data already in this build:
 * - Sem 1: SEM1_SYLLABUS_VERIFIED above are official Narula R25
 *   (EC101/EE101 included, no proxy label); ME101 is the JIS R25
 *   proxy.
 * - Sem 3 official: CSE (R25 syllabus in subject-data.ts), CE, CSBS,
 *   CSE AIML, CSE DS and ECS — their sheets in branch-data.ts are
 *   transcribed from the official Narula R25 syllabus and labelled
 *   official there. AIML verified data in this build: official
 *   Narula R25 PDF https://www.nit.ac.in/pdf/B.Tech_AIML_25.pdf
 *   (research: ~/workspace/proactivity/aiml-ds-revision-content.md,
 *   "Sources verified 31 Dec 2026"; DS likewise
 *   https://www.nit.ac.in/old-site/pdf/B.Tech_DS_25.pdf). IT has no
 *   such verified official list, so IT stays proxy below.
 * - Sem 3 proxy: CST, ECE, EE, IT and ME topics come from the JIS
 *   College R25 syllabus with the same subject codes (branch-data.ts
 *   sheet labels say so); Narula's official PDF for those branches
 *   is not verified, so they are never labelled official.
 * - ME M(ME)301 Mathematics III is date-only: no verified topic
 *   list exists, so no sheet/topics are published for it.
 * Anything not listed fails closed to "unverified" — a new subject
 * can never silently claim to be official. Lookup is one Map get,
 * O(1) by subject id; only the selected branch's subjects render.
 */
export type SourceStatus = "official" | "proxy" | "unverified" | "date-only";

export const SOURCE_STATUS_LABELS: Record<SourceStatus, string> = {
  official:
    "Official Narula R25 syllabus. Order by lecture hours, not repeat counts.",
  proxy:
    "Syllabus from a similar R25 college — Narula's official PDF is not verified yet. Check with your teacher or notes.",
  unverified:
    "Syllabus being verified — treat topic order as a guide, not official.",
  "date-only":
    "Exam date only — topics are being verified, so no topic list is published yet.",
};

const SEM3_SOURCE_STATUS: Record<string, Record<string, SourceStatus>> = {
  cse: {
    CS301: "official", CS302: "official", "M(CS)301": "official",
    CS303: "official", CS304: "official", "EC(CS)301": "official",
  },
  ce: {
    "CS(CE)301": "official", CE305: "official", CE304: "official",
    CE303: "official", CE302: "official", CE301: "official",
  },
  csbs: {
    CB304: "official", BS301: "official", "M(CB)301": "official",
    CB303: "official", CB302: "official", CB301: "official",
  },
  "cse-aiml": {
    "EC(AM)301": "official", AM302: "official", "M(AM)301": "official",
    AM301: "official", AM303: "official",
  },
  "cse-ds": {
    "M(DS)301": "official", DS302: "official", DS303: "official",
    DS301: "official",
  },
  cst: {
    "EC(CT)301": "proxy", CT302: "proxy", "M(CT)301": "proxy",
    CT301: "proxy",
  },
  ece: {
    "M(EC)301": "proxy", "CS(EC)301": "proxy", EC303: "proxy",
    EC302: "proxy", EC301: "proxy",
  },
  ecs: {
    "EC(ECS)301": "official", ECS303: "official", "M(ECS)301": "official",
    ECS302: "official", ECS301: "official",
  },
  ee: {
    EE302: "proxy", "CS(EE)302": "proxy", "CS(EE)301": "proxy",
    EE303: "proxy", "HU(EE)301": "proxy", EE301: "proxy",
  },
  it: {
    "EC(IT)301": "proxy", IT303: "proxy", "M(IT)301": "proxy",
    IT302: "proxy", IT301: "proxy",
  },
  me: {
    "CS(ME)301": "proxy", ME304: "proxy", "M(ME)301": "date-only",
    ME303: "proxy", ME302: "proxy", ME301: "proxy",
  },
};

const SOURCE_STATUS_BY_ID = new Map<string, SourceStatus>();
for (const code of SEM1_SYLLABUS_VERIFIED) {
  SOURCE_STATUS_BY_ID.set(`1:${code}`, "official");
}
for (const code of SEM1_SYLLABUS_PROXY) {
  SOURCE_STATUS_BY_ID.set(`1:${code}`, "proxy");
}
for (const [branchId, subjects] of Object.entries(SEM3_SOURCE_STATUS)) {
  for (const [code, status] of Object.entries(subjects)) {
    SOURCE_STATUS_BY_ID.set(`3:${branchId}:${code}`, status);
  }
}

/** One subject's source status; absent = "unverified" (fail closed). */
export function sourceStatusFor(
  semester: number,
  branchId: string,
  code: string,
): SourceStatus {
  const key = semester === 1 ? `1:${code}` : `${semester}:${branchId}:${code}`;
  return SOURCE_STATUS_BY_ID.get(key) ?? "unverified";
}

export interface Sem1Syllabus {
  credits: number;
  hours: number;
  proxy?: boolean;
  note?: string;
  modules: { title: string; lectures: string; items: string[] }[];
}

export interface Sem1Revision {
  basis: string;
  ranked: string[];
  sections: SheetSection[];
}

/** Sem 1 subjects with solved practice: Pack A CS101, PH101, M101,
 * Pack C EC101, EE101, ME101 and Pack D HU101, HU102 (10 questions
 * each, Pack D 8; based on one past paper 2025-26, Regulation 2025)
 * and Pack B CH101, CS102, CE101 and Pack D HU103, HU105 (official
 * syllabus topics, past papers not counted). The questions
 * themselves are fetched by code via getSem1Subject; this set only
 * decides the Solved tab exists. A subject page only opens for
 * branches whose official Sem 1 schedule lists that subject, so
 * CE101's tab is CE-only, EC101 is ECE-only, EE101 is EE-only,
 * ME101 is ME-only, CH101/CS102/HU103/HU105 never appear on
 * CSE-family branches, and HU101/HU102 never appear on
 * CE/ECE/ECS/EE/IT/ME. */
export const SEM1_SOLVED_CODES = new Set([
  "CS101",
  "PH101",
  "M101",
  "CH101",
  "CS102",
  "CE101",
  "EC101",
  "EE101",
  "ME101",
  "HU101",
  "HU102",
  "HU103",
  "HU105",
]);

/** Codes whose Solved tab carries the syllabus-topics caveat
 * (Pack B, plus Pack D's HU103/HU105) instead of the past-paper
 * line (Pack A/C, plus Pack D's HU101/HU102). */
export const SEM1_SOLVED_SYLLABUS_CAVEAT_CODES = new Set([
  "CH101",
  "CS102",
  "CE101",
  "HU103",
  "HU105",
]);

/** getSem1Subject payload: syllabus (official or labelled proxy),
 * revision sheet, checked video (null for HU103), papers and solved
 * practice (only the SEM1_SOLVED_CODES subjects, null
 * elsewhere). */
export interface Sem1SubjectPayload {
  syllabus: Sem1Syllabus | null;
  papers: { label: string; url: string }[];
  revision: Sem1Revision | null;
  video: VideoInfo | null;
  solved: { q: string; answer: string }[] | null;
}

/** Branch id (same ids as BRANCHES) -> its Semester 1 papers, date order. */
export const SEM1_EXAMS: Record<string, { date: string; code: string }[]> = {
  cse: [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "PH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU101" },
    { date: "2027-01-19", code: "HU102" },
  ],
  ce: [
    { date: "2027-01-05", code: "CE101" },
    { date: "2027-01-11", code: "CH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU103" },
    { date: "2027-01-19", code: "HU105" },
    { date: "2027-01-21", code: "CS102" },
  ],
  csbs: [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "PH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU101" },
    { date: "2027-01-19", code: "HU102" },
  ],
  "cse-aiml": [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "PH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU101" },
    { date: "2027-01-19", code: "HU102" },
  ],
  "cse-ds": [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "PH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU101" },
    { date: "2027-01-19", code: "HU102" },
  ],
  cst: [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "PH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU101" },
    { date: "2027-01-19", code: "HU102" },
  ],
  ece: [
    { date: "2027-01-05", code: "EC101" },
    { date: "2027-01-11", code: "CH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU103" },
    { date: "2027-01-19", code: "HU105" },
    { date: "2027-01-21", code: "CS102" },
  ],
  ecs: [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "CH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU103" },
    { date: "2027-01-19", code: "HU105" },
    { date: "2027-01-21", code: "CS102" },
  ],
  ee: [
    { date: "2027-01-05", code: "EE101" },
    { date: "2027-01-11", code: "CH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU103" },
    { date: "2027-01-19", code: "HU105" },
    { date: "2027-01-21", code: "CS102" },
  ],
  it: [
    { date: "2027-01-05", code: "CS101" },
    { date: "2027-01-11", code: "CH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU103" },
    { date: "2027-01-19", code: "HU105" },
    { date: "2027-01-21", code: "CS102" },
  ],
  me: [
    { date: "2027-01-05", code: "ME101" },
    { date: "2027-01-11", code: "CH101" },
    { date: "2027-01-14", code: "M101" },
    { date: "2027-01-16", code: "HU103" },
    { date: "2027-01-19", code: "HU105" },
    { date: "2027-01-21", code: "CS102" },
  ],
};
