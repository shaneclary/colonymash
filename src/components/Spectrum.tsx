import Link from "next/link";
import { allSeltzers, leadSeltzer } from "@/content/drinks";
import { centeredOn } from "@/lib/flavors";

/**
 * Every seltzer as one flat stripe, in wheel order, edge to edge. The row is turned so the lead seltzer is the wide
 * stripe in the middle, under the print from the glass.
 * It is a picture of the list, not the list: one link to the seltzer page when `href` is set, decoration when it is not.
 */
export function Spectrum({ href, label }: { href?: string; label?: string }) {
  const stripes = (
    <>
      {centeredOn(allSeltzers, leadSeltzer).map((seltzer) => (
        <span
          className={`cm-fill--${seltzer.flavor}${seltzer === leadSeltzer ? " cm-spectrum__lead" : ""}`}
          key={seltzer.slug}
          aria-hidden="true"
        />
      ))}
      <span className="cm-spectrum__fizz" aria-hidden="true" />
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
