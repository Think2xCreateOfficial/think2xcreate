import React, { useState, useId } from 'react';
import { Star, Quote, ChevronDown, ChevronUp } from 'lucide-react';

const QUOTE_TRUNCATE_THRESHOLD = 195;

/**
 * Senior-level accessible client review card.
 * Displays strictly: (1) Accessible 5-star rating, (2) Exact review text with optional View more toggle, (3) Reviewer / business name.
 * Equal card height alignment in collapsed state across rows without clipping long feedback.
 */
function TestimonialCard({ quote, name, rating = 5, styles }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const quoteId = useId();
  const starCount = Math.max(1, Math.min(5, Number(rating) || 5));
  const needsTruncation = quote.length > QUOTE_TRUNCATE_THRESHOLD || quote.includes('\n');

  return (
    <article className={styles.card()}>
      {/* Top Bar: Accessible 5-Star Pill + Quote Icon */}
      <div className="flex items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50/90 border border-amber-200/70"
          role="img"
          aria-label={`Rated ${starCount} out of 5 stars`}
        >
          {Array.from({ length: starCount }).map((_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>
        <Quote aria-hidden="true" className="w-5 h-5 text-yellow-400/50 select-none shrink-0" />
      </div>

      {/* Middle Body: Verbatim Quote with uniform collapsed height & accessible View more */}
      <div className="flex-1 flex flex-col justify-start mt-4">
        <blockquote
          id={quoteId}
          className={`${styles.quoteText} whitespace-pre-line ${
            needsTruncation && !isExpanded ? 'line-clamp-4' : ''
          }`}
        >
          “{quote}”
        </blockquote>

        {needsTruncation && (
          <div className="mt-2.5">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls={quoteId}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 hover:text-amber-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded px-1 -ml-1 py-0.5"
            >
              <span>{isExpanded ? 'Show less' : 'View more'}</span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Bottom Footer: Pinned Reviewer / Business Name Only */}
      <footer className={styles.authorContainer}>
        <span aria-hidden="true" className="w-1.5 h-5 rounded-full bg-yellow-400 shrink-0" />
        <p className={styles.authorName}>{name}</p>
      </footer>
    </article>
  );
}

export default TestimonialCard;
