# FDE Readiness Trainer

Static site on Netlify, sign-in and data on Supabase, scenario writing and scoring through one Netlify Function that calls an AI provider (Google Gemini by default, or Anthropic).

## Setup

1. **Supabase**: create a project. In the SQL editor, run `supabase/schema.sql`.
   Under Authentication > Providers > Email, turn off "Confirm email" if you want people to sign in right after sign-up.
2. **Netlify**: add a new site from this folder (drag and drop the unzipped folder, or connect a Git repo).
   Under Site configuration > Environment variables add:
   - `SUPABASE_URL` (Project Settings > API > Project URL)
   - `SUPABASE_ANON_KEY` (the anon / publishable key; safe to be public)
   - optional `PROVIDER`: `gemini` (default) or `anthropic`
   - for Gemini: `GEMINI_API_KEY` (from aistudio.google.com; keep it only here), optional `GEMINI_MODEL` (default `gemini-3.5-flash-lite`)
   - for Anthropic: `ANTHROPIC_API_KEY` (from console.anthropic.com; keep it only here), optional `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`)
   - optional `DAILY_LIMIT` (default 40 AI calls per person per day)
   - optional `REFUND_SECRET`: a long random string (20+ characters). With it, calls that fail because the AI provider is busy or down do not count toward the daily limit. See step 7.
3. Deploy. Open the site, choose "Create account" with your own email.
4. Make yourself the team-view owner. In the Supabase SQL editor run:
   `insert into public.admins select id from auth.users where email = 'you@example.com';`
5. After your 7 people have signed up, turn off new sign-ups: Authentication > Sign In / Providers > "Allow new users to sign up" off. (Or invite people from the Users page instead.) Otherwise anyone with the link can use your AI budget, up to the daily limit each.
6. Password reset. In Supabase:
   - Authentication > URL Configuration: set **Site URL** to your site's address and add the same address to **Redirect URLs**.
   - Set up custom SMTP (Authentication > Emails > SMTP Settings). Supabase's built-in sender only delivers to members of your Supabase team and allows very few emails an hour, so other people would not get the reset link. See https://supabase.com/docs/guides/auth/auth-smtp
7. Refunds for failed AI calls. In the SQL editor, run the following with the same value as `REFUND_SECRET` (do not commit it):
   `insert into public.server_secret (secret) values ('YOUR-SECRET') on conflict (id) do update set secret = excluded.secret;`

Updating an existing install: run `supabase/schema.sql` again (safe to repeat), then steps 6 and 7.

Never put the `service_role` key anywhere. This project does not use it.

## Notes
- Anyone signed in can add their own Gemini API key in their profile (avatar > Your profile > **API key**). It is kept in their browser, passed to the function with each request and not stored or logged there. Their calls use Gemini on their quota (even if `PROVIDER` is `anthropic`) and do not count toward `DAILY_LIMIT`. People without a key in their browser see a reminder with instructions at 1 PM and 5 PM their time (`KEY_ASK_HOURS` in `public/app.js`).
- Admins see each person's summary (scores, streak, domains). Scenarios and answers stay private to each person.
- Netlify Functions have a time limit on each call (about 10 to 26 seconds depending on plan). If scoring times out, choose a faster model (`GEMINI_MODEL` or `ANTHROPIC_MODEL`).
- Gemini's free tier has low per-minute request limits. The app writes or scores up to 3 scenarios at once, so busy moments may show "Busy, try again".
- After changing an environment variable, redeploy so the function picks it up.
