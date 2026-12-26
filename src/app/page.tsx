import Link from "next/link";
import { BookingCard } from "@/components/BookingCard";
import { Confirm } from "@/components/Confirm";
import { HoursTable } from "@/components/HoursTable";
import { StatusPill } from "@/components/LiveStatus";
import { LocationCard } from "@/components/LocationCard";
import { Photo } from "@/components/Photo";
import { RotationFocus } from "@/components/RotationFocus";
import { Spectrum } from "@/components/Spectrum";
import { allBeers, allSeltzers, leadSeltzer, seltzerProcess, tapList } from "@/content/drinks";
import { home } from "@/content/home";
import { schedule } from "@/content/hours";
import { photos } from "@/content/photos";
import { routes, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { summarizeWeek } from "@/lib/status";
import "./rotation.css";

export const metadata = pageMeta({
  title: "Colony Mash Brewing Co. | Beer & Hard Seltzer in Atascadero",
  description: site.description,
  path: routes.home,
  absoluteTitle: true,
});

export default function HomePage() {
  // Shown in place of the live status until the visitor's browser has worked it out.
  const openDays = summarizeWeek(schedule.weekly)
    .filter((group) => group.kind === "open")
    .map((group) => `${group.days} ${group.text}`)
    .join(" · ");

  return (
    <>
      {/* The can, unrolled: marble edge to edge, the label standing in the middle of it. */}
      <section data-theme="ink" className="cm-section cm-root cm-marble cm-hero" aria-labelledby="home-title">
        <div data-theme="ink" className="cm-canlabel">
          <span className="cm-logo cm-logo--label" role="img" aria-label={`${site.fullName} logo`} />
          <div className="cm-canlabel__group">
            <h1 className="cm-mark-xl" id="home-title">
              {home.hero.title}
            </h1>
            <ul className="cm-canlabel__lines">
              <li className="cm-canlabel__line cm-label">{home.hero.place}</li>
              <li className="cm-canlabel__line cm-label">{home.hero.taps(site.tapCount)}</li>
            </ul>
          </div>
          <span className="cm-canlabel__break" aria-hidden="true">
            <span className="cm-suncross" />
          </span>
          <div className="cm-canlabel__group">
            <StatusPill size="md" fallback={openDays} />
            <div className="cm-actions">
              {/* On a phone the bar pinned to the bottom already says "On tap". */}
              <Link className="cm-btn cm-btn--primary cm-body-strong cm-hide-phone" href={routes.onTap}>
                {home.hero.primaryAction}
              </Link>
              <a className="cm-btn cm-body-strong" href={site.directionsUrl}>
                {home.hero.secondaryAction}
              </a>
            </div>
            <p className="cm-canlabel__fine cm-small">
              {site.address.street}. {site.landmark}.
            </p>
          </div>
        </div>
      </section>

      {/* Color is seltzer: every one of them, side by side. */}
      <Spectrum href={routes.seltzer} label={home.seltzer.bandLabel} />

      {/* The lead seltzer's color is the ground here. */}
      <section className={`cm-section cm-root cm-flavor--${leadSeltzer.flavor}`} aria-labelledby="home-seltzer">
        <div className="cm-wrap cm-pair">
          <h2 className="cm-shout-xl" id="home-seltzer">
            {home.seltzer.title}
          </h2>
          <div className="cm-stack cm-stack--lg">
            <p className="cm-lede">
              {home.seltzer.count(allSeltzers.length)} {seltzerProcess} <Confirm id="process" /> <Confirm id="lead-seltzer" />
            </p>
            <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.seltzer}>
              {home.seltzer.action}
            </Link>
          </div>
        </div>
      </section>

      <section data-theme="ink" className="cm-section cm-root" aria-labelledby="home-pouring">
        <div className="cm-wrap cm-stack cm-stack--lg cm-stack--fill">
          <div className="cm-section__head">
            <h2 className="cm-mark-lg" id="home-pouring">
              {home.pouring.title}
            </h2>
            <Confirm id="taps" />
          </div>
          <RotationFocus compact />
          {/* Until the list is in, the note above already carries both ways forward. */}
          {tapList.confirmed ? (
            <div className="cm-actions">
              <Link className="cm-btn cm-body-strong" href={routes.onTap}>
                {home.pouring.listAction}
              </Link>
              <Link className="cm-btn cm-body-strong" href={routes.explore}>
                {home.pouring.archiveAction}
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <section data-theme="paper" className="cm-section cm-root" aria-labelledby="home-beer">
        <div className="cm-wrap cm-split">
          <div className="cm-stack cm-stack--lg">
            <h2 className="cm-mark-lg" id="home-beer">
              {home.beer.title}
            </h2>
            <p className="cm-lede">{home.beer.count(allBeers.length)}</p>
            <div className="cm-stack">
              <p className="cm-inline">
                <span className="cm-sign-md">{home.beer.toGoTitle}</span>
                <Confirm id="to-go" />
              </p>
              <p className="cm-body cm-measure">{home.beer.toGo}</p>
              <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.order}>
                {home.beer.action}
              </Link>
              <p className="cm-small cm-soft">{home.beer.toGoNote}</p>
            </div>
          </div>
          <Photo slot={photos.pilsnerCans} />
        </div>
      </section>

      <section data-theme="ink" className="cm-section cm-root" aria-labelledby="home-visit">
        <div className="cm-wrap cm-split">
          <div className="cm-stack cm-stack--lg cm-stack--fill">
            <div className="cm-section__head">
              <h2 className="cm-mark-lg" id="home-visit">
                {home.visit.title}
              </h2>
              <Confirm id="hours" />
            </div>
            <p className="cm-lede">{home.visit.room}</p>
            <HoursTable />
            <Link className="cm-link cm-body-strong" href={routes.visit}>
              {home.visit.action}
            </Link>
          </div>
          <div className="cm-stack cm-stack--lg cm-stack--fill">
            <LocationCard />
            <Photo slot={photos.building} />
          </div>
        </div>
      </section>

      <section data-theme="paper" className="cm-section cm-root">
        <div className="cm-wrap cm-split">
          <BookingCard />
          <Photo slot={photos.privateRoom} />
        </div>
      </section>
    </>
  );
}
