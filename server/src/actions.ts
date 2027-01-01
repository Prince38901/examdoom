// ExamDoom actions. Content is public, static and read-only:
// lazy reads only, nothing else. Personal progress (ticks, forget
// list, branch choice) never reaches the server — it lives in each
// student's phone localStorage, so any number of students studying
// makes zero server writes. Payloads travel as one memoised JSON
// string per subject/lab (see catalog.ts).

import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import {
  calendarExams,
  getLabJson,
  getScopeCountsJson,
  getSubjectJson,
} from "./catalog";

const jsonResponse = z.object({ json: z.string().nullable() });

// --- Exam calendar file (.ics) -------------------------------------
// iPhone students get a hosted .ics (text/calendar) so Apple
// Calendar opens with its own "Add All" sheet instead of a Google
// redirect. The exam list is public schedule data, so the file is a
// public blob: the link must work when iOS hands it to Safari,
// outside the app session. The key is a hash of the contents, so the
// same branch/semester always reuses one file.

const ICS_FMT = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function icsLocalStamp(instant: number) {
  const parts = ICS_FMT.formatToParts(new Date(instant));
  const get = (type: string) => parts.find((x) => x.type === type)?.value ?? "00";
  return `${get("year")}${get("month")}${get("day")}T${get("hour")}${get("minute")}${get("second")}`;
}

function icsUtcStamp(instant: number) {
  return new Date(instant).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function icsEscape(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Every exam, stable code+date UID (re-adding never duplicates),
 *  reminders 7 pm the evening before and 2 hours before. DTSTAMP is
 *  fixed so identical lists hash to the same blob key. */
function buildExamCalendar(
  exams: { code: string; subject: string; iso: string; startLabel: string }[],
  semester: number,
  branchId: string,
) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ExamDoom//Exams//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Kolkata",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];
  for (const exam of exams) {
    const start = new Date(exam.iso).getTime();
    const day = icsLocalStamp(start).slice(0, 8);
    const uidCode = exam.code.toLowerCase().replace(/[^a-z0-9]/g, "");
    const y = Number(day.slice(0, 4));
    const m = Number(day.slice(4, 6));
    const d = Number(day.slice(6, 8));
    const eveningBefore = Date.UTC(y, m - 1, d - 1, 13, 30);
    lines.push(
      "BEGIN:VEVENT",
      // UID prefix kept stable from before the ExamDoom rename, so re-adding never duplicates.
      `UID:lastdaypadhai-sem${semester}-${branchId}-${uidCode}-${day}@narula`,
      "SEQUENCE:1",
      "DTSTAMP:20261231T000000Z",
      `DTSTART;TZID=Asia/Kolkata:${icsLocalStamp(start)}`,
      `DTEND;TZID=Asia/Kolkata:${icsLocalStamp(start + 3 * 3_600_000)}`,
      `SUMMARY:${icsEscape(`${exam.code} — ${exam.subject}`)}`,
      `DESCRIPTION:${icsEscape(`${exam.code} exam · Semester ${semester} · ${branchId.toUpperCase()} · Narula Institute of Technology`)}`,
      `LOCATION:${icsEscape("Narula Institute of Technology")}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(`Tomorrow ${exam.startLabel}: ${exam.code} ${exam.subject}`)}`,
      `TRIGGER;VALUE=DATE-TIME:${icsUtcStamp(eveningBefore)}`,
      "END:VALARM",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(`Today ${exam.startLabel}: ${exam.code} ${exam.subject}`)}`,
      `TRIGGER;VALUE=DATE-TIME:${icsUtcStamp(start - 2 * 3_600_000)}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

/** FNV-1a hash, hex — only a stable file name, not a security value. */
function contentKey(text: string) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return `examdoom-exams-${(hash >>> 0).toString(16)}.ics`;
}

export const Actions = {
  getSubject: defineAction({
    description:
      "Fetch one subject's full revision content (most-important order, revision sheet, Hindi video, past-paper links, solved practice, syllabus) by college, semester, branch and subject code.",
    request: z.object({
      college: z.string().trim().min(1).max(32),
      semester: z.number().int().min(1).max(8),
      branchId: z.string().trim().min(1).max(32),
      code: z.string().trim().min(1).max(24),
    }),
    response: jsonResponse,
    handler: async (_ctx, args): Promise<z.infer<typeof jsonResponse>> => ({
      json: getSubjectJson(
        args.college.toLowerCase(),
        args.semester,
        args.branchId.toLowerCase(),
        args.code,
      ),
    }),
  }),

  getScopeCounts: defineAction({
    description:
      "Fetch factual scope counts (verified modules, ranked topics, past-paper links) for every subject card in one college, semester and branch, computed from the same content each subject page shows.",
    request: z.object({
      college: z.string().trim().min(1).max(32),
      semester: z.number().int().min(1).max(8),
      branchId: z.string().trim().min(1).max(32),
    }),
    response: jsonResponse,
    handler: async (_ctx, args): Promise<z.infer<typeof jsonResponse>> => ({
      json: getScopeCountsJson(
        args.college.toLowerCase(),
        args.semester,
        args.branchId.toLowerCase(),
      ),
    }),
  }),

  getLab: defineAction({
    description:
      "Fetch one lab's experiment list, viva questions with answers, and common traps, by college and lab content id.",
    request: z.object({
      college: z.string().trim().min(1).max(32),
      id: z.string().trim().min(1).max(48),
    }),
    response: jsonResponse,
    handler: async (_ctx, args): Promise<z.infer<typeof jsonResponse>> => ({
      json: getLabJson(args.college.toLowerCase(), args.id),
    }),
  }),

  getCalendarFile: defineAction({
    description:
      "Return the public .ics calendar file URL for one college, semester and branch from the official exam schedule, so iPhone students can add all exams in Apple Calendar instead of being sent to Google Calendar.",
    // Only identifiers are accepted; events are built here from the
    // known official schedule, never caller-supplied text, so the
    // public file cannot host arbitrary content.
    request: z.object({
      college: z.string().trim().min(1).max(32),
      semester: z.number().int().min(1).max(8),
      branchId: z.string().trim().min(1).max(32),
    }),
    response: z.object({ url: z.string().nullable() }),
    handler: async (ctx, args): Promise<{ url: string | null }> => {
      const exams = calendarExams(
        args.college.toLowerCase(),
        args.semester,
        args.branchId.toLowerCase(),
      );
      if (!exams?.length) return { url: null };
      const ics = buildExamCalendar(exams, args.semester, args.branchId.toLowerCase());
      const key = contentKey(ics);
      const existing = await ctx.blobs.head(key);
      if (!existing) {
        await ctx.blobs.put(key, ics, {
          contentType: "text/calendar; charset=utf-8",
          public: true,
        });
      }
      const url = await ctx.blobs.getUrl(key, { public: true });
      return { url };
    },
  }),
} satisfies ActionsModule;
