import type { AstroIntegration } from "astro";

interface VercelHeaderRule {
	source: string;
	headers: { key: string; value: string }[];
}

interface LocalServerOptions {
	headerRules: VercelHeaderRule[];
}

/**
 * The `/(.*)` headers of `vercel.json`. `dev` omits the CSP because its output
 * differs from the build. `preview` sends it, so use it to find CSP errors.
 *
 * Do not add `Strict-Transport-Security` to `vercel.json`: Vercel sends its own
 * on all responses, also on redirects where `vercel.json` headers do not apply.
 */
function getSecurityHeaders(rules: VercelHeaderRule[], command: "dev" | "preview") {
	const rule = rules.find(({ source }) => source === "/(.*)");
	if (!rule) {
		throw new Error("vercel.json has no `headers` rule with the source `/(.*)`.");
	}
	const headers: Record<string, string> = {};
	for (const { key, value } of rule.headers) {
		if (key !== "Content-Security-Policy" || command === "preview") {
			headers[key] = value;
		}
	}
	return headers;
}

/**
 * The port of the E2E test server (`E2E_PORT`, see playwright.config.ts), or
 * `undefined` outside the E2E tests.
 */
function getE2ePort() {
	const value = process.env["E2E_PORT"];
	if (value === undefined) {
		return undefined;
	}
	const port = Number(value);
	if (!Number.isInteger(port) || port <= 0) {
		throw new Error(`E2E_PORT must be a port number, not "${value}".`);
	}
	return port;
}

/**
 * Serves `astro dev` and `astro preview` on `localhost:4321` with the
 * `vercel.json` headers. When `E2E_PORT` is set, the server uses that port, so
 * the E2E tests run while `pnpm design` is open.
 */
export function localServer({ headerRules }: LocalServerOptions): AstroIntegration {
	return {
		name: "local-server",
		hooks: {
			"astro:config:setup": ({ command, updateConfig }) => {
				if (command !== "dev" && command !== "preview") {
					return;
				}
				const port = getE2ePort() ?? 4321;
				updateConfig({
					server: {
						host: "localhost",
						port,
						headers: getSecurityHeaders(headerRules, command),
					},
				});
			},
		},
	};
}
