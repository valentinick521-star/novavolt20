import { OFFER_URL } from "@/components/SiteLayout";
import { Stars } from "./index-shared";
import IndexBelowFold from "./IndexBelowFold";

export default function Index() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-site px-5 pt-3.5 sm:px-7 sm:pt-5" id="top">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.15fr)_310px] lg:items-end lg:gap-x-10 lg:gap-y-0">
          {/* Mobile order 1: headline + byline */}
          <div className="hero-head order-1 lg:order-none lg:col-start-1 lg:row-start-1">
            <h1 className="font-serif text-[clamp(29px,4.6vw,44px)] font-extrabold leading-[1.1] text-navy">
              Top 5 Best Bug Zappers of 2026
            </h1>
            <div className="hero-byline mt-4 flex items-center gap-2.5 border-y border-line-light py-3">
              <span className="block h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full border border-line">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fe9508f1e32b34813a11957a3abee3959%2Fe53fc148d3da4bac9ad2e9d6adbd4ff5?format=webp&width=96&height=96"
                  alt="Mark Ellison"
                  width={76}
                  height={76}
                  decoding="async"
                  className="h-full w-full scale-125 object-cover object-top"
                />
              </span>
              <div className="text-[15px] leading-tight">
                <div className="font-semibold text-ink">
                  By Mark Ellison · Senior Reviewer
                </div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.04em] text-faint">
                  Updated June 2026
                </div>
              </div>
            </div>
          </div>

          {/* Mobile order 2: top pick card (desktop: sticky right column) */}
          <aside className="order-2 flex flex-col rounded-b-md border border-t-[3px] border-line border-t-brand bg-white p-5 text-center shadow-site sm:p-6 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block lg:self-end lg:sticky lg:top-[82px]">
            <div className="pick-badge order-1 lg:order-none mx-auto inline-flex items-center gap-1.5 self-center rounded-full bg-[#5076d9] px-3 py-1 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white">
              <span>★</span> #1 Best Overall
            </div>
            <div className="pick-title order-2 lg:order-none mt-4 font-serif text-[26px] font-extrabold text-navy">
              NovaVolt Solar
            </div>
            <p className="pick-desc order-7 lg:order-none mt-4 text-[16px] leading-relaxed text-subtle">
              The clear winner from start to finish — not because it made the
              biggest mosquito claims, but because it delivered the best mix of
              strong solar charging, long-lasting runtime, steady bug draw, and
              real outdoor durability.
            </p>
            <div className="pick-score order-6 lg:order-none my-4">
              <div className="font-serif text-[48px] font-extrabold leading-none text-navy">
                5.0
              </div>
              <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-faint">
                Editor Score
              </div>
            </div>
            <div className="pick-stars order-3 lg:order-none mt-3 lg:mt-0">
              <Stars filled={5} label="Five star editorial rating. Best overall." />
            </div>
            <a
              id="cta-hero"
              href={OFFER_URL}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="order-4 lg:order-none mt-4 block w-full rounded-md bg-gradient-to-b from-cta to-cta-hover px-4 py-3.5 text-[17px] font-bold text-white shadow-site-blue transition-opacity hover:opacity-90"
            >
              See Today's Offer →
            </a>
            <div className="pick-note order-5 lg:order-none mt-3 text-[14px] text-subtle">
              From $59.40 · Express shipping · 90-day money-back
            </div>
          </aside>

          {/* Mobile order 3: deck, key finding, then trimmed intro */}
          <div className="hero-body order-3 flex flex-col gap-5 lg:order-none lg:col-start-1 lg:row-start-2 lg:block">
            <p className="hero-deck order-1 lg:order-none font-serif text-[clamp(19px,3vw,24px)] font-bold leading-[1.28] text-[#0d2848] lg:mt-4">
              Most mosquito solutions promise the same thing. We ran our own
              tests to find out which actually let people enjoy their backyards
              again.
            </p>

            <div className="hero-intro order-3 lg:order-none text-[17px] leading-[1.72] text-[#1f2d3d] sm:text-[18px] lg:mt-5">
              <p>
                The best results came from one simple difference: automatic
                defense. Once we judged by consistency instead of big
                mosquito-killing claims, the winner became obvious.
              </p>
            </div>

            <div className="hero-finding order-2 lg:order-none rounded-md border border-brand/25 bg-brand-soft p-4 shadow-site lg:mt-5">
              <div className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-brand">
                Key Finding
              </div>
              <p className="mt-1 text-[17px] leading-[1.65] text-[#1f2d3d]">
                <strong className="text-navy">What separated the winner:</strong>{" "}
                Mosquitoes keep coming every night. The best zapper needs to keep
                working every night — without sprays, refills, or daily setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <IndexBelowFold />
    </>
  );
}
