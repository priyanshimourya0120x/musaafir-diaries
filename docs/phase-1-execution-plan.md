# Musaafir Diaries — Phase 1 execution plan

> **Active scope update (2026-12-13):** The owner initially requested a public frontend with example data and backend deferred. The public pages and responsive/journal design are now in place; the owner has redirected work to a separate admin portal and backend. The admin/CMS direction is proposed in `admin/README.md` and D-007, pending owner confirmation of provider/accounts. This update supersedes the earlier frontend-only focus; the execution plan below remains a proposed MVP path, not proof of completed backend work.

**Status:** Working plan; validate the three-day cut with the owner before treating it as a launch commitment.  
**Source of truth:** `Musaafir Diaries: Website Plan, Phase 1` (pasted text attachment, draft for team review).  
**Working window:** Three focused implementation days; exact dates and daily availability are not yet specified.  
**Related records:** [Work log](./work-log.md), [Decision log](./decisions.md).

## 1. Executive assessment

The source plan describes a 10–12-week launch, not a three-day build. Its definition of done requires an admin user to create and publish trips, tiers, batches, banners, and diaries; visitors to browse dates/prices and submit enquiries; leads to be saved and attributed in an admin pipeline; and operational infrastructure for security, policy, SEO, analytics, notifications, backups, and cache invalidation.

The current repository is a polished frontend prototype with locally hardcoded sample content. It has public home, trips, trip detail, destinations, and diaries routes and a WhatsApp handoff UI. It does **not** currently provide Payload CMS, a database, authentication/roles, a lead API or persisted pipeline, team alerts, About/Contact/Policies pages, consent management, production analytics, or the launch operations described in the plan. Therefore:

- **Do not represent all of Phase 1 as complete in three days.** That would require selecting/configuring external services, credentials, content, security and compliance decisions, and operational validation in addition to implementation.
- **Use the three days to deliver a coherent, demonstrable MVP vertical slice**, assuming the owner accepts the scope below and supplies decisions/access promptly.
- **Keep a production-launch gap list.** A three-day MVP is not production-ready merely because it builds or looks complete.

## 2. MVP cut proposed for three days

### Included, subject to service access and owner decisions

1. Public experience built on the existing Next.js app: home, trips, trip detail, destinations, and diaries; add only the minimum About, Contact, and policy surfaces required for the agreed demo/launch cut.
2. Data model and a single chosen source of truth for destinations, trips, tiered pricing, departure batches, seasonal status, shared defaults, reviews, diaries, banners, site settings, and leads.
3. CMS/admin proof of concept for the essential content path: staff can create/edit/publish a trip, price tiers, batches, and diary content without editing source files. Roles and polished bespoke lead/calendar UIs remain limited unless the chosen admin stack provides them directly and service setup is ready.
4. Enquiry vertical slice: collect name and phone plus consent; server-side validation; save lead with reference, trip/batch context, consent timestamp/version, landing page and available UTM/ad click attribution; then open WhatsApp with a prefilled message carrying the reference. Do not claim a lead is saved until persistence is implemented and verified.
5. Basic lead status/notes view if it fits the selected CMS schema and permissions. Owner-only export/audit logging, duplicate detection, alerts, email acknowledgements, and Turnstile are separate checklist items and are not silently implied by this basic slice.
6. Core metadata, sitemap/robots and clear technical hooks for analytics/cache invalidation where feasible. Actual GA4/Meta/Search Console setup requires account IDs, consent decisions, and production domain access.
7. A detailed implementation/decision/work log and a clear deferred/blocker register.

### Not promised in the three-day cut

- Full production-hardening of the complete 10–12-week plan.
- Payment, seat deduction, customer accounts, invoice generation, coupon enforcement, WhatsApp API or inbound-message sync (explicitly Phase 2 or fast-follow).
- Full role-based security, two-factor authentication, owner-only audited CSV export, full audit-log UI, duplicate detection, resilient multi-channel alert fallback, or tested database restore unless explicitly prioritized and fully provisioned.
- Bulk batch generation/calendar, scheduled publishing, automated PDF itineraries, a video pipeline, multilingual content, or custom sales/CRM workflows.
- Legal/compliance sign-off. Privacy, terms, refund/cancellation language and consent/data deletion behavior require owner/legal review, not invented placeholder assurances.

## 3. Day-by-day work plan

### Day 1 — Scope lock, technical proof, and foundation

**Goal:** Remove ambiguity and prove the risky architectural choice before broad implementation.

1. Convert each requirement in the source plan into a traceable checklist row: public site, CMS, collections, roles, lead flow, notifications, SEO/analytics/compliance, infrastructure/security, and launch operations.
2. Audit current routes/components/data against that checklist; distinguish implemented UI from real persisted behavior and mark sample/placeholder content.
3. Resolve the smallest set of owner decisions that gates architecture: launch trips/destinations and verified content; CMS/database/hosting preference and credentials; who needs admin access; WhatsApp/email/alert providers; domain/environment access; language choice; legal text owner.
4. Read the installed Next.js documentation relevant to the intended changes from `node_modules/next/dist/docs/` before changing application code, as required by `AGENTS.md`.
5. Prototype the selected CMS/data connection and one representative collection/route. Confirm local startup and deployment constraints before committing to the stack.
6. Record accepted scope, assumptions, decisions, blockers, and any scope changes in the logs.

**Exit criteria:** owner-approved three-day cut; chosen architecture; one end-to-end CMS/data proof or an explicit blocker and fallback; prioritized checklist with acceptance criteria. If credentials or a stack decision are unavailable, switch to a clearly labelled demo-only static-data MVP rather than implying CMS completion.

### Day 2 — Build the critical vertical slice

**Goal:** Make one path real end to end, then cover the highest-value public content flows.

1. Implement the agreed schemas and content access layer for trip, destination, batch, shared defaults, diary, site settings, and lead records.
2. Replace hardcoded reads along the priority public paths with the selected source of truth; preserve page/component contracts where reasonable.
3. Finish the mobile trip discovery path: trip list/filter, trip detail, date/status/price tiers, seasonal waitlist state, and WhatsApp call to action.
4. Implement enquiry persistence before WhatsApp handoff, including server-side validation and consent/attribution fields that are available.
5. Add the minimum content-admin workflow for staff and the simplest usable lead status view if the selected stack supports it inside scope.
6. Log changed paths and explain why each change is needed; explicitly log integrations that are mocked, unavailable, or deferred.

**Exit criteria:** a staff/editor can update at least one representative trip and batch in the agreed content system; a visitor can find a trip, see real configured dates/prices, submit an enquiry, and the lead is actually persisted with its reference before WhatsApp opens.

### Day 3 — Complete the cut, operational wiring, and handover

**Goal:** Make the chosen MVP honest, understandable, and reviewable.

1. Complete the remaining agreed public pages/content and essential metadata.
2. Wire only the notifications, analytics, consent, and cache behavior whose service accounts, copy, and production configuration are available; mark all remaining items as blockers/deferred.
3. Review authorization boundaries and lead data visibility for the implemented roles; document any security limitations that prevent production launch.
4. Perform the agreed manual acceptance walkthrough on representative mobile and desktop routes; inspect the enquiry record and WhatsApp handoff. Do not claim external integrations, backups, or delivery guarantees that were not verified.
5. Prepare handover: setup/configuration instructions, content entry notes, environment variables by name (never values), remaining launch checklist, known issues, and named owner decisions.
6. Update requirement statuses and close each work-log entry with evidence/outcome.

**Exit criteria:** all included acceptance criteria have evidence; every excluded or blocked source-plan item has a reason and next action; owner can distinguish demo/MVP status from production-launch readiness.

## 4. Requirement traceability and initial repository mapping

Status reflects inspection of the repository before implementation; **present UI is not evidence of production behavior**.

| Source-plan area | Current evidence | Initial status | MVP treatment |
|---|---|---|---|
| Home / trip list / trip detail / destinations / diaries | Routes in `src/app/`; UI components and local content in `src/components/` and `src/data/` | Partial: public prototype exists; content is local/hardcoded | Preserve and connect to agreed source of truth |
| About / Contact / Policies | No corresponding routes found in initial route inventory | Missing | Add only agreed minimum pages; legal wording supplied/reviewed by owner |
| CMS/admin and media library | No Payload dependency/schema or database integration found in initial package/repo inventory | Missing | Day 1 architecture proof; implement constrained content workflow if access permits |
| Trips, tiers, batches, seasonal visibility, shared defaults | Types and sample data exist under `src/types/` and `src/data/` | Partial: shape/prototype only; no admin persistence | Make CMS-controlled in the chosen MVP architecture |
| Banners/coupons/reviews | Some local settings/review/announcement data are present | Partial: display data, not admin-managed | Include in schema only if core content path is stable |
| Two-step lead capture and WhatsApp handoff | Client UI in `src/components/shared/WhatsAppModal.tsx` and trip detail flow | Partial: WhatsApp opens; no verified server persistence | Persist first, then handoff; capture source/consent |
| Lead pipeline, duplicate flag, manual add, role limits, CSV export logging | No lead backend/admin workflow found | Missing | Minimal status/notes only if time; rest deferred unless reprioritized |
| Email + Telegram/Slack alerts and acknowledgement | No integration found | Missing | Requires provider credentials and tested delivery; otherwise log as deferred |
| SEO | Some page metadata and Next image usage exist | Partial | Add essential technical SEO; richer schema/redirect behavior only if in cut |
| Analytics, cookie consent, event tracking | No production analytics/consent implementation found in initial inventory | Missing | Requires IDs, domain, consent policy; do not emit tracking before decision |
| Security / backups / monitoring / production environments | No evidence established by code inventory | Unverified / likely missing | Verify actual deployment setup; never infer from local app |
| Payments, inventory deduction, accounts, coupon enforcement | Plan explicitly assigns to Phase 2 | Out of scope | Do not implement in Phase 1 cut |
| Scheduled publishing, audit-log UI, bulk editing, PDF automation, WhatsApp API alerts | Plan assigns to weeks 13–14 fast-follow | Out of scope for launch cut | Defer |

## 5. Acceptance criteria for the proposed three-day MVP

These criteria become binding only after the owner accepts the cut and provides the required service access/content.

1. The agreed public route set loads and navigation is coherent on mobile and desktop.
2. Trip pricing is represented as structured tiers, and date/batch status is visible before enquiry.
3. Seasonal trips retain their URL and present the agreed waitlist experience rather than disappearing.
4. Staff can update the agreed representative content in the selected admin/data system without editing application source files.
5. A valid enquiry is persisted before WhatsApp is opened and includes reference, trip/batch context, consent version/time, and available attribution; invalid input is rejected server-side.
6. The WhatsApp message contains the same reference code and relevant trip context as the saved lead.
7. Page metadata and technical crawl surfaces match the agreed launch domain/configuration.
8. Every source-plan item not delivered is explicitly marked deferred/blocked, with owner/action and reason.

## 6. Decisions and external inputs needed early

The source plan lists open questions; these are schedule risks, not details to guess silently:

- Which trips/destinations launch, and which are highest priority? Provide current prices, dates, policies, copy, and verified photography.
- Where is authoritative content now (spreadsheet, PDFs, Instagram, other site)? Who approves it?
- Which CMS choice is approved (Payload or Sanity alternative), and who owns database/hosting/billing?
- Who needs access and what role boundaries are required on day one?
- Are email and Telegram/Slack alert accounts ready? Who receives failures/escalations?
- Is the domain available, and is Meta Business/WhatsApp verification complete? What exact WhatsApp number is real? The repository contains sample-looking contact details which must not be treated as verified.
- Is Hindi required at launch? Is an existing domain/site migration needed?
- Who supplies and approves privacy, terms, refund/cancellation text and consent/data-retention wording?
- What are the three-day working dates/hours, and what deployment target constitutes completion (local preview, staging, or production)?

Until answered, use explicit placeholders in planning, not fabricated production data or credentials.

## 7. Logging standard

Every meaningful work batch receives a work-log entry with:

- Timestamp and work-batch identifier.
- Goal and the requirement/user problem being addressed.
- Why this approach was selected; relevant alternative or trade-off.
- Exact paths/routes/components/schemas affected (and new runtime configuration **names**, not secret values).
- Observed behavior before and after, with evidence or commands run when applicable.
- Decisions, assumptions, external dependencies, and scope changes.
- Remaining risks, owner action, and next step.

Keep architectural/product decisions in the decision log and link them from the work log. Never record secret values, personal lead data, or sensitive credentials in documentation. Record failed attempts if they changed the plan or consumed meaningful time; correct earlier entries by adding a dated follow-up rather than silently rewriting history.

## 8. Launch readiness is a separate gate

Before calling the public site production-ready, close the source plan's operational gates: least-privilege roles and tested authorization; two-factor admin access; spam/rate limiting; lead consent, retention and deletion; verified notification delivery and fallback; domain email SPF/DKIM/DMARC; approved policy text; analytics and cookie consent behavior; production cache invalidation; monitoring and uptime alert; daily database backup plus restore drill; staging/production separation; content and device review; and owner training. A three-day prototype/MVP does not automatically satisfy this gate.
