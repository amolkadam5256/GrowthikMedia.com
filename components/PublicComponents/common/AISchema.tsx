import React from "react";

/**
 * AISchema Component
 * Implements Structured Data for AI-Search Engines (GEO/AEO).
 * 2026 Standards: Objective, entity-based FAQ and AI summary.
 */
export default function AISchema({
  question,
  answer,
  pageName,
}: {
  question: string;
  answer: string;
  /** Kept for existing callers. Text hidden from visitors is not printed. */
  summary?: string;
  pageName?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageName || question,
    description: answer,
    about: {
      "@type": "Thing",
      name: question,
      description: answer,
    },
  };

  return (
    <>
      <script
        id={`ai-schema-${question.replace(/\s+/g, '-').toLowerCase()}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
