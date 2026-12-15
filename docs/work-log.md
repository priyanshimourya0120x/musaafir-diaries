## 2026-12-14 — Git for Windows installed; admin exclusion confirmed

- **Goal:** Resolve the missing Git executable so the owner can initialize and push the public-site repository while excluding the admin app.
- **Why:** The owner asked to install Git and then run the repository commands personally.
- **Where:** Git for Windows installed via winget (external to the workspace); root `.gitignore` already contains `/admin/`.
- **Changes:** Installed Git for Windows 2.56.1.2. Verified `C:\Program Files\Git\cmd\git.exe --version` returns `git version 2.56.1.windows.2`; verified the root ignore entry and confirmed no `.git` directory exists yet.
- **Why these choices:** Leaving repository initialization, remote setup, commit, and push to the owner avoids pushing before their requested review. Restarting PowerShell/VS Code refreshes the PATH inherited before installation; the full executable path is available immediately if needed.
- **Outcome:** Git is installed; admin portal is excluded by the root ignore rule; nothing has been initialized, staged, committed, or pushed.
- **Next:** Owner reopens PowerShell, confirms `git --version`, and enters the provided init/remote/add/commit/push commands.
## 2026-12-13 — Separate Payload admin/backend scaffold

- **Goal:** Create a dedicated admin app folder and begin backend setup using the proposed CMS/database.
- **Why:** The owner asked to start the admin portal in a separate folder and requested a concrete backend stack and sequence. Official Payload docs currently support Next.js 16.4.5+ and Node.js 26.13.1+; this machine has Node v26.13.1, the public app has Next 16.5.1, and the scaffold uses Next 16.4.6.
- **Where:** Created standalone `admin/` app using `create-payload-app@3.96.0`; added/updated `admin/README.md`, `admin/package.json`, `admin/.env.example`, `admin/docker-compose.yml`, `admin/src/app/(frontend)/page.tsx`, and ignored local `admin/.env`. Updated `docs/admin-portal-architecture.md`, `docs/decisions.md` (D-007), and the active-scope note in `docs/phase-1-execution-plan.md`.
- **Changes:** Generated the Payload blank Next.js project with the PostgreSQL adapter (not the CLI default MongoDB), preserved the starter auth-enabled Users and Media collections, installed dependencies (740 packages), configured the admin dev/start port to 3001, redirected its root route to `/admin`, and added a local PostgreSQL Compose service on port 5433. Added safe local environment examples and generated a private ignored development secret without recording its value. Documented the trip/departure/lead vertical slice and implementation order.
- **Why these choices:** A separate Next.js/Payload app gives the admin its own folder, dependencies, URL/port, and deployment boundary; PostgreSQL suits trip/tier/departure relationships; the public site will use published CMS REST data and a server-only lead-ingest credential. Stack/provider and users/roles are recorded as proposed, not owner-approved production settings.
- **Outcome:** CMS source scaffold and package dependencies exist; the public site remains untouched by this scaffold. Docker is not installed, so PostgreSQL was not started and the Admin UI has not been run. `npm install` reported 11 dependency vulnerabilities (including 1 critical); `npm audit --omit=dev` reported 9 (5 moderate, 4 high), including transitive `esbuild`, `happy-dom`, and `sharp` findings. No automatic/force audit fix was applied because npm's suggested path included a Payload package downgrade and one finding had no fix. No tests or build were run.
- **Next:** Choose/install local Docker or provide a PostgreSQL host; review dependency advisories before production; then add role access rules and Trips/Departures schemas, connect the public read path, and implement validated persisted enquiry intake plus the protected lead inbox.
## 2026-12-13 — Coupon controls and supplied brand banner

- **Goal:** Make coupon ownership explicit in the admin proposal and replace the navbar text lockup with the owner-supplied adventure banner.
- **Why:** The owner specifically called out coupons as admin-managed and supplied the intended header graphic. The banner has a white background, while the site header uses a warm ivory surface; directly rendering it would look like a white rectangle and the fixed nav must remain consistent across mobile, tablet, and desktop.
- **Where:** `docs/admin-scope.md`, `docs/decisions.md`, `src/components/layout/Navbar.tsx`, and new `public/images/brand/musaafir-diaries-adventure-banner.png`.
- **Changes:** Expanded the CMS plan to make coupon code, title/copy, discount type/value, validity, applicability, display terms, and active visibility explicit. Kept checkout validation, stacking, and redemption enforcement deferred; Phase 1 coupons are manually honored only when approved. Copied the supplied 2172×724 banner into a dedicated brand-assets folder. Replaced the compass/text brand lockup with the image, added an accessible home-link label and descriptive image alt, and scaled it to 162px on mobile / 192px on larger widths. Retained the existing warm translucent header background and used multiply blending so the banner's white pixels visually merge with the warm header surface.
- **Why these choices:** Content and display settings belong in admin, but coupon execution requires a booking/payment flow. A dedicated `brand/` folder keeps identity assets separate from destination photography. The original navbar background remains unchanged, so the banner alone does not introduce a different background band at responsive breakpoints.
- **Outcome:** Browser check on `/policies` at mobile (390px viewport), tablet (1024px), and desktop (1440px): CSS viewport/page widths were 375/375, 1009/1009, and 1425/1425; navbar remained 65px tall and banner rendered at 162×54px on mobile and 192×64px on tablet/desktop. Accessibility snapshot shows the banner as the home-link image and no old text lockup. No tests or build were run.
- **Next:** Owner should review the banner at the shared browser size/crop and confirm coupon controls in the admin scope before CMS implementation.
## 2026-12-13 — Admin website content ownership proposal

- **Goal:** Start the admin phase by defining the code-owned versus admin-managed boundary before selecting/building backend integrations.
- **Why:** The owner redirected work from final frontend audit to the admin website and asked which data should be hardcoded versus editable. The existing Phase 1 execution plan already identifies trips, tiers, batches, destinations, diaries, settings, promotions, and leads as distinct content/operational areas, but CMS/database, staff roles, and approved launch material are not yet chosen.
- **Where:** Added `docs/admin-scope.md`; added proposed decision D-006 to `docs/decisions.md`.
- **Changes:** Drafted an ownership matrix by content area; proposed initial admin navigation; separated Phase 1 must-have controls, optional controls, code-owned behavior, and deferred capabilities; documented editorial safeguards for availability, offers, reviews, and policy publishing; specified a recommended end-to-end trip/batch/enquiry vertical slice and listed five unresolved owner decisions.
- **Why these choices:** Operational content should change without deployments, while templates, validation, pricing/display rules, and authorization remain governed in code. The proposed split avoids claiming that displayed discounts, manual seat counts, placeholder reviews, or draft policies have enforcement/approval behind them.
- **Outcome:** Planning artifact and decision-log proposal are ready for owner review. No CMS, database, authentication, admin UI, or lead persistence was implemented. No tests or build were run.
- **Next:** Confirm which launch data and staff roles are real, choose the admin/CMS and database/hosting owner, and decide whether the first vertical slice persists real enquiries or is a clearly labelled prototype.
## 2026-12-13 — Utility pages aligned with the journal theme

- **Goal:** Complete the restrained travel-journal visual pass across About, Contact, and Policies.
- **Why:** These remaining pages still used the earlier blue/red palette and generic page labels, while the homepage, tour pages, destination guide, and diary archive had moved to warm paper and ink details.
- **Where:** `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/policies/page.tsx`, and `src/components/shared/ContactWhatsAppButton.tsx`.
- **Changes:** Added the small rule-and-eyebrow treatment to About, Contact, and Policies headings; used the shared pine/terracotta/linen tokens for page sections, buttons, and warm paper cards; added a short “Route note · Tirthan Valley” caption to the About photo; retained the contact sample-data warning and policy draft notice without changing their meaning.
- **Why these choices:** Shared palette and labels provide continuity, while the contact action remains prominent and policy/contact placeholders remain unmistakable. No decorative paper texture was added behind dense body copy.
- **Outcome:** Checked `/about`, `/contact`, and `/policies` at a 390px viewport (375px CSS width). Each rendered with a 375px page width and no horizontal overflow. Confirmed the policy draft notice and contact sample warning remain visible in their accessibility snapshots. No tests or build were run.
- **Next:** The front-end pages now share the journal language. Next useful step: one full visual/content audit across routes, correct any inconsistent sample data and false claims, then move to the backend only after frontend sign-off.
## 2026-12-13 — Journal styling across trip index and destination guide

- **Goal:** Extend the established journal-inspired hierarchy and visual details to the group-tour listing and destination pages.
- **Why:** The owner asked to apply the visual direction across the site. These pages should feel part of the same brand while making practical choices (region, duration, month, price, dates, and trip links) quick to understand.
- **Where:** `src/app/trips/page.tsx`, `src/components/trips/TripsExplorer.tsx`, `src/components/trips/TripCard.tsx`, and `src/app/destinations/page.tsx`.
- **Changes:** Reframed the trips intro as a trip index and simplified its explanation of the fixed-date group product. Restyled the filter panel and trip cards with the warm paper surface and restrained terracotta top rule; added a live count of matching packages. Reworked the destinations intro as an India field guide, assigned each region a small numbered “Region note” label, clarified the region name beneath the destination title, and used the same subtle warm card surface.
- **Why these choices:** The journal cues are limited to labels, card edges, and the destinations guide. Filter controls, package information, seasons, itinerary counts, and calls to action retain familiar, functional treatments.
- **Outcome:** Checked the trip index at a 390px viewport (375px CSS width): page width remained 375px, all seven current packages were counted, and the first card fit within its 343px content area. Checked all five destination sections at the same viewport: each measured 343px wide and stayed within the 375px page. No tests or build were run.
- **Next:** Review remaining utility pages (About, Contact, Policies) for consistent section labels, then complete a cross-page visual pass. Replace sample batch dates, offer examples, and placeholder business details before backend integration.
## 2026-12-13 — Trip detail hierarchy and journal cues

- **Goal:** Make an individual group-tour page easier to scan and give it a restrained travel-journal character.
- **Why:** The trip detail is where a visitor checks whether a fixed-date package fits. The original mobile reading order put the complete itinerary, inclusions, reviews, and FAQs before price or enquiry actions; photos also had no editorial context.
- **Where:** `src/app/trips/[slug]/page.tsx`, `src/components/trips/TripDetailClient.tsx`, and `src/components/trips/ItineraryAccordion.tsx`.
- **Changes:** Added a “Trip journal / destination” label above the package metadata and a small route-collection caption below the gallery. Reordered the responsive detail grid so the enquiry/price card appears immediately after photos on mobile, while it stays in the sticky right column on desktop. Gave the enquiry card a warm paper surface and restrained ink rule, added the selected departure to its compact summary, and made the full enquiry form expand only when requested. The mobile sticky enquiry action opens that form. Renamed the overview and itinerary headings in plain editorial language and restyled day numbers as small journal-entry markers.
- **Why these choices:** The date and per-person price remain visible without making visitors scroll through every detail; travellers can still inspect the full route, then choose to reveal the form. CSS order preserves the established left-content/right-booking layout at desktop widths. Journal details frame the trip without obscuring functional decisions.
- **Outcome:** Viewed Tirthan & Jibhi at a 390px viewport (375px CSS width) and a 1440px viewport (1425px CSS width). No horizontal overflow at either size; mobile price/enquiry card starts below the photo gallery and its collapsed height is about 405px instead of exposing the entire multi-field form immediately. Confirmed the form opens from its button, and desktop content (712px) and booking card (336px) appear in separate aligned columns. No tests or build were run. The local dev page reported an existing Next.js URL-data/instant-shell warning for the dynamic trip route while rendering; this UI change did not address that framework warning.
- **Next:** Continue with the trips listing page, then destinations; later review sample dates, offer details, and legal/contact placeholders before backend work.
## 2026-12-13 — Subtle travel-journal visual language

- **Goal:** Carry the “Diaries” name into the visual system without making practical tour browsing look like a novelty notebook.
- **Why:** The owner chose a diary-inspired theme. The site must still make group packages, dates, and booking actions easy to scan, so the journal cues belong primarily in editorial labels and story surfaces.
- **Where:** `src/components/shared/SectionHeading.tsx`, `src/components/home/DiariesPreview.tsx`, and `src/app/diaries/page.tsx`.
- **Changes:** Added a small ink-like rule before section eyebrow labels across the site; restyled story cards with a warm paper surface and restrained terracotta top rule; presented story categories as field-note labels; displayed publication month/date as semantic `<time>` elements in the homepage preview and journal archive.
- **Why these choices:** The typography and warm palette already suit an editorial travel journal. A few repeated journal cues create brand continuity while leaving trip pricing, itinerary data, and calls to action clean and functional. Dates add a credible journal detail using existing sample metadata rather than invented content.
- **Outcome:** Reloaded the homepage in the local browser and confirmed the story cards show category, publication month, reading time, and author. The shared section heading remains clear on other content sections. No tests or build were run.
- **Next:** If this visual direction feels right, extend the same editorial labels to trip detail photo captions and destination narratives in the next design pass.
## 2026-12-13 — Mobile homepage sizing and copy pass

- **Goal:** Fix phone-width button/card overflow, reduce visual weight from long copy and tall images, and keep swipe cues usable.
- **Why:** A 390px device viewport rendered at 375px content width showed the hero buttons and cards extending beyond the viewport because the grid's implicit minimum width was being set by its horizontal swipe rail. This made controls appear oversized and clipped; repeated explanatory text also competed with the trip visuals.
- **Where:** `src/components/home/HeroSection.tsx`, `src/components/home/HowGroupToursWork.tsx`, `src/components/trips/TripCard.tsx`, and `src/components/home/DestinationsGrid.tsx`.
- **Changes:** Constrained the hero grid and its children to `min-w-0`, kept mobile hero actions compact and content-sized, reduced the mobile headline scale, and shortened the hero explanation. Condensed the three process descriptions and section intro, and simplified the note about private/custom tours. Changed trip and destination card photos to a 16:10 crop to reduce vertical scrolling while keeping the images prominent.
- **Why these choices:** Buttons retain readable labels and touch height instead of shrinking below usability; horizontal rails remain swipeable and deliberately reveal the next card. Shorter copy preserves the key product facts while letting photos and package details carry the page.
- **Outcome:** Checked the homepage at a 390px viewport (375px CSS content width). Page width equals viewport width; hero buttons measure 232px and 195px and stay inside the viewport; the first sample card measures 288px and the next card peeks in. Trip images measure 326×204px. No tests or build were run.
- **Next:** Continue responsive review on the inner pages as they are designed; backend remains deferred.
# Musaafir Diaries â€” work log

## 2026-12-13 â€” Added About, Contact, and Policies pages

- **Goal:** Create the remaining public information pages and connect them through the shared navigation/footer.
- **Why:** The owner asked to build the other public pages after the homepage; the Phase 1 sitemap includes About, Contact, and Policies.
- **Where:** Added src/app/about/page.tsx, src/app/contact/page.tsx, src/app/policies/page.tsx, and src/components/shared/ContactWhatsAppButton.tsx. Updated src/components/layout/Navbar.tsx and src/components/layout/Footer.tsx.
- **Changes:** About explains the fixed-date, pre-planned group-tour model and what is organized. Contact provides a WhatsApp enquiry action and labels phone/email/address as sample details. Policies provides privacy/consent, terms, and cancellation sections with a clear draft notice rather than invented legal rules. Added page metadata and connected nav/footer links.
- **Why these choices:** The pages align with the stated product model while avoiding false company history, unverified contact claims, and fabricated policy terms.
- **Outcome:** Opened all three routes in the local browser. Page titles and primary content rendered; policies visibly show that copy remains draft. No tests or build were run.
- **Next:** Replace the sample contact details and add owner-approved policy wording before launch; backend remains deferred.

## 2026-12-13 â€” Clarified the group-tour model

- **Goal:** Make it immediately clear what the company sells and how a customer joins.
- **Why:** The owner clarified that Musaafir Diaries offers only pre-planned group tour packages, not private or custom tours.
- **Where:** src/components/home/HeroSection.tsx, new src/components/home/HowGroupToursWork.tsx, src/app/page.tsx, src/components/layout/Navbar.tsx, src/components/shared/AnnouncementBar.tsx, and src/components/home/UpcomingBatchesStrip.tsx.
- **Changes:** Rewrote the hero around â€œGroup tours, planned before you goâ€; added a plain-language explanation of fixed dates, small groups, and arranged trip logistics; added a three-step â€œPick a package / Join a date / We handle the planâ€ section; explicitly stated that private/custom itineraries are not offered; updated navigation and departure labels to use clearer language.
- **Why these choices:** Visitors see the product definition and joining process before offer promotions and trip cards. Specific terms like â€œgroup tour packagesâ€ and â€œfixed departure datesâ€ reduce ambiguity.
- **Outcome:** Reloaded the homepage; the browser snapshot showed the new headline, CTA, process steps, no-private/custom-tour statement, and clearer fixed-date labels. No tests or build were run.
- **Next:** Continue frontend review with sample content; backend remains deferred until homepage design approval.

## 2026-12-13 â€” Full-bleed homepage hero

- **Goal:** Put the landscape image behind the opening homepage message.
- **Why:** The owner approved the recommendation to use a full-width scenic hero image as the public-facing first impression.
- **Where:** src/components/home/HeroSection.tsx.
- **Changes:** Replaced the split text/image hero with the existing Himalayan road photo as a full-bleed background, added layered dark gradients for text contrast, changed the headline/CTA styling to stay legible over the photo, and kept the sample journey cards on separate high-contrast surfaces. The card rail remains horizontal on narrow screens and becomes a stacked foreground feature on desktop.
- **Why these choices:** The Phase 1 design brief calls for real trip scenery in the hero and warns against putting scenery behind itinerary, pricing, or form content. The image is limited to the hero; offer and content cards retain solid surfaces.
- **Outcome:** Reloaded the homepage; its accessibility snapshot showed the hero headline, calls to action, sample cards, offer showcase, and departures content. No tests or build were run.
- **Next:** Review the new hero visually and adjust the crop/contrast if needed; backend remains deferred.

## 2026-12-13 â€” Prominent multi-offer showcase

- **Goal:** Make offers more visible on the homepage and provide a layout for multiple promotions.
- **Why:** The owner asked for more than the current narrow announcement-bar offer.
- **Where:** Added src/components/home/OffersShowcase.tsx and placed it immediately after the hero in src/app/page.tsx.
- **Changes:** Added three colorful, swipeable offer cards with distinct sample codes, values, benefit copy, and links to trips; added a section heading, swipe cue, and an explicit â€œOffer previews Â· sample contentâ€ disclosure. Kept the announcement bar as a compact single-offer highlight.
- **Why these choices:** The main section gives offers enough visual weight to notice; a card rail accommodates several offers on mobile without shrinking them, while the sample notice avoids suggesting these example promotions are active or enforceable.
- **Outcome:** Local homepage snapshot showed the new offer section, all three sample offers, swipe cue, and trip links. No tests or build were run.
- **Next:** Owner can replace the sample offers/copy with approved live promotion details; backend offer administration remains deferred.

## 2026-12-13 â€” Swipeable featured journeys

- **Goal:** Make the featured â€œExplore all journeysâ€ cards swipeable as requested.
- **Why:** The homepage should show an obvious continuation of the journey cards on touch devices instead of stopping at a fixed grid.
- **Where:** src/app/page.tsx.
- **Changes:** Replaced the featured trip grid with a horizontally scrolling, snap-aligned card rail; sized cards so the next one peeks into view; added a â€œSwipe to exploreâ€ hint and an accessible labeled scroll region. The â€œExplore all journeysâ€ link remains available to open the full trips listing.
- **Outcome:** The local page returned HTTP 200 and its accessibility snapshot showed the swipe cue and featured journey scroll region. No tests or build were run.
- **Next:** Continue homepage visual review; backend remains deferred until design approval.

## 2026-12-13 â€” Swipeable sample cards

- **Goal:** Remove the â€œThoughtful journeys, made togetherâ€ hero eyebrow and make the sample-journey and example-departure areas hint at horizontal browsing.
- **Why:** The owner asked for swipeable card rows with the next card visibly peeking in from behind, so visitors recognize there is more to explore.
- **Where:** src/components/home/HeroSection.tsx and src/components/home/UpcomingBatchesStrip.tsx.
- **Changes:** Removed the eyebrow pill; made two sample journey cards a horizontally scrollable, snap-aligned row over the hero image; converted the example departures grid into a touch/keyboard-scrollable snap rail with cards sized to reveal the next card; added â€œSwipe to explore/see moreâ€ cues and accessible region labels.
- **Outcome:** Restarted the local preview after its tab hit a browser error; the page rendered again and its accessibility snapshot confirmed both sample cards, both swipe cues, and both horizontal regions. No tests or build were run.
- **Next:** Continue homepage visual review; backend remains deferred until design approval.

## 2026-12-13 â€” Homepage frontend, first design pass

- **Goal:** Improve the public homepage as the brand's first impression, using example data only.
- **Why:** The owner explicitly requested that homepage design precede backend work.
- **Guidance reviewed:** Installed Next.js App Router layouts/pages, Server and Client Components, images, and CSS guides under node_modules/next/dist/docs/app/getting-started/.
- **Changes:** Rebuilt src/components/home/HeroSection.tsx with an editorial headline, local landscape image, red/yellow/blue brand accents, journey CTA, WhatsApp CTA, and a clearly marked sample journey card. Updated src/app/page.tsx metadata and sample copy; marked the departures strip as examples; updated src/components/home/UpcomingBatchesStrip.tsx anchor and sample wording; rethemed shared navigation accents in src/components/layout/Navbar.tsx; marked the announcement as a sample offer in src/components/shared/AnnouncementBar.tsx.
- **Why these choices:** The supplied plan defines a warm off-white base with stamp red, milestone yellow, and world-map blue; its homepage priorities include scenery, group-trip discovery, and quick access to departures.
- **Additional integrity adjustment:** Removed sample testimonials from the homepage so invented quotes are not presented as verified social proof; added an optional rating switch to src/components/trips/TripCard.tsx and hid ratings on homepage cards.
- **Outcome:** Opened the local homepage at http://localhost:3000/; its browser accessibility snapshot showed the new hero, CTAs, sample journey card, and example departures. No test suite or build was run.
- **Next:** Continue visual refinement of remaining homepage sections, review mobile/desktop presentation, then stop for design approval before backend work.

Newest work-log entries appear first. Add entries as work happens; do not backfill assumptions as facts. For the expected entry format, see [the execution plan](./phase-1-execution-plan.md#7-logging-standard).

## 2026-12-13 â€” Initial repository and scope review

- **Goal:** Establish what exists before planning the Phase 1 cut.
- **Why:** The source plan's 10â€“12-week scope must be mapped against the current prototype before promising a three-day result.
- **Where inspected:** `AGENTS.md`, `package.json`, `README.md`, `src/app/`, `src/components/`, `src/data/`, `src/types/cms.ts`, `src/lib/queries.ts`.
- **Findings:** Next.js 16.5.1 / React 19 project; public Home, Trips, Trip Detail, Destinations, and Diaries routes; sample content and settings read from local TypeScript modules; a client-side WhatsApp form/handoff exists. Initial inventory found no CMS/database/auth provider, About/Contact/Policies route, persisted lead endpoint/pipeline, team alert integration, analytics/consent integration, or operations configuration evidence.
- **Plan:** Treat current public UI as a prototype, not completed CMS or lead behavior. Write a traceable scope cut and require evidence before marking a requirement done.
- **Outcome:** Created `docs/phase-1-execution-plan.md`, `docs/decisions.md`, and this log. No application code changed.
- **Next:** Get owner decisions/access for CMS, database/hosting, content, team roles, alerts, domain, consent/policy text, and exact three-day deployment target. Before application code changes, read relevant installed Next.js documentation as required by `AGENTS.md`.








## 2026-12-14 — Exclude admin portal from public-site push

- **Goal:** Keep the separate admin portal out of the public-site repository push and diagnose why the provided Git commands fail in PowerShell.
- **Why:** The owner specified that the admin portal folder should not be pushed with the current public-site work. PowerShell reported `git` not recognized.
- **Where:** Added `/admin/` to the root `.gitignore`.
- **Changes:** Confirmed this workspace has no `.git` directory and no Git executable in the standard installation paths; the earlier user-scoped winget installer reached an elevation prompt and was cancelled. Added a root ignore rule for the entire admin app directory so normal `git add -A` will not stage it.
- **Outcome:** The admin folder is excluded by the root ignore rule. No repository was initialized, no remote added, no files staged or committed, and nothing was pushed because Git is unavailable. No tests or build were run.
- **Next:** Install Git for Windows or use an available GitHub Desktop workflow, reopen PowerShell, verify `git --version`, then initialize and push the public-site repo. Review ignored/untracked files before staging.


