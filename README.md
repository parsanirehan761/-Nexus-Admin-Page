# Nexus Admin

A responsive React + TypeScript SaaS admin dashboard demo. It includes a dashboard overview, analytics, local demo-data management for users/products/orders, a searchable workspace, messages, notifications, and persisted appearance/profile preferences.

All records and interactions are demo-only and stored in the browser's local storage. Authentication and connected messaging are not implemented; this project does not provide production security or connect to a real business backend.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Useful commands

```bash
npm run build
npm run lint
npm run preview
```

## Included modules

- Overview with revenue, sales, traffic, activity, and recent-order charts.
- Analytics with date-range selection and CSV report export.
- User, customer, employee, product, inventory, and order lists with search/filtering and pagination.
- Add and delete demo users/products, bulk deletion, order status updates, and CSV export.
- Global search across users, products, and orders (`Ctrl+K` / `⌘K`).
- Messages, notifications, settings, and responsive navigation.
- Light/dark theme and selected preferences persisted in local storage.

## Build and deployment

Run `npm run build`; the static production bundle is generated in `dist/`. Deploy that folder to any static hosting provider configured to serve the SPA entry point (`index.html`) for application routes.
