/**
 * Editorial Content & Parity Validation Gate for Calnivo's 16 Rebuilt Pages.
 *
 * Run with: bun scripts/validate-editorial.ts
 *
 * Verifies:
 * 1. Visitor-facing word counts (headings, paragraphs, worked cases, FAQs)
 *    excluding TypeScript property names, IDs, imports, comments, and URLs.
 * 2. Content parity against the approved PDF baseline (pages 3-4 of
 *    Calnivo_Content_Rebuild_SEO_Research.pdf), including section/case/FAQ/source counts.
 * 3. Zero cross-page duplicate paragraphs (>60 chars).
 * 4. Zero internal editorial draft instructions leaked into visitor-facing prose.
 * 5. Valid HTTPS source URLs and synced answer-first formula/example fields.
 * 6. Zero duplicate effective SEO titles or meta descriptions across all 41 calculators.
 * 7. Intentional indexability status reporting (INDEXED vs NOINDEX).
 */

import { CALCULATORS } from "../src/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "../src/lib/calculators/editorial";
import { NOINDEX_CALCULATOR_IDS } from "../src/lib/calculators/indexability";

interface Baseline {
  label: string;
  sourceWords: number;
  expectedSections: number;
  expectedCases: number;
  expectedFaqs: number;
  expectedSources: number;
}

// Baseline counts from Calnivo_Content_Rebuild_SEO_Research.pdf (pages 3-4 & articles 01-16)
const PDF_BASELINES: Record<string, Baseline> = {
  "uk-trading-allowance-tax": {
    label: "UK Trading Allowance",
    sourceWords: 2352,
    expectedSections: 6,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 6,
  },
  payment: {
    label: "Loan Grace Period",
    sourceWords: 2512,
    expectedSections: 8,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 2,
  },
  "interest-rate": {
    label: "Weighted Average Interest Rate",
    sourceWords: 2215,
    expectedSections: 8,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 3,
  },
  interest: {
    label: "Daily Interest Between Dates",
    sourceWords: 2227,
    expectedSections: 8,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 1,
  },
  "sales-tax": {
    label: "Sales Tax and Discount",
    sourceWords: 2325,
    expectedSections: 8,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 3,
  },
  calorie: {
    label: "Lean Bulk Calorie",
    sourceWords: 2504,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 3,
  },
  "body-fat": {
    label: "U.S. Navy Body Fat",
    sourceWords: 2368,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 3,
  },
  pace: {
    label: "Negative Split Pace",
    sourceWords: 2258,
    expectedSections: 8,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 1,
  },
  bmr: {
    label: "Cunningham BMR",
    sourceWords: 2240,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 2,
  },
  percentage: {
    label: "Successive Percentage Change",
    sourceWords: 2275,
    expectedSections: 10,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 1,
  },
  fraction: {
    label: "Tape Measure Fraction",
    sourceWords: 2244,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 1,
  },
  "standard-deviation": {
    label: "Combined Mean & Std Dev",
    sourceWords: 2389,
    expectedSections: 10,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 2,
  },
  hours: {
    label: "Night Shift Hours",
    sourceWords: 2314,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 3,
  },
  age: {
    label: "Retirement Age by DOB",
    sourceWords: 2251,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 3,
  },
  gpa: {
    label: "Raise Cumulative GPA",
    sourceWords: 2295,
    expectedSections: 9,
    expectedCases: 4,
    expectedFaqs: 6,
    expectedSources: 2,
  },
  concrete: {
    label: "Concrete Square Footage",
    sourceWords: 2364,
    expectedSections: 9,
    expectedCases: 5,
    expectedFaqs: 6,
    expectedSources: 3,
  },
};

const FORBIDDEN_INTERNAL_PHRASES = [
  "source draft",
  "rewritten copy",
  "before publishing",
  "product team",
  "release checks",
  "section 4",
  "editorial draft",
  "do not publish",
  "page-specific editorial differentiation",
  "use this calculator for",
];

function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function extractVisitorText(guide: (typeof EDITORIAL_GUIDES)[string]): {
  fullText: string;
  sectionWords: number;
  caseWords: number;
  faqWords: number;
  totalWords: number;
  paragraphs: string[];
} {
  const sectionParts: string[] = [];
  const paragraphs: string[] = [];
  for (const s of guide.sections) {
    sectionParts.push(s.heading);
    for (const p of s.paragraphs) {
      sectionParts.push(p);
      paragraphs.push(p);
    }
  }
  const caseParts: string[] = [];
  for (const c of guide.cases) {
    caseParts.push(c.title, c.body);
    paragraphs.push(c.body);
  }
  const faqParts: string[] = [];
  for (const f of guide.faqs) {
    faqParts.push(f.q, f.a);
    paragraphs.push(f.a);
  }
  const sectionWords = countWords(sectionParts.join(" "));
  const caseWords = countWords(caseParts.join(" "));
  const faqWords = countWords(faqParts.join(" "));
  return {
    fullText: [...sectionParts, ...caseParts, ...faqParts].join("\n"),
    sectionWords,
    caseWords,
    faqWords,
    totalWords: sectionWords + caseWords + faqWords,
    paragraphs,
  };
}

const calcMap = new Map(CALCULATORS.map((c) => [c.id, c]));
const errors: string[] = [];
const warnings: string[] = [];
const seenParagraphs = new Map<string, string>();
let duplicateParagraphCount = 0;

console.log("| Page | Source words | Implemented words | Content parity | Missing sections | Index status | Status |");
console.log("| --- | ---: | ---: | ---: | --- | --- | --- |");

const baselineIds = Object.keys(PDF_BASELINES);
const extraIds = Object.keys(EDITORIAL_GUIDES).filter((id) => !(id in PDF_BASELINES));
if (extraIds.length > 0) {
  errors.push(`Unexpected editorial IDs not in PDF baseline: ${extraIds.join(", ")}`);
}

let totalSourceWords = 0;
let totalImplWords = 0;

for (const id of baselineIds) {
  const base = PDF_BASELINES[id];
  const guide = EDITORIAL_GUIDES[id];
  const calc = calcMap.get(id);

  if (!guide) {
    errors.push(`Missing editorial guide for: ${id}`);
    console.log(`| ${base.label} | ${base.sourceWords} | 0 | 0.0% | ALL | - | FAIL |`);
    continue;
  }
  if (!calc) {
    errors.push(`Calculator ID missing from registry: ${id}`);
  }

  const extracted = extractVisitorText(guide);
  totalSourceWords += base.sourceWords;
  totalImplWords += extracted.totalWords;
  const parityPct = (extracted.totalWords / base.sourceWords) * 100;

  const missing: string[] = [];
  if (guide.sections.length < base.expectedSections) {
    missing.push(`sections (${guide.sections.length}/${base.expectedSections})`);
  }
  if (guide.cases.length < base.expectedCases) {
    missing.push(`cases (${guide.cases.length}/${base.expectedCases})`);
  }
  if (guide.faqs.length < base.expectedFaqs) {
    missing.push(`faqs (${guide.faqs.length}/${base.expectedFaqs})`);
  }
  if (guide.sources.length < base.expectedSources) {
    missing.push(`sources (${guide.sources.length}/${base.expectedSources})`);
  }
  if (parityPct < 94) {
    missing.push(`word-count gap (${parityPct.toFixed(1)}%)`);
  }
  if (parityPct > 105) {
    warnings.push(`${id}: implemented words (${extracted.totalWords}) exceed PDF baseline (${base.sourceWords}) by ${(parityPct - 100).toFixed(1)}%`);
  }

  // Strict seoTitle & metaDescription checks (V2 META-01/02/03)
  const rawTitle = (guide.seoTitle || "").trim();
  const rawDesc = (guide.metaDescription || "").trim();
  if (!rawTitle) {
    errors.push(`${id}: empty editorial seoTitle`);
    missing.push("seoTitle");
  } else {
    if (/\|\s*Calnivo|[-—]\s*Calnivo$/i.test(rawTitle)) {
      errors.push(`${id}: editorial seoTitle contains brand suffix: "${rawTitle}"`);
    }
    if (/^(Holidays Loan|Marathon Negative|Decreases Successive|More Tape|Groups Combined)/.test(rawTitle)) {
      errors.push(`${id}: editorial seoTitle appears garbled/truncated: "${rawTitle}"`);
    }
    if (calc && calc.seoTitle && calc.seoTitle !== rawTitle) {
      errors.push(`${id}: registry seoTitle ("${calc.seoTitle}") differs from editorial seoTitle ("${rawTitle}")`);
    }
  }
  if (!rawDesc || rawDesc.length < 80) {
    errors.push(`${id}: missing or too-short editorial metaDescription (${rawDesc.length} chars)`);
    missing.push("metaDescription");
  } else {
    if (/^[a-z]/.test(rawDesc)) {
      errors.push(`${id}: editorial metaDescription starts lowercase (likely truncated fragment): "${rawDesc}"`);
    }
    if (!/[.!?]$/.test(rawDesc)) {
      errors.push(`${id}: editorial metaDescription missing terminal punctuation: "${rawDesc}"`);
    }
  }

  // Answer-first sync checks
  if (!guide.answerFirstFormula || !guide.answerFirstExample) {
    missing.push("answer-first override");
  } else if (calc) {
    if (calc.seo?.formula !== guide.answerFirstFormula) {
      errors.push(`${id}: registry seo.formula out of sync with editorial answerFirstFormula`);
    }
    if (calc.seo?.example !== guide.answerFirstExample) {
      errors.push(`${id}: registry seo.example out of sync with editorial answerFirstExample`);
    }
    if (calc.seo?.method?.formula && calc.seo.method.formula !== guide.answerFirstFormula) {
      errors.push(`${id}: registry seo.method.formula out of sync with editorial answerFirstFormula`);
    }
  }

  // Source URL checks
  for (const s of guide.sources) {
    if (!s.url.startsWith("https://")) {
      errors.push(`${id}: non-HTTPS source URL: ${s.url}`);
    }
    if (!s.title.trim()) {
      errors.push(`${id}: empty source title for URL: ${s.url}`);
    }
  }

  // Forbidden internal editorial phrases check
  const lower = extracted.fullText.toLowerCase();
  for (const phrase of FORBIDDEN_INTERNAL_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`${id}: forbidden internal editorial phrase found: "${phrase}"`);
      missing.push(`internal phrase: "${phrase}"`);
    }
  }

  // Duplicate paragraph check (>60 chars) across all 16 pages
  for (const p of extracted.paragraphs) {
    const norm = p.toLowerCase().replace(/\s+/g, " ").trim();
    if (norm.length <= 60) continue;
    const prev = seenParagraphs.get(norm);
    if (prev && prev !== id) {
      duplicateParagraphCount++;
      errors.push(`Duplicate paragraph (>60 chars) between "${prev}" and "${id}": "${norm.slice(0, 70)}..."`);
    } else if (!prev) {
      seenParagraphs.set(norm, id);
    }
  }

  const indexStatus = NOINDEX_CALCULATOR_IDS.has(id) ? "NOINDEX" : "INDEXED";
  const status = missing.length === 0 ? "PASS" : "FAIL";
  if (status === "FAIL") {
    errors.push(`${id}: ${missing.join(", ")}`);
  }

  console.log(
    `| ${base.label} | ${base.sourceWords} | ${extracted.totalWords} | ${parityPct.toFixed(1)}% | ${missing.length ? missing.join(", ") : "None"} | ${indexStatus} | ${status} |`,
  );
}

// Check duplicate effective SEO titles and meta descriptions across all 41 calculators
const titles = new Map<string, string>();
const descs = new Map<string, string>();
for (const c of CALCULATORS) {
  const ed = EDITORIAL_GUIDES[c.id];
  const title = (ed?.seoTitle || c.seoTitle || `${c.short} Calculator`).trim().toLowerCase();
  const desc = (ed?.metaDescription || c.description).trim().toLowerCase();
  if (titles.has(title)) {
    errors.push(`Duplicate SEO title between "${titles.get(title)}" and "${c.id}": "${title}"`);
  } else {
    titles.set(title, c.id);
  }
  if (descs.has(desc)) {
    errors.push(`Duplicate meta description between "${descs.get(desc)}" and "${c.id}"`);
  } else {
    descs.set(desc, c.id);
  }
}

const overallParity = (totalImplWords / totalSourceWords) * 100;
console.log("");
console.log(`Totals: ${totalImplWords} / ${totalSourceWords} words (${overallParity.toFixed(1)}% parity across ${baselineIds.length} pages)`);
console.log(`Duplicate cross-page paragraphs (>60 chars): ${duplicateParagraphCount}`);
console.log(`Total calculators checked for unique title/description: ${CALCULATORS.length}`);
console.log(`Indexability split (16 targets): ${baselineIds.filter((id) => !NOINDEX_CALCULATOR_IDS.has(id)).length} INDEXED, ${baselineIds.filter((id) => NOINDEX_CALCULATOR_IDS.has(id)).length} NOINDEX (total NOINDEX_CALCULATOR_IDS: ${NOINDEX_CALCULATOR_IDS.size})`);

if (warnings.length > 0) {
  console.log("\nWarnings:");
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error("\nValidation FAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("\n✅ All 16 editorial content & parity checks passed.");
