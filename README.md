# Eyesome storefront demo

Use Node.js 20.19+ in the Node 20 line, or Node.js 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
```

The development app is served at `/eyesome-react/`. Production builds keep the
existing `build/` output and hash-based routing for GitHub Pages; `npm run deploy`
is unchanged. The browser-side Mirage backend and demo authentication are not
production identity services. Never put a real secret into a browser build.
