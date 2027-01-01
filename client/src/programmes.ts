// ExamDoom — whole-college programme registry for Narula Institute
// of Technology. Every programme, branch and semester the college
// runs, with only verified facts: official exam schedules where the
// college published them (15 Dec 2026 notice for Sem 1/3 + PG Sem 1,
// 17 Nov 2026 notice for Sem 5/7 + PG Sem 3), official syllabus PDFs
// from the college curriculum hub, and an honest "not announced yet"
// where no schedule exists (even semesters 2026-27, Diploma routine).
// Researched 1 Jan 2027 from nit.ac.in; see DATA-PLAN.md.
// B.Tech Sem 1/3 keep their full revision content via catalog-data;
// this file carries the schedule/subject layer for everything else.

export type ProgrammeId =
  | "btech" | "mtech" | "diploma" | "mca" | "bca" | "bba" | "bbahm";

export interface ProgrammeBranch {
  id: string;
  code: string;
  name: string;
  intake?: number;
  /** Official syllabus PDFs, newest regulation first. */
  syllabus: { label: string; url: string }[];
}

export interface Programme {
  id: ProgrammeId;
  code: string;
  name: string;
  duration: string;
  semesters: number[];
  branches: ProgrammeBranch[];
  note?: string;
}

/** One scheduled paper: [date ISO, code, name]. Time is per
 *  programme-semester (see TIME_LABELS), all Asia/Kolkata, 3 hours. */
export type Paper = readonly [date: string, code: string, name: string];

const BTECH_SYLLABUS: Record<string, { r23: string; r25: string }> = {
  cse: { r23: "https://www.nit.ac.in/pdf/cse-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_CSE_25.pdf" },
  ece: { r23: "https://www.nit.ac.in/pdf/ece-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_ECE_25.pdf" },
  it: { r23: "https://www.nit.ac.in/pdf/it-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_IT_25.pdf" },
  ee: { r23: "https://www.nit.ac.in/pdf/ee-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_EE_25.pdf" },
  ce: { r23: "https://www.nit.ac.in/pdf/ce-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_CE_25.pdf" },
  me: { r23: "https://www.nit.ac.in/pdf/me-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_ME_25.pdf" },
  ecs: { r23: "https://www.nit.ac.in/pdf/ecs-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_ECS_25.pdf" },
  cst: { r23: "https://www.nit.ac.in/pdf/cst-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_CST_25.pdf" },
  csbs: { r23: "https://www.nit.ac.in/pdf/csbs-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_CSBS_25.pdf" },
  "cse-aiml": { r23: "https://www.nit.ac.in/pdf/cse-ai-ml-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_AIML_25.pdf" },
  "cse-ds": { r23: "https://www.nit.ac.in/pdf/ds-ug-r-23.pdf", r25: "https://www.nit.ac.in/pdf/B.Tech_DS_25.pdf" },
};

function btechBranch(id: string, code: string, name: string, intake: number): ProgrammeBranch {
  const s = BTECH_SYLLABUS[id];
  return {
    id, code, name, intake,
    syllabus: s
      ? [
          { label: "Official syllabus · Regulation 2025 (Sem 1–4)", url: s.r25 },
          { label: "Official syllabus · Regulation 2023 (Sem 5–8)", url: s.r23 },
        ]
      : [],
  };
}

export const PROGRAMMES: Programme[] = [
  {
    id: "btech", code: "B.Tech", name: "Bachelor of Technology",
    duration: "4 years · 8 semesters", semesters: [1, 2, 3, 4, 5, 6, 7, 8],
    branches: [
      btechBranch("cse", "CSE", "Computer Science and Engineering", 300),
      btechBranch("cse-aiml", "CSE AIML", "CSE (Artificial Intelligence and Machine Learning)", 240),
      btechBranch("cse-ds", "CSE DS", "CSE (Data Science)", 120),
      btechBranch("cst", "CST", "Computer Science and Technology", 60),
      btechBranch("csbs", "CSBS", "Computer Science and Business Systems", 60),
      btechBranch("it", "IT", "Information Technology", 180),
      btechBranch("ece", "ECE", "Electronics and Communication Engineering", 150),
      btechBranch("ecs", "ECS", "Electronics and Computer Science", 30),
      btechBranch("ee", "EE", "Electrical Engineering", 60),
      btechBranch("ce", "CE", "Civil Engineering", 60),
      btechBranch("me", "ME", "Mechanical Engineering", 60),
    ],
  },
  {
    id: "mtech", code: "M.Tech", name: "Master of Technology",
    duration: "2 years · 4 semesters", semesters: [1, 2, 3, 4],
    note: "Sem 3 has theory papers plus Dissertation Stage I. Sem 4 is dissertation and viva — confirm your department's exact structure.",
    branches: [
      { id: "mtech-cse", code: "CSE", name: "Computer Science and Engineering", intake: 18,
        syllabus: [{ label: "Official M.Tech CSE syllabus (R25)", url: "https://www.nit.ac.in/pdf/M.Tech_CSE_25.pdf" }] },
      { id: "mtech-ece", code: "ECE", name: "Electronics and Communication Engineering", intake: 12,
        syllabus: [{ label: "Official M.Tech ECE syllabus (R25)", url: "https://www.nit.ac.in/pdf/M.Tech_ECE_25.pdf" }] },
      { id: "mtech-ps", code: "Power Systems", name: "Electrical Engineering (Power Systems)", intake: 12,
        syllabus: [{ label: "Official M.Tech Power Systems syllabus (R25)", url: "http://www.nit.ac.in/pdf/ee-pg-25.pdf" }] },
      { id: "mtech-se", code: "Structural", name: "Civil Engineering (Structural Engineering)", intake: 30,
        syllabus: [{ label: "Official M.Tech Structural syllabus (R25)", url: "https://www.nit.ac.in/pdf/M.Tech_SE_25.pdf" }] },
      { id: "mtech-gte", code: "Geotechnical", name: "Civil Engineering (Geotechnical Engineering)", intake: 18,
        syllabus: [{ label: "Official M.Tech Geotechnical syllabus (R25)", url: "https://www.nit.ac.in/pdf/M.Tech_GTE_25.pdf" }] },
    ],
  },
  {
    id: "diploma", code: "Diploma", name: "Diploma in Engineering",
    duration: "3 years · 6 semesters", semesters: [1, 2, 3, 4, 5, 6],
    note: "Diploma runs under WBSCT&VE&SD (state council), not MAKAUT. The 15 Dec 2026 college notice says Sem 1–6 exams will be held at government institutes and students must await the schedule and centre allocation.",
    branches: [
      { id: "dip-ece", code: "ECE", name: "Electronics and Communication Engineering", intake: 30,
        syllabus: [{ label: "Official diploma ECE syllabus", url: "https://www.nit.ac.in/pdf/ece-diploma.pdf" }] },
      { id: "dip-ee", code: "EE", name: "Electrical Engineering", intake: 60,
        syllabus: [{ label: "Official diploma EE syllabus", url: "https://www.nit.ac.in/pdf/ee-diploma.pdf" }] },
      { id: "dip-ce", code: "CE", name: "Civil Engineering", intake: 30,
        syllabus: [{ label: "Official diploma CE syllabus", url: "https://www.nit.ac.in/pdf/ce-diploma.pdf" }] },
      { id: "dip-me", code: "ME", name: "Mechanical Engineering", intake: 60,
        syllabus: [{ label: "Official diploma ME syllabus", url: "https://www.nit.ac.in/pdf/me-diploma.pdf" }] },
    ],
  },
  {
    id: "mca", code: "MCA", name: "Master of Computer Applications",
    duration: "2 years · 4 semesters", semesters: [1, 2, 3, 4],
    branches: [
      { id: "mca", code: "MCA", name: "Master of Computer Applications", intake: 60,
        syllabus: [{ label: "Official MCA syllabus (R25)", url: "https://www.nit.ac.in/pdf/NiT_MCA_R25_Autonomy_Syllabus.pdf" }] },
    ],
  },
  {
    id: "bca", code: "BCA", name: "Bachelor of Computer Application",
    duration: "8 semesters (current batches)", semesters: [1, 2, 3, 4, 5, 6, 7, 8],
    branches: [
      { id: "bca", code: "BCA", name: "Bachelor of Computer Application", intake: 120,
        syllabus: [
          { label: "Official BCA syllabus (R25)", url: "https://www.nit.ac.in/pdf/BCA_25.pdf" },
          { label: "Official BCA syllabus (R24)", url: "https://www.nit.ac.in/pdf/BCA_24.pdf" },
        ] },
    ],
  },
  {
    id: "bba", code: "BBA", name: "Bachelor of Business Administration",
    duration: "8 semesters (current batches)", semesters: [1, 2, 3, 4, 5, 6, 7, 8],
    branches: [
      { id: "bba", code: "BBA", name: "Bachelor of Business Administration", intake: 90,
        syllabus: [{ label: "Official BBA syllabus (R25)", url: "https://www.nit.ac.in/pdf/BBA_25.pdf" }] },
    ],
  },
  {
    id: "bbahm", code: "BBA-HM", name: "BBA in Hospital Management",
    duration: "Existing batches", semesters: [1, 2, 3, 4, 5, 6, 7, 8],
    note: "BBA-HM runs for existing batches. It is not in the college's 2026 admission list and no syllabus PDF is published on the curriculum hub — check your department for papers and dates.",
    branches: [
      { id: "bbahm", code: "BBA-HM", name: "BBA in Hospital Management", intake: 60, syllabus: [] },
    ],
  },
];

export const PROGRAMME_BY_ID = new Map(PROGRAMMES.map((p) => [p.id, p]));

/** Paper start hour (IST) per programme-semester with a published
 *  schedule; every paper runs 3 hours. */
function startHour(programme: ProgrammeId, semester: number): number {
  if (programme === "btech") return 14;
  if (programme === "mtech") return semester === 1 ? 10 : 14;
  if (programme === "mca") return semester === 1 ? 10 : 14;
  if (programme === "bca") return semester === 5 ? 14 : 10;
  if (programme === "bba") return semester === 1 ? 10 : 14;
  return 10;
}

export interface ScheduledPaper {
  date: string;
  code: string;
  name: string;
  iso: string;
  timeLabel: string;
  startLabel: string;
}

/** Published schedules transcribed from the official notices.
 *  Key: programme|branch|semester. Same date twice = elective
 *  options; the student's paper is the one they chose. */
const SCHEDULES: Record<string, Paper[]> = {
  // ---- B.Tech Sem 5 (R23, Dec 2026, 2-5 pm) ----
  "btech|ce|5": [["2026-12-02","CE501","Structural Design - I"],["2026-12-04","CE503","Highway and Transportation Engineering"],["2026-12-07","CE504","Environmental Engineering"],["2026-12-09","CE505B","Surveying and Geomatics"]],
  "btech|csbs|5": [["2026-12-02","CB501","Design and Analysis of Algorithms"],["2026-12-04","CB502","Compiler Design (Lex and Yacc)"],["2026-12-07","BS501","Fundamentals of Management"],["2026-12-09","BS502","Business Strategy"],["2026-12-11","BS503","Design Thinking"]],
  "btech|cse|5": [["2026-12-02","CS501","Artificial Intelligence"],["2026-12-04","CS502","Database Management Systems"],["2026-12-07","CS504A","Compiler Design"],["2026-12-09","HU(CS)501","Economics for Engineers"]],
  "btech|cse-aiml|5": [["2026-12-02","AM504B","Cryptography and Network Security"],["2026-12-04","AM502","Database Management Systems"],["2026-12-07","AM503","Computer Networks"],["2026-12-09","HU(AM)501","Economics for Engineers"]],
  "btech|cse-ds|5": [["2026-12-02","DS501","Artificial Intelligence"],["2026-12-04","DS502","Database Management Systems"],["2026-12-07","DS504B","Cryptography and Network Security"],["2026-12-09","HU(DS)501","Business Communication and Value Science"]],
  "btech|cst|5": [["2026-12-02","CT501","Artificial Intelligence"],["2026-12-04","CT502","Database Management Systems"],["2026-12-07","CT504C","Compiler Design"],["2026-12-09","HU(CT)501","Economics for Engineers"]],
  "btech|ece|5": [["2026-12-02","EC501","Digital Signal Processing"],["2026-12-04","EC502","Microprocessor and Microcontroller"],["2026-12-07","EC503","Computer Network"],["2026-12-09","EC504C","RF and Microwave Engineering"],["2026-12-11","HU(EC)501","Business Communication"]],
  "btech|ecs|5": [["2026-12-02","ECS501","Communication Engineering"],["2026-12-04","ECS502","Formal Language and Automata Theory"],["2026-12-07","EC(ECS)501C","Sensors and Applications"],["2026-12-09","HU(ECS)501","Economics for Engineers"]],
  "btech|ee|5": [["2026-12-02","EE501","Electrical Machines - II"],["2026-12-04","CS(EE)501A","Database Management System"],["2026-12-04","CS(EE)501C","Sensors and IoT"],["2026-12-07","EE502","Power System - I"],["2026-12-09","EE503","Power Electronics"]],
  "btech|it|5": [["2026-12-02","IT504","Artificial Intelligence"],["2026-12-04","IT501","Database Management System"],["2026-12-07","IT502","Computer Networking"],["2026-12-09","IT503","Design and Analysis of Algorithm"]],
  "btech|me|5": [["2026-12-02","ME501","Heat Transfer"],["2026-12-04","ME502","Kinematics and Dynamics of Machines"],["2026-12-07","ME503A","Refrigeration and Air Conditioning"]],
  // ---- B.Tech Sem 7 (R23, Dec 2026, 2-5 pm) ----
  "btech|ce|7": [["2026-12-01","CE701","Advanced Transportation Engineering"],["2026-12-03","CE702B","Advanced Foundation Engineering"],["2026-12-05","CE703A","Water and Wastewater Engineering"],["2026-12-08","CE704C","Finite Element Method"],["2026-12-10","HU(CE)705","Economics for Engineers"]],
  "btech|csbs|7": [["2026-12-01","CB701","Usability Design of Software Applications"],["2026-12-03","CB702","IT Workshop Scilab / MATLAB"],["2026-12-05","BS701","Financial Management"],["2026-12-08","BS702","Human Resource Management"],["2026-12-10","CB703B","Introduction to IoT"],["2026-12-12","CB704C","Mobile Computing"]],
  "btech|cse|7": [["2026-12-01","CS701","Neural Networks and Deep Learning"],["2026-12-03","CS702C","Advanced Operating Systems"],["2026-12-05","CS703C","Data Mining and Data Warehouse"],["2026-12-08","HU(CS)701","Human Resource Development and Organizational Behavior"]],
  "btech|cse-aiml|7": [["2026-12-01","AM701","Neural Networks and Deep Learning"],["2026-12-03","AM702C","Web Technology"],["2026-12-05","AM703B","Soft Computing"],["2026-12-08","HU(AM)701","Human Resource Development and Organizational Behavior"]],
  "btech|cse-ds|7": [["2026-12-01","DS701","Neural Networks and Deep Learning"],["2026-12-03","CS(DS)701B","Image Processing"],["2026-12-05","DS703C","Data Mining and Data Warehouse"],["2026-12-08","DS702B","Decision Support Systems and Intelligent Systems"]],
  "btech|cst|7": [["2026-12-01","CT701","Artificial Neural Networks and Deep Learning"],["2026-12-03","CT702A","Advanced Computer Architecture"],["2026-12-05","CT703C","Information Theory and Coding"],["2026-12-08","HU(CT)701","Human Resource Development and Organizational Behavior"]],
  "btech|ece|7": [["2026-12-01","EC701","Satellite Communication"],["2026-12-03","EC703B","Machine Learning"],["2026-12-03","EC703C","IC Technology"],["2026-12-05","EC702A","Information Theory and Coding"],["2026-12-05","EC702B","Fiber Optic Communication"],["2026-12-08","CS(EC)701B","Deep Learning"],["2026-12-08","CS(EC)701C","Cyber Security and Cryptography"],["2026-12-10","HU(EC)701","Economics for Engineers"]],
  "btech|ecs|7": [["2026-12-01","ECS701","Industrial Automation"],["2026-12-03","ECS702A","Machine Learning"],["2026-12-05","EC(ECS)704B","Fiber Optics Communication"],["2026-12-08","ECS703B","Software Engineering"]],
  "btech|ee|7": [["2026-12-01","EE701","Control Systems - II"],["2026-12-03","EE702","Electric Vehicles"],["2026-12-05","EE703B","Introduction to Smart Grid"],["2026-12-08","EE704C","HVDC Transmission Systems"],["2026-12-10","CS(EE)701C","Object Oriented Programming"]],
  "btech|it|7": [["2026-12-01","IT701B","Internet Technology"],["2026-12-03","IT703A","Advanced Database Management System"],["2026-12-05","IT702B","Cyber Security"],["2026-12-08","IT704B","Modelling and Simulation"]],
  "btech|me|7": [["2026-12-01","ME701","Advanced Manufacturing Technology"],["2026-12-03","ME702A","Automobile Engineering"],["2026-12-05","ME703A","Materials Handling"],["2026-12-08","EE(ME)701B","Electric Vehicles"],["2026-12-10","HU(ME)701","Economics for Engineers"]],
  // ---- M.Tech Sem 1 (Jan 2027, 10 am-1 pm) ----
  "mtech|mtech-cse|1": [["2027-01-05","CSM102","Advanced Data Structures and Algorithms"],["2027-01-11","CSM103","Advanced Operating System"],["2027-01-14","CSM104D","Advanced Soft Computing"],["2027-01-16","CSM105C","Computer Vision"],["2027-01-19","CSM106","Research Methodology and IPR"],["2027-01-21","CSM101","Mathematical Foundations of Computer Science"]],
  "mtech|mtech-ece|1": [["2027-01-05","MECE103","Low Power VLSI Design"],["2027-01-08","MECE101","Probability and Stochastic Processes"],["2027-01-11","MECE104D","Pattern Recognition and Machine Learning"],["2027-01-14","MECE105B","Remote Sensing"],["2027-01-16","MECE106","Research Methodology and IPR"],["2027-01-19","MECE107","English for Research Paper Writing"],["2027-01-21","MECE102","Advanced Digital Signal Processing"]],
  "mtech|mtech-gte|1": [["2027-01-05","GTE101","Advanced Mechanics of Soil and Rock"],["2027-01-11","GTE103A","Soil Structure Interaction"],["2027-01-14","GTE102","Advanced Foundation Engineering - I"],["2027-01-16","GTE104B","Slope Stability and Earthen Dam"],["2027-01-19","GTE105","Research Methodology and IPR"]],
  "mtech|mtech-ps|1": [["2027-01-05","PSM101","Application of Optimization Techniques in Power Systems"],["2027-01-11","PSM102","Advanced Power System Analysis"],["2027-01-14","PSM103C","Power Quality"],["2027-01-16","PSM104B","Advanced Converter Technology"]],
  "mtech|mtech-se|1": [["2027-01-05","SE101","Advanced Structural Analysis"],["2027-01-11","SE102","Soil Structure Interaction"],["2027-01-14","SE103A","Advanced Pre-Stressed Concrete"],["2027-01-16","SE104A","Repair and Rehabilitation of Structure"],["2027-01-19","SE105","Research Methodology and IPR"]],
  // ---- M.Tech Sem 3 (Dec 2026, 2-5 pm; CSE had no theory section) ----
  "mtech|mtech-ece|3": [["2026-12-08","MECE301B","Optimization Techniques"],["2026-12-10","MECE302A","Business Analytics"]],
  "mtech|mtech-gte|3": [["2026-12-08","GTE301A","Geotechnical Earthquake Engineering"],["2026-12-10","GTE302D","Waste to Energy"]],
  "mtech|mtech-ps|3": [["2026-12-08","PSM301D","AI Techniques"],["2026-12-10","PSM302B","Industrial Safety"]],
  "mtech|mtech-se|3": [["2026-12-08","SE301A","Design of Structures for Dynamic Loads"],["2026-12-10","SE302D","Waste to Energy"]],
  // ---- MCA ----
  "mca|mca|1": [["2027-01-05","MCA101","Programming for Problem Solving Using C"],["2027-01-11","MCA102","Relational Database Management System"],["2027-01-14","MCA103","Computer Organization and Architecture"],["2027-01-16","MCA104","Discrete Mathematics and Graph Theory"],["2027-01-19","MCA105E","Values and Ethics in Profession"]],
  "mca|mca|3": [["2026-12-01","MCA301","Software Engineering"],["2026-12-03","MCA302","Artificial Intelligence"],["2026-12-08","MCA303","Object Oriented Programming with Java"],["2026-12-10","MCAE304A","Basic Data Science"],["2026-12-10","MCAE304C","Cloud Computing"],["2026-12-10","MCAE304D","Web Technology"],["2026-12-12","MCAE305A","Machine Learning"],["2026-12-12","MCAE305D","Cryptography"]],
  // ---- BCA ----
  "bca|bca|1": [["2027-01-05","BCAG25-COR102","Mathematical Foundation of Computer Science - I"],["2027-01-11","BCAG25-SEC101","C Programming"],["2027-01-14","BCAG25-AEC101","English and Professional Communications"],["2027-01-16","BCAG25-MDE101","Indian Knowledge System"],["2027-01-19","BCAG25-VAC101","Environmental Science and Sustainability"],["2027-01-21","BCAG25-COR101","Computer Organization and Architecture"]],
  "bca|bca|3": [["2027-01-06","BCAG25-DSE301C","Web Programming - I"],["2027-01-13","BCAG25-SEC301","Object Oriented Programming"],["2027-01-15","BCAG25-COR303","Artificial Intelligence"],["2027-01-18","BCAG25-COR302","Database Management System"],["2027-01-20","BCAG25-COR301","Probability and Statistics"]],
  "bca|bca|5": [["2026-12-02","BCA24-CC-502","Object Oriented Programming with Java"],["2026-12-04","BCA24-DSE-503","Entrepreneurship"],["2026-12-07","BCA24-CC-501","PHP with MySQL"],["2026-12-09","BCA24-DSE-504","Financial Management"]],
  // ---- BBA ----
  "bba|bba|1": [["2027-01-05","BBA103","Business Statistics and Logic"],["2027-01-08","SEC101","Computer Concepts and Applications"],["2027-01-11","BBA101","Principles of Management"],["2027-01-14","AEC101","General English"],["2027-01-16","MDE101A","Indian Culture and Civilisation with its Knowledge Systems and Traditions"],["2027-01-19","VAC101","Environmental Science and Sustainability"],["2027-01-21","BBA102","Business Economics"]],
  "bba|bba|3": [["2027-01-06","AEC301","The Constitution, Human Rights and Law"],["2027-01-13","GE6B-06","Values and Ethics"],["2027-01-15","BBA302","Organizational Behaviour"],["2027-01-18","BBA301","Operations Management"],["2027-01-20","BBA303","MS Office"]],
  "bba|bba|5": [["2026-12-02","BBA502B","Financial Markets, Institutions and Services"],["2026-12-04","BBA501","Entrepreneurship Development"],["2026-12-07","BBA503C","Labour Laws"],["2026-12-09","BBA504","Cloud Computing"],["2026-12-11","BBA505","Graphic Design with Photoshop and Illustrator"]],
};

const NO_PAPERS: ScheduledPaper[] = [];
const PAPER_CACHE = new Map<string, ScheduledPaper[]>();

/** Published papers for one programme/branch/semester, or [] when
 *  the college has not published a schedule. B.Tech Sem 1/3 are
 *  served by catalog-data (full revision content) instead. */
export function papersFor(
  programme: ProgrammeId,
  branchId: string,
  semester: number,
): ScheduledPaper[] {
  const key = `${programme}|${branchId}|${semester}`;
  let papers = PAPER_CACHE.get(key);
  if (!papers) {
    const raw = SCHEDULES[key];
    if (!raw) {
      papers = NO_PAPERS;
    } else {
      const hour = startHour(programme, semester);
      papers = raw.map(([date, code, name]) => ({
        date, code, name,
        iso: `${date}T${String(hour).padStart(2, "0")}:00:00+05:30`,
        timeLabel: hour === 10 ? "10 am–1 pm" : "2–5 pm",
        startLabel: hour === 10 ? "10 am" : "2 pm",
      }));
    }
    PAPER_CACHE.set(key, papers);
  }
  return papers;
}

/** Regulation label for a semester, from the published notices.
 *  Even-semester labels follow the same cohort (schedule pending). */
export function regulationLabel(programme: ProgrammeId, semester: number): string {
  if (programme === "btech") {
    if (semester <= 4) return "Regulation 2025";
    return "Regulation 2023";
  }
  if (programme === "mtech" || programme === "mca") return "Regulation 2025";
  if (programme === "bca") return semester <= 4 ? "Regulation 2025" : "Regulation 2024";
  if (programme === "bba") {
    if (semester <= 2) return "Regulation 2026";
    if (semester <= 4) return "Regulation 2025";
    return "Regulation 2024";
  }
  if (programme === "diploma") return "WBSCT&VE&SD";
  return "";
}

/** Honest status line when no schedule is published. */
export function scheduleStatus(
  programme: ProgrammeId,
  semester: number,
): string {
  if (programme === "diploma") {
    return "Exam schedule not announced yet. The college notice of 15 Dec 2026 says Sem 1–6 diploma exams will be at government institutes — await the schedule and centre allocation.";
  }
  if (programme === "mtech" && semester === 4) {
    return "Dissertation semester — no theory schedule. Confirm submission and viva dates with your department.";
  }
  if (programme === "mtech" && semester === 3) {
    return "No theory papers were listed for this specialisation in the Dec 2026 schedule — Sem 3 also carries Dissertation Stage I. Confirm with your department.";
  }
  if (programme === "bbahm") {
    return "No schedule is published on the college notice board for BBA-HM — check your department.";
  }
  return `Semester ${semester} exam schedule not announced yet. Dates will appear here when the college publishes the notice.`;
}

export const SCHEDULE_SOURCE = {
  jan: {
    label: "Source: official exam schedule, 15 Dec 2026 (PDF)",
    url: "https://www.nit.ac.in/uploads/6b2113352c47b-Exam Schedule (1,3).pdf",
  },
  dec: {
    label: "Source: official exam schedule, 17 Nov 2026 (PDF)",
    url: "https://www.nit.ac.in/uploads/6afc4aed4d050-PG3+UG5+UG7 - Exam Schedule (NIT).pdf",
  },
  diploma: {
    label: "Source: diploma centre-allocation notice, 15 Dec 2026 (PDF)",
    url: "https://www.nit.ac.in/uploads/6b20f972907ed-Examination Centre Allocation for Diploma Examinations.pdf",
  },
  hub: {
    label: "All official syllabi: nit.ac.in curriculum hub",
    url: "https://www.nit.ac.in/curriculum-syllabus.php",
  },
} as const;
