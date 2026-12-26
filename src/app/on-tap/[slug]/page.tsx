import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Confirm } from "@/components/Confirm";
import { DrinkChip } from "@/components/DrinkChip";
import { Photo } from "@/components/Photo";
import { drinks, findDrink, formatAbv, isPouring, seltzerProcess, tapList, type Drink } from "@/content/drinks";
import { photos } from "@/content/photos";
import { drinkPath, routes, site } from "@/content/site";
import type { Flavor } from "@/lib/flavors";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return drinks.map((drink) => ({ slug: drink.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const drink = findDrink(slug);
  if (!drink) return {};
  const kind = drink.kind === "seltzer" ? "a hard seltzer" : drink.style ? `a ${drink.style.toLowerCase()}` : "a beer";
  return pageMeta({
    title: drink.name,
    description: `${drink.name} is ${kind} from ${site.fullName} in Atascadero, ${formatAbv(drink.abv)} ABV.`,
    path: drinkPath(slug),
  });
}

const colorName: Record<Flavor, string> = {
  red: "Red", pink: "Pink", coral: "Coral", orange: "Orange", mango: "Mango gold", yellow: "Yellow",
  lime: "Lime", green: "Green", aqua: "Aqua", blue: "Blue", purple: "Purple", berry: "Deep berry",
  clear: "Cloudy and pale",
};

/** The class that floods the top of the page: a seltzer's color (dashed edges when it is not pouring), or a beer's shade of grey. */
function headClass(drink: Drink): string {
  if (drink.kind === "beer") return drink.shade ? ` cm-shade--${drink.shade}` : "";
  return ` cm-flavor--${drink.flavor}${tapList.confirmed && isPouring(drink) ? "" : " cm-drinkhead--off"}`;
}

export default async function DrinkPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const drink = findDrink(slug);
  if (!drink) notFound();

  const isSeltzer = drink.kind === "seltzer";
  const pouring = tapList.confirmed && isPouring(drink);
  const state = !tapList.confirmed ? "Tap status awaiting brewery verification" :
    pouring ? "On tap" : drink.kickedAt ? `Kicked ${drink.kickedAt}` : "Not pouring right now";

  return (
    <>
      {isSeltzer ? (
        // A seltzer is headed in its color, flat, with the print from the glass beside its name.
        <section className={`cm-section cm-root cm-drinkhead${headClass(drink)}`}>
          <div className="cm-wrap cm-drinkhead__row">
            <div className="cm-stack cm-stack--lg cm-stack--fill">
              <div className="cm-section__head">
                <span className="cm-label">Hard seltzer</span>
                <span className="cm-mini cm-small">
                  <span className={`cm-dot${pouring ? " cm-dot--full" : ""}`} aria-hidden="true" />
                  {state}
                </span>
              </div>
              <h1 className="cm-shout-xl">{drink.name}</h1>
              <p className="cm-data-lg">{formatAbv(drink.abv)} ABV</p>
            </div>
            <span className="cm-roundel" aria-hidden="true">
              <span className="cm-skull" />
            </span>
          </div>
        </section>
      ) : (
        // A beer is headed the way its can is: the black label standing on marble, one fact to a line.
        <section className={`cm-section cm-root cm-marble cm-drinkhead cm-drinkhead--beer${headClass(drink)}`}>
          <div data-theme="ink" className="cm-canlabel">
            <span className="cm-logo cm-logo--small" aria-hidden="true" />
            <div className="cm-canlabel__group">
              <h1 className="cm-mark-xl">{drink.name}</h1>
              <ul className="cm-canlabel__lines">
                <li className="cm-canlabel__line cm-label">{drink.style || "Beer"}</li>
                <li className="cm-canlabel__line cm-label">{formatAbv(drink.abv)} ABV</li>
              </ul>
            </div>
            <span className="cm-mini cm-small">
              <span className={`cm-dot${pouring ? " cm-dot--full" : ""}`} aria-hidden="true" />
              {state}
            </span>
          </div>
        </section>
      )}

      <section data-theme="paper" className="cm-section cm-root">
        <div className="cm-wrap cm-split">
          <div className="cm-stack cm-stack--lg cm-stack--fill">
            {drink.description ? <p className="cm-lede">{drink.description}</p> : null}
            {isSeltzer ? (
              <p className="cm-inline cm-body">
                {seltzerProcess}
                <Confirm id="process" />
              </p>
            ) : null}
            {drink.tasting && <section className="cm-stack cm-stack--fill" aria-label="Tasting profile">
              <h2 className="cm-sign-md">Inside the glass</h2>
              <dl className="cm-facts">
                {drink.tasting.aroma && <><dt className="cm-label">Aroma</dt><dd className="cm-body">{drink.tasting.aroma}</dd></>}
                {drink.tasting.palate && <><dt className="cm-label">Palate</dt><dd className="cm-body">{drink.tasting.palate}</dd></>}
                {drink.tasting.finish && <><dt className="cm-label">Finish</dt><dd className="cm-body">{drink.tasting.finish}</dd></>}
              </dl>
            </section>}
            {drink.brewerNote && <section className="cm-stack cm-stack--fill"><h2 className="cm-sign-md">From the brewer</h2><p className="cm-body">{drink.brewerNote}</p></section>}
            {drink.ingredients && drink.ingredients.length > 0 && <section className="cm-stack cm-stack--fill">
              <h2 className="cm-sign-md">Ingredients</h2><p className="cm-body">{drink.ingredients.join(", ")}</p>
            </section>}
            {!drink.tasting && !drink.brewerNote && <p className="cm-small cm-soft">More flavor and brewing notes will appear here as the brewery confirms them.</p>}
            <dl className="cm-facts">
              {drink.kind === "beer" && drink.style ? (
                <>
                  <dt className="cm-label">Style</dt>
                  <dd className="cm-body">{[drink.style, drink.detail].filter(Boolean).join(" · ")}</dd>
                </>
              ) : null}
              <dt className="cm-label">ABV</dt>
              <dd className="cm-data-lg">{formatAbv(drink.abv)}</dd>
              <dt className="cm-label">{isSeltzer ? "Color" : "Shade"}</dt>
              <dd className="cm-inline cm-body">
                <DrinkChip drink={drink} />
                {drink.kind === "seltzer" ? colorName[drink.flavor] : drink.shade ? `${drink.shade} of 6, light to dark` : "Not set yet"}
                <Confirm id="flavors" />
              </dd>
              <dt className="cm-label">Taproom</dt>
              <dd className="cm-body">{state}</dd>
            </dl>
            <div className="cm-actions">
              <Link className="cm-btn cm-btn--primary cm-body-strong" href={routes.onTap}>
                See what&apos;s on tap
              </Link>
              <Link className="cm-btn cm-body-strong" href={isSeltzer ? routes.seltzer : routes.visit}>
                {isSeltzer ? "All seltzers" : "Plan a visit"}
              </Link>
            </div>
          </div>
          <Photo slot={drink.photo ?? (isSeltzer ? photos.seltzerGlass : photos.beerGlass)} />
        </div>
      </section>
    </>
  );
}
