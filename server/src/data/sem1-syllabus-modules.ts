// Semester 1 verified syllabus module titles, in syllabus order.
//
// Provenance: official Narula R25 syllabus PDFs, transcribed and
// verified 31 Dec 2026 in ~/workspace/proactivity/
// sem1-syllabus-verified.md and official-r25-me-it-cst-ece-ee.md.
// Only the 12 subjects below are embedded. ME101 is proxy-only, so
// it is deliberately absent; Semester 3 module lists were not yet
// transcribed/verified in this run, so no Sem 3 modules are added
// or inferred from detailed syllabus/revision content.
//
// CH101 and HU105 modules are unnamed in the official
// transcription, so their titles are the verified topic pairs only
// — no invented module headings. CE101 keeps the official numbering
// gap (there is no Module 5 heading in the source). HU103 hours are
// omitted because the sources conflict. No repeat, marks,
// importance or hours claim is carried by this list.

export interface VerifiedSyllabusModule {
  /** Stable id: subject code + official module number. */
  id: string;
  /** Official module number (CE101 intentionally skips 5). */
  number: number;
  title: string;
}

function modules(
  code: string,
  entries: readonly (readonly [number, string])[],
): VerifiedSyllabusModule[] {
  return entries.map(([number, title]) => ({
    id: `${code}:m${number}`,
    number,
    title,
  }));
}

export const SEM1_SYLLABUS_MODULES: Record<
  string,
  VerifiedSyllabusModule[]
> = {
  CS101: modules("CS101", [
    [1, "Basics of Computing & Number Representation"],
    [2, "Problem Solving & Introduction to C"],
    [3, "Control Structures & Program Design"],
    [4, "Arrays, Pointers and Strings"],
    [5, "Structured Data Types, File Handling"],
  ]),
  CS102: modules("CS102", [
    [1, "Introduction to AI"],
    [2, "Intelligent Agents and Logic-Based Thinking"],
    [3, "Overview of AI Branches and Perception"],
    [4, "Basics of Machine Learning"],
    [5, "Applications and Ethics of AI"],
  ]),
  M101: modules("M101", [
    [1, "Linear Algebra"],
    [2, "Single Variable Calculus"],
    [3, "Multivariable Calculus Differentiation"],
    [4, "Multivariable Calculus Integration"],
  ]),
  PH101: modules("PH101", [
    [1, "Modern Optics"],
    [2, "Solid State Physics"],
    [3, "Quantum and Statistical Mechanics"],
    [4, "Physics of Nanomaterials"],
    [5, "Storage and Display Devices"],
  ]),
  CH101: modules("CH101", [
    [1, "Quantum Properties of Atoms / Chemistry of Materials"],
    [2, "Chemical Thermodynamics / Electricity through Chemical Reactions"],
    [3, "Polymers / Industrial Chemistry"],
    [4, "Organic Reactions & Drugs / Spectroscopy"],
  ]),
  HU101: modules("HU101", [
    [1, "Resources and Ecosystem"],
    [2, "Environmental Degradation"],
    [3, "Environmental Management"],
    [4, "Disaster Management"],
  ]),
  HU102: modules("HU102", [
    [1, "Overview of IKS"],
    [2, "Indian Numerical System"],
    [3, "Science and Technology Heritage"],
    [4, "Traditional Knowledge"],
  ]),
  HU103: modules("HU103", [
    [1, "Basics of Design Thinking"],
    [2, "Process of Design"],
    [3, "Tools for Design Thinking"],
    [4, "Design Thinking in IT"],
    [5, "Strategic Innovations"],
    [6, "Problem Solving & Critical Thinking"],
    [7, "SDG"],
    [8, "Case Study & Project Report"],
  ]),
  HU105: modules("HU105", [
    [1, "Preamble / Fundamental Rights"],
    [2, "Ethical thinking"],
    [3, "Engineering ethics"],
    [4, "Business ethics / IPR"],
  ]),
  CE101: modules("CE101", [
    [1, "Introduction and Scope"],
    [2, "History and Fundamentals"],
    [3, "Building Materials"],
    [4, "Building Construction & Planning"],
    [6, "Structural Engineering Fundamentals"],
    [7, "Geotechnical Fundamentals"],
  ]),
  EC101: modules("EC101", [
    [1, "Elementary Concepts of Electric Circuits"],
    [2, "Transformers"],
    [3, "Fundamentals of Semiconductor Devices"],
    [4, "PN Junction Diode and Applications"],
    [5, "Bipolar Junction Transistors"],
  ]),
  EE101: modules("EE101", [
    [1, "DC Circuits"],
    [2, "AC Fundamentals"],
    [3, "Electrical Machines"],
    [4, "Electrical Installations"],
    [5, "Fundamentals of Energy Storage"],
  ]),
};
