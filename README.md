# Portfolio

A bold, colorful, database-backed personal portfolio built with **Next.js 16**,
**Prisma 7 + Postgres**, and an **admin panel** protected by Google sign-in so you can keep
every section up to date without touching code or redeploying.

## Tech stack

- **Next.js 16** (App Router, TypeScript, Tailwind CSS v4)
- **Prisma 7** ORM with the `pg` driver adapter → **Postgres**
- **Auth.js** with Google OAuth for admin sessions
- **motion** for animation
- Hosted on **Railway** (auto-deploys from `main`)

## Pages

| Route | What it is |
| --- | --- |
| `/` | Animated hero, headline stats, skills marquee |
| `/professional` | Career timeline, goals, projects, education/certs, skills |
| `/personal` | About me, hobbies, fun facts |
| `/contact` | On-site message form + contact channels |
| `/admin` | Dashboard for signed-in portfolio administrators |
| `/admin/messages` | Private inbox for contact submissions |

All public pages read from the database at request time. If the database is
empty or unreachable, they gracefully fall back to the placeholder defaults in
`src/lib/data.ts`, so the site never hard-crashes.

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string |
| `AUTH_SECRET` | Long random string used to protect the admin session |
| `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` | Google OAuth client credentials for admin access |
| `AUTH_URL` | The public origin used for Google OAuth redirects |
| `ADMIN_EMAILS` | Optional comma-separated allowlist for admin accounts |

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Local development

```bash
npm install
# put your Railway Postgres "Public" URL + admin values in .env
npm run db:deploy   # apply the schema to your database
npm run db:seed     # (optional) load the placeholder content to start from
npm run dev         # http://localhost:3000
```

Handy scripts:

- `npm run db:studio` — open Prisma Studio, a visual DB editor
- `npm run db:migrate` — create a new migration after editing `prisma/schema.prisma`
- `npm run db:seed` — load starter content (only fills empty tables)

## The admin panel

1. Visit `/admin` and sign in with an allowlisted Google account.
2. Edit any section — Settings, Experience, Projects, Skills, Education,
   Home Stats, Hobbies, Fun Facts, Contact Info.
3. Saves are instant and appear on the live site immediately.

The `order` field on list items controls their display order (lowest first).

In Google Auth Platform → Clients, use a Web application client and register
each exact callback under **Authorized redirect URIs**. For the local preview
on port 3092, use `http://localhost:3092/api/auth/callback/google` and open
`http://localhost:3092/admin/login`. For the production custom domain, use
`https://fletcherjmoore.com/api/auth/callback/google`. Set `AUTH_URL` to
the matching origin in each environment. Railway variables are separate from
the local `.env` file.

## Deploying to Railway

1. Add the GitHub repo as a Railway service (it auto-detects Next.js).
2. Add a **Postgres** database to the project.
3. In the app service's **Variables**, set:
   - `DATABASE_URL` = reference the DB, e.g. `${{Postgres.DATABASE_URL}}`
   - `AUTH_SECRET` = a long random string
   - `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` = your Google OAuth credentials
   - `AUTH_URL` = `https://fletcherjmoore.com`
4. Deploy. The `start` script runs `prisma migrate deploy` automatically, so the
   database schema is created/updated on every deploy.
5. (Once) load starter content by running `npm run db:seed` locally against the
   Railway `DATABASE_URL`, or just start adding content through `/admin`.

Every push to `main` triggers a new Railway deploy.

## Contact messages

The contact form saves inquiries to Postgres. Sign in to `/admin/messages`
to read, reply by email, or archive them. Railway's start command applies the
database migration on deployment.

For email notifications, verify your sending domain or subdomain in Resend and
set these variables on the Railway **app service**:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A Resend sending API key. Keep it server-side. |
| `CONTACT_FROM_EMAIL` | A sender on the verified domain, such as `portfolio@fletcherjmoore.com`. |

The server calls `POST https://api.resend.com/emails`. It uses the Email field
in admin Settings as the recipient and the visitor's address as Reply-To.
Submissions remain in the private inbox when notifications are disabled or fail.
