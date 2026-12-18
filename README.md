# hushy.art landing

Static landing page for [hushy](https://hushy.art): real human voiceovers ordered through the
[@hushhy_bot](https://t.me/hushhy_bot) Telegram bot.

Vite + React + Tailwind v4 + shadcn/ui, with animated components from [React Bits](https://reactbits.dev)
vendored in `src/components/reactbits` (kept as published and excluded from lint).

```sh
npm ci
npm run dev       # http://localhost:5173
npm run build     # static output in dist/
npm run lint
```

## Deployment

DigitalOcean App Platform static site (free tier), spec in [`.do/app.yaml`](.do/app.yaml).
Every push to `main` rebuilds and deploys `dist/` to https://hushy.art; `www.hushy.art` is an alias.
DNS for `hushy.art` lives in DigitalOcean and is managed by the app.
