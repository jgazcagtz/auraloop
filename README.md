# AuraLoop

AuraLoop is a responsive-first React/Vite MVP for discovering nearby people and public plans with compatible "aura" across Mexico and Latin America. The product positioning is social discovery, not dating: low-pressure plans, approximate zones, public meeting points, and AI-assisted conversation starters.

## Product Direction

- Spanish-first experience for Mexico/LATAM.
- CDMX-first discovery with sample expansion points for Guadalajara, Monterrey, and Bogotá.
- "Farmear aura" is treated as playful social energy: charisma, presence, and good plans without forcing a performative dating flow.
- Safety language is part of the product surface: approximate location, verified profiles, public plans, and user consent before exact meeting points.

## Features

- Profile discovery cards with skip, greet, and give-aura actions.
- Matches, message modal, profile modal, city selector, and local plan creation.
- Responsive desktop and mobile layouts with a bottom navigation on phones.
- Optional sound effects controlled by the user.
- Map mode with a stylized fallback and optional Google Maps JavaScript API support.
- `POST /api/aura-coach` Vercel Function for AI icebreakers and safety-aware plan suggestions.

## Environment Variables

Frontend:

```bash
VITE_GOOGLE_MAPS_API_KEY=your_browser_restricted_google_maps_key
VITE_USE_LOCAL_API=true
```

`VITE_USE_LOCAL_API` is only useful when running a local Vercel dev server that serves `/api/aura-coach`; static Vite preview uses the built-in local fallback to avoid noisy 404s.

Server-side Vercel Function:

```bash
CEREBRAS_API_KEY=your_cerebras_key
AI_MODEL=gpt-oss-120b
```

`AI_MODEL` is optional. If no AI key is configured, AuraLoop returns local deterministic suggestions so the app stays usable.

## Local Development

```bash
npm ci
npm run dev
```

Vite will serve the app at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

For local API testing, run through Vercel tooling so `/api/aura-coach` is served as a Function.

## Deployment Notes

- Link the local checkout to the existing Vercel AuraLoop project before deploying.
- Keep `CEREBRAS_API_KEY` server-side only.
- Restrict `VITE_GOOGLE_MAPS_API_KEY` by domain in Google Cloud.
- The current MVP uses sample data and session-local state; it does not persist real profiles, messages, plans, or precise locations.

## Safety Boundaries

- Do not show exact user coordinates.
- Use public meeting points for first plans.
- Keep provider errors and secret names out of public responses.
- Add account auth, reporting, blocking, moderation, and persistence before a real social launch.
