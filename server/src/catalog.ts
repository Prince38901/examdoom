// College → Semester → Branch → Subject registry.
//
// This is the one place that knows how content is organised. The UI
// and the actions only ever ask for (college, semester, branch,
// subject code); they never branch on a specific college. Adding a
// college, a semester or a branch later = add its data module and one
// entry here. No UI or action code changes.
//
// Content itself lives in ./data/* (verified data carried over from
// the original LastDayPadhai, 31 Dec 2026). It is served lazily, one
// subject at a time, as a memoised JSON string: a student downloads
// only the subject they open, never every branch (500k-student plan:
// static, cacheable reads; ticks stay on the phone, so studying makes
// zero server writes).

import { SUBJECTS, VIDEOS } from "./data/subject-data";
import { BRANCH_PAPERS, BRANCH_REVISION } from "./data/branch-data";
import { CSE_SOLVED, DEEP_SECTIONS } from "./data/deep-data";
import { SEM1_PAPERS, SEM1_SYLLABUS } from "./data/sem1-data";
import { SEM1_SYLLABUS_MODULES } from "./data/sem1-syllabus-modules";
import { SEM3_SYLLABUS_MODULES } from "./data/sem3-syllabus-modules";
import { SEM1_REVISION, SEM1_VIDEOS } from "./data/sem1-revision";
import { SEM1_SOLVED } from "./data/sem1-solved";
import { LAB_CONTENT } from "./data/lab-data";
import {
  BRANCHES,
  SEM1_EXAMS,
  SEM1_SOLVED_SYLLABUS_CAVEAT_CODES,
  SEM1_SUBJECTS,
  SEM1_SYLLABUS_PROXY,
  sourceStatusFor,
} from "./data/schedule-data";

export interface College {
  id: string;
  name: string;
  semesters: number[];
}

export const COLLEGES: College[] = [
  { id: "narula", name: "Narula Institute of Technology", semesters: [1, 3] },
];

const SOLVED_PAST_PAPER_CAVEAT =
  "Based on one past paper (2025-26, Regulation 2025). Not a guarantee.";
const SOLVED_SYLLABUS_CAVEAT =
  "Practice questions based on official syllabus topics. Past papers were not counted for this subject, so no repeat or marks claim.";
const PROXY_SYLLABUS_LABEL =
  "Syllabus from a similar R25 college. Your college syllabus may differ.";

/** Strip **bold** markers and cut at the first dash for ranked lists. */
function rankedFromSections(
  sections: { title: string; lines: string[] }[] | undefined,
): string[] {
  const first =
    sections?.find((s) => /do first/i.test(s.title)) ?? sections?.[0];
  if (!first) return [];
  return first.lines
    .map((line) => line.replace(/\*\*/g, "").split(" — ")[0]?.trim() ?? "")
    .filter(Boolean);
}

function subjectPayload(college: string, semester: number, branchId: string, code: string) {
  if (college !== "narula") return null;

  if (semester === 1) {
    const revision = SEM1_REVISION[code] ?? null;
    const syllabus = SEM1_SYLLABUS[code] ?? null;
    const solved = SEM1_SOLVED[code] ?? null;
    return {
      code,
      name: SEM1_SUBJECTS[code] ?? code,
      sourceStatus: sourceStatusFor(1, branchId, code),
      label: revision?.basis ?? null,
      status: revision ? "revision" : "dates",
      ranked: revision?.ranked ?? [],
      sections: revision?.sections ?? [],
      video: SEM1_VIDEOS[code] ?? null,
      papers: SEM1_PAPERS[code] ?? [],
      paperNote: null,
      topics: null,
      // Verified module checklist titles only. ME101 is proxy-only
      // and absent from the map, so it fails closed to null.
      syllabusModules: SEM1_SYLLABUS_MODULES[code] ?? null,
      syllabus: syllabus
        ? {
            label: SEM1_SYLLABUS_PROXY.has(code) || syllabus.proxy
              ? PROXY_SYLLABUS_LABEL
              : `Official R25 syllabus · ${syllabus.credits} credits · ${syllabus.hours} hours`,
            note: syllabus.note ?? null,
            modules: syllabus.modules,
          }
        : null,
      solved,
      solvedCaveat: solved
        ? SEM1_SOLVED_SYLLABUS_CAVEAT_CODES.has(code)
          ? SOLVED_SYLLABUS_CAVEAT
          : SOLVED_PAST_PAPER_CAVEAT
        : null,
    };
  }

  if (semester === 3 && branchId === "cse") {
    const subject = SUBJECTS.find((s) => s.code === code);
    if (!subject) return null;
    const solved = subject.solvedItems?.length
      ? subject.solvedItems
      : (CSE_SOLVED[subject.id] ?? null);
    return {
      code: subject.code,
      name: subject.name,
      sourceStatus: sourceStatusFor(3, branchId, code),
      subjectId: subject.id,
      label:
        subject.topics.length > 0
          ? "Most important first, counted from past papers (2025 + 2024). A past-paper count, never a guarantee."
          : "No past paper found for this subject yet. Order is by syllabus modules.",
      status: "revision",
      ranked: subject.topics.length
        ? subject.topics.map((t) => t.name)
        : rankedFromSections(subject.revision),
      sections: subject.revision ?? [],
      video: VIDEOS[subject.id] ?? null,
      papers: subject.papers,
      paperNote: subject.paperNote ?? null,
      topics: subject.topics,
      // Verified module checklist titles only, keyed by branch
      // so nothing leaks across branches (CSE verified from the
      // official R25 PDF; see data/sem3-syllabus-modules.ts).
      syllabusModules: SEM3_SYLLABUS_MODULES[branchId]?.[code] ?? null,
      syllabus: subject.syllabus.length
        ? { label: "Official R25 syllabus", note: null, modules: subject.syllabus }
        : null,
      solved,
      solvedCaveat: solved
        ? "Solved practice from past-paper question types. Not a guarantee."
        : null,
    };
  }

  if (semester === 3) {
    const branch = BRANCHES.find((b) => b.id === branchId);
    const exam = branch?.exams.find((e) => e.code === code);
    if (!branch || !exam) return null;
    const sheet = BRANCH_REVISION[branchId]?.[code];
    const sourceStatus = sourceStatusFor(3, branchId, code);
    // Date-only (ME Mathematics III): publish no topic list, sheet or
    // video implying verified content exists. Real past papers stay.
    const dateOnly = sourceStatus === "date-only";
    const deep = dateOnly ? undefined : DEEP_SECTIONS[branchId]?.[code];
    const sections = dateOnly ? [] : (deep ?? sheet?.sections ?? []);
    const papers = BRANCH_PAPERS[branchId]?.[code];
    return {
      code,
      name: exam.subject,
      sourceStatus,
      label: sheet?.label ?? null,
      status: dateOnly ? "dates" : (sheet?.status ?? (sections.length ? "revision" : "dates")),
      ranked: dateOnly ? [] : rankedFromSections(sections),
      sections,
      video: dateOnly ? null : (sheet?.video ?? null),
      papers: papers?.links ?? [],
      paperNote: papers?.note ?? null,
      topics: null,
      // Verified module checklist titles only, keyed by branch so
      // nothing leaks across branches. Only ECS, CSBS, CE, CSE
      // AIML, EE, CSE DS, CST and CSE (served by its own path above)
      // are transcribed so far; every other branch fails closed
      // to null. Date-only subjects publish no checklist either.
      syllabusModules: dateOnly
        ? null
        : (SEM3_SYLLABUS_MODULES[branchId]?.[code] ?? null),
      syllabus: null,
      solved: null,
      solvedCaveat: null,
    };
  }

  return null;
}

/** Built-once payload strings: content never changes during a run. */
const payloadCache = new Map<string, string | null>();
function memo(key: string, build: () => unknown): string | null {
  let payload = payloadCache.get(key);
  if (payload === undefined) {
    const value = build();
    payload = value == null ? null : JSON.stringify(value);
    payloadCache.set(key, payload);
  }
  return payload;
}

export function getSubjectJson(
  college: string,
  semester: number,
  branchId: string,
  code: string,
): string | null {
  return memo(`subject:${college}:${semester}:${branchId}:${code}`, () =>
    subjectPayload(college, semester, branchId, code),
  );
}

/** Factual scope counts for the home subject cards, computed from
 *  the same payload that powers each subject page — never a second
 *  hand-kept table that can drift: modules = verified syllabus-
 *  module checklist rows, topics = ranked topic list, pyqs = past-
 *  paper links. Zero means "not available" and the card omits that
 *  segment. One tiny memoised read per branch/semester.
 *  moduleIds + topicTickKeys are the exact tickable rows the
 *  subject page renders (verified module checklist ids; CSE Sem 3
 *  PYQ topic tick keys, or IoT's detailed syllabus-point keys —
 *  the one "syllabus points" subject in the client's SUBJECT_META),
 *  so the home card's tick progress counts the same rows against
 *  the student's phone ticks and stale ids never inflate it.
 *  checklist carries those same rows in display order (verified
 *  modules first, then IoT syllabus points, then PYQ topics) with
 *  the label and row anchor the card's Start/Continue line needs —
 *  derived here from the same payload, never a second table. */
export interface ScopeChecklistRow {
  kind: "module" | "point" | "pyq";
  /** Tick key: module id for modules, legacy done-set key else. */
  key: string;
  /** "Module 1 — <title>" (numbered-only modules: just the title). */
  label: string;
  /** DOM id of the checklist row on the Syllabus tab, if any. */
  anchor: string | null;
}

export interface SubjectScope {
  code: string;
  modules: number;
  topics: number;
  pyqs: number;
  /** Revision-sheet sections in the same payload; 0 = no sheet,
   *  so the home card shows no Revision sheet pill for it. */
  sheetSections: number;
  moduleIds: string[];
  topicTickKeys: string[];
  checklist: ScopeChecklistRow[];
}

/** Mirror of the client's validSyllabusModules filter (components):
 *  well-formed rows only, first occurrence of each stable id. */
function validModules(
  items: { id: string; number: number; title: string }[] | null | undefined,
): { id: string; number: number; title: string }[] {
  const seen = new Set<string>();
  const rows: { id: string; number: number; title: string }[] = [];
  for (const item of items ?? []) {
    if (
      !item ||
      typeof item.id !== "string" ||
      !item.id ||
      seen.has(item.id) ||
      !Number.isInteger(item.number) ||
      item.number < 1 ||
      typeof item.title !== "string" ||
      !item.title.trim()
    ) {
      continue;
    }
    seen.add(item.id);
    rows.push(item);
  }
  return rows;
}

/** Mirror of the client's checklistRowAnchor (lib.tsx): the DOM id
 *  the Syllabus tab gives one verified-module checklist row. */
function checklistRowAnchor(code: string, moduleId: string): string {
  const clean = (text: string) => text.replace(/[^a-z0-9]+/gi, "-");
  return `checklist-${clean(code)}-${clean(moduleId)}`;
}

export function getScopeCountsJson(
  college: string,
  semester: number,
  branchId: string,
): string | null {
  return memo(`scope:${college}:${semester}:${branchId}`, () => {
    if (college !== "narula") return null;
    const codes =
      semester === 1
        ? (SEM1_EXAMS[branchId] ?? []).map((exam) => exam.code)
        : semester === 3
          ? (BRANCHES.find((b) => b.id === branchId)?.exams ?? []).map(
              (exam) => exam.code,
            )
          : [];
    if (codes.length === 0) return null;
    const scopes: SubjectScope[] = codes.map((code) => {
      const payload = subjectPayload(college, semester, branchId, code);
      const subjectId =
        payload && "subjectId" in payload ? payload.subjectId : null;
      let topicTickKeys: string[] = [];
      const checklist: ScopeChecklistRow[] = validModules(
        payload?.syllabusModules,
      ).map((mod) => {
        // Numbered-only modules carry the title "Module N" (the
        // official PDF gives no title). Where the same payload's
        // detailed syllabus lists that module's topics, the label
        // names its first topic; otherwise it stays "Module N" —
        // nothing invented, exactly like the checklist row.
        const numberedOnly =
          /^Module [0-9]+$/.test(mod.title) ||
          /^Module [IVX]+$/.test(mod.title);
        let label = numberedOnly
          ? mod.title
          : `Module ${mod.number} — ${mod.title.trim()}`;
        if (numberedOnly && payload?.syllabus) {
          const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][
            mod.number - 1
          ];
          const detailed = payload.syllabus.modules.find((entry) =>
            new RegExp(
              `^Module (?:${mod.number}${roman ? `|${roman}` : ""})(?![0-9IVX])`,
            ).test(entry.title),
          );
          const firstTopic = detailed?.items[0]
            ?.replace(/\*\*/g, "")
            .trim();
          if (firstTopic) label = `${mod.title} — ${firstTopic}`;
        }
        return {
          kind: "module" as const,
          key: mod.id,
          label,
          anchor: checklistRowAnchor(code, mod.id),
        };
      });
      if (payload && subjectId) {
        if (payload.topics?.length) {
          topicTickKeys = payload.topics.map(
            (topic) => `${subjectId}:${topic.id}`,
          );
          for (const topic of payload.topics) {
            checklist.push({
              kind: "pyq",
              key: `${subjectId}:${topic.id}`,
              label: topic.name,
              anchor: null,
            });
          }
        } else if (subjectId === "iot" && payload.syllabus) {
          topicTickKeys = payload.syllabus.modules.flatMap((mod, mi) =>
            mod.items.map((_, ii) => `syl:${subjectId}:${mi}:${ii}`),
          );
          payload.syllabus.modules.forEach((mod, mi) => {
            mod.items.forEach((item, ii) => {
              checklist.push({
                kind: "point",
                key: `syl:${subjectId}:${mi}:${ii}`,
                label: `${mod.title} — ${item.replace(/\*\*/g, "").trim()}`,
                anchor: `syllabus-module-${code}-${mi}-item-${ii}`,
              });
            });
          });
        }
      }
      return {
        code,
        modules: payload?.syllabusModules?.length ?? 0,
        topics: payload?.ranked.length ?? 0,
        pyqs: payload?.papers.length ?? 0,
        sheetSections: payload?.sections.length ?? 0,
        moduleIds: checklist
          .filter((row) => row.kind === "module")
          .map((row) => row.key),
        topicTickKeys,
        checklist,
      };
    });
    return scopes;
  });
}

export function getLabJson(college: string, labId: string): string | null {
  if (college !== "narula") return null;
  return memo(`lab:${college}:${labId}`, () => LAB_CONTENT[labId] ?? null);
}

export interface CalendarExam {
  code: string;
  subject: string;
  iso: string;
  startLabel: string;
}

/** Official schedule for one college/semester/branch, or null. */
export function calendarExams(
  college: string,
  semester: number,
  branchId: string,
): CalendarExam[] | null {
  if (college !== "narula") return null;
  if (semester === 3) {
    const branch = BRANCHES.find((b) => b.id === branchId);
    if (!branch) return null;
    return branch.exams.map((exam) => ({
      code: exam.code,
      subject: exam.subject,
      iso: `${exam.date}T${String(branch.startHour).padStart(2, "0")}:00:00+05:30`,
      startLabel: branch.startHour === 10 ? "10 am" : "2 pm",
    }));
  }
  if (semester === 1) {
    const schedule = SEM1_EXAMS[branchId];
    if (!schedule) return null;
    return schedule.map((exam) => ({
      code: exam.code,
      subject: SEM1_SUBJECTS[exam.code] ?? exam.code,
      iso: `${exam.date}T14:00:00+05:30`,
      startLabel: "2 pm",
    }));
  }
  return null;
}
