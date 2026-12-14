import React from 'react';
import { Star, Quote } from 'lucide-react';

/**
 * Clean, accessible client review card.
 * Displays strictly: (1) Star rating, (2) Exact review text, (3) Reviewer / business name.
 * No dates, relative timestamps, Local Guide metadata, or fabricated tags.
 */
function TestimonialCard({ quote, name, rating = 5, styles }) {
  const starCount = Math.max(1, Math.min(5, Number(rating) || 5));

  return (
    <article className={styles.card()}>
      {/* Top: Accessible 5-Star Rating */}
      <div className="flex items-center justify-between gap-2 z-10">
        <div
          className="flex items-center gap-1"
          role="img"
          aria-label={`Rated ${starCount} out of 5 stars`}
        >
          {Array.from({ length: starCount }).map((_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className="w-4 h-4 fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>
        <Quote aria-hidden="true" className="w-5 h-5 text-yellow-400/50 select-none shrink-0" />
      </div>

      {/* Body: Verbatim Review Text (wraps naturally without clipping) */}
      <blockquote className={`${styles.quoteText} whitespace-pre-line`}>
        “{quote}”
      </blockquote>

      {/* Footer: Reviewer / Business Name Only */}
      <footer className={styles.authorContainer}>
        <p className={styles.authorName}>{name}</p>
      </footer>
    </article>
  );
}

export default TestimonialCard;
