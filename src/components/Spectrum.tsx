import Link from "next/link";
import { allSeltzers } from "@/content/drinks";

/**
 * Every seltzer as one flat stripe, red around to berry, edge to edge, with the print from the glass in the middle.
 * It is a picture of the list, not the list: one link to the seltzer page when `href` is set, decoration when it is not.
 */
export function Spectrum({ href, label }: { href?: string; label?: string }) {
  const stripes = (
    <>
      {allSeltzers.map((seltzer) => (
        <span className={`cm-fill--${seltzer.flavor}`} key={seltzer.slug} aria-hidden="true" />
      ))}
      <span className="cm-roundel" aria-hidden="true">
        <span className="cm-skull" />
      </span>
    </>
  );
  if (!href) return <div className="cm-spectrum" aria-hidden="true">{stripes}</div>;
  return (
    <Link className="cm-spectrum" href={href} aria-label={label}>
      {stripes}
    </Link>
  );
}
