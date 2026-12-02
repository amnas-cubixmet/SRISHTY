# Srishty Interiors
Mobile-first single-page furniture and interior design website for Srishty Interiors, Kottapady, Kothamangalam, Ernakulam, Kerala.

## Local development
Node.js 22 recommended.
```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

## Deployment
Import this repository into Vercel, choose Next.js, keep the root directory as the repository root, and set NEXT_PUBLIC_SITE_URL to the confirmed canonical HTTPS domain if available. No database, paid API or secrets are required. The canonical URL, sharing metadata, structured data, robots file and sitemap default to https://srishty.vercel.app/. Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin and rebuild when switching to a custom domain. Submit /sitemap.xml in the verified Search Console property. The enquiry form opens WhatsApp; it does not store messages.

## Content and visual assets
Edit lib/content.ts for business details, gallery, and enquiry topics. The site uses the text wordmark in navigation and the supplied square Srishty brand mark for installation. Gallery photographs are design inspiration. Confirm exact service offerings before publishing. The stock source and local asset download command are documented in public/images/README.md. Fonts are bundled through Fontsource. Design inspiration: editorial furniture sites such as Form&Timber and Forn, not copied.

## Verification
Run the lint, typecheck, production build and browser tests above before launch. Browser tests cover overflow across all eleven requested viewport widths, navigation, filtering, dialog and form validation. Actual device and Lighthouse checks must also be performed before declaring the site launch-ready.

## Installed app
On HTTPS or localhost, the production build registers a navigation-only service worker. Use the browser install action on supported desktop and Android browsers, or Share → Add to Home Screen on iPhone. Offline launches show a call link and retry automatically on reconnection. Enquiries and page responses are never written to service-worker caches. Worker updates apply without refreshing an open enquiry form.

After replacing the hero photograph, run `node scripts/prepare-hero.mjs` and commit the generated hero variants and lib/hero.json. Only these content-hashed URLs have one-year immutable caching.
