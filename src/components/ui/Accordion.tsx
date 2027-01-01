'use client';

import React, { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface AccordionEntry {
  question: string;
  answer: React.ReactNode;
}

/**
 * FAQ list where answers slide open. Closed answers stay in the page for
 * search engines but are inert, so keyboard users only reach open ones.
 */
export const Accordion: React.FC<{ items: AccordionEntry[] }> = ({ items }) => {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const baseId = useId();
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="lily divide-y divide-rim">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={item.question}>
            <h3 className="m-0 font-sans text-base">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink"
              >
                <span>{item.question}</span>
                {isOpen ? (
                  <Minus className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                ) : (
                  <Plus className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-[15px] leading-7 text-ink-2">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
