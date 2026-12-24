# Maison Scent — Frontend Only

React + Vite storefront styled with Tailwind CSS, Bootstrap 5 and custom CSS.
No backend, Node/Express API server, or database is included. Demo products,
accounts, cart and orders are stored locally in the browser using localStorage.

## Run
Requirements: Node.js 20+
```bash
npm install
npm run dev
```
Open http://localhost:5173.

Build static files:
```bash
npm run build
```
The output is in `dist/` and can be hosted on static hosting.

## Demo admin
Email: `admin@maisonscent.local`
Password: `ChangeMe123!`

This is a frontend-only demo login, not secure authentication. Demo orders and
product changes stay in the current browser. No real payments are processed.
Connect a secure backend and approved payment gateway before using for a real shop.
