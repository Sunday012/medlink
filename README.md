# MedLink Frontend

TanStack Start frontend for the MedLink AI referral and triage platform.

## Stack

- React 19
- TanStack Start and TanStack Router
- TanStack Query for backend snapshots
- TanStack Table and TanStack Form demo routes from the requested CLI add-ons
- Tailwind CSS v4 with named MedLink theme tokens
- Outfit font

## Backend

The backend lives at `../medlink-ai/backend`.

Default API base URL:

```bash
http://localhost:3000/api/v1
```

Override it in the frontend with:

```bash
VITE_MEDLINK_API_BASE_URL=http://localhost:3000/api/v1
```

The home UI reads:

- `GET /facilities`
- `GET /referrals?limit=8`
- `GET /ambulance/dispatch?pending=true`
- `GET /specialties`

The referral intake flow writes to:

- `POST /triage/evaluate`
- `POST /patients`
- `POST /referrals`

The operational desk adds live writes for:

- `PUT /referrals/:id/status`
- `POST /referrals/:id/verify-qr`
- `POST /ambulance/dispatch`
- `POST /sync/retry/:actionId`

If the backend is not running, the UI uses realistic fallback data so the interface still renders.

## Run

```bash
pnpm install
pnpm dev
```

The frontend runs on:

```bash
http://localhost:5173
```

Port `5173` is intentional so the backend can use port `3000`.

## Build

```bash
pnpm build
```

## Routes

- `/` MedLink command surface
- `/about` protocol and backend integration overview
- `/demo/tanstack-query` TanStack Query demo
- `/demo/table` TanStack Table demo
- `/demo/form/simple` and `/demo/form/address` TanStack Form demos

## Theme

Theme values are defined in `src/styles.css` using Tailwind v4 `@theme`.
Use named classes such as `text-ink`, `text-muted`, `bg-primary`, `bg-mist`,
`bg-canvas`, `border-line`, `text-danger`, and `text-success`.
