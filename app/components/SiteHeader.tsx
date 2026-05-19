"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#marques", label: "Marques" },
  { href: "#workshop", label: "The Workshop" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4">
      <nav
        className={`mt-4 flex w-full max-w-5xl items-center justify-between rounded-full border border-hairline px-3 py-2 pl-6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? "bg-bone/85 backdrop-blur-xl shadow-[0_18px_50px_-28px_rgba(40,30,18,0.5)]"
            : "bg-bone/40 backdrop-blur-md"
        }`}
      >
        <a href="#top" className="flex items-baseline gap-2.5">
          <span className="font-serif text-lg font-600 tracking-tight text-ink">
            British Car Services
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-bronze sm:inline">
            Est. 1990
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft transition-colors duration-300 hover:text-bronze"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="tel:+19164895361"
          className="group hidden items-center gap-3 rounded-full bg-ink py-2.5 pl-5 pr-2.5 md:flex"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone">
            (916) 489-5361
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bronze transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-bone" strokeWidth="2">
              <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink md:hidden"
        >
          <span
            className={`absolute h-[1.5px] w-4 bg-bone transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? "rotate-45" : "-translate-y-1"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-4 bg-bone transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              open ? "-rotate-45" : "translate-y-1"
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 flex flex-col bg-bone/95 backdrop-blur-3xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2 px-8 pt-32">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-hairline py-5 font-serif text-3xl text-ink transition-all duration-500"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(2rem)",
                transitionDelay: `${open ? 120 + i * 60 : 0}ms`,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="mt-auto px-8 pb-12">
          <a
            href="tel:+19164895361"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-full bg-ink px-6 py-4"
          >
            <span className="font-mono text-sm uppercase tracking-[0.14em] text-bone">
              Call the workshop
            </span>
            <span className="font-serif text-lg text-bronze">(916) 489-5361</span>
          </a>
        </div>
      </div>
    </header>
  );
}
