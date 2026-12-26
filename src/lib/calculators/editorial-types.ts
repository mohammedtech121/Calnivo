export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}

export interface EditorialCase {
  title: string;
  body: string;
}

export interface EditorialFaq {
  q: string;
  a: string;
}

export interface EditorialSource {
  title: string;
  url: string;
}

export interface EditorialGuide {
  /** Recommended SEO title (without " | Calnivo" suffix — layout adds it once). */
  seoTitle: string;
  /** Recommended meta description. */
  metaDescription: string;
  /** Optional page-specific answer-first formula overriding legacy registry text. */
  answerFirstFormula?: string;
  /** Optional page-specific answer-first worked example overriding legacy registry text. */
  answerFirstExample?: string;
  /** Visitor-facing editorial sections rendered as server HTML. */
  sections: EditorialSection[];
  /** Verified worked examples and real-world edge cases. */
  cases: EditorialCase[];
  /** Rebuilt discrete FAQs (also synced to FAQPage JSON-LD). */
  faqs: EditorialFaq[];
  /** Primary sources directly linked from the PDF research snapshot. */
  sources: EditorialSource[];
  /** ISO date of editorial review. */
  lastReviewed: string;
}
