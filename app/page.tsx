import SiteHeader from "./components/SiteHeader";
import FaqAccordion from "./components/FaqAccordion";
import Reveal from "./components/Reveal";

const PHONE = "(916) 489-5361";
const TEL = "+19164895361";
const ADDRESS = "2541 Tower Ave, Ste D, Sacramento, CA 95825";
const MAP_SRC =
  "https://maps.google.com/maps?q=2541+Tower+Ave+Sacramento+CA+95825&output=embed";

const MARQUES = [
  {
    n: "01",
    title: "Land Rover & Range Rover",
    body: "The marque we are best known for. Air suspension, electrical gremlins, transfer-case work and scheduled maintenance on Discovery, Defender and Range Rover — diagnosed by a technician customers call the best Land Rover hand they have had.",
    tags: ["Air suspension", "Electrical", "Diagnostics"],
  },
  {
    n: "02",
    title: "Jaguar Service & Repair",
    body: "Marque-correct service for Jaguar saloons and sports models. We carry the diagnostic depth to read a Jaguar properly rather than guess at it — the kind of work that normally sends owners to a main dealer at twice the price.",
    tags: ["Saloon", "Sports", "Scheduled service"],
  },
  {
    n: "03",
    title: "Classic & Vintage British",
    body: "Vintage and classic British cars are welcome here and genuinely understood. Owners of rare British vehicles trust the shop with cars that most general garages will not touch — because the knowledge to do it right is uncommon.",
    tags: ["Vintage", "Restoration support", "Heritage"],
  },
  {
    n: "04",
    title: "Diagnostics & Electrical",
    body: "Engine diagnostics and electrical-system repair are where decades with these marques pay off. We find the actual fault — the one a generic scan tool reports as five different things — and we fix that, not the symptoms around it.",
    tags: ["Engine", "Electrical", "Fault tracing"],
  },
  {
    n: "05",
    title: "Brakes & Suspension",
    body: "Braking and suspension work done to the standard a British or European chassis was engineered for. Proper parts, proper torque, proper road test — so the car drives the way the factory intended it to.",
    tags: ["Brakes", "Suspension", "Road test"],
  },
  {
    n: "06",
    title: "Scheduled Maintenance",
    body: "Routine maintenance that keeps a British car healthy between visits. We tell you what is genuinely due and what can wait — the honesty that has kept owners coming back across three decades.",
    tags: ["Servicing", "Inspection", "Honest scope"],
  },
];

const PROCESS = [
  {
    n: "01",
    title: "You call the workshop",
    body: "Reach us directly at (916) 489-5361. Tell us the marque, the model year and what the car is doing. We will book the right diagnostic window and order any marque-specific parts ahead of time.",
  },
  {
    n: "02",
    title: "We diagnose the real fault",
    body: "Your car goes onto the bench with a technician who knows the marque — not a generic scan and a guess. We trace the actual cause, because three decades with these cars means we have seen it before.",
  },
  {
    n: "03",
    title: "You get an honest quote",
    body: "We tell you what genuinely needs doing, what can safely wait, and what it will cost — in plain terms. No service you do not need is ever on the estimate. That is the whole reputation.",
  },
  {
    n: "04",
    title: "Marque-correct repair",
    body: "The work is carried out to dealer standard with the right parts and the right procedure for a British or European car — at a fraction of what a main dealer would charge for the same job.",
  },
  {
    n: "05",
    title: "Road test & handover",
    body: "Nothing leaves until it has been road tested and confirmed right. We hand the car back, explain exactly what was done, and tell you what to keep an eye on next.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "The best Land Rover technician I have ever had look after my cars. A San Francisco main dealer wanted $8,000 to resolve an issue — British Car Services fixed it for $260.",
    name: "Cit Collins",
    context: "Land Rover repair",
    feature: true,
  },
  {
    quote:
      "Top-notch, knowledgeable professionals. They addressed exactly what was wrong with the car and made sensible recommendations — with no upselling whatsoever.",
    name: "Verified review",
    context: "British car service",
    feature: false,
  },
  {
    quote:
      "Real integrity. They will never sell you a service you do not actually need, and the work on my vintage British car was done properly. This is the place.",
    name: "Verified review",
    context: "Vintage British car",
    feature: false,
  },
  {
    quote:
      "Genuine marque expertise that rivals the dealership at a fraction of the cost. After 35 years they clearly know these cars better than anyone in the region.",
    name: "Verified review",
    context: "European auto repair",
    feature: false,
  },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "British Car Services",
    description:
      "Sacramento auto repair shop specialising in British and European vehicles since 1990 — Land Rover, Jaguar and vintage British car expertise.",
    telephone: PHONE,
    foundingDate: "1990",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2541 Tower Ave, Ste D",
      addressLocality: "Sacramento",
      addressRegion: "CA",
      postalCode: "95825",
      addressCountry: "US",
    },
    areaServed: "Sacramento, CA and the greater Sacramento metro area",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "113",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  };

  return (
    <>
      <div className="grain" aria-hidden />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* ── Hero — Editorial Split ───────────────────────── */}
        <section className="relative overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pt-44">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-bronze">
                  <span className="h-1 w-1 rounded-full bg-bronze" />
                  Sacramento · British & European Specialists
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-7 font-serif text-[clamp(2.9rem,8vw,6rem)] font-500 leading-[0.98] tracking-[-0.02em] text-ink">
                  The British car
                  <br />
                  shop Sacramento
                  <br />
                  has trusted{" "}
                  <span className="italic text-bronze">since 1990</span>.
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-8 max-w-[52ch] font-sans text-lg leading-[1.7] text-ink-soft">
                  Land Rover, Jaguar and vintage British cars are not a sideline
                  here — they are the whole craft. Three decades of marque-correct
                  work, dealer-grade diagnostics, and a reputation built on never
                  selling a repair you do not need.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={`tel:${TEL}`}
                    className="group flex items-center justify-between gap-4 rounded-full bg-ink py-2.5 pl-7 pr-2.5 sm:justify-start"
                  >
                    <span className="font-sans text-sm font-600 text-bone">
                      Call the workshop — {PHONE}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bronze transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-bone">
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                  <a
                    href="#marques"
                    className="rounded-full border border-hairline px-7 py-3.5 text-center font-sans text-sm font-600 text-ink transition-colors duration-300 hover:bg-bone-deep"
                  >
                    See what we service
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right column — bento trust stack */}
            <Reveal delay={200} className="flex">
              <div className="flex w-full flex-col gap-3 rounded-[2rem] border border-hairline bg-bone-deep/60 p-2">
                <div className="rounded-[calc(2rem-0.5rem)] bg-ink p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
                  <div className="flex items-end justify-between">
                    <span className="font-serif text-6xl font-500 text-bone">4.9</span>
                    <div className="flex gap-0.5 pb-2 text-bronze" aria-label="4.9 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2L6.7 14l-5-4.8 7-.9z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/60">
                    Across 113 customer reviews
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[calc(2rem-0.5rem)] bg-bone p-6">
                    <span className="font-serif text-4xl font-500 text-ink">35+</span>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                      Years in Sacramento
                    </p>
                  </div>
                  <div className="rounded-[calc(2rem-0.5rem)] bg-bronze p-6">
                    <span className="font-serif text-4xl font-500 text-bone">1990</span>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/75">
                      Same ownership
                    </p>
                  </div>
                </div>
                <div className="rounded-[calc(2rem-0.5rem)] bg-bone p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze">
                    The marques we live in
                  </p>
                  <p className="mt-2 font-serif text-lg italic leading-snug text-ink">
                    Land Rover · Range Rover · Jaguar · classic & vintage British
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Star-rating strip ────────────────────────────── */}
        <section className="border-y border-hairline bg-bone-deep/50">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-6 sm:px-8">
            {[
              "4.9★ on Google · 113 reviews",
              "Dealer-grade · independent pricing",
              "British & European marque specialists",
              "Sacramento owned since 1990",
            ].map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* ── Marques — Service Detail Cards ───────────────── */}
        <section id="marques" className="px-5 py-24 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
                    What we service
                  </span>
                  <h2 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.1rem,4.5vw,3.6rem)] font-500 leading-[1.04] tracking-[-0.015em] text-ink">
                    Built around British and European cars — not everything else.
                  </h2>
                </div>
                <p className="max-w-[34ch] font-sans text-[15px] leading-[1.7] text-ink-soft">
                  A general garage treats your Land Rover like any other car. We
                  do the opposite — depth in a few marques rather than a shallow
                  pass at all of them.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {MARQUES.map((m, i) => (
                <Reveal key={m.n} delay={(i % 3) * 90}>
                  <article className="group h-full rounded-[1.7rem] border border-hairline bg-bone-deep/40 p-1.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1">
                    <div className="flex h-full flex-col rounded-[calc(1.7rem-0.375rem)] bg-bone p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-bronze">{m.n}</span>
                        <span className="h-8 w-8 rounded-full border border-hairline transition-colors duration-500 group-hover:bg-bronze" />
                      </div>
                      <h3 className="mt-6 font-serif text-2xl font-500 leading-tight text-ink">
                        {m.title}
                      </h3>
                      <p className="mt-3 flex-1 font-sans text-[14px] leading-[1.7] text-ink-soft">
                        {m.body}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {m.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-bone-deep px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── The Workshop — Long-form story + year-span ───── */}
        <section id="workshop" className="bg-espresso px-5 py-24 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
              <Reveal>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
                    The workshop
                  </span>
                  <div className="mt-8 flex items-baseline gap-4">
                    <span className="font-serif text-[clamp(3.5rem,9vw,7rem)] font-400 leading-none text-bone">
                      1990
                    </span>
                    <span className="h-px flex-1 bg-bone/20" />
                    <span className="font-serif text-[clamp(3.5rem,9vw,7rem)] font-400 leading-none text-bronze">
                      2026
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/55">
                    Thirty-five years · one ownership · one specialism
                  </p>
                  <div className="mt-10 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-bone/10 p-5">
                      <span className="font-serif text-3xl text-bone">113</span>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/55">
                        Reviews, 4.9 average
                      </p>
                    </div>
                    <div className="rounded-2xl border border-bone/10 p-5">
                      <span className="font-serif text-3xl text-bone">$260</span>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/55">
                        Fix vs. a $8,000 dealer quote
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="font-sans text-[16px] leading-[1.85] text-bone/80">
                  <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[5.5rem] first-letter:leading-[0.78] first-letter:text-bronze">
                    British Car Services has worked on British and European cars
                    from one Sacramento workshop since 1990. The shop has been
                    owned across that span by Dan Kelly, and the cars on the
                    benches have always been the same — Land Rovers and Range
                    Rovers, Jaguars, and the classic British vehicles that most
                    garages quietly turn away.
                  </p>
                  <p className="mt-6">
                    Customers describe Alex, the owner-mechanic, as the best Land
                    Rover technician they have ever handed their cars to. That is
                    not marketing language — it is what the reviews actually say,
                    over and over, across 113 of them. The shop holds a 4.9-star
                    reputation built on one principle: it never sells a service a
                    car does not need.
                  </p>
                  <p className="mt-6">
                    That principle is why owners drive in from across the region.
                    Genuine British and European specialists are rare. A main
                    dealer will charge dealer rates and treat your car as a line
                    item. Here, three decades of marque knowledge go into reading
                    the fault correctly the first time — and into telling you the
                    honest truth about what it will take to put it right.
                  </p>
                  <p className="mt-8 border-l-2 border-bronze pl-5 font-serif text-xl italic leading-relaxed text-bone">
                    &ldquo;They address the issue, make sensible recommendations,
                    and there is no upselling. After 35 years, they simply know
                    these cars.&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Hero pull-quote band ─────────────────────────── */}
        <section className="bg-bronze px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70">
                Land Rover repair · in the customer&rsquo;s words
              </span>
              <blockquote className="mt-8 font-serif text-[clamp(1.8rem,4.4vw,3.1rem)] font-400 italic leading-[1.18] text-bone">
                &ldquo;The best Land Rover technician I have ever had look after
                my cars. A San Francisco dealer wanted $8,000 — British Car
                Services fixed it for $260.&rdquo;
              </blockquote>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/75">
                — Cit Collins, Sacramento
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Process — Numbered list ──────────────────────── */}
        <section id="process" className="px-5 py-24 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
                How a job runs
              </span>
              <h2 className="mt-4 max-w-[20ch] font-serif text-[clamp(2.1rem,4.5vw,3.6rem)] font-500 leading-[1.04] tracking-[-0.015em] text-ink">
                Five honest steps, from the first call to the keys back.
              </h2>
            </Reveal>

            <div className="mt-14 flex flex-col">
              {PROCESS.map((p, i) => (
                <Reveal key={p.n} delay={(i % 2) * 80}>
                  <div className="group grid gap-5 border-t border-hairline py-9 sm:grid-cols-[auto_1fr_2fr] sm:gap-10">
                    <span className="font-serif text-5xl font-400 text-bronze sm:text-6xl">
                      {p.n}
                    </span>
                    <h3 className="font-serif text-2xl font-500 leading-tight text-ink">
                      {p.title}
                    </h3>
                    <p className="max-w-[52ch] font-sans text-[15px] leading-[1.75] text-ink-soft">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reviews — Named testimonial cards ────────────── */}
        <section id="reviews" className="bg-bone-deep/50 px-5 py-24 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
                Reviews · 4.9 across 113
              </span>
              <h2 className="mt-4 max-w-[22ch] font-serif text-[clamp(2.1rem,4.5vw,3.6rem)] font-500 leading-[1.04] tracking-[-0.015em] text-ink">
                What owners say after they leave the workshop.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-3 lg:grid-cols-3">
              {TESTIMONIALS.map((t, i) => (
                <Reveal
                  key={i}
                  delay={(i % 3) * 90}
                  className={t.feature ? "lg:col-span-3" : ""}
                >
                  <figure
                    className={`h-full rounded-[1.7rem] border border-hairline p-1.5 ${
                      t.feature ? "bg-ink" : "bg-bone-deep/40"
                    }`}
                  >
                    <div
                      className={`flex h-full flex-col rounded-[calc(1.7rem-0.375rem)] p-8 ${
                        t.feature
                          ? "bg-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.07)]"
                          : "bg-bone shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]"
                      }`}
                    >
                      <div className="flex gap-0.5 text-bronze" aria-label="5 stars">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2L6.7 14l-5-4.8 7-.9z" />
                          </svg>
                        ))}
                      </div>
                      <blockquote
                        className={`mt-5 flex-1 font-serif italic leading-[1.4] ${
                          t.feature
                            ? "text-[clamp(1.5rem,3vw,2.3rem)] text-bone"
                            : "text-xl text-ink"
                        }`}
                      >
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-7 flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full font-serif text-sm ${
                            t.feature ? "bg-bronze text-bone" : "bg-ink text-bone"
                          }`}
                        >
                          {t.name.charAt(0)}
                        </span>
                        <span>
                          <span
                            className={`block font-sans text-sm font-600 ${
                              t.feature ? "text-bone" : "text-ink"
                            }`}
                          >
                            {t.name}
                          </span>
                          <span
                            className={`block font-mono text-[10px] uppercase tracking-[0.14em] ${
                              t.feature ? "text-bone/55" : "text-ink-soft"
                            }`}
                          >
                            {t.context}
                          </span>
                        </span>
                      </figcaption>
                    </div>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ — Accordion ──────────────────────────────── */}
        <section className="px-5 py-24 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="text-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
                  Before you call
                </span>
                <h2 className="mx-auto mt-4 max-w-[20ch] font-serif text-[clamp(2.1rem,4.5vw,3.6rem)] font-500 leading-[1.04] tracking-[-0.015em] text-ink">
                  Questions owners ask us first.
                </h2>
              </div>
            </Reveal>
            <div className="mt-14">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* ── Visit — Split contact ────────────────────────── */}
        <section id="visit" className="bg-espresso px-5 py-24 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              <Reveal>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
                    Visit the workshop
                  </span>
                  <h2 className="mt-4 font-serif text-[clamp(2.3rem,5vw,4rem)] font-500 leading-[1.02] tracking-[-0.015em] text-bone">
                    Bring us the British car the dealer wants too much for.
                  </h2>
                  <a
                    href={`tel:${TEL}`}
                    className="group mt-9 flex items-center justify-between gap-4 rounded-full bg-bronze py-3 pl-7 pr-3"
                  >
                    <span className="font-serif text-2xl text-bone sm:text-3xl">
                      {PHONE}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink">
                        <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>

                  <dl className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 sm:grid-cols-2">
                    <div className="bg-espresso p-6">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze">
                        Workshop
                      </dt>
                      <dd className="mt-2 font-sans text-[15px] leading-relaxed text-bone/85">
                        {ADDRESS}
                      </dd>
                    </div>
                    <div className="bg-espresso p-6">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze">
                        Hours
                      </dt>
                      <dd className="mt-2 font-sans text-[15px] leading-relaxed text-bone/85">
                        Mon–Fri · 8:00 AM – 5:00 PM
                        <br />
                        Saturday & Sunday · Closed
                      </dd>
                    </div>
                    <div className="bg-espresso p-6">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze">
                        Specialism
                      </dt>
                      <dd className="mt-2 font-sans text-[15px] leading-relaxed text-bone/85">
                        British & European marques — Land Rover, Jaguar, vintage
                      </dd>
                    </div>
                    <div className="bg-espresso p-6">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-bronze">
                        Serving
                      </dt>
                      <dd className="mt-2 font-sans text-[15px] leading-relaxed text-bone/85">
                        Sacramento & the greater metro area
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="h-full min-h-[340px] overflow-hidden rounded-[2rem] border border-bone/10 p-1.5">
                  <iframe
                    title="British Car Services location — 2541 Tower Ave, Sacramento"
                    src={MAP_SRC}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[320px] w-full rounded-[calc(2rem-0.375rem)] grayscale"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="bg-ink px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 border-b border-bone/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-serif text-3xl font-500 text-bone">
                British Car Services
              </span>
              <p className="mt-3 max-w-[40ch] font-sans text-sm leading-relaxed text-bone/55">
                Sacramento&rsquo;s British and European auto specialists since
                1990. Land Rover, Jaguar and vintage British cars — dealer-grade
                work, honest pricing.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-2">
              {[
                { href: "#marques", label: "Marques" },
                { href: "#workshop", label: "Workshop" },
                { href: "#process", label: "Process" },
                { href: "#reviews", label: "Reviews" },
                { href: "#visit", label: "Visit" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone/55 transition-colors duration-300 hover:text-bronze"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone/40">
              © {new Date().getFullYear()} British Car Services · {ADDRESS}
            </p>
            <a
              href={`tel:${TEL}`}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze"
            >
              {PHONE}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
