# Admin website — content ownership proposal

**Status:** Proposed for owner review; no admin/backend code has been started.

## Product rule

Use the admin website for information that changes during normal tour operations. Keep the public-site design system, reusable page templates, validation, and business rules in application code. Editors should change content and operational values without changing how the site behaves.

## Proposed ownership split

| Content or behavior | Proposed owner | Admin controls | Keep in code |
|---|---|---|---|
| Public page structure and visual identity | Engineering | None in the first cut | Routes, page layouts, design tokens, responsive behavior, shared components, navigation structure |
| Homepage content | Content editor | Hero wording/photo, featured trip order, selected destination/story slots, approved announcement | Section layout, swipe behavior, responsive rules, labels that identify sample/live state |
| Trips/packages | Content editor | Draft/publish/archive/seasonal-waitlist state; title, copy, destination, photos, duration, difficulty, group size, highlights, itinerary days, pickup points, inclusions, exclusions, FAQs, SEO title/description | Slug validation, required-field rules, rendering, status rules, price/date formatting |
| Price tiers | Owner or operations | Room type, pickup city, current amount, optional comparison price, early-bird label, starting-price choice | Currency formatting and calculations; no checkout/payment or automatic discount enforcement in Phase 1 |
| Departure batches | Operations | Dates, trip link, status, manual seat capacity/availability notes, captain, optional tier price overrides | Date/status validation, display behavior. Do not auto-decrement seats before a real booking/inventory system exists |
| Destinations | Content editor | Name, region, description, tagline, season, ideal-for text, image, display order | Destination route/filter behavior and card layout |
| Diaries/stories | Content editor | Draft/publish, title, excerpt, category, author, date, cover image, body, related trip, SEO | Archive/article templates and reading-time calculation unless editorially overridden |
| Offers, coupons, announcement bar | Owner or marketing editor | Coupon code, title/banner copy, flat or percent discount value, validity window, applicable trips, display terms, active/visible toggle | Display/validation rules. Phase 1 may configure/display a coupon only when staff can honor it manually; no checkout validation, stacking rules, redemption tracking, or payment enforcement until a booking flow exists |
| Reviews/testimonials | Owner/editor with approval | Add/edit/hide real, consented reviews and source context | Display layout. Do not publish the current example reviews as verified evidence |
| Shared FAQs and inclusions/exclusions | Content editor | Shared defaults and trip-specific overrides | Fallback/override behavior and validation |
| Contact/social information | Owner | Phone, WhatsApp number, email, social links, office details | Link formatting, validation and safe fallbacks. Replace current sample values before launch |
| Policies | Owner; legal wording supplied/reviewed externally | Draft and publish approved policy text; record effective date/version | Consent capture, retention/deletion behavior and policy-version recording. Admin publishing does not constitute legal approval |
| Enquiries/leads | Sales/operations | View, filter, assign, update status, add internal notes; basic export only if approved | Server-side validation, consent/version capture, reference generation, attribution capture, authorization and retention controls |
| Admin security and permissions | Engineering/owner | Manage staff accounts and permitted role assignment | Authentication enforcement, authorization checks, audit/security controls; never a client-side-only gate |

## First admin navigation proposal

1. **Overview** — counts of new enquiries, upcoming departures, and drafts needing attention; avoid analytics promises until tracking exists.
2. **Trips** — package list, editor, preview, publish state.
3. **Departures** — date/status/availability table linked to trips and tiers.
4. **Enquiries** — minimal lead inbox with status, assignment, notes, and trip/batch context.
5. **Destinations** — destination copy, imagery, and ordering.
6. **Diaries** — story drafts and publication.
7. **Promotions & coupons** — offer/coupon copy, code, value/type, applicability, valid dates, explicit visibility, and a clear display-only/manual-honor state until redemption is implemented.
8. **Site content & settings** — homepage copy/featured content, shared FAQs, contact details, and approved policy documents.

## Recommended Phase 1 build boundary

### Must be editable without code

- At least one complete trip package, its structured price tiers, and its scheduled departures.
- Destination descriptions and images used by the public pages.
- Diary posts used in the archive and homepage preview.
- Contact details and shared FAQ/inclusion defaults.
- Enquiries persisted to a protected store and visible in a simple staff inbox; otherwise the site must not say an enquiry was received or saved.

### Include if the core path is stable

- Homepage hero/featured content and announcement copy.
- Offers/coupons, verified testimonials, and policies, with owner approval before publishing. Coupon redemption remains manual until a booking flow exists.
- Lead assignment, filters, notes, and a constrained export.

### Keep hardcoded or defer

- Design system, public route/page templates, component layouts, form validation rules, price/date formatting, access-control enforcement, and data model invariants.
- Payments, seat reservation/deduction, customer accounts, invoices, automated coupon redemption/stacking rules, automated PDF generation, bulk calendar tools, scheduled publishing, WhatsApp API/inbound sync, advanced CRM, and automated marketing analytics are later-phase work.
- Security/operations such as backups, monitoring, rate limiting, 2FA, retention/deletion operations, and production email/alert delivery require explicit implementation and verification; they are not delivered merely by adding CMS fields.

## Editorial safeguards

- Keep draft, published, seasonal-waitlist, sold-out, and closed states distinct.
- Draft edits should preview without changing public content; publish should be an explicit action.
- Promotions and coupon details are admin-managed, but redemption is not enforced in Phase 1; show only owner-approved offers staff can honor manually. Seat counts are manually maintained until inventory exists.
- Reviews require permission and verification; placeholder reviews remain hidden or visibly sample-only.
- Policy publication requires owner-approved wording and effective-date/version metadata.
- Record editor and timestamps for content changes where the selected CMS supports it; do not put private lead data in work logs.

## Decisions still needed before implementing the admin

1. Which CMS/admin stack and database will be used, and who owns hosting/billing?
2. Who will use the admin on day one (owner only, or named editors/operations/sales staff)?
3. Is the first demo expected to persist real enquiries, or should it remain a content-only admin prototype until provider credentials are ready?
4. Which launch trips, prices, dates, photos, contact details, and policy text are approved source material?
5. Should homepage copy, promotions, and testimonials be editable in the first admin cut, or should the first vertical slice focus on trips, departures, and leads?

**Recommendation:** Build one end-to-end vertical slice first: admin edits a trip and its departure; the public trip page reads that saved data; an enquiry is validated and persisted; staff can see the lead with its trip/departure context. Add the remaining content collections only after that source of truth is proven.
