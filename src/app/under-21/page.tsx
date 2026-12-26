import Link from "next/link";
import { routes, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "See you at 21",
  description: `This site is for people ${site.legalAge} and older.`,
  path: routes.under21,
  index: false,
});

export default function UnderAgePage() {
  return (
    <section data-theme="paper" className="cm-section cm-root cm-marble cm-hero">
      <div data-theme="ink" className="cm-canlabel">
        <span className="cm-logo cm-logo--small" aria-hidden="true" />
        <div className="cm-canlabel__group">
          <h1 className="cm-mark-lg">See you at {site.legalAge}</h1>
          <p className="cm-body">This site is for people {site.legalAge} and older.</p>
        </div>
        <Link className="cm-btn cm-body-strong" href={routes.home}>
          I am {site.legalAge} or older
        </Link>
      </div>
    </section>
  );
}
