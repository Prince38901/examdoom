// Core-content matching for every programme (1 Jan 2027, Prince:
// "Sabhi program stream subject topic sab me all features hona
// chahie… MTech wala me dekha waha per PYQ revision ye wala sec hai
// hi nhi").
//
// Every subject page in ExamDoom now carries the same four sections
// — Revision, PYQ topics, Solved, Syllabus. Where a subject's core
// is the same as a subject whose revision sheet / PYQ topics /
// solved practice are already verified in this site (B.Tech Sem 1/3
// data), that verified content is shown inside the subject page
// with its source labelled, never passed off as this programme's
// own past papers. Subjects with no verified core match still get
// all four sections: official syllabus, checklist, and the
// student's own revision points / PYQ tracker / solved cards /
// module list, saved on their phone. Nothing is guessed.

export interface CoreMatch {
  semester: 1 | 3;
  branchId: string;
  code: string;
  /** Where the shown content actually comes from, for the label. */
  sourceLabel: string;
}

const CSE3 = "B.Tech CSE Sem 3";
const SEM1 = "B.Tech Sem 1";

const RULES: { test: RegExp; match: CoreMatch }[] = [
  { test: /measurement and iot/i, match: { semester: 3, branchId: "ee", code: "EE301", sourceLabel: `${"B.Tech EE Sem 3"} · Measurement and IoT (EE301)` } },
  { test: /operating system/i, match: { semester: 3, branchId: "cse", code: "CS303", sourceLabel: `${CSE3} · Operating Systems (CS303)` } },
  { test: /data structures and algorithms|design and analysis of algorithm|design analysis of algorithm/i, match: { semester: 3, branchId: "cse", code: "CS302", sourceLabel: `${CSE3} · Design and Analysis of Algorithms (CS302)` } },
  { test: /discrete mathematics|mathematical foundations of computer science/i, match: { semester: 3, branchId: "cse", code: "M(CS)301", sourceLabel: `${CSE3} · Discrete Mathematics (M(CS)301)` } },
  { test: /computer architecture|computer organization/i, match: { semester: 3, branchId: "cse", code: "CS301", sourceLabel: `${CSE3} · Computer Architecture (CS301)` } },
  { test: /internet of things|sensors and iot|introduction to iot/i, match: { semester: 3, branchId: "cse", code: "EC(CS)301", sourceLabel: `${CSE3} · Internet of Things (EC(CS)301)` } },
  { test: /artificial intelligence|ai techniques/i, match: { semester: 3, branchId: "cse", code: "CS304", sourceLabel: `${CSE3} · Advanced Artificial Intelligence (CS304)` } },
  { test: /database management/i, match: { semester: 3, branchId: "csbs", code: "CB303", sourceLabel: "B.Tech CSBS Sem 3 · Database Management Systems (CB303)" } },
  { test: /software engineering/i, match: { semester: 3, branchId: "it", code: "IT303", sourceLabel: "B.Tech IT Sem 3 · Software Engineering (IT303)" } },
  { test: /formal language|automata/i, match: { semester: 3, branchId: "it", code: "IT302", sourceLabel: "B.Tech IT Sem 3 · Formal Language and Automata Theory (IT302)" } },
  { test: /oop using c\+\+/i, match: { semester: 3, branchId: "csbs", code: "CB302", sourceLabel: "B.Tech CSBS Sem 3 · OOP Using C++ (CB302)" } },
  { test: /oop using java|object oriented programming/i, match: { semester: 3, branchId: "cse-aiml", code: "AM303", sourceLabel: "B.Tech CSE AIML Sem 3 · OOP Using Java (AM303)" } },
  { test: /data structure/i, match: { semester: 3, branchId: "ece", code: "CS(EC)301", sourceLabel: "B.Tech ECE Sem 3 · Data Structure (CS(EC)301)" } },
  { test: /python/i, match: { semester: 3, branchId: "ee", code: "CS(EE)301", sourceLabel: "B.Tech EE Sem 3 · Programming with Python (CS(EE)301)" } },
  { test: /numerical methods/i, match: { semester: 3, branchId: "ece", code: "M(EC)301", sourceLabel: "B.Tech ECE Sem 3 · Numerical Methods (M(EC)301)" } },
  { test: /materials engineering|engineering materials/i, match: { semester: 3, branchId: "me", code: "ME302", sourceLabel: "B.Tech ME Sem 3 · Materials Engineering (ME302)" } },
  { test: /data handling and visualization|data visualization/i, match: { semester: 3, branchId: "cse-ds", code: "DS303", sourceLabel: "B.Tech CSE DS Sem 3 · Data Handling and Visualization (DS303)" } },
  { test: /programming for problem solving|c programming|advanced computer programming/i, match: { semester: 1, branchId: "cse", code: "CS101", sourceLabel: `${SEM1} · Introduction to Programming and Problem Solving (CS101)` } },
  { test: /environmental science/i, match: { semester: 1, branchId: "cse", code: "HU101", sourceLabel: `${SEM1} · Environmental Science (HU101)` } },
  { test: /indian knowledge|indian culture/i, match: { semester: 1, branchId: "cse", code: "HU102", sourceLabel: `${SEM1} · Indian Knowledge System (HU102)` } },
  { test: /constitution|values and ethics|professional ethics/i, match: { semester: 1, branchId: "cse", code: "HU105", sourceLabel: `${SEM1} · Constitution of India and Professional Ethics (HU105)` } },
  { test: /design thinking/i, match: { semester: 1, branchId: "cse", code: "HU103", sourceLabel: `${SEM1} · Design Thinking and Innovation (HU103)` } },
  { test: /probability|statistical|business statistics/i, match: { semester: 3, branchId: "csbs", code: "M(CB)301", sourceLabel: "B.Tech CSBS Sem 3 · Statistical Methods (M(CB)301)" } },
  { test: /fluid mechanics/i, match: { semester: 3, branchId: "ce", code: "CE304", sourceLabel: "B.Tech CE Sem 3 · Fluid Mechanics (CE304)" } },
  { test: /strength of material/i, match: { semester: 3, branchId: "ce", code: "CE303", sourceLabel: "B.Tech CE Sem 3 · Strength of Materials (CE303)" } },
  { test: /surveying/i, match: { semester: 3, branchId: "ce", code: "CE301", sourceLabel: "B.Tech CE Sem 3 · Surveying (CE301)" } },
  { test: /building materials/i, match: { semester: 3, branchId: "ce", code: "CE302", sourceLabel: "B.Tech CE Sem 3 · Building Materials and Construction (CE302)" } },
  { test: /signals and systems|digital signal processing/i, match: { semester: 3, branchId: "ece", code: "EC303", sourceLabel: "B.Tech ECE Sem 3 · Signals and Systems (EC303)" } },
  { test: /analog electronic|analog and digital electronics/i, match: { semester: 3, branchId: "ece", code: "EC302", sourceLabel: "B.Tech ECE Sem 3 · Analog Electronic Circuit (EC302)" } },
  { test: /digital electronics|digital logic/i, match: { semester: 3, branchId: "ecs", code: "ECS303", sourceLabel: "B.Tech ECS Sem 3 · Digital Electronics Circuits (ECS303)" } },
  { test: /electromagnetic|em theory|antenna|satellite communication|fiber optic|microwave/i, match: { semester: 3, branchId: "ece", code: "EC301", sourceLabel: "B.Tech ECE Sem 3 · EM Theory, Antenna and Propagation (EC301)" } },
  { test: /marketing management/i, match: { semester: 3, branchId: "csbs", code: "BS301", sourceLabel: "B.Tech CSBS Sem 3 · Marketing Management (BS301)" } },
  { test: /economics/i, match: { semester: 3, branchId: "ee", code: "HU(EE)301", sourceLabel: "B.Tech EE Sem 3 · Engineering Economics (HU(EE)301)" } },
  { test: /fundamentals of electrical|basic electrical/i, match: { semester: 3, branchId: "cse-aiml", code: "EC(AM)301", sourceLabel: "B.Tech CSE AIML Sem 3 · Fundamentals of Electrical and Electronics Engineering (EC(AM)301)" } },
  { test: /engineering mathematics|algebra and differential/i, match: { semester: 1, branchId: "cse", code: "M101", sourceLabel: `${SEM1} · Engineering Mathematics - I (M101)` } },
  { test: /manufacturing process/i, match: { semester: 3, branchId: "me", code: "ME304", sourceLabel: "B.Tech ME Sem 3 · Manufacturing Process (ME304)" } },
  { test: /thermodynamics/i, match: { semester: 3, branchId: "me", code: "ME301", sourceLabel: "B.Tech ME Sem 3 · Engineering Thermodynamics (ME301)" } },
];

/** Verified core content for a subject name, or null when no core
 *  subject in the site genuinely matches — the page then shows the
 *  same four sections with syllabus + the student's own material. */
export function coreMatchFor(subjectName: string): CoreMatch | null {
  for (const rule of RULES) {
    if (rule.test.test(subjectName)) return rule.match;
  }
  return null;
}
