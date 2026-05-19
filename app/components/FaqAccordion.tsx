"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Which makes do you actually work on?",
    a: "We specialise in British and European marques — Land Rover and Range Rover, Jaguar, and classic and vintage British cars in particular. If it carries a British or European badge, from a daily-driver Discovery to a rare vintage saloon, it is in our wheelhouse. We have built our reputation on these cars specifically rather than spreading thin across every brand on the road.",
  },
  {
    q: "How does your pricing compare to the dealership?",
    a: "Customers come to us precisely because we deliver dealer-level marque knowledge well below dealer rates. One owner had a Land Rover fault that a San Francisco main dealer quoted at $8,000 — we diagnosed and resolved it for $260. We quote honestly and we never sell a service your car does not need.",
  },
  {
    q: "Will you tell me if a repair can wait?",
    a: "Yes. The single thing reviewers mention most about us is that we are straight with them. If something is genuinely urgent we will tell you. If it can safely wait, we will tell you that too — and we will explain why. That honesty is the whole point of a 35-year reputation.",
  },
  {
    q: "How long has the shop been in business?",
    a: "British Car Services has operated in Sacramento since 1990 — more than three decades under the same ownership. That long history with these specific marques means we have seen the recurring faults, the model-year quirks, and the parts that matter, many times over.",
  },
  {
    q: "What areas do you serve?",
    a: "We are based at 2541 Tower Ave in Sacramento and serve customers from across the greater Sacramento metro area. Owners regularly travel to us because genuine British and European specialists are uncommon — and the drive is worth it for marque-correct work.",
  },
  {
    q: "What are your hours, and do I need an appointment?",
    a: "The workshop is open Monday through Friday, 8:00 AM to 5:00 PM, and closed weekends. We recommend calling ahead at (916) 489-5361 so we can plan the right diagnostic time for your car and order any marque-specific parts in advance.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-hairline">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-start gap-6 py-7 text-left"
            >
              <span className="mt-1 font-mono text-xs text-bronze">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-serif text-xl text-ink sm:text-2xl">
                {f.q}
              </span>
              <span
                className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen ? "rotate-45 bg-ink" : "bg-transparent group-hover:bg-bone-deep"
                }`}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={isOpen ? "text-bone" : "text-ink"}>
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              className="grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="max-w-[60ch] pb-7 pl-12 font-sans text-[15px] leading-[1.75] text-ink-soft">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
