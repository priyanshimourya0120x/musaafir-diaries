# Musaafir Diaries Admin Portal

**Status:** Standalone Payload/Next.js scaffold created in `admin/` and dependencies installed. PostgreSQL is configured, but a database server is not available on this machine and no trip/departure/lead collections have been added yet.

## Recommended stack

- **Admin/CMS:** Payload CMS 3.96.0 in a standalone Next.js app in this `admin/` folder.
- **Database:** PostgreSQL. Use a local development database first; select a managed PostgreSQL host before deployment.
- **Public site:** Keep the existing Next.js site at the repository root. It reads published content from the admin app's read-only REST API.
- **Lead intake:** The public site sends enquiries to a server-side endpoint; that endpoint validates input and writes to the admin app using a server-only, least-privilege credential. The browser never receives this credential.
- **Media:** Use local development uploads first; select persistent object storage before production deployment.
- **Runtime:** This machine's Node.js `v26.13.1` and the public site's Next.js `16.5.1` are within Payload's current documented supported ranges. Pin compatible Payload packages to one exact version when scaffolding.

## Local application boundaries

| App | Folder | Local URL | Responsibility |
|---|---|---|---|
| Public website | repository root | `http://localhost:3000` | Public pages, trip discovery, enquiry form, server-side lead intake |
| Admin/CMS | `admin/` | `http://localhost:3001/admin` | Authenticated content editing, media, users/roles, lead inbox, REST API |

Production can use the primary site domain and a protected admin subdomain. Do not publish the admin interface or production credentials before access rules and deployment protections are configured.

## First data collections

1. **Users** — authenticated admin users with `owner`, `editor`, or `operations` roles.
2. **Trips** — packages, itinerary, price tiers, media, pickup points, visibility and SEO fields.
3. **Departures** — dates, trip relation, status, manually maintained seats/notes, captain and price overrides.
4. **Destinations** — editorial copy, seasons, image and ordering.
5. **Diaries** — authored posts and publication state.
6. **Promotions/Coupons** — code, discount type/value, applicability, dates, terms and visibility. Phase 1 only displays owner-approved offers that staff can honor manually; no checkout redemption enforcement.
7. **Enquiries** — contact details, consent/version/time, reference, trip/departure, attribution, status, assignee and internal notes. Public users may not read, list, update or delete this collection.
8. **Globals** — site contact settings, homepage content and shared FAQ/inclusion defaults.
9. **Media** — uploaded and alt-texted images.

## Setup sequence

1. Confirm the proposed stack and first admin users/roles.
2. **Done:** scaffold a Payload + Next.js app here and pin compatible Payload packages; the starter includes auth-enabled Users and Media collections.
3. **Done:** add the PostgreSQL adapter, a local Compose profile, a 3001 dev port, and ignored local environment configuration. Docker is not installed here, so Postgres is not running.
4. Connect local/managed PostgreSQL; create owner/editor/operations access rules before adding operational data.
5. Implement Trips and Departures, seed approved example content, and verify draft/published/seasonal states through the public REST API.
6. Connect the public trip pages to published CMS content; keep admin credentials server-side.
7. Implement validated lead intake, consent/attribution capture, restricted lead creation, and a protected staff inbox.
8. Add destinations, diaries, promotions/coupons, shared settings, and persistent media as the core vertical slice stabilizes.
9. Choose production database/media hosting, configure domains/secrets, backups, rate limits, monitoring, and policy-approved retention before launch.

## First end-to-end acceptance slice

- An authorized editor creates and publishes a trip plus a departure without changing source files.
- The public trip page displays that saved itinerary, date, and price.
- A visitor submits a valid enquiry; invalid input is rejected server-side.
- The enquiry is saved before the WhatsApp handoff and appears only in the authorized admin lead inbox.
- Draft records are not publicly readable; unpublished coupons, private lead data, and admin credentials are not exposed through public APIs.

## Not in the first backend slice

Payment processing, automatic seat deduction/reservation, coupon redemption/stacking, customer accounts, invoice generation, WhatsApp Business API/inbound sync, automated PDF itineraries, bulk publishing tools, and production analytics integrations.
