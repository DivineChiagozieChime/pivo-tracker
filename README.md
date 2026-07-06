Pivo — A Simple Expense Tracker
Pivo is a lightweight personal finance web app that lets you log income and expenses, see your balance update instantly, and understand where your money goes — no sign-up, no backend, just your browser.

Features

Add transactions as income or expense (description, amount, category)
Live summary: balance, total income, total expenses
Spending breakdown by category (visual bar comparison)
Transaction history, newest first, with delete support
Data saved automatically via localStorage — persists after refresh

Technologies Used

HTML5 — structure
CSS3 — styling, no framework
Vanilla JavaScript (ES6+) — logic and DOM updates
localStorage — persistence without a backend

How It Works
Every transaction is stored in one array — the single source of truth. Adding or deleting a transaction updates that array, saves it to localStorage, and re-renders three sections: the summary cards, the category breakdown, and the transaction list.

How It Was Built

Planned the data model (description, amount, category, type, timestamp) before writing UI
Built the static layout with dummy data first
Added state logic and render functions
Wired up the form to update state
Added localStorage persistence last
Polished the visual design (ledger/notebook aesthetic, monospace numbers)

What I Learned

Rendering UI from one central state array instead of manually updating elements one by one
Reading/writing to localStorage safely with JSON.stringify/JSON.parse
Splitting UI into small, focused render functions for easier debugging
Handling edge cases: empty states and basic input validation

Possible Improvements

Edit existing transactions (currently add/delete only)
Filter by category, type, or date
Add real charts (pie/line)
Multi-currency support
Backend sync across devices
Export to CSV/PDF


Getting Started

Clone or download the repo
Open index.html in any browser — no installation is required

<img width="1366" height="768" alt="Screenshot (328)" src="https://github.com/user-attachments/assets/529610a4-4152-4c1a-a051-58a2f3c9c973" />
