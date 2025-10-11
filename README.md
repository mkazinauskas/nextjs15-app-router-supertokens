This project demonstrates a Next.js App Router application wired up with SuperTokens authentication.

## Getting Started

```bash
npm install
```

### Local SuperTokens Core (Docker)

1. Create a `.env.local` file (if you do not already have one) with:
   ```
   SUPERTOKENS_CONNECTION_URI=http://localhost:3567
   SUPERTOKENS_API_KEY=dev-secret-key
   ```
2. Start the SuperTokens core (Docker pulls the latest `supertokens/supertokens-core` image by default—pin a tag if you need deterministic builds):
   ```bash
   docker compose up supertokens-core
   ```
3. Run the Next.js dev server:
   ```bash
   npm run dev
   ```

## Available Routes

- `/` – landing page that auto-links to the dashboard for signed-in users or the auth flow otherwise.
- `/auth` – SuperTokens email/password authentication UI.
- `/dashboard` – protected app dashboard shown after sign-in.
- `/auth/dashboard` – SuperTokens admin dashboard (requires the dashboard API key).
- `/api/me` – authenticated API endpoint returning the current session’s user info.
- `/api/auth/*` – SuperTokens backend APIs (handled internally).

## Notes

- `docker-compose.yml` provisions a development-only SuperTokens core. Update `SUPERTOKENS_API_KEYS` or persistence configuration as needed.
- The default backend configuration automatically connects to the local core in non-production environments unless `SUPERTOKENS_CONNECTION_URI` is supplied.
- The EmailPassword recipe redirects successful logins to `/dashboard`; adjust `frontendConfig` if you need different behaviour.
- Set `SUPERTOKENS_API_KEY` (and optionally `SUPERTOKENS_DASHBOARD_API_KEY`) to secure the SuperTokens dashboard. In development the Docker compose file and backend default to `dev-secret-key`.

## Resources

- [SuperTokens Documentation](https://supertokens.com/docs)
- [Next.js App Router Docs](https://nextjs.org/docs/app)
