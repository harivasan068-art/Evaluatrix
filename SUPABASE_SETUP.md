# Supabase account and learning sync setup

Evaluatrix keeps working as a local guest until a Supabase project is configured. The browser only needs the project URL and publishable key. Never put a `service_role` key, Google client secret, or SMS provider secret in this repository.

## 1. Create the project

1. Create a Supabase project and copy the Project URL and publishable key from **Project Settings → API**.
2. Add those public values to `supabase-config.js`.
3. Apply `supabase/migrations/20261228000100_learner_progress.sql` in the Supabase SQL Editor.
4. This repository deploys to `https://harivasan068-art.github.io/Evaluatrix/`. Set the deployed HTTPS origin as the Supabase **Site URL** and allow the app URL `https://harivasan068-art.github.io/Evaluatrix/**` in the redirect URL list. Add your localhost origin separately for local development.

## 2. Enable Google sign-in

1. Create a Web OAuth client in Google Cloud Console. Add your HTTPS site origin under Authorized JavaScript origins. Use the callback URL displayed on the Supabase Google provider page as the authorized redirect URI.
2. In **Authentication → Sign In / Providers → Google**, enable Google and enter the client ID and client secret. Keep the secret in Supabase only.
3. Enable **Manual Linking** in Supabase Auth so an already signed-in learner can link Google to a phone account.

## 3. Enable phone sign-in

1. In **Authentication → Sign In / Providers → Phone**, enable phone OTP.
2. Configure an SMS provider such as Twilio in Supabase, and set appropriate OTP expiry and sending limits.
3. Enable phone confirmations so linking a phone to an existing account requires OTP verification.
4. Phone numbers must use international format, for example `+14155552671`.

## 4. Deploy account deletion

Account deletion is handled by an Edge Function because the service role key must stay server-side.

1. Install and sign in to the Supabase CLI, then link the local project with `supabase link --project-ref YOUR_PROJECT_REF`.
2. Set the exact public origin, including scheme and port if present:

   ```powershell
   supabase secrets set APP_ORIGIN=https://your-domain.example
   ```

3. Deploy the function:

   ```powershell
   supabase functions deploy delete-account
   ```

The function uses the Supabase-provided `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` only on the server. It checks the signed-in JWT and request origin, then removes the authenticated user. The foreign key in the migration cascades deletion to that user’s cloud progress row. The browser asks the learner to type `DELETE` and confirm; the local device copy remains.

## 5. Build and serve

```powershell
npm ci
npm run build:auth
```

Serve the project over localhost or HTTPS. OAuth redirects and phone verification only work on origins added to the Supabase allow list.

## Data and account behavior

The app syncs the validated Evaluatrix learner record: answers, lesson history, notes and drafts, settings, and learning analytics. The `learner_progress` table has one row per Supabase user and row-level security policies bind access to `auth.uid()`.

Google and phone are sign-in methods. Do not assume separate Google and phone accounts belong to the same person based on matching email or phone details. Link another method only from an already signed-in account. If this device and the account both have progress, the learner chooses which copy to keep; the app does not merge them automatically.
