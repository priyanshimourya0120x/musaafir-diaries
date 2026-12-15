# Musaafir Diaries – setup and deployment

## What is included in this delivery
- Existing Next.js website and its existing travel design/assets are retained.
- Verified phone, WhatsApp and email updated to the owner's supplied details: +91 90061 46119 / musafirhuyar93@gmail.com.
- Unverified office address and Instagram handle are not displayed as factual details.
- Contact page has a validated enquiry form and only reports success after Supabase confirms the insert.
- Enquiries are stored in Supabase and displayed in a protected admin enquiry inbox.
- Admin login uses Supabase Auth; the user must also be allow-listed in `admin_users`.
- Demo admin is a separate read-only sample preview and has no access to real customer data.

## Supabase setup (required for live enquiry storage/admin)
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication > Users, create the owner/admin user with a secure password.
4. Copy that user's UUID. Run:
   `insert into public.admin_users (user_id, role) values ('YOUR_AUTH_USER_UUID', 'owner');`
5. Copy Project URL, anon key and service-role key into hosting environment variables using `.env.example` as the guide. The service-role key must remain server-only and must never be shared in chat or committed to GitHub.
6. Redeploy once after adding environment variables.
7. Test `/contact` with a real enquiry and confirm it appears at `/admin`.

## Run locally
- Install Node.js 20.9+.
- Copy `.env.example` to `.env.local` and fill in Supabase values.
- Run `npm install`, then `npm run dev`.
- Production checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

## Live updates without repeated deployment
A deployment creates/updates the application code. Content stored in a connected database/CMS can update on the same live URL without redeploying. This delivery currently wires **enquiry persistence and the admin enquiry inbox** to Supabase. The full CMS editor for trips, departures, destinations, diaries, promotions, testimonials, homepage content and contact settings, including live public-page reads, is not yet complete. Editing code/design still requires a deployment. Do not treat the whole site as a fully live-editable CMS yet.

## Hosting
Connect the GitHub repository to Vercel or another Next.js host. Enable production auto-deploy from the main branch. Pushes to GitHub will trigger deployments automatically; database enquiries are persisted separately in Supabase.

## Security notes
- Do not commit `.env.local` or share service-role keys/passwords.
- Create admin accounts only in Supabase Auth and allow-list them in `admin_users`.
- Do not use demo preview for real customer records.
- Confirm privacy policy, retention period, office address, social links and all trip/pricing details before public launch.
