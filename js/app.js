
/* ---------- Home pieces (FR-03) ---------- */

const STATUS_MSG = {
    ok: 'Chill ka lang, on track! ✅',
    warning: 'Hinay-hinay, 80% used ⚠️',
    over: 'Over budget na 😬',
};

function heroCard(s) {
    return `
    <section class="card hero status-${s.status}">
        <p class="muted">Remaining ${state.budget.period} baon</p>

        <p class="big">${calc.peso(s.remaining)}</p>

        <div class="bar" role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="${s.percentUsed}">
            <i style="width:${s.percentUsed}%"></i>
        </div>

        <p class="muted">${STATUS_MSG[s.status]}</p>
    </section>
    `;
}

function statsRow(s) {
    const stat = (label, value) => `
        <div class="card stat">
            <span class="muted">${label}</span>
            <b>${value}</b>
        </div>
    `;

    return `
    <section class="stats">
        ${stat('Safe to spend / day', calc.peso(s.safePerDay))}
        ${stat('Days left', s.daysLeft)}
        ${stat('Spent', calc.peso(s.spent))}
    </section>
    `;
}

const pct = (part, whole) =>
    Math.round((part / Math.max(whole, 1)) * 100);

function categoryCard(s) {
    const row = (c) => `
        <li>
            <div class="item">
                <span class="emoji" aria-hidden="true">${c.emoji}</span>
                <span class="grow">${c.label}</span>
                <span class="amt">${calc.peso(c.total)}</span>
            </div>

            <div class="catbar">
                <i style="width:${pct(c.total, s.spent)}%"></i>
            </div>
        </li>
    `;

    const body = s.byCategory.length
        ? `<ul class="list">${s.byCategory.map(row).join('')}</ul>`
        : '<p class="muted">No expenses yet. Tap + to log one.</p>';

    return `
        <section class="card">
            <h3>Spending by Category</h3>
            ${body}
        </section>
    `;
}

/* ---------- views ---------- */

function renderHome() {
    const s = calc.summarize(state.budget, state.expenses);

    view.innerHTML =
        heroCard(s) +
        statsRow(s) +
        categoryCard(s);
}
