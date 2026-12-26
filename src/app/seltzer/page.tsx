import Link from "next/link";
import { Confirm } from "@/components/Confirm";
import { FlavorCard } from "@/components/FlavorCard";
import { Photo } from "@/components/Photo";
import { Spectrum } from "@/components/Spectrum";
import { allSeltzers, seltzerLine, seltzerProcess, seltzersPouring, tapList } from "@/content/drinks";
import { pages } from "@/content/pages";
import { photos } from "@/content/photos";
import { routes } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Colony Cabana hard seltzer archive",
  description: "Explore Colony Mash's hard seltzer release archive in Atascadero. Current pours are verified separately.",
  path: routes.seltzer,
});

export default function SeltzerPage() {
  const current = tapList.confirmed ? seltzersPouring : [];
  const { seltzer } = pages;
  return (
    <>
      <Spectrum />

      <section data-theme="paper" className="cm-section cm-root">
        <div className="cm-wrap cm-stack cm-stack--lg cm-stack--fill">
          <div className="cm-pagehead">
            <p className="cm-inline">
              <span className="cm-label">{seltzerLine}</span>
              <Confirm id="seltzer-line" />
            </p>
            <h1 className="cm-shout-xl">{seltzer.title}</h1>
            <p className="cm-lede cm-measure">
              {seltzer.lede(allSeltzers.length)} {seltzerProcess} <Confirm id="process" />
            </p>
          </div>
          <Photo slot={photos.flight} eager />
        </div>
      </section>

      {tapList.confirmed && current.length > 0 && <section data-theme="ink" className="cm-section cm-root" aria-labelledby="seltzer-on">
        <div className="cm-wrap cm-stack cm-stack--lg cm-stack--fill">
          <div className="cm-section__head">
            <h2 className="cm-shout" id="seltzer-on">
              {seltzer.onTitle}
            </h2>
            <span className="cm-inline">
              <span className="cm-data">{current.length}</span>
              <Confirm id="taps" />
            </span>
          </div>
          <ul className="cm-cards">
            {current.map((item) => (
              <li key={item.slug}>
                <FlavorCard seltzer={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>}

      <section data-theme="paper" className="cm-section cm-root" aria-labelledby="seltzer-all">
        <div className="cm-wrap cm-stack cm-stack--lg cm-stack--fill">
          <div className="cm-section__head">
            <h2 className="cm-shout" id="seltzer-all">
              {seltzer.allTitle}
            </h2>
            <span className="cm-data">{allSeltzers.length}</span>
          </div>
          <p className="cm-body">
            {seltzer.allNote}{" "}
            <Link className="cm-link" href={routes.onTap}>
              {seltzer.allLink}
            </Link>
          </p>
          <ul className="cm-cards">
            {allSeltzers.map((item) => (
              <li key={item.slug}>
                <FlavorCard seltzer={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
