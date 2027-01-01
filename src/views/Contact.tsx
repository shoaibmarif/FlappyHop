'use client';

import React from 'react';
import { ContentPage } from '../components/layout/ContentPage';
import { SponsorLinks } from '../components/sponsors/SponsorLinks';
import { SITE } from '../seo/site';

const WAYS = [
  {
    href: `mailto:${SITE.author.email}?subject=FlappyHop`,
    title: 'Email',
    detail: SITE.author.email,
    note: 'Best for bug reports, frog ideas and anything else. I read everything.',
  },
  {
    href: SITE.issues,
    title: 'GitHub issues',
    detail: 'shoaibmarif/FlappyHop',
    note: 'If you’re a developer, open an issue or a pull request. The code is public.',
  },
  {
    href: SITE.author.linkedin,
    title: 'LinkedIn',
    detail: 'in/shoaibmarif',
    note: 'For work enquiries or just to connect.',
  },
];

export const Contact: React.FC = () => (
  <ContentPage path="/contact" intro="Got an idea for a new frog or something in the pond? Something not working on your phone? I’d like to hear about it.">
    <dl className="divide-y divide-rim border-y border-rim">
      {WAYS.map((w) => (
        <div key={w.title} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
          <dt className="font-display font-semibold">{w.title}</dt>
          <dd>
            <a
              href={w.href}
              target={w.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="break-words font-bold text-water underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-firefly"
            >
              {w.detail}
            </a>
            <p className="mt-1 leading-7 text-ink-2">{w.note}</p>
          </dd>
        </div>
      ))}
    </dl>
    <div className="prose-pond mt-8">
      <p>
        If you’re reporting a bug, it helps to mention your browser and device, your score when it happened, and what you saw.
      </p>
      <p>
        You can also find more of my work at{' '}
        <a href={SITE.author.url} target="_blank" rel="noopener noreferrer">
          shoaibarif.vercel.app
        </a>
        .
      </p>
      <h2>Sponsors</h2>
      <p>For questions about a sponsor’s own site, please contact them directly:</p>
      <SponsorLinks />
    </div>
  </ContentPage>
);
