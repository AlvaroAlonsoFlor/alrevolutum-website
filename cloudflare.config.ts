import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "alrevolutum-website",
		// @astrojs/cloudflare v15 requires 2026-08-04 or later.
		compatibilityDate: "2026-12-17",
		env: {
			// The @astrojs/cloudflare adapter enables KV-backed sessions by default and
			// needs this SESSION binding. Pinning the namespace id keeps it stable across
			// builds, so deploys don't try to recreate it (error 10014 "already exists").
			// `npx cf kv namespace list` (or the dashboard) shows the namespaces.
			SESSION: bindings.kv({
				id: "5cfe9a13b16c424798f99961beb7a3ae",
			}),
		},
	},
});
