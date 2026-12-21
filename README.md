# FDE Readiness Trainer

Static site on Netlify, sign-in and data on Supabase, scenario writing and scoring through one Netlify Function that calls the Anthropic API.

## Setup

1. **Supabase**: create a project. In the SQL editor, run `supabase/schema.sql`.
   Under Authentication > Providers > Email, turn off "Confirm email" if you want people to sign in right after sign-up.
2. **Netlify**: add a new site from this folder (drag and drop the unzipped folder, or connect a Git repo).
   Under Site configuration > Environment variables add:
   - `SUPABASE_URL` (Project Settings > API > Project URL)
   - `SUPABASE_ANON_KEY` (the anon / publishable key; safe to be public)
   - `ANTHROPIC_API_KEY` (from console.anthropic.com; keep it only here)
   - optional `DAILY_LIMIT` (default 40 AI calls per person per day)
   - optional `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`)
3. Deploy. Open the site, choose "Create account" with your own email.
4. Make yourself the team-view owner. In the Supabase SQL editor run:
   `insert into public.admins select id from auth.users where email = 'you@example.com';`
5. After your 7 people have signed up, turn off new sign-ups: Authentication > Sign In / Providers > "Allow new users to sign up" off. (Or invite people from the Users page instead.) Otherwise anyone with the link can use your Anthropic budget, up to the daily limit each.

Never put the `service_role` key anywhere. This project does not use it.

## Notes
- Admins see each person's summary (scores, streak, domains). Scenarios and answers stay private to each person.
- Netlify Functions have a time limit on each call (about 10 to 26 seconds depending on plan). If scoring times out, set `ANTHROPIC_MODEL` to a faster model.
