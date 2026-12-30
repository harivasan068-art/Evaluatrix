## Executive summary

Evaluatrix is a static browser learning app that now sends account credentials and learner records to Supabase. The most important security controls are the per-user RLS rules, browser token handling, and the server-only account deletion function. The main residual risks are unreviewed live Supabase/Google/SMS settings, XSS or compromised static assets exposing a learner session, and account recovery/OTP abuse. No live provider or database checks were possible because the project has not been created yet.

## Scope and assumptions

- In scope: browser runtime (`index.html`, `study.js`, `storage.js`, `accounts.js`, `supabase-config.js`), the learner progress migration and SQL tests, and the `delete-account` Edge Function.
- Out of scope: future hosting/CDN configuration, Google Cloud and SMS provider dashboards, operational monitoring, and Supabase infrastructure internals.
- Confirmed context: public HTTPS site; general adult learners; ordinary learning progress; Google and phone OTP sign-in; account deletion requested.
- Assumptions: Supabase is the sole cloud backend; the hosted app origin is fixed; deployers protect the project dashboard and Edge Function secrets; browser clients are untrusted.
- Open questions that could materially change risk: final hosting/CDN and security-header configuration; expected user scale and OTP budget; retention and support policy for backups and logs.

## System model

### Primary components

- Static browser app: classic JavaScript and CSS; `study.js` handles views and sync choices, `storage.js` validates and stores local progress, and `accounts.js` wraps Supabase Auth and data access.
- Supabase Auth: Google OAuth and phone OTP. The SDK is bundled locally in `supabase-runtime.js`; public project settings are read from `supabase-config.js`.
- Supabase Postgres: `learner_progress` stores one JSON payload per auth user. RLS policies restrict select, insert, and update to `auth.uid() = user_id`.
- Supabase Edge Function: `delete-account` verifies the caller token and origin before using the server-side service role key to delete the caller’s user. The table foreign key cascades to the cloud progress row.
- Build and checks: `npm` installs pinned dependencies and esbuild bundles the client SDK. `accounts.test.cjs` uses synthetic in-process client doubles; the pgTAP SQL file is intended for a configured Supabase database.

### Data flows and trust boundaries

- Learner browser → local storage: answers, lesson history, notes/drafts, settings, and analytics; same-origin browser storage. `storage.js` validates records and keeps local backups. Same-origin script execution can read this data.
- Browser → Supabase Auth: email/provider identity, phone number, OTP, OAuth redirect, and session tokens over HTTPS. Supabase validates provider/OTP credentials; client uses PKCE and persists its session in browser storage.
- Browser → Supabase PostgREST → Postgres: session-authenticated JSON payload and revision. `accounts.js` validates records with `studyStore.validate`; RLS binds table access to `auth.uid()` and compare-and-swap revisions detect concurrent edits.
- Browser → Edge Function: bearer session token and literal `DELETE` confirmation over HTTPS. The function requires POST, an exact configured Origin, a valid user token, and `verify_jwt`; service role access stays server-side.
- Developer/build environment → static deployment: source, lockfile, and generated SDK bundle. Hosting integrity and response headers are not present in this repository and remain operator responsibilities.

#### Diagram

```mermaid
flowchart TD
  Learner["Learner browser"] --> Local["Local progress and session"]
  Learner --> Auth["Supabase Auth"]
  Auth --> Google["Google OAuth"]
  Auth --> Sms["SMS provider"]
  Learner --> Api["Supabase data API"]
  Api --> Rls["RLS protected progress"]
  Learner --> Delete["Account deletion function"]
  Delete --> Auth
  Delete --> Rls
  Developer["Developer build"] --> Static["HTTPS static site"]
  Static --> Learner
```

## Assets and security objectives

| Asset | Why it matters | Security objective (C/I/A) |
|---|---|---|
| Learner progress payload | Contains practice answers, history, notes/drafts, preferences, and analytics | C/I/A |
| Auth session and OAuth/OTP identity | Grants access to a learner’s cloud record | C/I |
| Supabase service role secret | Bypasses RLS and authorizes destructive user administration | C/I/A |
| Auth user and cloud progress row | Account identity and persisted learning state | C/I/A |
| Static app and bundled SDK | Executes in the origin that can access local data and sessions | I/A |
| Local progress and backups | User’s device copy and recovery path | C/I/A |

## Attacker model

### Capabilities

- Remote internet attacker can make requests to the public site and public Supabase endpoints, create accounts, submit malformed input, and attempt OTP abuse.
- A malicious authenticated learner can modify their own browser state and API requests, and can try to access another learner’s row.
- An attacker who can execute script in the site origin can read local progress and browser-held auth tokens.
- A compromised deployment credential or Supabase project administrator can alter the app, provider configuration, database, or secrets.

### Non-capabilities

- The attacker is not assumed to control Supabase infrastructure, Google, or the SMS provider.
- There is no evidence of file upload, server-side URL fetch, arbitrary code evaluation, or a general-purpose backend in this repository.
- Origin checks are not treated as authentication; non-browser clients can spoof an Origin header. The signed JWT and user lookup remain the account authorization controls.

## Entry points and attack surfaces

| Surface | How reached | Trust boundary | Notes | Evidence (repo path / symbol) |
|---|---|---|---|---|
| Settings and progress UI | Public HTTPS browser | User input → app state/local storage | Forms, drafts, imports, resets, account choices | `study.js` submit/change handlers; `storage.js` `validate` |
| Google and phone auth | Browser SDK requests | Browser → Supabase Auth/provider | OAuth callback and OTP rate/expiry are dashboard-controlled | `accounts.js` `signInGoogle`, `sendPhoneCode`, `verifyPhoneCode` |
| Progress API | Authenticated browser requests | Browser → PostgREST/database | One row per user; revision CAS; RLS is the authorization boundary | `accounts.js` `loadProgress`, `saveProgress`; migration policies |
| Delete account | Authenticated POST | Browser → privileged Edge Function → Auth/database | Exact Origin, confirmation, and JWT checks; service role key is server-side | `supabase/functions/delete-account/index.ts` |
| Static asset/build chain | npm install and deploy | Developer/build → public site | Integrity and headers depend on host configuration | `package-lock.json`, `package.json`, `supabase-runtime-entry.js` |

## Top abuse paths

1. Cross-user read: learner changes `user_id` in a request → RLS filters other rows → expected blocked; a policy/grant regression could expose study notes.
2. Session theft: attacker finds an XSS or compromises a static asset → reads local progress and persisted session → accesses or exports the learner’s cloud data.
3. OTP cost abuse: attacker automates phone OTP requests → provider sends paid messages → quota exhaustion or account sign-up disruption.
4. OAuth identity confusion: learner signs into a second provider account instead of linking from the existing session → separate accounts and split progress; UI must not silently merge based on matching claims.
5. Destructive function abuse: attacker obtains a valid learner session → calls delete function with `DELETE` → that user’s account and cloud record are removed; local browser copy remains.
6. Deletion endpoint exposure: remote caller spoofs Origin → origin check alone passes → JWT/user validation must still prevent deletion without a valid session.
7. Concurrent sync overwrite: two devices save based on the same revision → compare-and-swap conflict → users choose a copy; bypassing this check could lose progress.
8. Supply-chain compromise: malicious or vulnerable npm dependency enters generated bundle → code runs in the app origin → exposes tokens and learner data.

## Threat model table

| Threat ID | Threat source | Prerequisites | Threat action | Impact | Impacted assets | Existing controls (evidence) | Gaps | Recommended mitigations | Detection ideas | Likelihood | Impact severity | Priority |
|---|---|---|---|---|---|---|---|---|---|---|---|
| TM-001 | Cross-tenant API caller | Authenticated learner can send custom API requests. | Change row identifiers or payload to read/write another learner’s record. | Cross-account disclosure or tampering of progress. | Cloud progress | RLS enabled; operation-specific policies compare `auth.uid()` with `user_id`; pgTAP scenarios exist (`supabase/migrations/...`, `supabase/tests/...`). | SQL tests have not run against a real project; future policy/schema edits could regress. | Run pgTAP after applying migrations; retain policy checks in CI; keep anon grants revoked. | Monitor unexpected database errors and inspect RLS/policy changes during review. | Low | High | medium |
| TM-002 | XSS or compromised site asset | Attacker controls script execution in the public origin through a site bug or deployment compromise. | Read local storage and Supabase session, then call APIs as the learner. | Learner data exposure and account actions. | Local progress, session, cloud progress | Input escaping is used by the view renderer; client SDK is locally bundled; no service key is in browser config (`study.js`, `supabase-runtime.js`, `supabase-config.js`). | Static hosting headers, CSP, dependency audit, and deployment integrity are not defined here; Supabase browser session is persisted client-side. | Set a strict CSP and security headers at the host; protect deployment credentials; audit/patch locked dependencies; avoid unsafe HTML sinks. | Review CSP reports and hosting deploy/audit logs; alert on unexpected origin changes. | Medium | High | high |
| TM-003 | OTP abuser | Public phone OTP is enabled and provider credentials/limits are configured. | Automate OTP sends or signups to numbers and exhaust SMS quota. | Cost, quota exhaustion, and blocked legitimate sign-ins. | Auth availability, SMS budget | Phone validation requires E.164; Supabase/provider owns OTP delivery (`accounts.js`). | No app-level throttling or challenge is implemented; provider rate limits are not configured in this repo. | Configure Supabase/provider send limits, OTP expiry, abuse controls and budget alerts before public launch. | Alert on send-rate spikes, provider spend, and OTP failure rates. | Medium | Medium | medium |
| TM-004 | Valid-session destructive caller | Attacker controls a valid learner session; account deletion is intentionally available. | Invoke deletion endpoint with the required confirmation. | Account and cloud progress are irreversibly deleted. | Auth user, cloud progress | JWT verification, user lookup, POST-only handling, exact Origin, typed confirmation, and cascade row deletion (`config.toml`, `index.ts`, migration, `study.js`). | No recent reauthentication or email/phone challenge before deletion; a stolen active session can delete the account. | Consider requiring recent reauthentication or a fresh OTP before launch; keep deletion confirmation and clearly state local-copy behavior. | Record function outcomes without logging tokens or payloads; alert on unusual deletion volume. | Low | High | medium |
| TM-005 | Dependency or build compromise | Attacker can influence package resolution, lockfile, build machine, or deploy artifact. | Add malicious SDK/build code to the browser bundle. | Same-origin token and learner-data theft. | Bundle, session, learner progress | Exact versions and lockfile; local build (`package.json`, `package-lock.json`, `supabase-runtime-entry.js`). | No CI provenance, automated vulnerability scan, or artifact integrity policy is included. | Use `npm ci`, review dependency updates, scan lockfile in CI, and deploy only reviewed build artifacts. | Alert on unexpected lockfile/bundle diffs and deployment provenance failures. | Low | High | medium |
| TM-006 | Stale or concurrent client | Learner uses multiple tabs/devices or modified client requests. | Save progress against an outdated revision. | Progress conflict or loss if a future client bypasses CAS. | Cloud progress integrity | Revision-based conditional update returns conflict instead of blindly overwriting (`accounts.js` `saveProgress`; `study.js` `chooseCloudCopy`). | Only local unit tests exist; no multi-client integration test or live DB run yet. | Keep revision condition; test concurrent saves on the configured Supabase project; retain explicit user choice. | Track conflict counts and failed syncs without recording payloads. | Medium | Medium | medium |

## Criticality calibration

- **Critical:** Supabase service role compromise or broad RLS bypass affecting all learners. No such issue is evidenced in the current local files; service role is limited to the Edge Function.
- **High:** a public-origin XSS/deployment compromise that can steal sessions and access learner records; a confirmed cross-tenant policy failure would also be high.
- **Medium:** OTP cost/availability abuse, a valid-session deletion, or a sync regression affecting individual learners. Likelihood/impact rises with user scale or sensitive notes.
- **Low:** malformed requests rejected by existing validation or isolated guest-side errors that do not expose cloud data or affect other users.

## Focus paths for security review

| Path | Why it matters | Related Threat IDs |
|---|---|---|
| `accounts.js` | Session setup, identity linking, input validation, and revision-based cloud access. | TM-001, TM-002, TM-006 |
| `study.js` | Account choice, sync conflict, user-visible deletion, and rendering flows. | TM-002, TM-004, TM-006 |
| `storage.js` | Local validation, backup, import, and persistence of learner notes. | TM-002 |
| `supabase/migrations/20261228000100_learner_progress.sql` | Defines cloud table grants, RLS, and account-delete cascade. | TM-001, TM-004 |
| `supabase/tests/learner_progress_rls.test.sql` | Intended cross-user and anonymous access regression checks. | TM-001 |
| `supabase/functions/delete-account/index.ts` | Privileged account deletion, JWT and Origin checks, server secret use. | TM-004 |
| `supabase-config.js` | Public project settings must not receive a service role key. | TM-002 |
| `package.json`, `package-lock.json`, `supabase-runtime-entry.js` | Dependency/build inputs become executable same-origin browser code. | TM-005 |

## Knowledge Warriors integration review

- The game receives the learner's game state, question pools, task eligibility and activity callbacks from `showWarriors` in `study.js`. Game outcomes and virtual currency are computed on the client. They cannot establish identity, certification or entitlement to real-world rewards. A user with browser storage access can edit their own results.
- `storage.js` validates game fields, IDs, history and subject counters on import and load. It partitions local records and backups by authenticated user ID. The legacy device record stays under the guest key because historical copies lack reliable owner identifiers. A shared browser or same-origin script can still access local data, including backups after sign-out. Use separate browser profiles for private study.
- Guest transfer requires an explicit action into an empty account and uses insertion only. Starting a separate account campaign removes this option. User changes invalidate pending local callbacks. `accounts.js` checks the session owner and filters updates by ID and revision. Enforcement still depends on the existing database RLS policies.
- Local tests in `warriors-storage.test.cjs` and `warriors-integration.test.cjs` use synthetic users. They cover ownership changes, stale revisions, guest import, session refresh, active learning records and malformed saves. They do not verify a hosted project, simultaneous browser tabs or compromised devices.

## Notes on use

- The static app and synthetic account tests were checked locally. The pgTAP test, Edge Function deployment/runtime, OAuth, SMS delivery, RLS behavior in a live project, and host headers were not verified because the Supabase project and deployment do not yet exist.
- Validation covered the unconfigured guest Settings screen at 390px and 1440px widths; no horizontal overflow or browser console messages were observed. Signed-in deletion UI and live network flows were not exercised.
- Quality check: browser, auth/provider, PostgREST/RLS, Edge Function, local storage, and build/deployment entry points are represented; runtime is separated from local tests/build tooling; user-confirmed HTTPS/adult learner assumptions are reflected.
