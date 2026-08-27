# Two-account end-to-end tests for the game route

The challenge system is a **two-account** feature, and until these existed every
test of it was one browser talking to a stubbed API. Stubbing hid real defects —
including one where every challenge ever sent compared two players on entirely
different questions, and another where the live race's progress writes were
rejected by the server on every request.

These run against a real backend, a real database and real sessions. Nothing is
stubbed.

## Why an isolated stack is not optional

Two settings in the repo point at production:

- `.env` has `VITE_BACKEND_URL=https://sprako.app`, so a dev frontend with no
  stubs writes **real challenges into the live backend**.
- `backend/.env` has `DATABASE_URL` pointing at the Neon cloud database.

Both must be overridden. The commands below do that on the command line only —
never edit the `.env` files, or you will forget and commit them.

## Running

```bash
# 1. Throwaway Postgres and Redis.
#    Redis is NOT optional: without it RedisRateLimitStore.increment() returns
#    totalHits: 1 for every request, so no rate limiter ever fires and the
#    limiter tests silently pass against nothing.
docker run -d --name sprako-test-pg \
  -e POSTGRES_PASSWORD=test -e POSTGRES_USER=test -e POSTGRES_DB=sprako_test \
  -p 5432:5432 postgres:16-alpine
docker run -d --name sprako-test-redis -p 6379:6379 redis:7-alpine

# 2. Schema.
cd backend && DATABASE_URL="postgres://test:test@localhost:5432/sprako_test" \
  npx tsx src/db/migrate.ts

# 3. Backend. E2E_ALLOW_PASSWORD_AUTH is explained below.
DATABASE_URL="postgres://test:test@localhost:5432/sprako_test" \
REDIS_URL="redis://localhost:6379" \
E2E_ALLOW_PASSWORD_AUTH=1 \
npx tsx src/index.ts

# 4. Frontend, pointed at the local backend.
cd .. && VITE_BACKEND_URL=http://localhost:4000 npm run dev

# 5. The tests.
node scripts/e2e/reproduce.mjs      # API-level: lifecycle, authz, rate limits
node scripts/e2e/two-accounts.mjs   # two browsers playing each other

# 6. Tear down.
docker rm -f sprako-test-pg sprako-test-redis
```

## The one thing you must do by hand

Sign-in is Google-OAuth-only — `emailAndPassword: { enabled: false }` in
[`backend/src/auth.ts`](../../backend/src/auth.ts). There is no dev bypass, so
two accounts cannot be scripted as the code stands.

To run these, temporarily change that line to:

```ts
enabled: process.env.E2E_ALLOW_PASSWORD_AUTH === '1',
```

**Revert it before committing.** It is deliberately not checked in: the comment
above it explains that an open email signup could permanently lock real people
out of their own accounts, because a signup with someone else's address lands as
`emailVerified: false` with no mailer configured to ever make it true, and
better-auth then refuses to link Google to that user. Verify with:

```bash
git diff backend/src/auth.ts   # must be empty
```

The env-var form is used rather than a plain `true` so that even if the edit
escaped, the behaviour stays off unless the variable is set.

## What is covered

`reproduce.mjs` — challenge create → pending → complete → notification; replay
rejected (409); a non-participant gets 404 on both `/live` and `/progress`;
progress accepts real game scores; the race budget survives a burst of 45 polls
while the tight limiter still caps non-race paths at 20/min.

`two-accounts.mjs` — both accounts reach the signed-in shell; the hub lists all
seven games; a challenge reaches the other player's screen; **both players get
byte-identical question sequences from one seed**; in-browser progress reaches
the server; a display name containing an emoji does not crash the result screen
and survives the link round trip; a stranger with no account opens the link and
sees the same round.

## Gotchas

- `pkill` does not reach these processes on Windows. Use
  `netstat -ano | grep :4000` and `taskkill //PID <pid> //F`.
- Accounts need four things before `/api/games` will answer: sign-up, a
  `GET /api/user/me` to create the profile row, `POST /api/user/accept-tos`
  (the ToS gate covers `/api/games`), and `onboardingCompleted: true` — without
  the last one the browser sits on "Choose your username" forever.
- better-auth rejects requests with no `Origin` header (CSRF). `seed-accounts.mjs`
  sends a trusted one.
- The app wordmark is also `.font-display`; a question is `.font-display.text-4xl`.
  Getting this wrong made two identical onboarding screens compare equal and a
  broken assertion pass.
