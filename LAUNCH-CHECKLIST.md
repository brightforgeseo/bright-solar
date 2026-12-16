# Bright Solar Philippines release checks

This version keeps all existing public routes, adds the grid-tied solar guide and savings calculator, and builds 25 indexable pages plus a noindex 404 page. The canonical origin is https://brightsolar.com.ph. The separate review preview is private.

## Search targets

Use this map when reviewing Philippine organic queries in Search Console. It is a set of editorial targets. Search volume and current positions have not been measured here.

| Main search intent | Preferred URL | Primary action |
| --- | --- | --- |
| Solar panels Philippines, solar power Philippines | / | Compare how systems work |
| Solar panel price Philippines, installed 3 kW, 5 kW and 10 kW package costs | /solar-panel-cost/ | Compare dated peso examples and quote inclusions |
| Solar panel installation Philippines, solar installers | /solar-installation/ | Check survey and handover responsibilities |
| Residential solar systems, solar panels for home | /home-solar/ | Match use to daylight |
| Commercial solar systems, business rooftop solar | /commercial-solar/ | Compare schedules with production |
| On-grid solar, grid-tied solar without batteries | /grid-tied-solar/ | Compare grid imports, exports and curtailment |
| Hybrid solar Philippines, solar battery backup | /hybrid-solar/ | Estimate appliance energy for a brownout |
| Off-grid solar systems for homes and farms | /off-grid-solar/ | Prepare a daily load inventory |
| Felicity Solar inverters and batteries | /felicity-solar/ | Check model compatibility |
| Meralco net metering requirements and credits | /net-metering/ | Check the application stage |
| Solar calculator Philippines, solar savings calculator | /solar-calculator/ | Change inputs and prepare a local plan |
| Solar aircon, brownouts, bills, warranties and rainy season questions | /news/ and the individual guides | Answer each question and link to the relevant system |

## Checks before release

- Run `npm ci`, `npm run check`, `npm run build`, `npm run qa:seo` and `npm run qa:privacy`.
- On Node 24, run `node scripts/estimate-qa.mjs`. Use `node --experimental-strip-types scripts/estimate-qa.mjs` on Node 22.
- Install `scripts/requirements-qa.txt` for Python and run `python scripts/technical-seo-qa.py --out .qa-report.json` after building. Keep the generated report outside the published directory.
- Check the home and commercial views, navigation by keyboard, calculator resets, battery examples, mobile layout, article filters and checklist progress. Confirm the correct system and amounts carry into the downloadable plan.
- The two new rooftop images are conceptual illustrations. Only the original project and equipment photographs appear in the installation gallery.
- Market prices are dated third-party examples, separate from Bright Solar pricing. Review the source, current regulations, product specifications and availability when updating the site.
- The assessment remains a browser-only tool. Before enabling online enquiries, confirm the business contact and where leads should go, publish the correct privacy terms and verify successful delivery and failure handling. Confirm service areas before adding local pages or service-area claims.

## After production deployment

- Check HTTPS, the preferred hostname, redirects, real 404 status, robots.txt and sitemap.xml on the production domain.
- Check the two new URLs and updated service pages in Search Console. Inspect their rendered HTML and verify Google's selected canonical.
- Record non-brand Philippine clicks, impressions, click-through rate and average position by query and landing page for 28 days before release. Compare equivalent windows after recrawling, segment by device and check for overlapping pages.
- When contact delivery is connected, verify enquiries from end to end before treating them as conversions. Calculator use and file creation alone do not represent a lead.
