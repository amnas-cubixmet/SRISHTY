# Baseline — 6 December 2026
Base commit: 031457ba3388e9676493e7edd081e20c25444df7

- Critical: default site URL was the Vercel subdomain; production environment override unverified.
- High: sitemap only listed / and /ml; no standalone catalogue routes; WebSite brand schema absent; preview noindex not explicit.
- Existing: bilingual homepage, reciprocal hreflang, localized metadata, robots route, FurnitureStore graph, local assets, accessible navigation, map and WhatsApp.
- Existing project: Next 16.4.6, React and React DOM ^19.2.0 (lockfile 19.3.1), TypeScript ^5.9.0 (lockfile 5.9.3), Playwright 1.65.2 (lockfile); npm scripts for lint, typecheck, build and Playwright.
- Production fetch and local network/DNS unavailable in this execution; actual HTTP status, headers, indexing, Google Maps ranking, Lighthouse and competitor metrics not measured. Source findings are not a live-site verdict.
- No unverified hours, coordinates, social profiles, stock or exact offer data added.
