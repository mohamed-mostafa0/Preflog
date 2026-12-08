# Preflog web

Next.js and TypeScript frontend for Preflog.

## Run locally

Run the NestJS API from the repository root first. In this folder, run:

```sh
npm ci
npm run dev
```

Open http://localhost:3001. The Next.js server uses http://localhost:3000 as the API by default. Set `PREFLOG_API_URL` in `.env.local` if the backend runs elsewhere.

## Vercel registration

Deploy with `frontend` as the Vercel project root. Set `PREFLOG_API_URL` to the HTTPS origin of the deployed NestJS API. Use the frontend's public origin with these paths:

| Vercel form field | Path |
| --- | --- |
| Website | `/` |
| Documentation URL | `/docs/vercel` |
| EULA URL | `/eula` |
| Privacy Policy URL | `/privacy` |

Finalize the two legal drafts with the actual operator, contact, and data handling before submitting those URLs.

Sign-in uses the existing `POST /auth/login` and keeps the resulting JWT in an HTTP-only cookie. The Connect Vercel screen expects `POST /integrations/vercel/connect` to return `{ data: { url } }` with the Vercel install URL and one-time state. The NestJS integration route and OAuth callback must be implemented and configured for connection to work. Register the NestJS callback URL separately from the four frontend URLs.
