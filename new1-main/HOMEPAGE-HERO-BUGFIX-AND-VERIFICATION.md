# Homepage Hero Visibility Bug Fix & Verification

## Screenshot issue identified
The global heading rules in `src/index.css` set headings to the dark navy theme color. The homepage hero relies on inherited white text, so its `<h1>` did not explicitly override the global heading color. This caused “Government Tender Bidding” to appear dark against the dark hero image.

## Changes made
- Added a scoped `.b4-home-hero-title` class and explicit white heading color with text shadow.
- Preserved the gold highlight for “Made Simpler.”
- Strengthened the left-side dark hero overlay to improve contrast with text baked into the background image.
- Adjusted image positioning and added a small-screen hero text-balance rule.

## Checks run
- `npm run lint` (`tsc --noEmit`): PASS.
- `npm run build`: BLOCKED in this Linux verification environment because the supplied `node_modules` directory lacks the platform-specific `@rolldown/binding-linux-x64-gnu` native optional dependency. This is an environment/dependency installation issue; a clean install on the target machine is required before build verification.
- ZIP archive integrity: checked when packaging.

## Important live-site SEO/content observations
A public search result snapshot of the live site showed several claims that should be evidence-backed or rewritten before publishing, including “zero-disqualification”, “100% procedural compliance”, unsubstantiated tender-volume figures, and universal-sounding EMD exemption language. The live services content also promotes financial BOQ support; remove this as a promoted consultancy service if it is outside the business scope. Confirm all turnaround, accreditation, office, and service-delivery claims before publishing.

## SEO limitation
No SEO change can guarantee rankings for every tender/government-work query or guarantee 50–100 daily visitors. Track Google Search Console impressions/clicks and GA4 qualified inquiries; build useful service and location pages around real search intent, not mass-generated duplicate pages.
