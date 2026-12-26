// Where share images and canonical links are built from.
// Live, that is the brewery's own address. While the site is a draft it sits on the host's address,
// and a link pasted into a text has to fetch its picture from there, not from a domain this site is not on yet.

export type OriginInput = {
  /** The brewery's address: site.url. */
  siteUrl: string;
  /** True once the site is live (NEXT_PUBLIC_INDEXABLE). */
  indexable: boolean;
  /** Vercel's VERCEL_ENV: "production", "preview" or "development". */
  vercelEnv?: string;
  /** Vercel's VERCEL_PROJECT_PRODUCTION_URL, a host name with no scheme. */
  productionHost?: string;
  /** Vercel's VERCEL_URL, the host name of this one deployment. */
  deploymentHost?: string;
};

export function metadataOrigin(input: OriginInput): string {
  if (input.indexable) return input.siteUrl;
  const host = input.vercelEnv === "production" ? input.productionHost : input.deploymentHost;
  return host ? `https://${host}` : input.siteUrl;
}
