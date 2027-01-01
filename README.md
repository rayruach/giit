# iResidency

iResidency is a technology incubation center offering online and offline technology residency programs. Residents may participate online from their dashboard or attend a listed iResidency hub offline. Hubs and workspaces remain part of the physical program, providing desks, mentorship, collaboration, networking, accommodation options and incubation support.

The Next.js frontend lives in this directory. Each page has an App Router route:
`/about`, `/build`, `/tools`, and the other public pages; the homepage is `/`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate

```bash
npm run lint
npm run build
```

Each page is implemented in its own `src/app/<route>/page.tsx` file. The
shared navigation, dialogs, footer, and support widget are React components.
Shared styling and assets are in `src/app/legacy.css` and `public/`. No backend
user flows are connected to the database yet.

## Database

The app uses Neon PostgreSQL with Drizzle ORM and Better Auth. Copy
`.env.example` to `.env.local`, then configure:

- `DATABASE_URL` with the rotated Neon connection string.
- `BETTER_AUTH_SECRET` with a random value of at least 32 characters. Generate
  one with `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`.
- `BETTER_AUTH_URL` with the public site URL.
- `RESEND_API_KEY` and `EMAIL_FROM` for verification and password-reset emails.
- `OPENAI_API_KEY` for general startup-advice fallback; iResidency site answers work
  locally without it. `OPENAI_MODEL` is optional.
- `JAAS_APP_ID`, `JAAS_API_KEY_ID`, and `JAAS_PRIVATE_KEY` for 8x8 JaaS. Keep
  the private key server-side; when using `.env.local`, newline escapes are
  supported.

Keep `.env.local` private; it is ignored by Git. Never commit API keys, private
keys, or database credentials.

### Accounts and class video

Members must verify their email, sign in, be assigned to an active class by
staff, and enter that class's 8-digit code before a short-lived JaaS token is
issued. Class codes are stored hashed and shown only once when staff creates a
class. The staff page is `/admin/classes`.

After applying the database migration, create the first staff account using
Better Auth's CLI. It will prompt for a password:

```bash
npx auth@latest create-admin --config ./src/lib/auth.ts --email staff@example.com --name "iResidency Staff"
```

The staff account is created as verified by the CLI. Staff can then sign in and
manage classes and memberships at `/admin/classes`.

### Chat

The chat checks the local iResidency information index first. If it finds a relevant
site answer, it returns that answer and its source links without contacting an
AI provider. Unmatched questions can use OpenAI for general startup guidance
when `OPENAI_API_KEY` is configured. Conversations are not saved.

Generate a migration after changing the schema, then apply pending migrations:

```bash
npm run db:generate
npm run db:migrate
```

Use `npm run db:studio` to inspect the configured database.
