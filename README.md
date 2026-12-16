# SATOSEI

Static informational site for GitHub Pages. The publishing branch is main in imaitelavi-del/SATOSEI-site. Every push to main triggers a build, checks and deployment of out/ through GitHub Actions. Select GitHub Actions under Settings → Pages. The custom domain is satosei.com, managed in GitHub Pages settings. No server functions or third-party hosting are used.

## Local development

Use Node 24 and pnpm 11.25.0 with Chrome installed. Run `pnpm install --frozen-lockfile` followed by `pnpm dev`. Open http://localhost:3000/.

For release checks leave NEXT_PUBLIC_BASE_PATH unset for the root of https://satosei.com. Run `pnpm build`, `pnpm lint` and `pnpm test`. The tests start a local server, check the sitemap and internal links, exercise interactions and run axe accessibility checks in Chrome. Test screenshots are ignored. Review keyboard navigation and real devices as well.

## Maintenance

Edit app/content.ts for company information, navigation and editorial content. Keep the site origin in sync with the GitHub Pages custom domain. The styles are in app/styles.css. The enquiry form only prepares a local email draft. Visitors send it from their own mail client. No API key, form endpoint, data store or analytics service is required. Never add private information to this public repository.

## Assets

The SVG wordmark and symbol are original. Four real city photographs have separate licences. See the Terms of Use and app/cities.json for sources and credits. Files 0 and 1 use CC BY-SA 4.0, 2 is CC0 and 10 uses CC BY 2.0. Files 3 through 9 are AI illustrations. City markers use GeoNames reference points, not office locations. Coordinates x and y are projected from [longitude, latitude] using d3.geoNaturalEarth1().scale(166.5117047008282).translate([450,263.7686377089694]) in the 900 by 460 viewBox of public/map.svg. lx and ly place only the label. The map uses Natural Earth data via world-atlas and a Natural Earth projection. Manrope and Newsreader are self-hosted via Fontsource under the SIL Open Font Licence.
