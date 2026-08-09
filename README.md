# openu-view

A file browser for the [tupe12334/openu](https://github.com/tupe12334/openu) repository. It walks the repo's file tree via the GitHub API and renders selected HTML files in an iframe.

The repo contains two implementations of the same idea:

- [`client/`](client) — React + TypeScript + Vite app
- [`web/`](web) — a plain HTML/CSS/JS static version

## client (React + Vite)

```bash
cd client
pnpm install
pnpm dev      # start the dev server
pnpm build    # type-check and build for production
pnpm lint     # run eslint
pnpm preview  # preview the production build
```

See [`client/README.md`](client/README.md) for notes on the Vite template itself.

## web (static)

No build step. Serve the `web/` directory with any static file server, e.g.:

```bash
npx serve web
```

## See also

- [moadim](https://moadim.io/) — loop engineering: build, schedule & run agent loops. Another project by the same author.
