# Ledger — Expense Tracker

A single-page expense tracker built in plain HTML, CSS, and JavaScript — no frameworks or build step required.

## Features

- Add income or expense transactions with description, amount, and category
- Live balance, income, and expense summary
- Spending breakdown by category (visual bar comparison)
- Transaction history with delete support
- Data persists in the browser via `localStorage` — refresh the page and everything is still there

## Run it

Just open `index.html` in a browser — no installation needed. To publish it, push this folder to GitHub and enable **GitHub Pages** in the repo settings (Settings → Pages → deploy from `main` branch).

## Notes

- All amounts are shown in naira (₦); change the `formatNaira` function in `index.html` if you'd like a different currency symbol.
- Data is stored per-browser via `localStorage`, so it won't sync across devices — that would require a backend, which is intentionally left out to keep this simple.
