# SuaBet

## Development

You need Node.js installed.

```sh
npm install
npm run dev
```

The dev server runs at http://localhost:8080.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run eslint
- `npm run format` — run prettier

## Deploying

The app builds via Nitro (`vite.config.ts`), currently targeting the
`node-server` preset, which produces a standalone Node server in `.output/`
that can be deployed to any Node host. Swap the preset in `vite.config.ts` if
you deploy elsewhere (e.g. `vercel`, `cloudflare-module`, `netlify`) — see the
[Nitro deployment docs](https://nitro.build/deploy) for the full list.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
