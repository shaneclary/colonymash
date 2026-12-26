import Link from "next/link";
import { routes } from "@/content/site";

export default function NotFound() {
  return (
    <section data-theme="paper" className="cm-section cm-root cm-marble cm-hero">
      <div data-theme="ink" className="cm-canlabel">
        <span className="cm-logo cm-logo--small" aria-hidden="true" />
        <div className="cm-canlabel__group">
          <h1 className="cm-mark-lg">That page is not on the list</h1>
          <p className="cm-body">The link is old or the address was mistyped.</p>
        </div>
        <div className="cm-actions">
          <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.onTap}>
            See what&apos;s on tap
          </Link>
          <Link className="cm-btn cm-body-strong" href={routes.visit}>
            Hours and directions
          </Link>
        </div>
      </div>
    </section>
  );
}
