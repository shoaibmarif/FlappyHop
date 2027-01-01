import React from 'react';
import { SPONSORS } from '../../lib/sponsors';

/** Full-width sponsor strip shown above the game. */
export const SponsorCard: React.FC = () => (
  <aside aria-label="Sponsors" className="lily mb-4 flex items-center gap-x-4 px-4 py-2 sm:gap-x-6 sm:py-3">
    <p className="text-sm text-muted">Sponsors</p>
    <ul className="flex flex-1 justify-between gap-x-4 sm:grid sm:grid-cols-2 sm:gap-x-6">
      {SPONSORS.map((s) => (
        <li key={s.url}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-1 font-bold text-ink underline decoration-rim underline-offset-4 hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-firefly"
          >
            {s.name}
          </a>
          <p className="hidden text-sm text-ink-2 sm:block">{s.description}</p>
        </li>
      ))}
    </ul>
  </aside>
);
