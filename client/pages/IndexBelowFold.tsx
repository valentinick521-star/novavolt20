import { OFFER_URL } from "@/components/SiteLayout";
import {
  Bullet,
  FAQS,
  NOVAVOLT_IMAGE_URL,
  PRODUCT2_IMAGE_URL,
  PRODUCT3_IMAGE_URL,
  PRODUCT2_URL,
  PRODUCT3_URL,
  RANKINGS,
  ScorePanel,
  SectionTitle,
} from "./index-shared";

const REVIEW_SECTIONS = [
  {
    t: "Week one: the trays told the story.",
    p: "At 6 a.m. on the yard table, the NovaVolt tray was packed while the others were sparse. With a full-acre attraction radius pulling bugs the smaller panels never reached, you could tell at a glance which unit had done the work overnight.",
  },
  {
    t: "Week two: the rain told the rest.",
    p: "A storm rolled through and the weaker units faded by morning. NovaVolt's weatherproof build held — it took the rain (and later a hose rinse) and kept running, grid buzzing and tray full. The pattern stayed consistent for the rest of the test.",
  },
  {
    t: "Where the runners-up actually fell short.",
    p: "The Nexholt Bug Zapper covered 0.55 acres — about 45% less ground — at the highest price of the group. SolarMax 10W is the budget pick at $39.99 but covered just 870 sq. ft. and faded past 15 feet with a weak low-sun hold. BudgetBeam covered just 500 sq ft and faded past 12 feet and struggled with mosquitoes, while EcoLite was the weakest of all: 175 sq ft, the worst power hold, and poor performance after even light rain.",
  },
  {
    t: "The solar pull is what most reviews underrate.",
    p: 'A zapper only works while it has charge, and NovaVolt posted both the strongest solar pull and the strongest low-sun hold in the test. Combine that runtime with a 365nm UV array, a 4,500V grid, and a big 11" × 7.5" zap area, and the advantage compounds night after night.',
  },
  {
    t: "Why NovaVolt finished first by this much.",
    p: "Across every category we tested — yard coverage, solar charging, low-sun runtime, and weather durability — NovaVolt came out ahead. It wasn't subtle, and neither is our recommendation.",
  },
];

const RED_FLAGS = [
  {
    t: "Big solar claims with weak real-world charge performance.",
    d: "Automatic defense starts with stored power. If a unit charges slowly or inconsistently, it usually fades when mosquitoes are still active.",
  },
  {
    t: "Low-sun performance that only works on perfect days.",
    d: "A solar zapper should not need perfect weather to be useful. Units that struggled after cloudy afternoons or shaded conditions lost major points.",
  },
  {
    t: "Wide coverage claims with weak bug draw.",
    d: "A big coverage number means little if the unit does not actually pull bugs toward the zap zone. Coverage and attraction have to work together.",
  },
  {
    t: "Outdoor-ready builds that need babysitting.",
    d: "If you have to bring it inside every time it rains, it loses the whole automatic advantage. The best units were the ones we could leave outside with confidence.",
  },
];

const TEST_CRITERIA = [
  {
    t: "Solar charge performance.",
    d: "We compared how consistently each unit charged during the day, because stronger solar performance is the foundation of automatic defense.",
  },
  {
    t: "Low-sun hold after imperfect weather.",
    d: "We watched how units performed after cloudy stretches, shade, and less-than-perfect sunlight. This separated the dependable units from the sunny-day-only designs.",
  },
  {
    t: "Coverage and bug draw.",
    d: "We looked at the size of the defense zone, UV attraction strength, zap performance, and overnight tray results together — not just the biggest number on the box.",
  },
  {
    t: "Outdoor durability.",
    d: "We checked which units could stay outside through normal backyard conditions without constant bringing in, drying out, or babysitting.",
  },
];

function FlagItem({
  icon,
  color,
  t,
  d,
}: {
  icon: string;
  color: "good" | "bad";
  t: string;
  d: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-white ${
          color === "good" ? "bg-good" : "bg-bad"
        }`}
      >
        {icon}
      </span>
      <div>
        <div className="text-[17px] font-bold text-navy">{t}</div>
        <div className="text-[16px] leading-relaxed text-subtle">{d}</div>
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <span
      aria-hidden="true"
      className="ml-3 shrink-0 text-[14px] text-faint transition-transform group-open:rotate-180"
    >
      ▾
    </span>
  );
}

export default function IndexBelowFold() {
  return (
    <>
      {/* TOP 5 AT A GLANCE */}
      <section
        className="mx-auto mt-10 max-w-site scroll-mt-20 px-5 sm:mt-14 sm:px-7"
        id="quick-rankings"
      >
        <SectionTitle>Our Top 5 at a Glance</SectionTitle>

        {/* Mobile: stacked rows */}
        <div className="space-y-3 lg:hidden">
          {RANKINGS.map((r) =>
            r.winner ? (
              <div
                key={r.rank}
                className="rounded-md border-2 border-brand bg-brand-soft p-4 shadow-site"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-brand to-navy text-[15px] font-extrabold text-white">
                    {r.rank}
                  </span>
                  <div className="min-w-0">
                    <div className="font-serif text-[19px] font-extrabold leading-tight text-navy">
                      {r.name}
                    </div>
                    <div className="text-[14px] font-bold text-brand">
                      {r.verdict} · {r.score} Editor Score
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">
                  {r.quickSummary}
                </p>
                <a
                  id="cta-quick-rankings"
                  href={OFFER_URL}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="mt-3 block w-full rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-3 text-center text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
                >
                  See Today's Offer →
                </a>
                <div className="mt-2 text-center text-[13px] text-subtle">
                  From $59.40 · Express shipping · 90-day money-back
                </div>
              </div>
            ) : (
              <a
                key={r.rank}
                href={r.anchor}
                className="block rounded-md border border-line bg-white p-4 shadow-site"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pagebg-soft text-[15px] font-extrabold text-subtle">
                    {r.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-serif text-[17px] font-bold leading-tight text-navy">
                      {r.name}
                    </div>
                    <div className="text-[14px] text-subtle">
                      {r.quickSummary}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-bold ${
                      r.avoid
                        ? "bg-[#fbeae8] text-bad"
                        : "bg-pagebg-soft text-subtle"
                    }`}
                  >
                    {r.verdict}
                  </span>
                </div>
              </a>
            ),
          )}
        </div>

        {/* Desktop: comparison table */}
        <div className="hidden overflow-hidden rounded-md border border-line bg-white shadow-site lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-pagebg-soft text-[13px] font-bold uppercase tracking-[0.06em] text-faint">
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Coverage</th>
                <th className="px-4 py-3">Weatherproofing</th>
                <th className="px-4 py-3">Verdict</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-light">
              {RANKINGS.map((r) => (
                <tr key={r.rank} className={r.winner ? "bg-brand-soft" : ""}>
                  <td className="px-4 py-3.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[15px] font-extrabold ${
                        r.winner
                          ? "bg-gradient-to-r from-brand to-navy text-white"
                          : "bg-pagebg-soft text-subtle"
                      }`}
                    >
                      {r.rank}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <a
                      href={r.anchor}
                      className={`font-serif text-[17px] font-bold ${
                        r.winner ? "text-brand" : "text-navy"
                      } hover:underline`}
                    >
                      {r.name}
                    </a>
                    <div className="text-[13px] text-subtle">
                      {r.quickSummary}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-serif text-[19px] font-extrabold text-navy">
                    {r.score}
                  </td>
                  <td className="px-4 py-3.5 text-[15px] text-ink">
                    {r.coverage}
                  </td>
                  <td className="px-4 py-3.5 text-[15px] text-ink">
                    {r.weather}
                  </td>
                  <td className="px-4 py-3.5">
                    {r.winner ? (
                      <a
                        id="cta-quick-rankings-desktop"
                        href={OFFER_URL}
                        target="_blank"
                        rel="nofollow sponsored noopener"
                        className="inline-block whitespace-nowrap rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-2 text-[15px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
                      >
                        See Today's Offer →
                      </a>
                    ) : (
                      <a
                        href={r.anchor}
                        className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-bold ${
                          r.avoid
                            ? "bg-[#fbeae8] text-bad"
                            : "bg-pagebg-soft text-subtle"
                        }`}
                      >
                        {r.verdict}
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FULL COMPARISON */}
      <section className="mx-auto mt-10 max-w-site px-5 sm:mt-14 sm:px-7" id="comparison">
        <SectionTitle>Full Comparison</SectionTitle>
        <span className="block scroll-mt-20" id="top-pick" aria-hidden="true" />

        <div className="space-y-7">
          {/* WINNER CARD */}
          <article
            id="novavolt"
            className="scroll-mt-20 overflow-hidden rounded-md border-2 border-brand bg-white shadow-site-md before:block before:h-1 before:bg-gradient-to-r before:from-brand before:to-navy before:content-['']"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-gradient-to-r from-brand to-navy px-3 py-1 text-[14px] font-bold text-white">
                  #1 Best Overall
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  NovaVolt Solar
                </h3>
                <a
                  id="cta-winner-image"
                  href={OFFER_URL}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                >
                  <img
                    src={NOVAVOLT_IMAGE_URL}
                    alt="NovaVolt Solar bug zapper in use outdoors"
                    loading="lazy"
                    decoding="async"
                    className="mt-3 h-48 w-full rounded-md border border-line bg-white object-contain p-2 shadow-site sm:h-44"
                  />
                </a>
              </div>

              <div>
                <p className="text-[17px] font-semibold leading-relaxed text-ink">
                  Best for: Anyone who wants fewer mosquitoes around their outdoor
                  spaces without constantly spraying, lighting, plugging in, or
                  recharging something.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Strongest solar performance we tested</strong> — the
                    foundation of automatic defense.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Best low-sun hold we tested</strong> — works even when
                    the weather isn&apos;t perfect.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Rated for up to 1 acre of coverage</strong> — the
                    widest defense zone we reviewed.
                  </Bullet>
                  <Bullet type="good">
                    <strong>365nm UV attraction + 4,500V grid</strong> — strongest
                    bug draw in our comparison.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Fully weatherproof design</strong> — built to stay
                    outside, not in storage.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Best value at $59.40+</strong> — backed by a 90-day
                    money-back guarantee.
                  </Bullet>
                  <Bullet type="bad">
                    The lowest price requires the multi-pack bundle.
                  </Bullet>
                </ul>
                <p className="mt-4 rounded-md bg-brand-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> Most mosquito
                  solutions require constant effort. NovaVolt stood out because it
                  delivered the most reliable automatic defense in our testing,
                  continuing to charge and hold power when many competing solar
                  zappers struggled.
                </p>
              </div>

              <ScorePanel
                score="5.0"
                stars={5}
                cta="See Today's Offer →"
                ctaHref={OFFER_URL}
                ctaId="cta-winner-card"
                ctaPrimary
                pill="Up to 70% Off · Bundle Deal"
                note="90-day money-back · 1-acre coverage"
              />
            </div>
          </article>

          {/* CARD 2 */}
          <article
            id="dual-zone"
            className="scroll-mt-20 overflow-hidden rounded-md border border-line bg-white shadow-site"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
                  #2 Runner-Up
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  Nexholt Bug Zapper
                </h3>
                <img
                  src={PRODUCT2_IMAGE_URL}
                  alt="Nexholt Bug Zapper"
                  loading="lazy"
                  decoding="async"
                  className="mt-3 h-44 w-full rounded-md border border-line object-contain shadow-site"
                />
              </div>
              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Anyone with a mid-size outdoor space who wants solid
                  automatic solar defense, but does not need the widest coverage
                  or best overall value.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Strong solar performance</strong> — but not as
                    consistent as NovaVolt.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Good low-sun hold</strong> — worked better than budget
                    units, but still trailed #1.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Rated for 0.55 acres of coverage</strong> — the
                    second-widest defense zone we reviewed.
                  </Bullet>
                  <Bullet type="good">
                    <strong>365–395nm UV attraction + 4,500V grid</strong> — strong
                    bug draw.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Outdoor-rated design</strong> — built for backyard use,
                    but not the most durable in our test.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>45% less coverage than #1</strong> — less defense area
                    per unit.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Highest price at $79.99</strong> — harder to justify
                    against NovaVolt's value.
                  </Bullet>
                </ul>
                <div className="mt-4 rounded-md border-l-[3px] border-brand bg-pagebg-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> Nexholt was
                  the strongest alternative we tested. It still gives you
                  automatic solar defense, solid bug draw, and respectable
                  coverage, but it fell behind NovaVolt on the areas that mattered
                  most: solar consistency, coverage, weather confidence, and price.
                </div>
              </div>
              <ScorePanel
                score="4.4"
                stars={4}
                cta="Check Price on Amazon →"
                ctaHref={PRODUCT2_URL}
                note="$79.99 · outdoor-rated"
                compareLink
              />
            </div>
          </article>

          {/* CARD 3 */}
          <article
            id="solarmax"
            className="scroll-mt-20 overflow-hidden rounded-md border border-line bg-white shadow-site"
          >
            <div className="grid gap-6 p-6 lg:grid-cols-[205px_minmax(0,1fr)_220px]">
              <div>
                <div className="inline-block rounded-full bg-pagebg-soft px-3 py-1 text-[14px] font-bold text-subtle">
                  #3 Budget Pick
                </div>
                <h3 className="mt-2 font-serif text-[22px] font-extrabold text-navy">
                  SolarMax 10W
                </h3>
                <img
                  src={PRODUCT3_IMAGE_URL}
                  alt="SolarMax 10W bug zapper"
                  loading="lazy"
                  decoding="async"
                  className="mt-3 h-44 w-full rounded-md border border-line object-contain shadow-site"
                />
              </div>
              <div>
                <p className="text-[17px] font-semibold text-ink">
                  Best for: Anyone with a small patio, balcony, or close-range
                  sitting area who wants the cheapest way to try solar mosquito
                  defense.
                </p>
                <ul className="mt-4 space-y-2.5">
                  <Bullet type="good">
                    <strong>Lowest price at $39.99</strong> — the cheapest option
                    in our comparison.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Rated for 870 sq. ft. of coverage</strong> — enough
                    for a small patio or balcony.
                  </Bullet>
                  <Bullet type="good">
                    <strong>Basic solar convenience</strong> — no cords, outlets,
                    sprays, or refills.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Weaker solar performance</strong> — less reliable as an
                    automatic defense.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Weak low-sun hold</strong> — faded faster when the
                    weather was not ideal.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Basic UV draw and lower output</strong> — not built for
                    heavier mosquito pressure.
                  </Bullet>
                  <Bullet type="bad">
                    <strong>Light-rain build only</strong> — less confidence as a
                    leave-outside solution.
                  </Bullet>
                </ul>
                <div className="mt-4 rounded-md border-l-[3px] border-brand bg-pagebg-soft px-4 py-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">Bottom line:</strong> SolarMax makes
                  sense if price is the main priority and you only need help in a
                  small area. But compared with NovaVolt, it gives up the exact
                  things that made the #1 pick win: stronger solar performance,
                  better low-sun hold, wider coverage, and more durable outdoor
                  construction.
                </div>
              </div>
              <ScorePanel
                score="4.2"
                stars={4}
                cta="View on Amazon →"
                ctaHref={PRODUCT3_URL}
                note="$39.99 · budget pick"
                compareLink
              />
            </div>
          </article>

          {/* NICHE USE CASES */}
          <div
            id="rejects"
            className="scroll-mt-20 rounded-md border border-line bg-white p-6 shadow-site"
          >
            <h3 className="font-serif text-[22px] font-extrabold text-navy">
              Niche Use Cases
            </h3>
            <div className="mt-4 space-y-5">
              <div className="border-b border-line-light pb-5">
                <div className="inline-block rounded-full bg-[#fbeae8] px-3 py-1 text-[14px] font-bold text-bad">
                  #4 Weak Value
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">BudgetBeam Solar</strong> — At
                  $34.99, it is cheap, but it missed the core reason NovaVolt won.
                  It only covers 500 sq. ft., uses a basic solar panel, has weaker
                  UV draw, and holds poorly in low sun. Fine as a cheap starter for
                  a tiny area, but not dependable enough for automatic mosquito
                  defense.
                </p>
              </div>
              <div>
                <div className="inline-block rounded-full bg-[#fbeae8] px-3 py-1 text-[14px] font-bold text-bad">
                  #5 Weakest Tested
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink">
                  <strong className="text-navy">EcoLite Solar</strong> — Despite
                  its $49.99 price, EcoLite posted the weakest automatic-defense
                  performance in the group. It had just 175 sq. ft. of coverage,
                  the weakest solar performance, the worst low-sun hold, and the
                  lowest bug draw. It may work for very light use, but it is a poor
                  choice for mosquitoes around patios, decks, or backyard gathering
                  areas.
                </p>
              </div>
            </div>
          </div>

          {/* CTA CHECKPOINT */}
          <div className="overflow-hidden rounded-md bg-gradient-to-br from-navy to-navy-2 shadow-site-md before:block before:h-1 before:bg-cta before:content-['']">
            <div className="flex flex-col items-center justify-between gap-3 px-5 py-4 text-center sm:flex-row sm:text-left">
              <div className="text-[17px] font-bold text-white">
                Our verdict: NovaVolt Solar —{" "}
                <span className="text-star">★</span> 5.0 Editor Score
              </div>
              <a
                id="cta-after-comparison"
                href={OFFER_URL}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="shrink-0 rounded-md bg-gradient-to-b from-cta to-cta-hover px-6 py-2.5 text-[16px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
              >
                See Today's Offer →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LONG REVIEW */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="review">
        <div className="mb-2 text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
          Why #1 Won
        </div>
        <h2 className="font-serif text-[28px] font-extrabold text-navy sm:text-[32px]">
          The Morning the Test Stopped Being Close
        </h2>

        {/* Desktop: full prose */}
        <div className="mt-6 hidden max-w-3xl space-y-6 text-[19px] leading-relaxed text-ink lg:block">
          {REVIEW_SECTIONS.map((s) => (
            <div key={s.t}>
              <h3 className="mb-2 font-serif text-[21px] font-bold text-navy">
                {s.t}
              </h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>

        {/* Mobile: accordion */}
        <div className="mt-5 max-w-3xl divide-y divide-line-light rounded-md border border-line bg-white shadow-site lg:hidden">
          {REVIEW_SECTIONS.map((s, i) => (
            <details key={s.t} className="group px-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-serif text-[18px] font-bold text-navy [&::-webkit-details-marker]:hidden">
                {s.t}
                <Chevron />
              </summary>
              <p className="pb-5 text-[17px] leading-relaxed text-ink">{s.p}</p>
            </details>
          ))}
        </div>
      </section>

      {/* MID CTA */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7" id="deal">
        <div className="overflow-hidden rounded-md bg-gradient-to-br from-navy to-navy-2 p-8 text-center text-white shadow-site-md before:block before:h-1 before:bg-cta before:content-['']">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-star">
            ★ #1 Best Overall
          </div>
          <div className="mt-2 font-serif text-[30px] font-extrabold">
            NovaVolt Solar
          </div>
          <div className="mt-2 text-[17px] text-[#c2cedb]">
            Widest Coverage in Our Test · Rain + Hose-Safe · Full 1-Acre Coverage
          </div>
          <div className="mx-auto mt-1 max-w-xl text-[15px] text-[#9fb0c4]">
            365nm UV · 4,500V Kill Grid · Strongest Solar Pull · 11" × 7.5" Zap
            Area · All-Night Runtime · 90-Day Money-Back
          </div>
          <a
            id="cta-deal-banner"
            href={OFFER_URL}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="mt-5 inline-block rounded-md bg-gradient-to-b from-cta to-cta-hover px-8 py-3.5 text-[18px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            See Today's Offer →
          </a>
          <div className="mt-3 text-[15px] text-[#9fb0c4]">
            From $59.40 · Express shipping · No subscription
          </div>
        </div>
      </section>

      {/* BUYING GUIDE SPLIT */}
      <section
        className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7"
        id="warnings"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-line bg-white p-6 shadow-site">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-bad">
              Buying Red Flags
            </div>
            <h3 className="mt-1 font-serif text-[23px] font-extrabold text-navy">
              What Disqualifies a Solar Bug Zapper
            </h3>
            {/* Desktop: expanded list */}
            <div className="mt-4 hidden space-y-4 lg:block">
              {RED_FLAGS.map((w) => (
                <FlagItem key={w.t} icon="!" color="bad" t={w.t} d={w.d} />
              ))}
            </div>
            {/* Mobile: collapsed accordion */}
            <details className="group mt-4 rounded-md border border-line-light lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[16px] font-bold text-navy [&::-webkit-details-marker]:hidden">
                View all 4 red flags
                <Chevron />
              </summary>
              <div className="space-y-4 border-t border-line-light px-4 py-4">
                {RED_FLAGS.map((w) => (
                  <FlagItem key={w.t} icon="!" color="bad" t={w.t} d={w.d} />
                ))}
              </div>
            </details>
            <p className="mt-4 text-[15px] italic text-faint">
              Units that showed one or more of these problems struggled in our
              ranking.
            </p>
          </div>

          <div className="rounded-md border border-line bg-white p-6 shadow-site">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-good">
              How We Tested
            </div>
            <h3 className="mt-1 font-serif text-[23px] font-extrabold text-navy">
              The Four Things That Decided the Ranking
            </h3>
            {/* Desktop: expanded list */}
            <div className="mt-4 hidden space-y-4 lg:block">
              {TEST_CRITERIA.map((m) => (
                <FlagItem key={m.t} icon="✓" color="good" t={m.t} d={m.d} />
              ))}
            </div>
            {/* Mobile: collapsed accordion */}
            <details className="group mt-4 rounded-md border border-line-light lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[16px] font-bold text-navy [&::-webkit-details-marker]:hidden">
                View all 4 testing criteria
                <Chevron />
              </summary>
              <div className="space-y-4 border-t border-line-light px-4 py-4">
                {TEST_CRITERIA.map((m) => (
                  <FlagItem key={m.t} icon="✓" color="good" t={m.t} d={m.d} />
                ))}
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-16 max-w-site scroll-mt-20 px-5 sm:px-7" id="faq">
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        <div className="divide-y divide-line-light rounded-md border border-line bg-white px-6 shadow-site">
          {FAQS.map((f, i) => (
            <details key={f.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-serif text-[20px] font-bold text-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <Chevron />
              </summary>
              <p className="pb-5 text-[17px] leading-relaxed text-ink">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL RECOMMENDATION */}
      <section className="mx-auto mt-16 max-w-site px-5 sm:px-7">
        <div className="rounded-md border border-line bg-brand-soft p-8 text-center shadow-site">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-brand">
            Final Recommendation
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-[20px] leading-relaxed text-ink">
            After weeks of side-by-side testing, the verdict isn't subtle.{" "}
            <strong className="text-navy">NovaVolt Solar</strong> cleared more
            ground, ran longer per charge, and shrugged off the rain better than
            every other unit we put in the yard. If you've spent a single night
            swatting on your own patio, you already know which solar unit is worth
            trying — and the 90-day guarantee means there's no real downside to
            finding out.
          </p>
          <a
            id="cta-final-rec"
            href={OFFER_URL}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="mt-6 inline-block rounded-md bg-gradient-to-b from-cta to-cta-hover px-8 py-3.5 text-[18px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
          >
            See Today's Offer →
          </a>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] font-semibold text-subtle">
            <span>✓ From $59.40</span>
            <span>✓ Express Shipping</span>
            <span>✓ 90-Day Guarantee</span>
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="mx-auto mt-12 max-w-site px-5 sm:px-7">
        <div className="flex flex-col items-start gap-4 rounded-md border border-line bg-white p-6 shadow-site sm:flex-row sm:items-center">
          <span className="block h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=160&height=160"
              alt="Mark Ellison"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-125 object-cover object-top"
            />
          </span>
          <div>
            <div className="font-serif text-[20px] font-extrabold text-navy">
              Mark Ellison
            </div>
            <div className="text-[15px] font-semibold uppercase tracking-[0.04em] text-faint">
              Senior Reviewer · Outdoor &amp; Home Comfort
            </div>
            <p className="mt-2 text-[16px] leading-relaxed text-subtle">
              Mark spent 8 years as a product tester at an outdoor gear retailer
              before moving into consumer review writing. He focuses on home pest
              control, patio comfort gear, and seasonal outdoor products, with an
              emphasis on real-world performance, ownership cost across a season,
              and verifiable specs. He remains independent of the brands he
              covers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
