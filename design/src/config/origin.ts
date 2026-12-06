/** Keep canonical URLs stable across production builds. */
const productionOrigin = "https://dsgn.frontendista.cz";
const vercelEnv = process.env["VERCEL_ENV"];
const previewHost = process.env["VERCEL_URL"];
export const siteOrigin =
	vercelEnv === "preview" && previewHost ? `https://${previewHost}` : productionOrigin;
export const isIndexable = vercelEnv === undefined || vercelEnv === "production";
