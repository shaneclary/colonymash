import Link from "next/link";
import { BookingCard } from "@/components/BookingCard";
import { Photo } from "@/components/Photo";
import { pages, roomLine } from "@/content/pages";
import { photos } from "@/content/photos";
import { routes, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "The Colony | Taproom & Community",
  description: "Find your people at Colony Mash Brewing Co. in Atascadero. Plan a visit, follow brewery updates and ask about private gatherings.",
  path: routes.community,
});

export default function CommunityPage() {
  const { colony } = pages;
  return (
    <>
      <section data-theme="ink" className="cm-section cm-root">
        <div className="cm-wrap cm-stack cm-stack--lg">
          <h1 className="cm-mark-xl">{colony.title}</h1>
          <p className="cm-lede cm-measure">{roomLine}</p>
          <div className="cm-actions">
            <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.visit}>
              {colony.visitAction}
            </Link>
            <a className="cm-btn cm-body-strong" href={site.instagram.url}>
              {site.instagram.handle} ↗
            </a>
          </div>
        </div>
      </section>
      <section data-theme="paper" className="cm-section cm-root">
        <div className="cm-wrap cm-split">
          <div className="cm-stack cm-stack--lg">
            <h2 className="cm-mark-lg">{colony.follow.title}</h2>
            <p className="cm-body cm-measure">{colony.follow.body}</p>
            <div className="cm-actions">
              <a className="cm-btn cm-btn--primary cm-body-strong" href={site.instagram.url}>
                {colony.follow.action} ↗
              </a>
              <Link className="cm-btn cm-body-strong" href={routes.updates}>
                {colony.follow.previewAction}
              </Link>
            </div>
          </div>
          <div className="cm-stack cm-stack--lg">
            <h2 className="cm-mark-lg">{colony.rotation.title}</h2>
            <p className="cm-body cm-measure">{colony.rotation.body}</p>
            <div className="cm-actions">
              <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.onTap}>
                {colony.rotation.action}
              </Link>
              <Link className="cm-btn cm-body-strong" href={routes.explore}>
                {colony.rotation.archiveAction}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section data-theme="ink" className="cm-section cm-root">
        <div className="cm-wrap cm-split">
          <BookingCard />
          <Photo slot={photos.privateRoom} />
        </div>
      </section>
    </>
  );
}
