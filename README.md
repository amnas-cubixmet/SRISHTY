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
Import this repository into Vercel, choose Next.js, keep the root directory as the repository root, and set NEXT_PUBLIC_SITE_URL to the confirmed canonical HTTPS domain if available. No database, paid API or secrets are required. The sitemap is empty until the canonical URL is supplied. The enquiry form opens WhatsApp; it does not store messages.

## Content and visual assets
Edit lib/content.ts for business details, gallery, and enquiry topics. The official logo and portfolio have not been supplied: the wordmark is temporary and the photographs are explicitly design inspiration, not project claims. Confirm exact service offerings before publishing. The stock source and local asset download command are documented in public/images/README.md. Fonts are bundled through Fontsource. Design inspiration: editorial furniture sites such as Form&Timber and Forn, not copied.

## Verification
Run the lint, typecheck, production build and browser tests above before launch. Browser tests cover overflow across all eleven requested viewport widths, navigation, filtering, dialog and form validation. Actual device and Lighthouse checks must also be performed before declaring the site launch-ready.
