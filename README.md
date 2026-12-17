# WRC Fantasy (frontend)

React + TypeScript + Vite + Tailwind frontend for a fan-made WRC fantasy game.
The Go API lives in [bettjesse/fantasy-rally-manager](https://github.com/bettjesse/fantasy-rally-manager).

## Run locally

1. Start the backend (see its README): Postgres + `go run ./cmd/server` on `http://localhost:8080`, then `go run ./cmd/seed` for the 2027 season.
2. Start the frontend:

```bash
npm install
npm run dev        # http://localhost:5173
```

The dev server proxies `/api/*` to `localhost:8080` (see `vite.config.ts`), so the app always calls the API on its own origin, just like in production, where CloudFront routes `/api/*` to the backend. Set `VITE_API_URL` only if you need a different API host.

## Pages

| Route | What |
|---|---|
| `/` | Home with countdown to the next team lock |
| `/dashboard` | 2027 calendar: create/edit team per rally |
| `/create-team/:rallyId` | Team picker (4 drivers, max 2 per team, + 1 constructor, $100M), edit until the rally starts, simulate the rally |
| `/my-teams` | Your teams and points |
| `/rallies/:id` | Results, constructor points, fantasy leaderboard |
| `/standings` | Season standings |
| `/leagues`, `/leagues/:id` | Private leagues with invite codes |
| `/admin` | Admins: enter results, edit drivers/constructors/rally dates |
| `/rules` | Team rules and 2027 scoring |
| `/forgot-password`, `/reset-password` | Password reset by email |

## Checks and deploy

```bash
npm run lint && npm run build
```

GitHub Actions (`.github/workflows/ci-cd.yml`) runs these on every PR. On `main`, once the AWS repo variables are set (see the backend's `infra/README.md`), it uploads `dist/` to S3 and invalidates CloudFront.
