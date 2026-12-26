# BidTender4U — Search Console & GA4 Setup

## Google Search Console
1. Open https://search.google.com/search-console/ and select the verified `https://www.bidtender4u.com/` property.
2. Open Sitemaps and submit `https://www.bidtender4u.com/sitemap-index.xml`.
3. Open Pages and export indexed / not-indexed reasons.
4. Open Performance → Search results; set the last 3 months; export Queries and Pages.
5. Open Manual actions and Security issues and confirm there are no unresolved issues.
6. Inspect the homepage, main tender consultancy page, GeM registration page, one city page and one blog page with URL Inspection.

## Google Analytics 4
1. Create or select the BidTender4U GA4 web data stream.
2. Copy the real Measurement ID (format `G-XXXXXXXXXX`).
3. Add it to the production environment as `VITE_GA_MEASUREMENT_ID`. The site now reads this optional variable and records confirmed form leads and floating WhatsApp clicks.
4. Configure key events: `generate_lead`, `click_whatsapp`, `click_call`, and `file_upload`.
5. Test with Realtime / DebugView. Do not count button clicks as successful leads unless the inquiry delivery is confirmed.

Do not share passwords, service-role keys, private API keys or account recovery codes in chat.
