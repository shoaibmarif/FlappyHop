'use client';

import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';
import { Logo } from './Logo';
import { INFO_LINKS, LEARN_LINKS, PLAY_LINKS } from './nav';
import { SITE } from '../../seo/site';
import { SPONSORS } from '../../lib/sponsors';
import { openConsentSettings } from '../../lib/consent';

const Column: React.FC<{ title: string; links: { to: string; label: string }[] }> = ({ title, links }) => (
  <div>
    <h2 className="mb-3 font-display font-semibold text-ink">{title}</h2>
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={l.to}>
          <Link href={l.to} className="inline-block py-1 text-ink-2 transition-colors hover:text-ink">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer: React.FC = () => (
  <footer className="mt-20 border-t border-rim bg-pond-2" role="contentinfo">
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_repeat(3,1fr)]">
      <div className="max-w-xs">
        <Logo />
        <p className="mt-4 leading-7 text-ink-2">A one-tap frog game set on a moonlit pond. Free, no download, no account, and your progress stays on your device.</p>
        <div className="mt-4 flex gap-2">
          {[
            { href: SITE.repo, label: 'Source code on GitHub', icon: <Github className="h-4 w-4" /> },
            { href: SITE.author.linkedin, label: 'Shoaib Arif on LinkedIn', icon: <Linkedin className="h-4 w-4" /> },
            { href: `mailto:${SITE.author.email}`, label: 'Send an email', icon: <Mail className="h-4 w-4" /> },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target={s.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-rim bg-leaf text-ink transition-colors hover:border-ink-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-firefly"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
      <Column title="Play" links={PLAY_LINKS} />
      <Column title="Learn" links={LEARN_LINKS} />
      <Column title="FlappyHop" links={INFO_LINKS} />
    </div>
    <nav aria-label="Sponsors" className="border-t border-rim">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-3 text-sm sm:px-6">
        <p className="text-muted">Sponsors</p>
        {SPONSORS.map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="py-1 font-bold text-ink-2 underline underline-offset-2 hover:text-ink">
            {s.name}
          </a>
        ))}
      </div>
    </nav>
    <div className="border-t border-rim">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} FlappyHop. Made by{' '}
          <a href={SITE.author.url} target="_blank" rel="noopener noreferrer" className="font-bold text-ink-2 underline underline-offset-2 hover:text-ink">
            {SITE.author.name}
          </a>
          .
        </p>
        <button type="button" onClick={openConsentSettings} className="self-start py-1 text-left hover:text-ink sm:self-auto underline underline-offset-2">
          Cookie settings
        </button>
      </div>
    </div>
  </footer>
);
