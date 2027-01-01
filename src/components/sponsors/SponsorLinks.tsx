import React from 'react';
import { SPONSORS } from '../../lib/sponsors';

/** Sponsor list for the text pages. */
export const SponsorLinks: React.FC = () => (
  <ul>
    {SPONSORS.map((s) => (
      <li key={s.url}>
        <a href={s.url} target="_blank" rel="noopener noreferrer">
          {s.name}
        </a>
        : {s.description}
      </li>
    ))}
  </ul>
);
