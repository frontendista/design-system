import { basename } from "node:path";

import type { APIRoute } from "astro";

// Publish the original SVGs without optimizing their paths or changing their names.
export function getStaticPaths() {
	const files = import.meta.glob<string>("../../../../brand/*.svg", {
		query: "?raw",
		import: "default",
		eager: true,
	});
	return Object.entries(files).map(([file, svg]) => ({
		params: { asset: basename(file, ".svg") },
		props: { svg },
	}));
}

export const GET: APIRoute<{ svg: string }> = ({ props }) =>
	new Response(props.svg, { headers: { "Content-Type": "image/svg+xml" } });
