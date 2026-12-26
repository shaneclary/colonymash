import Link from "next/link";
import { Confirm } from "@/components/Confirm";
import { OnTapElsewhere } from "@/components/OnTapElsewhere";
import { RotationFocus } from "@/components/RotationFocus";
import { tapList } from "@/content/drinks";
import { pages } from "@/content/pages";
import { routes, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import "../rotation.css";

export const metadata = pageMeta({
  title: "Current tap rotation",
  description: "Check Colony Mash's verified beer and hard seltzer tap rotation in Atascadero. Historical releases are archived separately.",
  path: routes.onTap,
});

export default function OnTapPage() {
  return (
    <>
      <section data-theme="paper" className="cm-section cm-root">
        <div className="cm-wrap cm-stack cm-stack--lg cm-stack--fill">
          <div className="cm-section__head">
            <h1 className="cm-mark-xl">{pages.onTap.title}</h1>
            <Confirm id="taps" />
          </div>
          <p className="cm-lede cm-measure">{pages.onTap.lede(site.tapCount)}</p>
          <RotationFocus />
          <div className="cm-actions">
            <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.order}>
              {pages.onTap.toGoAction}
            </Link>
            {/* Until the list is in, the note above already links to the archive. */}
            {tapList.confirmed ? (
              <Link className="cm-btn cm-body-strong" href={routes.explore}>
                {pages.onTap.archiveAction}
              </Link>
            ) : null}
          </div>
        </div>
      </section>
      <OnTapElsewhere />
    </>
  );
}
