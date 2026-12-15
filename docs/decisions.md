# Musaafir Diaries — decision log

## D-007 — Proposed separate Payload admin app with PostgreSQL

- **Status:** Proposed implementation direction; owner confirmation pending for provider/account choices.
- **Date:** 2026-12-13.
- **Context:** The owner asked to begin the admin portal in a separate project folder and start backend planning.
- **Decision proposed:** Keep the existing public site at the repository root and create a standalone Next.js + Payload CMS app in `admin/`, backed by PostgreSQL. The public site reads published CMS content; a server-side intake endpoint validates and persists enquiries without exposing privileged credentials to browsers.
- **Why:** Payload supplies a structured content admin and API, supports a separate Next.js app, and the installed Node/Next versions are in its current documented support ranges. PostgreSQL fits relational trips, tiers, departures, and lead relationships. A separate folder and local port keep admin development distinct from the existing public application.
- **Consequences:** Setup sequence and first data collections are documented in [the admin portal README](../admin/README.md). A starter app and Postgres adapter are now scaffolded, but no database server is running and no trip/departure/lead collections are implemented. Docker is unavailable locally; managed database/media hosting, production domains, staff identities, and production secret provisioning remain open.
- **Revisit when:** The owner confirms the stack direction and day-one admin users; then scaffold locally and prove Trips → Departures → public display → persisted enquiry.

## D-006 — Proposed admin/content ownership boundary

- **Status:** Proposed for owner review; no admin/backend code started.
- **Date:** 2026-12-13.
- **Context:** The owner asked to begin planning the admin website and decide which information remains hardcoded versus managed from the admin.
- **Decision proposed:** Keep visual design, page templates, validation, business rules, and security enforcement in code. Make operational/editorial content admin-managed: trips, tiers, departures, destinations, diaries, selected homepage content, contact/settings, shared FAQs, coupon/promotion configuration, approved reviews/policies, and persisted enquiries.
- **Why:** Operations should be able to update content without code changes, while application behavior remains consistent and protected. Price/coupon display, manual seat counts, sample data, and unapproved policy text must not imply payment, inventory enforcement, or legal approval.
- **Consequences:** The detailed collection-by-collection split and first admin navigation are in [the admin scope proposal](./admin-scope.md). CMS/database choice, first users/roles, launch content, and whether the first slice persists real enquiries remain undecided. Proposed vertical slice: edit a trip and batch, render that data publicly, persist an enquiry, and expose it in a protected staff inbox.
- **Revisit when:** The owner confirms priorities, staff access, data source, and CMS/hosting preference.

## D-005 — Add remaining public pages as frontend-only routes

- **Status:** Accepted; explicit user direction.
- **Date:** 2026-12-13.
- **Context:** The owner asked to start creating the other public pages after the homepage and clarified that the company only sells pre-planned group tour packages.
- **Decision:** Add About, Contact, and Policies pages using example data and the established visual system; link them from navigation and footer. About must state the fixed-date group-only format. Contact sample details must be disclosed. Policy copy must remain a clearly marked placeholder until approved wording is supplied.
- **Why:** These pages are part of the Phase 1 public sitemap and help customers understand the company, reach the team, and find policy information.
- **Consequences:** No backend, lead storage, CMS, or legal policy text is added in this step. Replace sample contact details and add approved policy copy before launch.
- **Revisit when:** Owner verifies contact information and supplies approved policy wording, or authorizes backend work.

## D-004 — Homepage frontend precedes backend implementation

- **Status:** Accepted; explicit user direction.
- **Date:** 2026-12-13.
- **Context:** The owner asked to focus on the first/public homepage, use example data for now, and begin backend work only after homepage design is complete.
- **Decision:** Keep active implementation frontend-only. Use current local example data and visibly label sample schedules/offers. Do not add CMS, database, persistence, lead API, authentication, or backend integrations during homepage design.
- **Why:** The homepage is the company's public face and its design should be settled before wiring data/admin architecture to it.
- **Consequences:** The three-day full Phase 1 plan is not the same as the current homepage task. Backend discovery starts after homepage design approval. Sample ratings/reviews/dates/prices must not be presented as verified social proof or live inventory.
- **Revisit when:** The owner says homepage design is complete and authorizes the backend phase.

Record decisions that change product behavior, architecture, security, scope, or delivery. Proposed decisions are not accepted until the owner confirms them. See [the execution plan](./phase-1-execution-plan.md) for requirement mapping and rationale.

## D-001 — Three-day delivery is an MVP cut, not full Phase 1

- **Status:** Proposed; owner confirmation needed.
- **Date:** 2026-12-13.
- **Context:** The Phase 1 planning document itself schedules discovery/foundations, schema, design, CMS/public site, leads, SEO/analytics, and launch over weeks 1–12. The full definition of done includes non-technical content management, a persisted/attributed lead pipeline, and launch operations.
- **Decision proposed:** Use the next three focused implementation days to deliver a demonstrable, end-to-end MVP vertical slice and maintain a production-launch gap list. Do not claim the entire 10–12-week plan is production-complete.
- **Why:** A compressed promise without service credentials, content, policy approvals, or infrastructure choices would conceal incomplete critical paths and create a misleading launch state.
- **Alternatives considered:** (1) promise all Phase 1 requirements in three days; rejected as not credible with current repository/service state. (2) stop until all open questions are answered; rejected because local audit and documentation can proceed while answers are gathered.
- **Consequences:** Owner must approve included/excluded scope. CMS/provider and production readiness remain explicit gates. Requirements not completed in the cut remain visible with reasons and owners.
- **Revisit when:** Owner defines the exact three-day window, acceptance target, budget, service access, and launch priority.

## D-002 — Current hardcoded content is prototype data, not verified production data

- **Status:** Accepted as an implementation constraint; content verification pending.
- **Date:** 2026-12-13.
- **Context:** Trips, dates, pricing, reviews, contact details, and settings are currently represented in local source modules.
- **Decision:** Do not treat these values as operationally verified or use them as proof of CMS control. Mark/replace them against an owner-approved content source before production launch.
- **Why:** Incorrect travel prices, availability, contact information, or policies are materially harmful; prototype content can be illustrative.
- **Consequences:** Content owner must provide verified source material. A static-data demo fallback, if needed, must be labelled as such.
- **Revisit when:** Approved content inventory and CMS are available.

## D-003 — Next.js documentation must be checked before application code changes

- **Status:** Required by repository instruction.
- **Date:** 2026-12-13.
- **Context:** `AGENTS.md` warns that installed Next.js conventions may have breaking differences.
- **Decision:** Before editing application code, inspect the relevant guide under `node_modules/next/dist/docs/` and follow installed-version guidance.
- **Why:** Avoid implementing against obsolete conventions.
- **Consequences:** Documentation-only planning may proceed; application implementation waits until the relevant guide is read.
- **Revisit when:** Each new class of Next.js API or feature is introduced.
