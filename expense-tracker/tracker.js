const STORAGE_KEY = "ledger_transactions";
let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let currentType = "expense";

const form = document.getElementById("txForm");
const typeButtons = document.querySelectorAll(".type-btn");

typeButtons.forEach((btn) => {
btn.addEventListener("click", () => {
    typeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentType = btn.dataset.type;
});
});

function formatNaira(n) {
return "₦" + Math.round(n).toLocaleString();
}

function save() {
localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function renderSummary() {
const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
document.getElementById("incomeValue").textContent = formatNaira(income);
document.getElementById("expenseValue").textContent = formatNaira(expense);
document.getElementById("balanceValue").textContent = formatNaira(income - expense);
}

function renderBreakdown() {
const expenses = transactions.filter((t) => t.type === "expense");
const totals = {};
expenses.forEach((t) => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
});

const container = document.getElementById("breakdown");
const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

if (entries.length === 0) {
    container.innerHTML = '<p class="empty-note">No expenses logged yet.</p>';
    return;
}

const max = entries[0][1];
container.innerHTML = entries.map(([category, amount]) => `
    <div class="breakdown-row">
    <span>${category}</span>
    <div class="breakdown-track"><div class="breakdown-fill" style="width:${(amount / max) * 100}%"></div></div>
    <span class="breakdown-amount">${formatNaira(amount)}</span>
    </div>
`).join("");
}

function renderList() {
const list = document.getElementById("txList");

if (transactions.length === 0) {
    list.innerHTML = '<p class="empty-note">Nothing logged yet. Add your first transaction above.</p>';
    return;
}

const sorted = [...transactions].sort((a, b) => b.id - a.id);
list.innerHTML = sorted.map((t) => `
    <div class="tx-row">
    <div>
        <div class="tx-desc">${t.desc}</div>
        <div class="tx-meta">${t.category} · ${new Date(t.id).toLocaleDateString()}</div>
    </div>
    <div class="tx-amount ${t.type}">${t.type === "income" ? "+" : "−"}${formatNaira(t.amount)}</div>
    <button class="tx-delete" data-id="${t.id}">Delete</button>
    </div>
`).join("");

list.querySelectorAll(".tx-delete").forEach((btn) => {
    btn.addEventListener("click", () => {
    transactions = transactions.filter((t) => t.id !== Number(btn.dataset.id));
    save();
    renderAll();
    });
});
}

function renderAll() {
renderSummary();
renderBreakdown();
renderList();
}

form.addEventListener("submit", (e) => {
e.preventDefault();
const desc = document.getElementById("desc").value.trim();
const amount = Number(document.getElementById("amount").value);
const category = document.getElementById("category").value;

if (!desc || !amount || amount <= 0) return;

transactions.push({
    id: Date.now(),
    desc,
    amount,
    category,
    type: currentType,
});

save();
form.reset();
renderAll();
});

renderAll();