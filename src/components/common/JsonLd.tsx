import React from "react";

/**
 * Renders one or more Schema.org JSON-LD objects safely inside a script tag.
 * Used for SEO, AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization).
 */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
