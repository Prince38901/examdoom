// ExamDoom — iPhone liquid glass over a doomsday scene, for the
// whole of Narula Institute: B.Tech (11 branches, Sem 1-8), M.Tech,
// Diploma, MCA, BCA, BBA and BBA-HM. Every subject in every
// programme carries the same four sections — Revision, PYQ topics,
// Solved, Syllabus. Verified content (server actions, lazy per
// subject) fills them where it exists; a subject whose core matches
// a verified subject shows that content with its source labelled
// (core-match.ts); every subject also carries the student's own
// revision points / PYQ tracker / solved cards / module list and
// the official syllabus, so no section is ever missing and nothing
// unverified is presented as college content. Ticks / forget list /
// own material / selection live on the student's phone, so studying
// makes zero server writes and the site stays fast however many
// students open it together.

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import {
  BRANCHES,
  COLLEGE_GROUPS,
  LABS,
  LAB_EXAM_STATUS,
  LAB_MARKS_LINE,
  LAB_PROXY_LABEL,
  SOURCE_STATUS_LABELS,
  examsFor,
  type ExamItem,
  type LabContent,
  type LabMeta,
  type Semester,
  type SubjectPayload,
  type SubjectScope,
} from "./catalog-data";
import {
  PROGRAMMES,
  PROGRAMME_BY_ID,
  SCHEDULE_SOURCE,
  papersFor,
  regulationLabel,
  scheduleStatus,
  type ProgrammeId,
  type ScheduledPaper,
} from "./programmes";
import { coreMatchFor } from "./core-match";
import { syllabusSubjectsFor } from "./syllabus-subjects";
import doomScene from "./assets/doom-scene.webp";
import doomThrone from "./assets/doom-throne.webp";
import doomMask from "./assets/doom-mask.webp";
import doomAxe from "./assets/doom-axe.webp";
import doomThor from "./assets/doom-thor.webp";
import doomFull from "./assets/doom-full.webp";
import doomAsh from "./assets/doom-ashfall.webp";
import heroThor from "./assets/hero-thor.webp";
import heroLoki from "./assets/hero-loki.webp";
import heroCap from "./assets/hero-cap.webp";
import heroSteve from "./assets/hero-steve.webp";
import heroSue from "./assets/hero-sue.webp";
import heroF4 from "./assets/hero-f4.webp";
import heroXmen from "./assets/hero-xmen.webp";
import heroShangchi from "./assets/hero-shangchi.webp";
import heroPanther from "./assets/hero-panther.webp";
import heroAntman from "./assets/hero-antman.webp";

// Doomsday is not Doom alone: the main heroes share the plates too.
const PLATE_ART = [
  heroThor, doomThrone, heroLoki, heroCap, doomMask, heroSue,
  heroXmen, doomAxe, heroShangchi, heroPanther, heroSteve, heroF4,
  doomThor, heroAntman, doomFull, doomAsh,
];
const DAY = 86_400_000;

/* ---------------- phone-local state ---------------- */

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode: state still works for this session */
  }
}

interface Selection { programme: ProgrammeId; branchId: string; semester: number }

/** B.Tech Sem 1/3 are the full-revision semesters (server content,
 *  labs, calendar file). Everything else uses the programme layer. */
function isFullRevision(sel: Selection): sel is Selection & { semester: Semester } {
  return sel.programme === "btech" && (sel.semester === 1 || sel.semester === 3);
}

function readSelection(): Selection {
  const saved = readJSON<Partial<Selection>>("examdoom-selection", {});
  if (saved.programme && PROGRAMME_BY_ID.has(saved.programme)) {
    const prog = PROGRAMME_BY_ID.get(saved.programme)!;
    const branch = prog.branches.find((b) => b.id === saved.branchId) ?? prog.branches[0]!;
    const semester = prog.semesters.includes(saved.semester ?? 0)
      ? (saved.semester as number)
      : prog.semesters[0]!;
    return { programme: prog.id, branchId: branch.id, semester };
  }
  // Migrate the pre-ExamDoom B.Tech-only selection, ticks untouched.
  const old = readJSON<{ branchId?: string; semester?: number }>("ldp-glass-selection", {});
  return {
    programme: "btech",
    branchId: old.branchId ?? "cse",
    semester: old.semester === 1 ? 1 : 3,
  };
}

function useNow(stepMs = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), stepMs);
    return () => clearInterval(t);
  }, [stepMs]);
  return now;
}

/* ---------------- small helpers ---------------- */

const fmtDay = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short",
});
const fmtDayLong = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long",
});

function daysLeft(iso: string, now: number) {
  return Math.ceil((new Date(iso).getTime() - now) / DAY);
}
function examOver(iso: string, now: number) {
  return now > new Date(iso).getTime() + 3 * 3_600_000;
}
function countdownLabel(iso: string, now: number) {
  const ms = new Date(iso).getTime() - now;
  if (ms <= 0) return examOver(iso, now) ? "Paper done" : "Paper running";
  const d = Math.ceil(ms / DAY);
  const h = Math.floor((ms % DAY) / 3_600_000);
  if (d >= 2) return `${d} days left`;
  if (d === 1) return `Tomorrow · ${h}h`;
  if (h >= 1) return `${h}h ${Math.floor((ms % 3_600_000) / 60_000)}m left`;
  return `${Math.max(1, Math.floor(ms / 60_000))} minutes left`;
}

/** **bold** markers from the revision sheets, nothing else. */
function rich(line: string): ReactNode {
  const parts = line.split("**");
  if (parts.length === 1) return line;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-[#ffe9a8]">{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function vibrate(ms = 12) {
  try { navigator.vibrate?.(ms); } catch { /* unsupported */ }
}

/* ------------- background: Doomsday cast + rising stars ------------- */

// Doom and the main Doomsday heroes take turns as the background,
// each named in the corner so every face is recognised.
const BG_ART = [
  { src: doomScene, pos: "68% 30%", name: "Doctor Doom" },
  { src: heroThor, pos: "50% 30%", name: "Thor" },
  { src: heroLoki, pos: "50% 32%", name: "Loki" },
  { src: doomThrone, pos: "62% 30%", name: "Doctor Doom" },
  { src: heroCap, pos: "55% 28%", name: "Captain America" },
  { src: heroSteve, pos: "58% 28%", name: "Steve Rogers" },
  { src: heroSue, pos: "55% 24%", name: "Sue Storm · Fantastic Four" },
  { src: heroXmen, pos: "64% 38%", name: "X-Men" },
  { src: doomMask, pos: "72% 25%", name: "Doctor Doom" },
  { src: heroShangchi, pos: "58% 38%", name: "Shang-Chi" },
  { src: heroPanther, pos: "54% 32%", name: "Magneto · Black Panther" },
  { src: heroAntman, pos: "54% 34%", name: "Ant-Man · Yelena" },
  { src: doomThor, pos: "55% 35%", name: "Thor vs Doom" },
];

function DoomBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  // The Doomsday cast itself is the background: Doom and the main
  // heroes crossfade full-screen, bright enough to actually see
  // behind the glass.
  const [bgIdx, setBgIdx] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setBgIdx((i) => (i + 1) % BG_ART.length),
      5600,
    );
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = 0, h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Fewer stars on phones: same sky, less battery and GPU.
    const starCount = window.innerWidth < 640 ? 55 : 100;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random(), y: Math.random(),
      r: 0.6 + Math.random() * 1.7,
      speed: 0.008 + Math.random() * 0.03,
      gold: Math.random() < 0.22,
      tw: Math.random() * Math.PI * 2,
    }));
    let last = performance.now();
    let running = true;
    const draw = (t: number) => {
      if (!running) return;
      const dt = Math.min(50, t - last); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduced) {
          s.y -= (s.speed * dt) / 1000;
          if (s.y < -0.01) { s.y = 1.01; s.x = Math.random(); }
        }
        const a = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(t / 900 + s.tw));
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? `rgba(242,214,124,${a})` : `rgba(190,255,220,${a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    // Pause the sky when the tab/app is hidden — zero wasted frames.
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    // Parallax straight on the DOM node, throttled by rAF: scrolling
    // never re-renders React, however long the page is.
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const img = imgRef.current;
        if (img) {
          img.style.transform =
            `translateY(${-Math.min(window.scrollY * 0.12, 90)}px) scale(1.04)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04100a]" aria-hidden>
      <div ref={imgRef} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        {BG_ART.map((art, i) => (
          <img
            key={art.src}
            src={art.src}
            alt=""
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              objectPosition: art.pos,
              opacity: i === bgIdx ? 1 : 0,
              transform: i === bgIdx ? "scale(1.07)" : "scale(1.01)",
              filter: "brightness(1.18) saturate(1.12)",
              transition: "opacity 1.6s ease, transform 7s ease",
            }}
          />
        ))}
      </div>
      {/* Light veil only — the picture stays clearly visible; the
          glass plates carry their own dark tint for text. */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04100a]/38 via-transparent to-[#04100a]/42" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_55%_at_50%_0%,rgba(46,229,157,0.14),transparent_60%)]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* Who is on the background right now, named in the corner. */}
      <div
        key={bgIdx}
        className="rise-in absolute bottom-safe-offset-28 left-1 flex flex-col items-center gap-2.5"
      >
        <span
          className="font-display rotate-180 text-[10px] font-bold uppercase tracking-[0.34em] text-[#ffe9a8] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)] [writing-mode:vertical-rl]"
        >
          {BG_ART[bgIdx]?.name}
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-transparent to-[#d4af37]" />
      </div>
    </div>
  );
}

/* ---------------- glass bits ---------------- */

function CountdownRing({ iso, now }: { iso: string; now: number }) {
  const left = daysLeft(iso, now);
  const frac = Math.max(0.03, Math.min(1, 1 - left / 30));
  const r = 34, c = 2 * Math.PI * r;
  return (
    <div className="relative h-20 w-20 shrink-0" aria-label={countdownLabel(iso, now)}>
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="rgba(0,0,0,0.35)" stroke="rgba(220,255,235,0.15)" strokeWidth="5" />
        <circle
          cx="40" cy="40" r={r} fill="none" stroke="#d4af37" strokeWidth="5"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)}
          style={{ filter: "drop-shadow(0 0 6px rgba(212,175,55,0.8))" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-bold leading-none text-[#ffe9a8]">
          {left > 0 ? left : 0}
        </span>
        <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--dim)]">
          {left === 1 ? "day" : "days"}
        </span>
      </div>
    </div>
  );
}

function Tick({ done, label, onToggle }: { done: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label={done ? `Untick ${label}` : `Tick ${label} done`}
      aria-pressed={done}
      onClick={(e) => { e.stopPropagation(); vibrate(done ? 8 : 18); onToggle(); }}
      className={`pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-bold ${
        done ? "gold-pill" : "glass-pill text-transparent"
      }`}
    >
      ✓
    </button>
  );
}

function ProgressLine({ done, total }: { done: number; total: number }) {
  if (total === 0) return null;
  const pct = Math.round((done / total) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/45">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#2ee59d] to-[#d4af37] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-medium text-[var(--dim)]">{done}/{total} done</span>
    </div>
  );
}

/* ---------------- subject page ---------------- */

type SubjectTab = "revision" | "pyq" | "solved" | "syllabus";

function useSubject(semester: Semester, branchId: string, code: string, enabled = true) {
  return useQuery({
    queryKey: ["subject", semester, branchId, code],
    queryFn: async () => {
      const { json } = await api.getSubject({ college: "narula", semester, branchId, code });
      return json ? (JSON.parse(json) as SubjectPayload) : null;
    },
    staleTime: Infinity,
    enabled,
  });
}

/** One clean content line: traps get an amber plate, source notes
 *  shrink to small print, everything else is a calm diamond row.
 *  Long ready-answer paragraphs stay readable instead of walls. */
function ContentLine({ line }: { line: string }) {
  const plain = line.replace(/\*\*/g, "");
  if (/^trap[:\s]/i.test(plain)) {
    return (
      <li className="rounded-2xl border border-[#d4af37]/35 bg-[#d4af37]/10 px-3.5 py-2.5 text-[15px] leading-relaxed text-[#ffe9a8]">
        {rich(line)}
      </li>
    );
  }
  if (/^source[:\s]/i.test(plain)) {
    return <li className="px-1 text-xs leading-relaxed text-[var(--dim)]">{rich(line)}</li>;
  }
  return (
    <li className="flex gap-2.5 text-[15px] leading-relaxed">
      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#2ee59d]" aria-hidden />
      <span className="min-w-0">{rich(line)}</span>
    </li>
  );
}

function Section({
  title, lines, defaultOpen = true, collapsible = false,
}: {
  title: string; lines: string[]; defaultOpen?: boolean; collapsible?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const shown = collapsible ? open : true;
  return (
    <section className="glass-soft p-4">
      {collapsible ? (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={`${open ? "Collapse" : "Expand"} ${title}`}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <h3 className="font-display text-[15px] font-bold leading-snug text-[#ffe9a8]">{title}</h3>
          <span className="glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm" aria-hidden>
            {open ? "−" : "+"}
          </span>
        </button>
      ) : (
        <h3 className="font-display text-[15px] font-bold leading-snug text-[#ffe9a8]">{title}</h3>
      )}
      {shown && (
        <ul className="mt-2.5 space-y-2">
          {lines.map((line, i) => <ContentLine key={i} line={line} />)}
        </ul>
      )}
      {collapsible && !open && (
        <p className="mt-1 text-xs text-[var(--dim)]">{lines.length} points — tap to open</p>
      )}
    </section>
  );
}

/** Split a PYQ line's "[2025 · 15]" prefix into clean chips so the
 *  question itself reads first, not as a bracket wall. */
function parsePyq(line: string): { tag: string | null; text: string; marks: number | null } {
  const m = line.match(/^\[([^\]]+)\]\s*(.*)$/);
  if (!m) return { tag: null, text: line, marks: null };
  const tag = m[1] ?? "";
  const marksMatch = tag.match(/(\d+)\s*$/);
  return {
    tag,
    text: m[2] ?? line,
    marks: marksMatch ? Number(marksMatch[1]) : null,
  };
}

function PyqTopic({
  topic, done, onToggleTick, subjectId, filter,
}: {
  topic: { id: string; name: string; stars: number; note?: string; questions: string[] };
  done: Set<string>;
  onToggleTick: (key: string) => void;
  subjectId: string;
  filter: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const key = `${subjectId}:${topic.id}`;
  const isDone = done.has(key);
  const questions = topic.questions
    .map(parsePyq)
    .filter((q) => {
      if (filter === "all") return true;
      if (filter === "mcq") return /mcq/i.test(q.tag ?? "");
      if (filter === "big") return (q.marks ?? 0) >= 10;
      if (filter === "short") return q.marks !== null && q.marks <= 5;
      return q.text.toLowerCase().includes(filter) || (q.tag ?? "").toLowerCase().includes(filter);
    });
  if (filter !== "all" && questions.length === 0) return null;
  const visible = showAll || filter !== "all" ? questions : questions.slice(0, 4);
  return (
    <section className="glass-soft p-4">
      <div className="flex items-start gap-3">
        <Tick done={isDone} label={topic.name} onToggle={() => onToggleTick(key)} />
        <div className="min-w-0 flex-1">
          <h3 className={`font-semibold leading-snug ${isDone ? "text-[var(--dim)] line-through" : ""}`}>
            {topic.name}
          </h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-[#f2d67c]" aria-label={`Repeat level ${topic.stars} of 3`}>
              {"★".repeat(topic.stars)}<span className="text-[var(--dim)]">{"★".repeat(3 - topic.stars)}</span>
            </span>
            <span className="text-xs text-[var(--dim)]">{topic.questions.length} past questions</span>
          </p>
          {topic.note && <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">{topic.note}</p>}
        </div>
      </div>
      {visible.length > 0 && (
        <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
          {visible.map((q, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#d8ead9]">
              {q.tag && (
                <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  /mcq/i.test(q.tag)
                    ? "bg-white/10 text-[var(--dim)]"
                    : (q.marks ?? 0) >= 10
                      ? "gold-pill"
                      : "bg-[#2ee59d]/15 text-[#2ee59d]"
                }`}>
                  {q.tag}
                </span>
              )}
              <span className="min-w-0">{rich(q.text)}</span>
            </li>
          ))}
        </ul>
      )}
      {filter === "all" && questions.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          aria-label={showAll ? `Show fewer ${topic.name} questions` : `Show all ${topic.name} questions`}
          className="glass-pill pressable mt-3 rounded-full px-4 py-1.5 text-sm font-semibold"
        >
          {showAll ? "Show less" : `Show all ${questions.length} questions`}
        </button>
      )}
    </section>
  );
}

/* ---- student's own material: every subject, every programme ----
 * Revision points, PYQ tracker, solved cards and module list the
 * student adds themselves, saved on their phone. This is what
 * makes all four sections real for subjects whose verified sheet
 * is not in the site yet — the section exists and works, and
 * nothing unverified is presented as college content. */

interface OwnItem { id: string; text: string; answer?: string }
interface OwnContent {
  revision: OwnItem[]; pyq: OwnItem[]; solved: OwnItem[]; modules: OwnItem[];
}
const EMPTY_OWN: OwnContent = { revision: [], pyq: [], solved: [], modules: [] };

function useOwnContent(key: string) {
  const [all, setAll] = useState<Record<string, OwnContent>>(() =>
    readJSON("examdoom-own-v1", {}),
  );
  const own = all[key] ?? EMPTY_OWN;
  const update = (kind: keyof OwnContent, items: OwnItem[]) => {
    const next = { ...all, [key]: { ...own, [kind]: items } };
    setAll(next);
    writeJSON("examdoom-own-v1", next);
  };
  return { own, update };
}

function ownId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Tickable add-your-own list (revision points / PYQ tracker /
 *  syllabus modules share this one shape). */
function OwnList({
  title, hint, items, placeholder, addLabel, ownKey, done, onToggleTick, onChange,
}: {
  title: string; hint: string; items: OwnItem[]; placeholder: string;
  addLabel: string; ownKey: string;
  done: Set<string>; onToggleTick: (key: string) => void;
  onChange: (items: OwnItem[]) => void;
}) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  return (
    <section className="glass-soft p-4">
      <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">{hint}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => {
          const tickKey = `${ownKey}:${item.id}`;
          const isDone = done.has(tickKey);
          return (
            <li key={item.id} className="flex items-center gap-3">
              <Tick done={isDone} label={item.text} onToggle={() => onToggleTick(tickKey)} />
              <span className={`min-w-0 flex-1 text-[15px] leading-snug ${isDone ? "text-[var(--dim)] line-through" : ""}`}>
                {item.text}
              </span>
              <button type="button" aria-label={`Remove ${item.text}`}
                onClick={() => onChange(items.filter((x) => x.id !== item.id))}
                className="glass-pill pressable h-8 w-8 shrink-0 rounded-full text-sm">✕</button>
            </li>
          );
        })}
      </ul>
      <form className="mt-3 flex gap-2" onSubmit={(e) => {
        e.preventDefault();
        const v = draft.trim();
        if (!v) { setError("Pehle kuch likho, phir Add dabao."); return; }
        setError("");
        onChange([...items, { id: ownId(), text: v }].slice(-60));
        setDraft("");
      }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)}
          aria-label={addLabel} placeholder={placeholder}
          className="glass-pill min-w-0 flex-1 rounded-full bg-transparent px-4 py-2 text-[15px] outline-none placeholder:text-[var(--dim)]" />
        <button type="submit" className="gold-pill pressable shrink-0 rounded-full px-4 font-semibold">Add</button>
      </form>
      {error && <p className="mt-2 text-sm text-[#ffb4a2]" role="alert">{error}</p>}
    </section>
  );
}

/** Student's own solved cards: question + answer, think-first reveal. */
function OwnSolved({
  items, onChange,
}: {
  items: OwnItem[]; onChange: (items: OwnItem[]) => void;
}) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const [error, setError] = useState("");
  return (
    <section className="glass-soft p-4">
      <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">My solved cards</h3>
      <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
        Class / PYQ question jo tumne solve kiya, yaha card banao — exam se pehle
        think-first reveal se revise hoga. Phone par hi save hota hai.
      </p>
      <div className="mt-3 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="relative">
            <SolvedCard q={item.text} answer={item.answer ?? ""} />
            <button type="button" aria-label={`Remove solved card ${item.text}`}
              onClick={() => onChange(items.filter((x) => x.id !== item.id))}
              className="glass-pill pressable absolute right-3 top-3 h-8 w-8 rounded-full text-sm">✕</button>
          </div>
        ))}
      </div>
      <form className="mt-3 space-y-2" onSubmit={(e) => {
        e.preventDefault();
        if (!q.trim() || !a.trim()) {
          setError("Question aur answer dono likho, phir card banao.");
          return;
        }
        setError("");
        onChange([...items, { id: ownId(), text: q.trim(), answer: a.trim() }].slice(-60));
        setQ(""); setA("");
      }}>
        <input value={q} onChange={(e) => setQ(e.target.value)}
          aria-label="Solved card question" placeholder="Question…"
          className="glass-pill w-full rounded-full bg-transparent px-4 py-2 text-[15px] outline-none placeholder:text-[var(--dim)]" />
        <input value={a} onChange={(e) => setA(e.target.value)}
          aria-label="Solved card answer" placeholder="Answer / shortcut…"
          className="glass-pill w-full rounded-full bg-transparent px-4 py-2 text-[15px] outline-none placeholder:text-[var(--dim)]" />
        <button type="submit" className="gold-pill pressable rounded-full px-5 py-2 font-semibold">
          Add solved card
        </button>
      </form>
      {error && <p className="mt-2 text-sm text-[#ffb4a2]" role="alert">{error}</p>}
    </section>
  );
}

function ForgetSection({
  forget, onForget,
}: {
  forget: string[]; onForget: (lines: string[]) => void;
}) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  return (
    <section className="glass-soft p-4">
      <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">I keep forgetting</h3>
      <p className="mt-1 text-xs text-[var(--dim)]">Your own trap list — saved on this phone only.</p>
      <ul className="mt-3 space-y-2">
        {forget.map((line, i) => (
          <li key={i} className="flex items-center gap-2 text-[15px]">
            <span className="flex-1">{line}</span>
            <button type="button" aria-label={`Remove forgetting note ${line}`}
              onClick={() => onForget(forget.filter((_, j) => j !== i))}
              className="glass-pill pressable h-8 w-8 rounded-full text-sm">✕</button>
          </li>
        ))}
      </ul>
      <form className="mt-3 flex gap-2" onSubmit={(e) => {
        e.preventDefault();
        const v = draft.trim();
        if (!v) { setError("Pehle kuch likho, phir Add dabao."); return; }
        setError("");
        onForget([...forget, v].slice(-8));
        setDraft("");
      }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)}
          aria-label="Add a forgetting note" placeholder="e.g. formula I always mix up"
          className="glass-pill min-w-0 flex-1 rounded-full bg-transparent px-4 py-2 text-[15px] outline-none placeholder:text-[var(--dim)]" />
        <button type="submit" className="gold-pill pressable shrink-0 rounded-full px-4 font-semibold">Add</button>
      </form>
      {error && <p className="mt-2 text-sm text-[#ffb4a2]" role="alert">{error}</p>}
    </section>
  );
}

/** The four sections every subject carries, in every programme. */
const SUBJECT_TABS: { id: SubjectTab; label: string }[] = [
  { id: "revision", label: "Revision" },
  { id: "pyq", label: "PYQ topics" },
  { id: "solved", label: "Solved" },
  { id: "syllabus", label: "Syllabus" },
];

function SubjectTabBar({ tab, onTab }: { tab: SubjectTab; onTab: (t: SubjectTab) => void }) {
  return (
    <nav aria-label="Subject sections" className="glass-pill sticky top-3 z-20 mt-5 flex rounded-full p-1">
      {SUBJECT_TABS.map((t) => (
        <button key={t.id} type="button" onClick={() => onTab(t.id)} aria-pressed={tab === t.id}
          className={`pressable flex-1 rounded-full px-1 py-2 text-[13px] font-semibold sm:text-sm ${
            tab === t.id ? "gold-pill" : "text-[var(--dim)]"
          }`}>
          {t.label}
        </button>
      ))}
    </nav>
  );
}

function SubjectPage({
  exam, semester, branchId, done, onToggleTick, forget, onForget, onBack, now,
}: {
  exam: ExamItem; semester: Semester; branchId: string;
  done: Set<string>; onToggleTick: (key: string) => void;
  forget: string[]; onForget: (lines: string[]) => void;
  onBack: () => void; now: number;
}) {
  const [tab, setTab] = useState<SubjectTab>("revision");
  const [recall, setRecall] = useState(false);
  const [pyqFilter, setPyqFilter] = useState("all");
  const [pyqSearch, setPyqSearch] = useState("");
  const q = useSubject(semester, branchId, exam.code);
  const p = q.data;
  const ownKey = `btech|${branchId}|${semester}|${exam.code}`;
  const { own, update: updateOwn } = useOwnContent(ownKey);
  const branchSyllabus =
    PROGRAMME_BY_ID.get("btech")?.branches.find((b) => b.id === branchId)?.syllabus ?? [];

  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-36 pt-safe">
      <button type="button" onClick={onBack} aria-label="Back to exams"
        className="glass-pill pressable mt-3 rounded-full px-4 py-2 text-sm font-semibold">
        ← All papers
      </button>

      <header className="glass rise-in relative mt-4 overflow-hidden p-5">
        <img src={doomMask} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute -right-8 -top-6 h-44 w-44 object-cover opacity-30 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2ee59d]">
          {exam.code} · {fmtDayLong.format(new Date(exam.iso))} · {exam.timeLabel}
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold leading-tight">{exam.name}</h1>
        <p className="mt-1 text-sm font-medium text-[#ffe9a8]">{countdownLabel(exam.iso, now)}</p>
        {p?.label && <p className="mt-2 text-sm text-[var(--dim)]">{p.label}</p>}
        <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
          {SOURCE_STATUS_LABELS[p?.sourceStatus ?? exam.sourceStatus]}
        </p>
      </header>

      {q.isPending && <p className="mt-8 text-center text-[var(--dim)]">Loading…</p>}
      {q.isError && (
        <div className="glass-soft mt-6 p-4 text-center">
          <p>Sheet could not load.</p>
          <button type="button" onClick={() => q.refetch()} className="gold-pill pressable mt-3 rounded-full px-5 py-2 font-semibold">
            Try again
          </button>
        </div>
      )}

      {p && (
        <>
          {p.video && (
            <a href={p.video.url} target="_blank" rel="noreferrer"
              className="glass pressable mt-4 flex items-center gap-4 p-4">
              <span className="gold-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl" aria-hidden>▶</span>
              <span className="min-w-0">
                <span className="block truncate font-semibold">{p.video.title}</span>
                <span className="block text-sm text-[var(--dim)]">
                  Hindi one-shot{p.video.duration ? ` · ${p.video.duration}` : ""}
                  {p.video.watch.length ? ` · watch: ${p.video.watch.join(", ")}` : ""}
                </span>
                {p.video.gap && <span className="block text-xs text-[#f2d67c]">{p.video.gap}</span>}
              </span>
            </a>
          )}
          {p.video?.extra?.map((x) => (
            <a key={x.url} href={x.url} target="_blank" rel="noreferrer"
              className="glass-pill pressable mt-2 inline-block rounded-full px-4 py-2 text-sm font-medium">
              {x.label} ↗
            </a>
          ))}

          <SubjectTabBar tab={tab} onTab={setTab} />

          {tab === "revision" && (
            <div className="mt-4 space-y-3">
              {p.ranked.length > 0 && (
                <section className="glass p-4">
                  <h2 className="font-display text-base font-bold text-[#ffe9a8]">Do first — most important</h2>
                  <ol className="mt-2 space-y-1.5">
                    {p.ranked.map((r, i) => (
                      <li key={i} className="flex gap-3 text-[15px]">
                        <span className="font-display font-bold text-[#2ee59d]">{i + 1}</span>
                        <span>{rich(r)}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              <div className="flex items-center justify-between px-1">
                <span className="text-sm text-[var(--dim)]">One-page revision sheet</span>
                <button type="button" onClick={() => setRecall(!recall)} aria-pressed={recall}
                  className={`pressable rounded-full px-4 py-1.5 text-sm font-semibold ${recall ? "gold-pill" : "glass-pill"}`}>
                  {recall ? "Show answers" : "Recall mode"}
                </button>
              </div>
              <div className={recall ? "select-none blur-[6px] transition" : "transition"}>
                <div className="space-y-3">
                  {p.sections.map((s, i) => (
                    <Section key={i} title={s.title} lines={s.lines} collapsible defaultOpen={i === 0} />
                  ))}
                </div>
              </div>
              {p.sections.length === 0 && (
                <p className="glass-soft p-4 text-[var(--dim)]">
                  Verified revision sheet is subject ke liye abhi nahi hai — guess nahi dala. Neeche apne revision points add karo, wahi tumhari sheet hai.
                </p>
              )}

              <OwnList
                title="My revision points"
                hint="Apne class notes ke important points yaha add karo, revise karke tick karo — phone par hi save hota hai."
                items={own.revision}
                placeholder="e.g. Cache mapping formula"
                addLabel="Add my revision point"
                ownKey={ownKey}
                done={done}
                onToggleTick={onToggleTick}
                onChange={(items) => updateOwn("revision", items)}
              />
              <ForgetSection forget={forget} onForget={onForget} />
            </div>
          )}

          {tab === "pyq" && (
            <div className="mt-4 space-y-3">
              {p.topics && p.topics.length > 0 ? (
                <p className="px-1 text-sm leading-relaxed text-[var(--dim)]">
                  Ranked by how often the topic came in past papers. The chip on each
                  question is its year and marks. Stars are a past-paper count, never a guarantee.
                </p>
              ) : (
                <p className="px-1 text-sm leading-relaxed text-[var(--dim)]">
                  Counted PYQ topics for this subject are not verified yet — guess nahi
                  dala hai. Past papers neeche hain (jaha mile), aur apna PYQ tracker
                  yahi banao: jo question practice kiya, add karke tick karo.
                </p>
              )}
              <input
                value={pyqSearch}
                onChange={(e) => setPyqSearch(e.target.value)}
                aria-label="Search past questions"
                placeholder="Search questions… e.g. cache, hazard"
                className="glass-pill w-full rounded-full bg-transparent px-4 py-2.5 text-[15px] outline-none placeholder:text-[var(--dim)]"
              />
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter past questions">
                {([
                  ["all", "All"],
                  ["big", "Big · 10+ marks"],
                  ["short", "Short · 5 or less"],
                  ["mcq", "MCQ"],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={pyqFilter === id && !pyqSearch.trim()}
                    onClick={() => { setPyqFilter(id); setPyqSearch(""); }}
                    className={`pressable rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                      pyqFilter === id && !pyqSearch.trim() ? "gold-pill" : "glass-pill text-[var(--dim)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {(p.topics ?? []).map((topic) => (
                <PyqTopic
                  key={topic.id}
                  topic={topic}
                  done={done}
                  onToggleTick={onToggleTick}
                  subjectId={p.subjectId ?? exam.code}
                  filter={pyqSearch.trim() ? pyqSearch.trim().toLowerCase() : pyqFilter}
                />
              ))}
              <OwnList
                title="My PYQ tracker"
                hint="Jo past question practice kiya ya teacher ne important bola, yaha add karo aur tick karo."
                items={own.pyq}
                placeholder="e.g. 2025 · Banker's algorithm numerical"
                addLabel="Add to my PYQ tracker"
                ownKey={ownKey}
                done={done}
                onToggleTick={onToggleTick}
                onChange={(items) => updateOwn("pyq", items)}
              />
              {p.papers.length > 0 && (
                <section className="glass p-4">
                  <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">Past papers</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.papers.map((paper) => (
                      <a key={paper.url} href={paper.url} target="_blank" rel="noreferrer"
                        className="glass-pill pressable rounded-full px-4 py-2 text-sm font-semibold">
                        {paper.label} ↗
                      </a>
                    ))}
                  </div>
                  {p.paperNote && <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">{p.paperNote}</p>}
                </section>
              )}
            </div>
          )}

          {tab === "solved" && (
            <div className="mt-4 space-y-3">
              {p.solved && p.solved.length > 0 ? (
                <>
                  {p.solvedCaveat && <p className="px-1 text-sm text-[var(--dim)]">{p.solvedCaveat}</p>}
                  {p.solved.map((item, i) => (
                    <SolvedCard key={i} q={item.q} shortcut={item.shortcut} answer={item.answer} trap={item.trap} />
                  ))}
                </>
              ) : (
                <p className="px-1 text-sm leading-relaxed text-[var(--dim)]">
                  Solved practice for this subject is not verified yet — guess nahi dala
                  hai. Apne solved questions ke card neeche banao, wahi exam se pehle
                  sabse kaam aayenge.
                </p>
              )}
              <OwnSolved items={own.solved} onChange={(items) => updateOwn("solved", items)} />
            </div>
          )}

          {tab === "syllabus" && (
            <div className="mt-4 space-y-3">
              {p.syllabusModules && p.syllabusModules.length > 0 && (
                <section className="glass p-4">
                  <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">Module checklist</h3>
                  <ul className="mt-3 space-y-2.5">
                    {p.syllabusModules.map((mod) => {
                      const isDone = done.has(mod.id);
                      return (
                        <li key={mod.id} className="flex items-center gap-3">
                          <Tick done={isDone} label={mod.title} onToggle={() => onToggleTick(mod.id)} />
                          <span className={isDone ? "text-[var(--dim)] line-through" : ""}>
                            <span className="font-semibold text-[#2ee59d]">Module {mod.number}</span> — {mod.title}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}
              {p.syllabus && (
                <>
                  <p className="px-1 text-sm text-[var(--dim)]">
                    {p.syllabus.label}{p.syllabus.note ? ` · ${p.syllabus.note}` : ""}
                  </p>
                  {p.syllabus.modules.map((mod, i) => (
                    <Section key={i} title={`${mod.title}${mod.lectures ? ` · ${mod.lectures}` : ""}`} lines={mod.items} collapsible defaultOpen={i === 0} />
                  ))}
                </>
              )}
              {branchSyllabus.length > 0 && (
                <section className="glass-soft p-4">
                  <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">Official syllabus PDF</h3>
                  <div className="mt-3 flex flex-col gap-2">
                    {branchSyllabus.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noreferrer"
                        className="glass-pill pressable rounded-full px-4 py-2.5 text-sm font-semibold">
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </section>
              )}
              <OwnList
                title="My module checklist"
                hint="Syllabus PDF se apne modules yaha add karo, padh ke tick karo."
                items={own.modules}
                placeholder="e.g. Module 3 — Paging"
                addLabel="Add my syllabus module"
                ownKey={ownKey}
                done={done}
                onToggleTick={onToggleTick}
                onChange={(items) => updateOwn("modules", items)}
              />
            </div>
          )}
        </>
      )}
    </main>
  );
}

function SolvedCard({ q, shortcut, answer, trap }: { q: string; shortcut?: string; answer: string; trap?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="glass-soft p-4">
      <p className="font-medium leading-snug">{rich(q)}</p>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className={`pressable mt-3 rounded-full px-4 py-1.5 text-sm font-semibold ${open ? "glass-pill" : "gold-pill"}`}>
        {open ? "Hide answer" : "Think first, then reveal"}
      </button>
      {open && (
        <div className="rise-in mt-3 space-y-2 border-t border-white/10 pt-3 text-[15px] leading-snug">
          {shortcut && <p><span className="font-semibold text-[#2ee59d]">Shortcut: </span>{rich(shortcut)}</p>}
          <p><span className="font-semibold text-[#ffe9a8]">Answer: </span>{rich(answer)}</p>
          {trap && <p className="text-[#ffb4a2]"><span className="font-semibold">Trap: </span>{rich(trap)}</p>}
        </div>
      )}
    </section>
  );
}

/* ---------------- lab page ---------------- */

function LabPage({ lab, onBack }: { lab: LabMeta; onBack: () => void }) {
  const q = useQuery({
    queryKey: ["lab", lab.id],
    queryFn: async () => {
      const { json } = await api.getLab({ college: "narula", id: lab.id });
      return json ? (JSON.parse(json) as LabContent) : null;
    },
    staleTime: Infinity,
  });
  const [openViva, setOpenViva] = useState<number | null>(null);
  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-36 pt-safe">
      <button type="button" onClick={onBack} aria-label="Back to exams"
        className="glass-pill pressable mt-3 rounded-full px-4 py-2 text-sm font-semibold">← All papers</button>
      <header className="glass rise-in mt-4 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2ee59d]">{lab.code} · Lab viva</p>
        <h1 className="font-display mt-2 text-2xl font-bold leading-tight">{lab.name}</h1>
        <p className="mt-2 text-sm text-[var(--dim)]">{LAB_MARKS_LINE}</p>
        {lab.proxy && <p className="mt-1 text-xs text-[#f2d67c]">{LAB_PROXY_LABEL}</p>}
        {lab.note && <p className="mt-1 text-sm text-[var(--dim)]">{lab.note}</p>}
      </header>
      {q.isPending && <p className="mt-8 text-center text-[var(--dim)]">Loading…</p>}
      {q.data && (
        <div className="mt-4 space-y-3">
          {q.data.experiments.length > 0 && (
            <Section title="Experiments" lines={q.data.experiments} />
          )}
          <section className="glass-soft p-4">
            <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">Viva — tap to reveal</h3>
            <ul className="mt-2 divide-y divide-white/10">
              {q.data.viva.map((v, i) => (
                <li key={i}>
                  <button type="button" aria-expanded={openViva === i}
                    onClick={() => setOpenViva(openViva === i ? null : i)}
                    className="w-full py-3 text-left text-[15px] font-medium leading-snug">
                    {v.q}
                    {openViva === i && (
                      <span className="rise-in mt-1.5 block font-normal text-[#bfe9d2]">{rich(v.a)}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </section>
          {q.data.traps.length > 0 && <Section title="Common traps" lines={q.data.traps} />}
        </div>
      )}
      {q.isError && <p className="glass-soft mt-6 p-4 text-center">Viva could not load. Go back and tap again.</p>}
    </main>
  );
}

/* ---------------- programme layer (everything except B.Tech 1/3) ---------------- */

const GENERIC_CHECKLIST = [
  "Syllabus modules read once",
  "Class notes / slides revised",
  "Previous-year questions practised",
  "Formula / definition sheet ready",
  "One full revision before the paper",
] as const;

function paperKey(sel: Selection, code: string) {
  return `${sel.programme}|${sel.branchId}|${sel.semester}|${code}`;
}

/** Client-side .ics for published schedules outside B.Tech 1/3:
 *  generated on the phone, so 50,000 students cost the server zero. */
function downloadCalendar(sel: Selection, papers: ScheduledPaper[]) {
  const prog = PROGRAMME_BY_ID.get(sel.programme);
  const branch = prog?.branches.find((b) => b.id === sel.branchId);
  const stamp = (iso: string) =>
    iso.replace(/[-:]/g, "").replace("+0530", "").replace("T", "T");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ExamDoom//Exams//EN",
    "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE", "TZID:Asia/Kolkata", "BEGIN:STANDARD",
    "DTSTART:19700101T000000", "TZOFFSETFROM:+0530", "TZOFFSETTO:+0530",
    "TZNAME:IST", "END:STANDARD", "END:VTIMEZONE",
  ];
  for (const paper of papers) {
    const end = new Date(new Date(paper.iso).getTime() + 3 * 3_600_000);
    const endLocal = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
    }).format(end).replace(/[^0-9]/g, "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:examdoom-${sel.programme}-${sel.branchId}-sem${sel.semester}-${paper.code.replace(/[^A-Za-z0-9]/g, "")}-${paper.date}@narula`,
      `DTSTART;TZID=Asia/Kolkata:${stamp(paper.iso)}`,
      `DTEND;TZID=Asia/Kolkata:${endLocal.slice(0, 8)}T${endLocal.slice(8, 14)}`,
      `SUMMARY:${paper.code} — ${paper.name}`,
      `DESCRIPTION:${prog?.code ?? ""} Semester ${sel.semester} · ${branch?.code ?? ""} · Narula Institute of Technology`,
      "LOCATION:Narula Institute of Technology",
      "BEGIN:VALARM", "ACTION:DISPLAY",
      `DESCRIPTION:Tomorrow ${paper.startLabel}: ${paper.code} ${paper.name}`,
      "TRIGGER:-PT19H", "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `examdoom-${sel.programme}-sem${sel.semester}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function ProgrammeSubjectPage({
  sel, paper, custom = false, done, onToggleTick, forget, onForget, onBack, now,
}: {
  sel: Selection; paper: ScheduledPaper; custom?: boolean;
  done: Set<string>; onToggleTick: (key: string) => void;
  forget: string[]; onForget: (lines: string[]) => void;
  onBack: () => void; now: number;
}) {
  const [tab, setTab] = useState<SubjectTab>("revision");
  const [recall, setRecall] = useState(false);
  const [pyqFilter, setPyqFilter] = useState("all");
  const [pyqSearch, setPyqSearch] = useState("");
  const prog = PROGRAMME_BY_ID.get(sel.programme)!;
  const branch = prog.branches.find((b) => b.id === sel.branchId);
  // Label codes ("Diploma Sem 1") repeat across subjects, so their
  // tick key carries the subject name too.
  const base = paper.code.includes(" ")
    ? `${paperKey(sel, paper.code)}|${paper.name}`
    : paperKey(sel, paper.code);
  const ownKey = `${base}|${paper.name}`;
  const { own, update: updateOwn } = useOwnContent(ownKey);
  const doneCount = GENERIC_CHECKLIST.filter((_, i) => done.has(`${base}:${i}`)).length;
  // Same four sections as every B.Tech subject. Where this subject's
  // core matches a verified subject already in the site, that
  // content shows inside with its source labelled (core-match.ts).
  const match = coreMatchFor(paper.name);
  const coreQ = useSubject(
    match?.semester ?? 3,
    match?.branchId ?? "cse",
    match?.code ?? "",
    Boolean(match),
  );
  const core = match ? coreQ.data : null;
  const hasDate = Boolean(paper.iso) && !custom;

  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-36 pt-safe">
      <button type="button" onClick={onBack} aria-label="Back to papers"
        className="glass-pill pressable mt-3 rounded-full px-4 py-2 text-sm font-semibold">
        ← All papers
      </button>
      <header className="glass rise-in relative mt-4 overflow-hidden p-5">
        <img src={doomMask} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute -right-8 -top-6 h-44 w-44 object-cover opacity-30 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-[#2ee59d]">
          {paper.code}
          {hasDate
            ? ` · ${fmtDayLong.format(new Date(paper.iso))} · ${paper.timeLabel}`
            : " · exam date not announced yet"}
        </p>
        <h1 className="font-display relative mt-2 text-3xl font-bold leading-tight">{paper.name}</h1>
        {hasDate && (
          <p className="relative mt-1 text-sm font-medium text-[#ffe9a8]">{countdownLabel(paper.iso, now)}</p>
        )}
        <p className="relative mt-2 text-sm text-[var(--dim)]">
          {prog.code} · {branch?.name} · Semester {sel.semester} · {regulationLabel(sel.programme, sel.semester)}
        </p>
        <div className="relative mt-4 max-w-[260px]">
          <ProgressLine done={doneCount} total={GENERIC_CHECKLIST.length} />
        </div>
      </header>

      <p className="glass-soft mt-3 p-3.5 text-sm leading-relaxed text-[var(--dim)]">
        {match
          ? <>Revision, PYQ topics aur Solved ka core content neeche <span className="font-semibold text-[#ffe9a8]">{match.sourceLabel}</span> se
            hai — same core topics, source saaf likha hai. Tumhare syllabus ke extra
            units Syllabus tab ke official PDF me check kar lena.</>
          : <>Chaaro section yahi hain — Revision, PYQ topics, Solved, Syllabus.
            Is subject ka verified sheet abhi site me nahi hai, isliye kuch guess nahi
            dala: checklist, tumhare apne points / PYQ / cards aur official syllabus
            se pura kaam chalega.</>}
      </p>
      {match && coreQ.isPending && (
        <p className="mt-4 text-center text-sm text-[var(--dim)]">Core content load ho raha hai…</p>
      )}
      {core?.video && (
        <a href={core.video.url} target="_blank" rel="noreferrer"
          className="glass pressable mt-4 flex items-center gap-4 p-4">
          <span className="gold-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl" aria-hidden>▶</span>
          <span className="min-w-0">
            <span className="block truncate font-semibold">{core.video.title}</span>
            <span className="block text-sm text-[var(--dim)]">
              Hindi one-shot{core.video.duration ? ` · ${core.video.duration}` : ""}
              {core.video.watch.length ? ` · watch: ${core.video.watch.join(", ")}` : ""}
            </span>
            {core.video.gap && <span className="block text-xs text-[#f2d67c]">{core.video.gap}</span>}
          </span>
        </a>
      )}

      <SubjectTabBar tab={tab} onTab={setTab} />

      {tab === "revision" && (
        <div className="mt-4 space-y-3">
          {core && core.ranked.length > 0 && (
            <section className="glass p-4">
              <h2 className="font-display text-base font-bold text-[#ffe9a8]">Do first — most important</h2>
              <ol className="mt-2 space-y-1.5">
                {core.ranked.map((r, i) => (
                  <li key={i} className="flex gap-3 text-[15px]">
                    <span className="font-display font-bold text-[#2ee59d]">{i + 1}</span>
                    <span>{rich(r)}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
          {core && core.sections.length > 0 && (
            <>
              <div className="flex items-center justify-between px-1">
                <span className="text-sm text-[var(--dim)]">One-page revision sheet · core</span>
                <button type="button" onClick={() => setRecall(!recall)} aria-pressed={recall}
                  className={`pressable rounded-full px-4 py-1.5 text-sm font-semibold ${recall ? "gold-pill" : "glass-pill"}`}>
                  {recall ? "Show answers" : "Recall mode"}
                </button>
              </div>
              <div className={recall ? "select-none blur-[6px] transition" : "transition"}>
                <div className="space-y-3">
                  {core.sections.map((section, i) => (
                    <Section key={i} title={section.title} lines={section.lines} collapsible defaultOpen={i === 0} />
                  ))}
                </div>
              </div>
            </>
          )}
          <section className="glass p-4">
            <h2 className="font-display text-base font-bold text-[#ffe9a8]">Revision checklist</h2>
            <p className="mt-1 text-xs text-[var(--dim)]">Tick as you finish — saved on this phone only.</p>
            <ul className="mt-3 space-y-2.5">
              {GENERIC_CHECKLIST.map((item, i) => {
                const key = `${base}:${i}`;
                const isDone = done.has(key);
                return (
                  <li key={key} className="flex items-center gap-3">
                    <Tick done={isDone} label={item} onToggle={() => onToggleTick(key)} />
                    <span className={isDone ? "text-[var(--dim)] line-through" : ""}>{item}</span>
                  </li>
                );
              })}
            </ul>
          </section>
          <OwnList
            title="My revision points"
            hint="Apne class notes ke important points yaha add karo, revise karke tick karo — phone par hi save hota hai."
            items={own.revision}
            placeholder="e.g. formula / definition jo pakka aayega"
            addLabel="Add my revision point"
            ownKey={ownKey}
            done={done}
            onToggleTick={onToggleTick}
            onChange={(items) => updateOwn("revision", items)}
          />
          <ForgetSection forget={forget} onForget={onForget} />
        </div>
      )}

      {tab === "pyq" && (
        <div className="mt-4 space-y-3">
          {core?.topics && core.topics.length > 0 ? (
            <>
              <p className="px-1 text-sm leading-relaxed text-[var(--dim)]">
                Ye topics {match?.sourceLabel} ke past papers se counted hain — chip par
                year aur marks hai. Stars past-paper count hai, guarantee nahi.
              </p>
              <input
                value={pyqSearch}
                onChange={(e) => setPyqSearch(e.target.value)}
                aria-label="Search past questions"
                placeholder="Search questions…"
                className="glass-pill w-full rounded-full bg-transparent px-4 py-2.5 text-[15px] outline-none placeholder:text-[var(--dim)]"
              />
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter past questions">
                {([
                  ["all", "All"],
                  ["big", "Big · 10+ marks"],
                  ["short", "Short · 5 or less"],
                  ["mcq", "MCQ"],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={pyqFilter === id && !pyqSearch.trim()}
                    onClick={() => { setPyqFilter(id); setPyqSearch(""); }}
                    className={`pressable rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                      pyqFilter === id && !pyqSearch.trim() ? "gold-pill" : "glass-pill text-[var(--dim)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {core.topics.map((topic) => (
                <PyqTopic
                  key={topic.id}
                  topic={topic}
                  done={done}
                  onToggleTick={onToggleTick}
                  subjectId={core.subjectId ?? match?.code ?? paper.code}
                  filter={pyqSearch.trim() ? pyqSearch.trim().toLowerCase() : pyqFilter}
                />
              ))}
            </>
          ) : (
            <p className="px-1 text-sm leading-relaxed text-[var(--dim)]">
              Counted PYQ topics is subject ke liye verified nahi hain — guess nahi dala
              hai. Library repository me previous-year papers milte hain (1 paper, 1 din
              ke liye). Jo question practice karo, apne tracker me add karke tick karo.
            </p>
          )}
          <OwnList
            title="My PYQ tracker"
            hint="Jo past question practice kiya ya teacher ne important bola, yaha add karo aur tick karo."
            items={own.pyq}
            placeholder="e.g. 2025 · bada numerical wala question"
            addLabel="Add to my PYQ tracker"
            ownKey={ownKey}
            done={done}
            onToggleTick={onToggleTick}
            onChange={(items) => updateOwn("pyq", items)}
          />
          {core && core.papers.length > 0 && (
            <section className="glass p-4">
              <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">Past papers · core subject</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {core.papers.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer"
                    className="glass-pill pressable rounded-full px-4 py-2 text-sm font-semibold">
                    {link.label} ↗
                  </a>
                ))}
              </div>
              {core.paperNote && <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">{core.paperNote}</p>}
            </section>
          )}
        </div>
      )}

      {tab === "solved" && (
        <div className="mt-4 space-y-3">
          {core?.solved && core.solved.length > 0 ? (
            <>
              {core.solvedCaveat && <p className="px-1 text-sm text-[var(--dim)]">{core.solvedCaveat}</p>}
              {core.solved.map((item, i) => (
                <SolvedCard key={i} q={item.q} shortcut={item.shortcut} answer={item.answer} trap={item.trap} />
              ))}
            </>
          ) : (
            <p className="px-1 text-sm leading-relaxed text-[var(--dim)]">
              Solved practice is subject ke liye verified nahi hai — guess nahi dala hai.
              Apne solved questions ke card neeche banao, wahi exam se pehle sabse kaam
              aayenge.
            </p>
          )}
          <OwnSolved items={own.solved} onChange={(items) => updateOwn("solved", items)} />
        </div>
      )}

      {tab === "syllabus" && (
        <div className="mt-4 space-y-3">
          {branch && branch.syllabus.length > 0 && (
            <section className="glass-soft p-4">
              <h2 className="font-display text-[15px] font-bold text-[#ffe9a8]">Official syllabus</h2>
              <div className="mt-3 flex flex-col gap-2">
                {branch.syllabus.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer"
                    className="glass-pill pressable rounded-full px-4 py-2.5 text-sm font-semibold">
                    {link.label} ↗
                  </a>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
                {paper.code} ke modules aur topics official PDF me hain — ExamDoom
                syllabus guess nahi karta.
              </p>
            </section>
          )}
          {core?.syllabusModules && core.syllabusModules.length > 0 && (
            <section className="glass p-4">
              <h3 className="font-display text-[15px] font-bold text-[#ffe9a8]">Module checklist · core</h3>
              <ul className="mt-3 space-y-2.5">
                {core.syllabusModules.map((mod) => {
                  const isDone = done.has(mod.id);
                  return (
                    <li key={mod.id} className="flex items-center gap-3">
                      <Tick done={isDone} label={mod.title} onToggle={() => onToggleTick(mod.id)} />
                      <span className={isDone ? "text-[var(--dim)] line-through" : ""}>
                        <span className="font-semibold text-[#2ee59d]">Module {mod.number}</span> — {mod.title}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          {core?.syllabus && (
            <>
              <p className="px-1 text-sm text-[var(--dim)]">
                {core.syllabus.label}{core.syllabus.note ? ` · ${core.syllabus.note}` : ""} · core subject
              </p>
              {core.syllabus.modules.map((mod, i) => (
                <Section key={i} title={`${mod.title}${mod.lectures ? ` · ${mod.lectures}` : ""}`} lines={mod.items} collapsible defaultOpen={i === 0} />
              ))}
            </>
          )}
          <OwnList
            title="My module checklist"
            hint="Official syllabus PDF se apne modules yaha add karo, padh ke tick karo."
            items={own.modules}
            placeholder="e.g. Module 3 — topic name"
            addLabel="Add my syllabus module"
            ownKey={ownKey}
            done={done}
            onToggleTick={onToggleTick}
            onChange={(items) => updateOwn("modules", items)}
          />
        </div>
      )}
    </main>
  );
}

export interface CustomSubject { id: string; code: string; name: string }

function ProgrammeHome({
  sel, now, done, onOpenPaper, search, mySubjects, onAddSubject, onRemoveSubject, onOpenCustom,
}: {
  sel: Selection; now: number; done: Set<string>;
  onOpenPaper: (paper: ScheduledPaper) => void; search: string;
  mySubjects: CustomSubject[];
  onAddSubject: (name: string, code: string) => void;
  onRemoveSubject: (id: string) => void;
  onOpenCustom: (subject: CustomSubject) => void;
}) {
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectError, setSubjectError] = useState("");
  const prog = PROGRAMME_BY_ID.get(sel.programme)!;
  const branch = prog.branches.find((b) => b.id === sel.branchId);
  const papers = papersFor(sel.programme, sel.branchId, sel.semester);
  const upcoming = papers.filter((paper) => !examOver(paper.iso, now));
  const next = upcoming[0];
  const allDone = papers.length > 0 && upcoming.length === 0;
  const source = sel.programme === "diploma"
    ? SCHEDULE_SOURCE.diploma
    : papers.some((paper) => paper.date >= "2027-01-01")
      ? SCHEDULE_SOURCE.jan
      : SCHEDULE_SOURCE.dec;
  const hits = search.trim()
    ? papers.filter((paper) =>
        `${paper.name} ${paper.code}`.toLowerCase().includes(search.trim().toLowerCase()))
    : papers;
  // Semesters with no published schedule still carry every subject
  // from the official syllabus (syllabus-subjects.ts), each opening
  // the same four sections as a scheduled paper.
  const syllabus = papers.length === 0
    ? syllabusSubjectsFor(sel.programme, sel.branchId, sel.semester)
    : null;
  const syllabusHits = syllabus
    ? syllabus.subjects.filter(([code, name]) =>
        !search.trim() ||
        `${name} ${code}`.toLowerCase().includes(search.trim().toLowerCase()))
    : [];
  const electiveDates = new Set(
    papers.filter((paper, i) => papers.some((other, j) => j !== i && other.date === paper.date))
      .map((paper) => paper.date),
  );

  return (
    <>
      <section className="glass rise-in relative mt-5 overflow-hidden p-5">
        <img src={doomThrone} alt="" decoding="async" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04100a]/85 via-transparent to-transparent" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2ee59d]">
              {prog.code} · Semester {sel.semester} · {regulationLabel(sel.programme, sel.semester)}
            </p>
            <h1 className="font-display mt-2 text-[30px] font-bold leading-[1.1]">
              {branch?.name ?? prog.name}
            </h1>
            {next ? (
              <>
                <p className="mt-2 text-[15px] text-[#d8ead9]">
                  Next: {next.name} · {fmtDayLong.format(new Date(next.iso))} · {next.timeLabel}
                </p>
                <p className="text-sm font-semibold text-[#ffe9a8]">{countdownLabel(next.iso, now)}</p>
              </>
            ) : allDone ? (
              <p className="mt-2 text-[15px] leading-relaxed text-[#d8ead9]">
                These papers are done. The list stays here for backlogs, re-checks
                and next-semester planning.
              </p>
            ) : (
              <p className="mt-2 text-[15px] leading-relaxed text-[#d8ead9]">
                {scheduleStatus(sel.programme, sel.semester)}
              </p>
            )}
            {prog.note && papers.length === 0 && sel.programme !== "diploma" && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{prog.note}</p>
            )}
          </div>
          {next && <CountdownRing iso={next.iso} now={now} />}
        </div>
        {upcoming.length > 0 && (
          <button
            type="button"
            onClick={() => downloadCalendar(sel, upcoming)}
            className="gold-pill pressable relative mt-5 w-full rounded-full py-3.5 text-base font-bold"
          >
            Add all papers to calendar
          </button>
        )}
      </section>

      <p className="glass-soft mt-3 p-3.5 text-sm leading-relaxed text-[var(--dim)]">
        Har subject ke andar chaaro section hain — <span className="font-semibold text-[#ffe9a8]">Revision · PYQ topics · Solved · Syllabus</span>.
        {papers.length > 0
          ? " Schedule, checklist, ticks aur calendar bhi live hai."
          : syllabus
            ? " Is semester ke saare subjects neeche official syllabus se hain — schedule publish hote hi dates yahi aa jayengi."
            : " Schedule college publish karega tab dates yahi aa jayengi — tab tak apna subject neeche add karke padhai shuru karo."}
      </p>

      {syllabus && (
        <section className="mt-7" aria-label="All subjects from official syllabus">
          <h2 className="font-display px-1 text-lg font-bold">All subjects</h2>
          <p className="mt-1 px-1 text-sm leading-relaxed text-[var(--dim)]">{syllabus.source}</p>
          <div className="mt-4 space-y-3">
            {syllabusHits.map(([code, name], i) => {
              const base = code.includes(" ")
                ? `${paperKey(sel, code)}|${name}`
                : paperKey(sel, code);
              const doneCount = GENERIC_CHECKLIST.filter((_, j) => done.has(`${base}:${j}`)).length;
              const art = PLATE_ART[i % PLATE_ART.length] ?? doomMask;
              return (
                <button
                  key={`${code}|${name}`}
                  type="button"
                  onClick={() => onOpenCustom({ id: `${code}|${name}`, code, name })}
                  aria-label={`Open ${name}`}
                  className="glass-soft pressable rise-in relative w-full overflow-hidden p-4 text-left"
                  style={{ animationDelay: `${Math.min(i, 6) * 55}ms` }}
                >
                  <img src={art} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute inset-y-0 right-0 h-full w-32 object-cover opacity-20 [mask-image:linear-gradient(to_left,black,transparent)]" />
                  <div className="relative flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug">{name}</p>
                      <p className="mt-0.5 text-sm text-[var(--dim)]">{code} · date not announced yet</p>
                      <p className="mt-1 text-xs font-medium text-[#2ee59d]">
                        Revision · PYQ · Solved · Syllabus
                      </p>
                      <div className="mt-2 max-w-[240px]">
                        <ProgressLine done={doneCount} total={GENERIC_CHECKLIST.length} />
                      </div>
                    </div>
                    <span className="shrink-0 text-lg text-[var(--dim)]" aria-hidden>›</span>
                  </div>
                </button>
              );
            })}
          </div>
          {syllabusHits.length === 0 && (
            <p className="glass-soft mt-3 p-4 text-center text-[var(--dim)]">
              No subject matches “{search}” here.
            </p>
          )}
        </section>
      )}

      {papers.length > 0 && (
        <section className="mt-7" aria-label="Exam timeline">
          <h2 className="font-display px-1 text-lg font-bold">All papers</h2>
          {electiveDates.size > 0 && (
            <p className="mt-1 px-1 text-sm text-[var(--dim)]">
              Two papers on one date are elective options — yours is the one you chose.
            </p>
          )}
          <div className="relative mt-4 space-y-3 pl-5">
            <div className="absolute bottom-4 left-[7px] top-4 w-px bg-gradient-to-b from-[#2ee59d]/70 via-[#d4af37]/50 to-white/10" aria-hidden />
            {hits.map((paper, i) => {
              const over = examOver(paper.iso, now);
              const base = paperKey(sel, paper.code);
              const doneCount = GENERIC_CHECKLIST.filter((_, j) => done.has(`${base}:${j}`)).length;
              const art = PLATE_ART[i % PLATE_ART.length] ?? doomMask;
              return (
                <div key={paper.code} className="relative">
                  <span className={`absolute -left-5 top-6 h-[15px] w-[15px] rotate-45 border ${
                    next && paper.code === next.code
                      ? "eye-glow border-[#d4af37] bg-[#d4af37]"
                      : over
                        ? "border-white/25 bg-white/20"
                        : "border-[#2ee59d]/70 bg-[#0e3b24]"
                  }`} aria-hidden />
                  <button
                    type="button"
                    onClick={() => onOpenPaper(paper)}
                    aria-label={`Open ${paper.name}, ${fmtDay.format(new Date(paper.iso))}`}
                    className={`glass-soft pressable rise-in relative w-full overflow-hidden p-4 text-left ${over ? "opacity-55" : ""}`}
                    style={{ animationDelay: `${Math.min(i, 6) * 55}ms` }}
                  >
                    <img src={art} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute inset-y-0 right-0 h-full w-32 object-cover opacity-20 [mask-image:linear-gradient(to_left,black,transparent)]" />
                    <div className="relative flex items-center gap-4">
                      <div className="flex w-14 shrink-0 flex-col items-center rounded-2xl bg-black/35 px-1 py-2">
                        <span className="font-display text-xl font-bold leading-none text-[#ffe9a8]">
                          {new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric" }).format(new Date(paper.iso))}
                        </span>
                        <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--dim)]">
                          {new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "short" }).format(new Date(paper.iso))}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold leading-snug">{paper.name}</p>
                        <p className="mt-0.5 text-sm text-[var(--dim)]">
                          {paper.code} · {paper.timeLabel}
                          {next && paper.code === next.code && <span className="font-semibold text-[#2ee59d]"> · next</span>}
                          {over && <span> · done</span>}
                          {electiveDates.has(paper.date) && <span> · elective option</span>}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#2ee59d]">
                          Revision · PYQ · Solved · Syllabus
                        </p>
                        <div className="mt-2 max-w-[240px]">
                          <ProgressLine done={doneCount} total={GENERIC_CHECKLIST.length} />
                        </div>
                      </div>
                      <span className="shrink-0 text-lg text-[var(--dim)]" aria-hidden>›</span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
          {hits.length === 0 && (
            <p className="glass-soft mt-3 p-4 text-center text-[var(--dim)]">
              No subject matches “{search}” here.
            </p>
          )}
        </section>
      )}

      <section className="mt-7" aria-label="My subjects">
        <h2 className="font-display px-1 text-lg font-bold">My subjects</h2>
        <p className="mt-1 px-1 text-sm leading-relaxed text-[var(--dim)]">
          {papers.length > 0 || syllabus
            ? "Backlog, elective ya koi aur subject — add karo, uske andar bhi Revision, PYQ, Solved, Syllabus chaaro milenge."
            : "Is semester ka schedule abhi publish nahi hua — apne subjects yaha add karo, har ek ke andar Revision, PYQ, Solved, Syllabus chaaro milenge."}
        </p>
        <div className="mt-3 space-y-3">
          {mySubjects.map((subject) => (
            <div key={subject.id} className="glass-soft relative p-4">
              <button
                type="button"
                onClick={() => onOpenCustom(subject)}
                aria-label={`Open ${subject.name}`}
                className="pressable w-full text-left"
              >
                <p className="font-semibold leading-snug">{subject.name}</p>
                <p className="mt-0.5 text-sm text-[var(--dim)]">{subject.code} · my subject</p>
                <p className="mt-1 text-xs font-medium text-[#2ee59d]">
                  Revision · PYQ · Solved · Syllabus
                </p>
              </button>
              <button type="button" aria-label={`Remove my subject ${subject.name}`}
                onClick={() => onRemoveSubject(subject.id)}
                className="glass-pill pressable absolute right-3 top-3 h-8 w-8 rounded-full text-sm">✕</button>
            </div>
          ))}
        </div>
        <form className="glass-soft mt-3 space-y-2 p-4" onSubmit={(e) => {
          e.preventDefault();
          if (!subjectName.trim()) {
            setSubjectError("Subject ka naam likho, phir Add dabao.");
            return;
          }
          setSubjectError("");
          onAddSubject(subjectName.trim(), subjectCode.trim() || "MY");
          setSubjectName(""); setSubjectCode("");
        }}>
          <input value={subjectName} onChange={(e) => setSubjectName(e.target.value)}
            aria-label="My subject name" placeholder="Subject name… e.g. Advanced Operating System"
            className="glass-pill w-full rounded-full bg-transparent px-4 py-2.5 text-[15px] outline-none placeholder:text-[var(--dim)]" />
          <div className="flex gap-2">
            <input value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)}
              aria-label="My subject code" placeholder="Code (optional)… e.g. CSM103"
              className="glass-pill min-w-0 flex-1 rounded-full bg-transparent px-4 py-2.5 text-[15px] outline-none placeholder:text-[var(--dim)]" />
            <button type="submit" className="gold-pill pressable shrink-0 rounded-full px-5 font-semibold">
              Add subject
            </button>
          </div>
          {subjectError && <p className="text-sm text-[#ffb4a2]" role="alert">{subjectError}</p>}
        </form>
      </section>

      {branch && branch.syllabus.length > 0 && (
        <section className="glass-soft mt-7 p-4" aria-label="Official syllabus">
          <h2 className="font-display text-base font-bold text-[#ffe9a8]">Official syllabus</h2>
          <div className="mt-3 flex flex-col gap-2">
            {branch.syllabus.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer"
                className="glass-pill pressable rounded-full px-4 py-2.5 text-sm font-semibold">
                {s.label} ↗
              </a>
            ))}
          </div>
        </section>
      )}

      <p className="mt-6 px-1 text-center text-xs leading-relaxed text-[var(--dim)]">
        <a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4">
          {source.label} ↗
        </a>
        {" · "}
        <a href={SCHEDULE_SOURCE.hub.url} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4">
          {SCHEDULE_SOURCE.hub.label} ↗
        </a>
      </p>
    </>
  );
}

/* ---------------- college page ---------------- */

function CollegePage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-36 pt-safe">
      <header className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#2ee59d]">Narula Institute of Technology</p>
        <h1 className="font-display mt-1 text-3xl font-bold">College, inside</h1>
        <p className="mt-1 text-sm text-[var(--dim)]">Public information here itself — only your own result, admit card and fees open the official login.</p>
      </header>
      <section className="glass rise-in mt-5 p-4" aria-label="All programmes">
        <h2 className="font-display text-base font-bold text-[#ffe9a8]">Every programme, one place</h2>
        <ul className="mt-3 space-y-2.5">
          {PROGRAMMES.map((prog) => (
            <li key={prog.id} className="flex items-baseline justify-between gap-3 text-[15px]">
              <span className="min-w-0">
                <span className="font-semibold">{prog.code}</span>
                <span className="text-[var(--dim)]">
                  {" "}· {prog.branches.length > 1 ? `${prog.branches.length} branches` : prog.branches[0]?.name}
                </span>
              </span>
              <span className="shrink-0 text-sm text-[#2ee59d]">{prog.duration}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
          Pick yours from the Papers tab — every semester is there, with the
          official schedule where the college has published it.
        </p>
      </section>
      <div className="mt-3 space-y-3">
        {COLLEGE_GROUPS.map((group, i) => (
          <section key={group.title} className="glass-soft rise-in p-4" style={{ animationDelay: `${i * 60}ms` }}>
            <h2 className="font-display text-base font-bold text-[#ffe9a8]">{group.title}</h2>
            <ul className="mt-2 space-y-1.5">
              {group.lines.map((line, j) => (
                <li key={j} className="flex gap-2 text-[15px] leading-snug">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#2ee59d]" aria-hidden />
                  <span>{rich(line)}</span>
                </li>
              ))}
            </ul>
            {group.loginLinks && (
              <div className="mt-3 flex flex-wrap gap-2">
                {group.loginLinks.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer"
                    className="gold-pill pressable rounded-full px-4 py-2 text-sm font-semibold">{link.label} ↗</a>
                ))}
              </div>
            )}
            {group.source && (
              <a href={group.source.url} target="_blank" rel="noreferrer"
                className="mt-3 inline-block py-1 text-xs text-[var(--dim)] underline decoration-dotted underline-offset-4">
                {group.source.label} ↗
              </a>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}

/* ---------------- home ---------------- */

function HeroPlate({
  exam, now, art, scope, done, onOpen,
}: {
  exam: ExamItem; now: number; art: string;
  scope?: SubjectScope; done: Set<string>; onOpen: () => void;
}) {
  const plateRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ranked = exam.meta?.rankedTopics.slice(0, 3) ?? [];
  const total = scope?.checklist.length ?? 0;
  const doneCount = scope ? scope.checklist.filter((r) => done.has(r.key)).length : 0;

  const onMove = (e: ReactPointerEvent) => {
    const el = plateRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 7, y: px * 9 });
  };

  return (
    <div style={{ perspective: 900 }}>
      <div
        ref={plateRef}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        className="glass relative overflow-hidden p-5 transition-transform duration-200 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <img src={art} alt="" decoding="async" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04100a]/85 via-transparent to-transparent" />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2ee59d]">
                Next paper · {exam.code}
              </p>
              <h1 className="font-display mt-2 text-[32px] font-bold leading-[1.08]">{exam.name}</h1>
              <p className="mt-2 text-[15px] text-[#d8ead9]">
                {fmtDayLong.format(new Date(exam.iso))} · {exam.timeLabel}
              </p>
              <p className="text-sm font-semibold text-[#ffe9a8]">{countdownLabel(exam.iso, now)}</p>
            </div>
            <CountdownRing iso={exam.iso} now={now} />
          </div>

          {ranked.length > 0 && (
            <ol className="mt-4 space-y-1.5">
              {ranked.map((r, i) => (
                <li key={r} className="flex gap-3 text-[15px]">
                  <span className="font-display font-bold text-[#2ee59d]">{i + 1}</span>
                  <span>{r}</span>
                </li>
              ))}
            </ol>
          )}

          <div className="mt-5">
            <ProgressLine done={doneCount} total={total} />
          </div>
          <button type="button" onClick={onOpen}
            className="gold-pill pressable mt-4 w-full rounded-full py-3.5 text-base font-bold">
            Start revising
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamPlate({
  exam, index, now, scope, done, isNext, onOpen,
}: {
  exam: ExamItem; index: number; now: number;
  scope?: SubjectScope; done: Set<string>; isNext: boolean; onOpen: () => void;
}) {
  const over = examOver(exam.iso, now);
  const total = scope?.checklist.length ?? 0;
  const doneCount = scope ? scope.checklist.filter((r) => done.has(r.key)).length : 0;
  const art = PLATE_ART[index % PLATE_ART.length] ?? doomMask;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${exam.name}, ${fmtDay.format(new Date(exam.iso))}`}
      className={`glass-soft pressable rise-in relative w-full overflow-hidden p-4 text-left ${over ? "opacity-55" : ""}`}
      style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}
    >
      <img src={art} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute inset-y-0 right-0 h-full w-32 object-cover opacity-20 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <div className="relative flex items-center gap-4">
        <div className="flex w-14 shrink-0 flex-col items-center rounded-2xl bg-black/35 px-1 py-2">
          <span className="font-display text-xl font-bold leading-none text-[#ffe9a8]">
            {new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric" }).format(new Date(exam.iso))}
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--dim)]">
            {new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "short" }).format(new Date(exam.iso))}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug">{exam.name}</p>
          <p className="mt-0.5 text-sm text-[var(--dim)]">
            {exam.code} · {exam.timeLabel}
            {isNext && <span className="font-semibold text-[#2ee59d]"> · next</span>}
            {over && <span> · done</span>}
          </p>
          <p className="mt-1 text-xs font-medium text-[#2ee59d]">
            Revision · PYQ · Solved · Syllabus
          </p>
          <div className="mt-2 max-w-[240px]">
            <ProgressLine done={doneCount} total={total} />
          </div>
        </div>
        <span className="shrink-0 text-lg text-[var(--dim)]" aria-hidden>›</span>
      </div>
    </button>
  );
}

type View =
  | { kind: "home" }
  | { kind: "college" }
  | { kind: "subject"; code: string }
  | { kind: "paper"; paper: ScheduledPaper; custom?: boolean }
  | { kind: "lab"; lab: LabMeta };

export function App() {
  const now = useNow();
  const [selection, setSelection] = useState<Selection>(readSelection);
  const [view, setView] = useState<View>({ kind: "home" });
  const [doneList, setDoneList] = useState<string[]>(() => readJSON("ldp-glass-done", []));
  const [forgetMap, setForgetMap] = useState<Record<string, string[]>>(() =>
    readJSON("ldp-glass-forget", {}),
  );
  const [mySubjectsMap, setMySubjectsMap] = useState<Record<string, CustomSubject[]>>(() =>
    readJSON("examdoom-my-subjects", {}),
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [heroIdx, setHeroIdx] = useState(0);
  const [calendarMsg, setCalendarMsg] = useState("");
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  const done = useMemo(() => new Set(doneList), [doneList]);
  const full = isFullRevision(selection);
  const programme = PROGRAMME_BY_ID.get(selection.programme)!;
  const progBranch = programme.branches.find((b) => b.id === selection.branchId);
  const exams = useMemo(
    () => (full ? examsFor(selection.semester as Semester, selection.branchId) : []),
    [full, selection],
  );
  const ordered = useMemo(() => {
    const upcoming = exams.filter((e) => !examOver(e.iso, now));
    const finished = exams.filter((e) => examOver(e.iso, now));
    return [...upcoming, ...finished];
  }, [exams, now]);
  const nextExam = ordered.find((e) => !examOver(e.iso, now)) ?? ordered[0];
  const heroExam = ordered[Math.min(heroIdx, Math.max(0, ordered.length - 1))] ?? nextExam;
  const branch = BRANCHES.find((b) => b.id === selection.branchId);
  const labs = full ? (LABS[selection.semester as Semester][selection.branchId] ?? []) : [];

  const scopeQuery = useQuery({
    queryKey: ["scope", selection.semester, selection.branchId],
    queryFn: async () => {
      const { json } = await api.getScopeCounts({
        college: "narula", semester: selection.semester, branchId: selection.branchId,
      });
      return json ? (JSON.parse(json) as SubjectScope[]) : [];
    },
    staleTime: Infinity,
    enabled: full,
  });
  const scopeByCode = useMemo(
    () => new Map((scopeQuery.data ?? []).map((s) => [s.code, s])),
    [scopeQuery.data],
  );

  useEffect(() => { writeJSON("examdoom-selection", selection); }, [selection]);
  useEffect(() => { writeJSON("ldp-glass-done", doneList); }, [doneList]);
  useEffect(() => { writeJSON("ldp-glass-forget", forgetMap); }, [forgetMap]);
  useEffect(() => { writeJSON("examdoom-my-subjects", mySubjectsMap); }, [mySubjectsMap]);
  useEffect(() => { setHeroIdx(0); }, [selection]);

  const toggleTick = useCallback((key: string) => {
    setDoneList((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }, []);

  const openSubject = useCallback((code: string) => {
    setView({ kind: "subject", code });
    window.scrollTo({ top: 0 });
  }, []);


  const addToCalendar = async () => {
    setCalendarMsg("Preparing calendar file…");
    try {
      const { url } = await api.getCalendarFile({
        college: "narula", semester: selection.semester, branchId: selection.branchId,
      });
      if (url) {
        window.open(url, "_blank");
        setCalendarMsg("Calendar file opened — tap Add All there.");
      } else {
        setCalendarMsg("Calendar file is not available for this branch yet.");
      }
    } catch {
      setCalendarMsg("Could not prepare the calendar file. Try again.");
    }
  };

  const searchHits = search.trim()
    ? exams.filter((e) =>
        `${e.name} ${e.code}`.toLowerCase().includes(search.trim().toLowerCase()),
      )
    : [];

  const subjectExam =
    view.kind === "subject" ? exams.find((e) => e.code === view.code) : undefined;

  return (
    <div className="min-h-screen">
      <DoomBackground />
      <div className="relative z-10">

      {view.kind === "subject" && subjectExam ? (
        <SubjectPage
          exam={subjectExam}
          semester={selection.semester as Semester}
          branchId={selection.branchId}
          done={done}
          onToggleTick={toggleTick}
          forget={forgetMap[`${selection.semester}|${selection.branchId}|${subjectExam.code}`] ?? []}
          onForget={(lines) =>
            setForgetMap((prev) => ({
              ...prev,
              [`${selection.semester}|${selection.branchId}|${subjectExam.code}`]: lines,
            }))
          }
          onBack={() => setView({ kind: "home" })}
          now={now}
        />
      ) : view.kind === "paper" ? (
        <ProgrammeSubjectPage
          sel={selection}
          paper={view.paper}
          custom={view.custom}
          done={done}
          onToggleTick={toggleTick}
          forget={forgetMap[paperKey(selection, view.paper.code)] ?? []}
          onForget={(lines) =>
            setForgetMap((prev) => ({
              ...prev,
              [paperKey(selection, view.paper.code)]: lines,
            }))
          }
          onBack={() => setView({ kind: "home" })}
          now={now}
        />
      ) : view.kind === "lab" ? (
        <LabPage lab={view.lab} onBack={() => setView({ kind: "home" })} />
      ) : view.kind === "college" ? (
        <CollegePage />
      ) : (
        <main className="mx-auto w-full max-w-2xl px-4 pb-36 pt-safe">
          <p className="font-display mt-5 text-center text-[19px] font-bold tracking-[0.34em] text-[#ffe9a8]">
            EXAM<span className="text-[#2ee59d]">DOOM</span>
          </p>
          <p className="mt-1 text-center text-xs text-[var(--dim)]">
            Narula Institute of Technology · every programme, every semester
          </p>
          {/* top row: branch picker + search */}
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPickerOpen(!pickerOpen)}
              aria-expanded={pickerOpen}
              aria-label="Change programme, branch and semester"
              className="glass-pill pressable shrink-0 rounded-full px-4 py-2.5 text-sm font-bold"
            >
              {programme.code} {programme.branches.length > 1 ? `${progBranch?.code ?? ""} · ` : "· "}Sem {selection.semester} <span aria-hidden>⌄</span>
            </button>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search subjects"
              placeholder="Search subject…"
              className="glass-pill min-w-0 flex-1 rounded-full bg-transparent px-4 py-2.5 text-[15px] outline-none placeholder:text-[var(--dim)]"
            />
          </div>

          {pickerOpen && (
            <section className="glass rise-in mt-3 p-4" aria-label="Programme, branch and semester">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2ee59d]">Programme</p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Programme">
                {PROGRAMMES.map((prog) => (
                  <button key={prog.id} type="button" aria-pressed={selection.programme === prog.id}
                    onClick={() => setSelection({
                      programme: prog.id,
                      branchId: prog.branches[0]!.id,
                      semester: prog.id === "btech" ? 3 : prog.semesters[0]!,
                    })}
                    className={`pressable rounded-full px-4 py-2.5 text-sm font-bold ${
                      selection.programme === prog.id ? "gold-pill" : "glass-pill"
                    }`}>
                    {prog.code}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-[var(--dim)]">{programme.name} · {programme.duration}</p>

              {programme.branches.length > 1 && (
                <>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#2ee59d]">Branch</p>
                  <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Branch">
                    {programme.branches.map((b) => (
                      <button key={b.id} type="button" aria-pressed={selection.branchId === b.id}
                        aria-label={b.name}
                        onClick={() => setSelection({ ...selection, branchId: b.id })}
                        className={`pressable rounded-2xl px-2 py-2.5 text-sm font-semibold ${
                          selection.branchId === b.id ? "gold-pill" : "glass-pill"
                        }`}>
                        {b.code}
                      </button>
                    ))}
                  </div>
                  {progBranch && (
                    <p className="mt-1.5 text-xs text-[var(--dim)]">
                      {progBranch.name}{progBranch.intake ? ` · ${progBranch.intake} seats` : ""}
                    </p>
                  )}
                </>
              )}

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#2ee59d]">Semester</p>
              <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Semester">
                {programme.semesters.map((sem) => (
                  <button key={sem} type="button" aria-pressed={selection.semester === sem}
                    aria-label={`Semester ${sem}`}
                    onClick={() => { setSelection({ ...selection, semester: sem }); setPickerOpen(false); }}
                    className={`pressable rounded-2xl py-2.5 font-bold ${
                      selection.semester === sem ? "gold-pill" : "glass-pill"
                    }`}>
                    {sem}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
                Har programme, har semester, har subject ke andar Revision, PYQ
                topics, Solved aur Syllabus — chaaro section hain. Jaha schedule
                publish nahi hua, waha official syllabus ke saare subjects pehle
                se hain.
              </p>
            </section>
          )}

          {!full ? (
            <ProgrammeHome
              sel={selection}
              now={now}
              done={done}
              search={search}
              onOpenPaper={(paper) => { setView({ kind: "paper", paper }); window.scrollTo({ top: 0 }); }}
              mySubjects={mySubjectsMap[`${selection.programme}|${selection.branchId}|${selection.semester}`] ?? []}
              onAddSubject={(name, code) => {
                const key = `${selection.programme}|${selection.branchId}|${selection.semester}`;
                setMySubjectsMap((prev) => ({
                  ...prev,
                  [key]: [...(prev[key] ?? []), { id: ownId(), code, name }].slice(-30),
                }));
              }}
              onRemoveSubject={(id) => {
                const key = `${selection.programme}|${selection.branchId}|${selection.semester}`;
                setMySubjectsMap((prev) => ({
                  ...prev,
                  [key]: (prev[key] ?? []).filter((x) => x.id !== id),
                }));
              }}
              onOpenCustom={(subject) => {
                setView({
                  kind: "paper",
                  custom: true,
                  paper: {
                    date: "", code: subject.code, name: subject.name,
                    iso: "", timeLabel: "", startLabel: "",
                  },
                });
                window.scrollTo({ top: 0 });
              }}
            />
          ) : search.trim() ? (
            <div className="mt-5 space-y-3">
              {searchHits.length === 0 && (
                <p className="glass-soft p-4 text-center text-[var(--dim)]">
                  No subject matches “{search}” in {branch?.code} Sem {selection.semester}.
                </p>
              )}
              {searchHits.map((exam, i) => (
                <ExamPlate key={exam.code} exam={exam} index={i} now={now}
                  scope={scopeByCode.get(exam.code)} done={done}
                  isNext={exam.code === nextExam?.code}
                  onOpen={() => openSubject(exam.code)} />
              ))}
            </div>
          ) : (
            <>
              {/* hero: swipe left/right between papers */}
              {heroExam && (
                <div
                  className="mt-5 touch-pan-y"
                  onPointerDown={(e) => { swipeRef.current = { x: e.clientX, y: e.clientY }; }}
                  onPointerUp={(e) => {
                    const start = swipeRef.current;
                    swipeRef.current = null;
                    if (!start) return;
                    const dx = e.clientX - start.x;
                    const dy = e.clientY - start.y;
                    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                      vibrate(10);
                      setHeroIdx((i) =>
                        dx < 0
                          ? Math.min(i + 1, ordered.length - 1)
                          : Math.max(i - 1, 0),
                      );
                    }
                  }}
                >
                  <HeroPlate
                    key={heroExam.code}
                    exam={heroExam}
                    now={now}
                    art={PLATE_ART[heroIdx % PLATE_ART.length] ?? doomThrone}
                    scope={scopeByCode.get(heroExam.code)}
                    done={done}
                    onOpen={() => openSubject(heroExam.code)}
                  />
                  <div className="mt-3 flex items-center justify-center gap-2" aria-label="Paper position">
                    {ordered.map((e, i) => (
                      <button key={e.code} type="button"
                        aria-label={`Show ${e.name}`}
                        onClick={() => setHeroIdx(i)}
                        style={{ width: i === heroIdx ? 28 : 8, height: 8 }}
                        className={`min-h-0 shrink-0 rounded-full p-0 transition-all ${
                          i === heroIdx ? "bg-[#d4af37]" : "bg-white/30"
                        }`} />
                    ))}
                  </div>
                  <p className="mt-1.5 text-center text-xs text-[var(--dim)]">Swipe the plate for the next paper</p>
                </div>
              )}

              {/* timeline */}
              <section className="mt-7" aria-label="Exam timeline">
                <div className="flex items-baseline justify-between px-1">
                  <h2 className="font-display text-lg font-bold">All papers</h2>
                  <button type="button" onClick={addToCalendar}
                    className="glass-pill pressable rounded-full px-3.5 py-1.5 text-[13px] font-semibold">
                    Add to calendar
                  </button>
                </div>
                {calendarMsg && <p className="mt-2 px-1 text-sm text-[#ffe9a8]" role="status">{calendarMsg}</p>}
                <div className="relative mt-4 space-y-3 pl-5">
                  <div className="absolute bottom-4 left-[7px] top-4 w-px bg-gradient-to-b from-[#2ee59d]/70 via-[#d4af37]/50 to-white/10" aria-hidden />
                  {ordered.map((exam, i) => (
                    <div key={exam.code} className="relative">
                      <span
                        className={`absolute -left-5 top-6 h-[15px] w-[15px] rotate-45 border ${
                          exam.code === nextExam?.code
                            ? "eye-glow border-[#d4af37] bg-[#d4af37]"
                            : examOver(exam.iso, now)
                              ? "border-white/25 bg-white/20"
                              : "border-[#2ee59d]/70 bg-[#0e3b24]"
                        }`}
                        aria-hidden
                      />
                      <ExamPlate exam={exam} index={i} now={now}
                        scope={scopeByCode.get(exam.code)} done={done}
                        isNext={exam.code === nextExam?.code}
                        onOpen={() => openSubject(exam.code)} />
                    </div>
                  ))}
                </div>
              </section>

              {/* labs */}
              <section className="mt-8" aria-label="Labs and viva">
                <h2 className="font-display px-1 text-lg font-bold">Labs · viva</h2>
                <p className="mt-1 px-1 text-sm text-[var(--dim)]">
                  {LAB_EXAM_STATUS[selection.semester as Semester]}. Seating arrangement not out yet.
                </p>
                <div className="mt-3 space-y-3">
                  {labs.map((lab, i) => (
                    <button key={`${lab.code}-${i}`} type="button"
                      onClick={() => { setView({ kind: "lab", lab }); window.scrollTo({ top: 0 }); }}
                      aria-label={`Open ${lab.name} viva`}
                      className="glass-soft pressable flex w-full items-center gap-4 p-4 text-left">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/35 font-display text-sm font-bold text-[#2ee59d]" aria-hidden>
                        {lab.code.replace(/[^A-Z]/g, "").slice(0, 2) || "LB"}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold leading-snug">{lab.name}</span>
                        <span className="block text-sm text-[var(--dim)]">
                          {lab.code}{lab.credits ? ` · ${lab.credits} credits` : ""}{lab.proxy ? " · proxy syllabus" : ""}
                        </span>
                      </span>
                      <span className="text-lg text-[var(--dim)]" aria-hidden>›</span>
                    </button>
                  ))}
                </div>
              </section>

              <p className="mt-8 px-1 text-center text-xs leading-relaxed text-[var(--dim)]">
                Revision order comes from counted past papers and the official R25 syllabus.
                Stars are a past-paper count — never a guarantee.
              </p>
            </>
          )}
        </main>
      )}

      {/* floating glass tab bar */}
      <div className="fixed inset-x-0 bottom-safe-offset-4 z-40 px-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex w-full max-w-md rounded-full p-1.5"
      >
        {([
          { id: "home", label: "Papers" },
          { id: "college", label: "College" },
        ] as const).map((t) => {
          const active = view.kind === t.id || (t.id === "home" && view.kind !== "college");
          return (
            <button key={t.id} type="button" aria-pressed={active}
              onClick={() => { setView({ kind: t.id }); window.scrollTo({ top: 0 }); }}
              className={`pressable flex-1 rounded-full py-3 text-[15px] font-bold ${
                active ? "gold-pill" : "text-[var(--dim)]"
              }`}>
              {t.label}
            </button>
          );
        })}
      </nav>
      </div>
      </div>
    </div>
  );
}
