# micro-frontend-concept (Remote App)

This project is a remote micro-frontend exposed with Webpack Module Federation.

It exposes:

- `MicroFrontend/Button` from `./src/Button`

It runs on:

- `http://localhost:3001`
- Remote entry: `http://localhost:3001/remoteEntry.js`

## Install

```bash
npm install
```

## Start

```bash
npm start
```

## What this app does

- Serves its own app for standalone testing.
- Exposes shared modules that another app (host/shell) can load at runtime.

## Verify it is running

Open:

- `http://localhost:3001`
- `http://localhost:3001/remoteEntry.js`

If `remoteEntry.js` opens in the browser, the host can consume this remote.