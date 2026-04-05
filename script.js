'use strict';

/* MOCK DATA */
const MOCK_TRANSACTIONS = [
  { id: 1, date: '2025-01-05', desc: 'Monthly Salary', category: 'Salary', type: 'income', amount: 45000 },
  { id: 2, date: '2025-01-08', desc: 'Rent Payment', category: 'Housing', type: 'expense', amount: 15000 },
  { id: 3, date: '2025-01-10', desc: 'Grocery Store', category: 'Food', type: 'expense', amount: 3500 },
  { id: 4, date: '2025-01-12', desc: 'Netflix & Spotify', category: 'Entertainment', type: 'expense', amount: 499 },
  { id: 5, date: '2025-01-15', desc: 'Freelance Project', category: 'Freelance', type: 'income', amount: 12000 },
  { id: 6, date: '2025-01-18', desc: 'Gas Station', category: 'Transport', type: 'expense', amount: 2200 },
  { id: 7, date: '2025-01-20', desc: 'Doctor Visit', category: 'Healthcare', type: 'expense', amount: 1500 },
  { id: 8, date: '2025-01-22', desc: 'Online Shopping', category: 'Shopping', type: 'expense', amount: 4500 },
  { id: 9, date: '2025-01-25', desc: 'Electric Bill', category: 'Utilities', type: 'expense', amount: 1800 },
  { id: 10, date: '2025-01-28', desc: 'Stock Dividend', category: 'Investment', type: 'income', amount: 5000 },
  { id: 11, date: '2025-02-01', desc: 'Monthly Salary', category: 'Salary', type: 'income', amount: 45000 },
  { id: 12, date: '2025-02-03', desc: 'Restaurant Dinner', category: 'Food', type: 'expense', amount: 1800 },
  { id: 13, date: '2025-02-06', desc: 'Rent Payment', category: 'Housing', type: 'expense', amount: 15000 },
  { id: 14, date: '2025-02-09', desc: 'Bus Pass', category: 'Transport', type: 'expense', amount: 800 },
  { id: 15, date: '2025-02-14', desc: 'Valentine Gift', category: 'Shopping', type: 'expense', amount: 2500 },
  { id: 16, date: '2025-02-16', desc: 'Freelance Design', category: 'Freelance', type: 'income', amount: 18000 },
  { id: 17, date: '2025-02-20', desc: 'Water Bill', category: 'Utilities', type: 'expense', amount: 600 },
  { id: 18, date: '2025-02-22', desc: 'Cinema Tickets', category: 'Entertainment', type: 'expense', amount: 700 },
  { id: 19, date: '2025-02-25', desc: 'Gym Membership', category: 'Healthcare', type: 'expense', amount: 1200 },
  { id: 20, date: '2025-02-27', desc: 'Bonus Income', category: 'Salary', type: 'income', amount: 8000 },
  { id: 21, date: '2025-03-01', desc: 'Monthly Salary', category: 'Salary', type: 'income', amount: 45000 },
  { id: 22, date: '2025-03-04', desc: 'Supermarket', category: 'Food', type: 'expense', amount: 4200 },
  { id: 23, date: '2025-03-06', desc: 'Rent Payment', category: 'Housing', type: 'expense', amount: 15000 },
  { id: 24, date: '2025-03-10', desc: 'Uber Rides', category: 'Transport', type: 'expense', amount: 1500 },
  { id: 25, date: '2025-03-13', desc: 'Freelance Consult', category: 'Freelance', type: 'income', amount: 10000 },
  { id: 26, date: '2025-03-15', desc: 'Phone Bill', category: 'Utilities', type: 'expense', amount: 999 },
  { id: 27, date: '2025-03-18', desc: 'Clothing Store', category: 'Shopping', type: 'expense', amount: 3500 },
  { id: 28, date: '2025-03-20', desc: 'Investment Return', category: 'Investment', type: 'income', amount: 7500 },
  { id: 29, date: '2025-03-24', desc: 'Pharmacy', category: 'Healthcare', type: 'expense', amount: 800 },
  { id: 30, date: '2025-03-28', desc: 'Streaming Services', category: 'Entertainment', type: 'expense', amount: 649 },
  { id: 31, date: '2025-04-01', desc: 'Monthly Salary', category: 'Salary', type: 'income', amount: 45000 },
  { id: 32, date: '2025-04-04', desc: 'Grocery Shopping', category: 'Food', type: 'expense', amount: 3800 },
  { id: 33, date: '2025-04-07', desc: 'Rent Payment', category: 'Housing', type: 'expense', amount: 15000 },
  { id: 34, date: '2025-04-10', desc: 'Car Maintenance', category: 'Transport', type: 'expense', amount: 6500 },
  { id: 35, date: '2025-04-14', desc: 'Freelance Writing', category: 'Freelance', type: 'income', amount: 9000 },
  { id: 36, date: '2025-04-17', desc: 'Internet Bill', category: 'Utilities', type: 'expense', amount: 1100 },
  { id: 37, date: '2025-04-20', desc: 'Books & Courses', category: 'Shopping', type: 'expense', amount: 2200 },
  { id: 38, date: '2025-04-23', desc: 'Concert Tickets', category: 'Entertainment', type: 'expense', amount: 2500 },
  { id: 39, date: '2025-04-25', desc: 'Dividend Income', category: 'Investment', type: 'income', amount: 4800 },
  { id: 40, date: '2025-04-28', desc: 'Dentist Visit', category: 'Healthcare', type: 'expense', amount: 3500 },
];

/* STATE */
let state = {
  transactions: [],
  role: 'viewer',
  filter: 'all',
  search: '',
  sortCol: 'date',
  sortDir: 'desc',
  editingId: null,
  formType: 'expense',
  darkMode: true,
};

/* LOCAL STORAGE */
const LS_KEY = 'finpulse_data';

function saveToLS() {
  localStorage.setItem(LS_KEY, JSON.stringify({
    transactions: state.transactions,
    darkMode: state.darkMode,
  }));
}

function loadFromLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      state.transactions = data.transactions || MOCK_TRANSACTIONS;
      state.darkMode = data.darkMode ?? true;
    } else {
      state.transactions = [...MOCK_TRANSACTIONS];
    }
  } catch (_) {
    state.transactions = [...MOCK_TRANSACTIONS];
  }
}

/* CHART INSTANCES */
let lineChartInst = null;
let pieChartInst = null;

/* DOM REFS */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* UTILITIES */
function fmt(n) {
  return '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtCompact(n) {
  return '₹' + Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function fmtDate(d) {
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getMonthKey(d) {
  return d.slice(0, 7); 
}

function getMonthLabel(ym) {
  const [y, m] = ym.split('-');
  const dt = new Date(+y, +m - 1, 1);
  return dt.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

function genId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

/* DERIVED DATA */
function getTotals() {
  let income = 0, expenses = 0;
  state.transactions.forEach(t => {
    if (t.type === 'income') income += t.amount;
    else expenses += t.amount;
  });
  return { income, expenses, balance: income - expenses };
}

function getCategoryTotals() {
  const map = {};
  state.transactions
    .filter(t => t.type === 'expense')
    .forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
  return map;
}

function getMonthlyData() {
  const months = {};
  state.transactions.forEach(t => {
    const mk = getMonthKey(t.date);
    if (!months[mk]) months[mk] = { income: 0, expenses: 0 };
    if (t.type === 'income') months[mk].income += t.amount;
    else months[mk].expenses += t.amount;
  });
  return Object.entries(months)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([mk, v]) => ({ label: getMonthLabel(mk), ...v }));
}

function getFilteredTransactions() {
  let list = [...state.transactions];

  // filter
  if (state.filter !== 'all') {
    list = list.filter(t => t.type === state.filter);
  }

  // search
  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter(t =>
      t.desc.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.type.toLowerCase().includes(q) ||
      String(t.amount).includes(q)
    );
  }

  // sort
  list.sort((a, b) => {
    let va = a[state.sortCol], vb = b[state.sortCol];
    if (state.sortCol === 'amount') { va = +va; vb = +vb; }
    if (va < vb) return state.sortDir === 'asc' ? -1 : 1;
    if (va > vb) return state.sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  return list;
}

/* RENDER CARDS */
function renderCards() {
  const { income, expenses, balance } = getTotals();
  $('totalBalance').textContent = fmt(balance);
  $('totalIncome').textContent = fmt(income);
  $('totalExpenses').textContent = fmt(expenses);
  $('balanceChange').textContent = balance >= 0 ? `▲ Net positive` : `▼ Net negative`;
  $('incomeCount').textContent = state.transactions.filter(t => t.type === 'income').length + ' transactions';
  $('expenseCount').textContent = state.transactions.filter(t => t.type === 'expense').length + ' transactions';
}

/* RENDER CHARTS */
function getChartColors() {
  const isDark = state.darkMode;
  return {
    gridColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    tickColor: isDark ? '#525d72' : '#8892a4',
    tooltipBg: isDark ? '#1a1e29' : '#ffffff',
    tooltipBorder: isDark ? '#2e3347' : '#d4d8e8',
    tooltipText: isDark ? '#e8ecf4' : '#1a1e29',
  };
}

function renderLineChart() {
  const monthly = getMonthlyData();
  const labels = monthly.map(m => m.label);
  const income = monthly.map(m => m.income);
  const expense = monthly.map(m => m.expenses);
  const c = getChartColors();

  const ctx = document.getElementById('lineChart').getContext('2d');

  if (lineChartInst) lineChartInst.destroy();

  lineChartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Income',
          data: income,
          borderColor: '#22d07a',
          backgroundColor: 'rgba(34,208,122,0.08)',
          pointBackgroundColor: '#22d07a',
          pointRadius: 5,
          pointHoverRadius: 7,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Expenses',
          data: expense,
          borderColor: '#f05b5b',
          backgroundColor: 'rgba(240,91,91,0.08)',
          pointBackgroundColor: '#f05b5b',
          pointRadius: 5,
          pointHoverRadius: 7,
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: c.tickColor, font: { family: 'DM Mono', size: 11 }, boxWidth: 12, padding: 16 }
        },
        tooltip: {
          backgroundColor: c.tooltipBg,
          borderColor: c.tooltipBorder,
          borderWidth: 1,
          titleColor: c.tooltipText,
          bodyColor: c.tickColor,
          padding: 12,
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString('en-IN')}`
          }
        }
      },
      scales: {
        x: { grid: { color: c.gridColor }, ticks: { color: c.tickColor, font: { family: 'DM Mono', size: 11 } } },
        y: {
          grid: { color: c.gridColor },
          ticks: {
            color: c.tickColor,
            font: { family: 'DM Mono', size: 11 },
            callback: v => '₹' + v.toLocaleString('en-IN')
          }
        }
      }
    }
  });
}

const PIE_COLORS = [
  '#5b6af0', '#22d07a', '#f05b5b', '#f0c55b', '#a78bfa',
  '#fb923c', '#38bdf8', '#f472b6', '#4ade80', '#e879f9'
];

function renderPieChart() {
  const catTotals = getCategoryTotals();
  const labels = Object.keys(catTotals);
  const values = Object.values(catTotals);
  const colors = labels.map((_, i) => PIE_COLORS[i % PIE_COLORS.length]);
  const c = getChartColors();

  const ctx = document.getElementById('pieChart').getContext('2d');
  if (pieChartInst) pieChartInst.destroy();

  pieChartInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors.map(col => col + 'cc'),
        borderColor: colors,
        borderWidth: 2,
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: c.tickColor,
            font: { family: 'DM Mono', size: 10 },
            boxWidth: 10, padding: 10, usePointStyle: true,
          }
        },
        tooltip: {
          backgroundColor: c.tooltipBg,
          borderColor: c.tooltipBorder,
          borderWidth: 1,
          titleColor: c.tooltipText,
          bodyColor: c.tickColor,
          padding: 10,
          callbacks: {
            label: ctx => ` ${ctx.label}: ₹${ctx.parsed.toLocaleString('en-IN')}`
          }
        }
      }
    }
  });
}

/* RENDER TABLE */
function renderTable() {
  const list = getFilteredTransactions();
  const tbody = $('txnBody');
  const empty = $('emptyState');
  const isAdmin = state.role === 'admin';

  // update sorted column header
  $$('.txn-table th.sortable').forEach(th => {
    th.classList.remove('sorted');
    if (th.dataset.col === state.sortCol) th.classList.add('sorted');
    th.querySelector('.sort-icon').textContent =
      th.dataset.col === state.sortCol
        ? (state.sortDir === 'asc' ? '↑' : '↓')
        : '⇅';
  });

  if (list.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  tbody.innerHTML = list.map(t => `
    <tr data-id="${t.id}">
      <td class="date-col">${fmtDate(t.date)}</td>
      <td><span class="cat-chip">${t.category}</span></td>
      <td>${t.desc}</td>
      <td class="amount-col ${t.type === 'income' ? 'amount-income' : 'amount-expense'}">
        ${t.type === 'income' ? '+' : '-'}${fmt(t.amount)}
      </td>
      <td><span class="type-chip ${t.type}">${t.type}</span></td>
      <td class="admin-only">
        ${isAdmin ? `
          <div class="action-btns">
            <button class="btn-edit" onclick="openEditModal(${t.id})">Edit</button>
            <button class="btn-delete" onclick="deleteTransaction(${t.id})">Delete</button>
          </div>
        ` : '—'}
      </td>
    </tr>
  `).join('');
}

/* RENDER INSIGHTS */
function renderInsights() {
  const { income, expenses } = getTotals();
  const catTotals = getCategoryTotals();
  const monthly = getMonthlyData();

  // top category
  let topCat = '—', topAmt = 0;
  Object.entries(catTotals).forEach(([cat, amt]) => {
    if (amt > topAmt) { topAmt = amt; topCat = cat; }
  });
  $('topCategory').textContent = topCat;
  $('topCategoryAmt').textContent = topAmt > 0 ? fmt(topAmt) + ' spent' : '';

  // savings
  const savings = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
  $('savingsRate').textContent = savings + '%';

  // totals
  const inc = state.transactions.filter(t => t.type === 'income').length;
  const exp = state.transactions.filter(t => t.type === 'expense').length;
  $('totalTxns').textContent = state.transactions.length;
  $('txnBreakdown').textContent = `${inc} income · ${exp} expenses`;

  // monthly bars
  const maxVal = Math.max(...monthly.flatMap(m => [m.income, m.expenses]), 1);
  $('monthlyRows').innerHTML = monthly.map(m => {
    const incW = Math.round((m.income / maxVal) * 100);
    const expW = Math.round((m.expenses / maxVal) * 100);
    return `
      <div class="monthly-row">
        <div class="month-label">${m.label}</div>
        <div class="month-bars">
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill bar-fill--income"  style="width:${incW}%"></div></div>
            <div class="bar-amount" style="color:var(--green)">${fmtCompact(m.income)}</div>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill bar-fill--expense" style="width:${expW}%"></div></div>
            <div class="bar-amount" style="color:var(--red)">${fmtCompact(m.expenses)}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ROLE UI */
function applyRoleUI() {
  const isAdmin = state.role === 'admin';
  $$('.admin-only').forEach(el => {
    el.style.display = isAdmin ? '' : 'none';
  });
  $('roleBadge').textContent = state.role.toUpperCase();
  $('roleBadge').style.color = isAdmin ? 'var(--yellow)' : 'var(--accent2)';
}

/* SECTION NAVIGATION */
const SECTIONS = ['overview', 'transactions', 'insights'];
const TITLES = { overview: 'Overview', transactions: 'Transactions', insights: 'Insights' };

function navigateTo(section) {
  SECTIONS.forEach(s => {
    document.getElementById('section-' + s).classList.toggle('hidden', s !== section);
  });
  $$('.nav-item').forEach(a => {
    a.classList.toggle('active', a.dataset.section === section);
  });
  $('pageTitle').textContent = TITLES[section];

  if (section === 'transactions') renderTable();
  if (section === 'insights') renderInsights();
}

/* MODAL */
function openAddModal() {
  state.editingId = null;
  state.formType = 'expense';
  $('modalTitle').textContent = 'Add Transaction';
  $('fDate').value = new Date().toISOString().slice(0, 10);
  $('fDesc').value = '';
  $('fAmount').value = '';
  $('fCategory').value = 'Food';
  $$('.type-btn').forEach(b => b.classList.toggle('active', b.dataset.type === 'expense'));
  $('modalOverlay').classList.remove('hidden');
}

window.openEditModal = function (id) {
  const t = state.transactions.find(x => x.id === id);
  if (!t) return;
  state.editingId = id;
  state.formType = t.type;
  $('modalTitle').textContent = 'Edit Transaction';
  $('fDate').value = t.date;
  $('fDesc').value = t.desc;
  $('fAmount').value = t.amount;
  $('fCategory').value = t.category;
  $$('.type-btn').forEach(b => b.classList.toggle('active', b.dataset.type === t.type));
  $('modalOverlay').classList.remove('hidden');
};

function closeModal() {
  $('modalOverlay').classList.add('hidden');
}

function saveTransaction() {
  const date = $('fDate').value;
  const desc = $('fDesc').value.trim();
  const amount = parseFloat($('fAmount').value);
  const category = $('fCategory').value;
  const type = state.formType;

  if (!date || !desc || isNaN(amount) || amount <= 0) {
    alert('Please fill in all fields with valid values.');
    return;
  }

  if (state.editingId !== null) {
    const idx = state.transactions.findIndex(t => t.id === state.editingId);
    if (idx !== -1) state.transactions[idx] = { id: state.editingId, date, desc, amount, category, type };
  } else {
    state.transactions.push({ id: genId(), date, desc, amount, category, type });
  }

  saveToLS();
  closeModal();
  renderAll();
}

window.deleteTransaction = function (id) {
  if (!confirm('Delete this transaction?')) return;
  state.transactions = state.transactions.filter(t => t.id !== id);
  saveToLS();
  renderAll();
};

/* RENDER ALL */
function renderAll() {
  renderCards();
  renderLineChart();
  renderPieChart();
  // if transactions or insights tab is visible, re-render them
  if (!$('section-transactions').classList.contains('hidden')) renderTable();
  if (!$('section-insights').classList.contains('hidden')) renderInsights();
  applyRoleUI();
}

/* THEME */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  $('themeToggle').querySelector('.theme-icon').textContent = state.darkMode ? '☀' : '☾';
}

/* EVENT LISTENERS */
function initEvents() {

  // Navigation
  $$('.nav-item').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(a.dataset.section);
      document.querySelector('.sidebar').classList.remove('open');
    });
  });

  const sidebar = document.querySelector('.sidebar');
  const menuBtn = $('menuToggle');
  const closeBtn = $('sidebarClose');

  menuBtn.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.add('open');
    } else {
      sidebar.classList.toggle('closed');
    }
  });

  closeBtn.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('open');
    } else {
      sidebar.classList.add('closed');
    }
  });

  // Role select
  $('roleSelect').addEventListener('change', e => {
    state.role = e.target.value;
    applyRoleUI();
    renderTable();
  });

  // Theme toggle
  $('themeToggle').addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    applyTheme();
    saveToLS();
    renderLineChart();
    renderPieChart();
  });

  // Add transaction button
  $('addTxnBtn').addEventListener('click', openAddModal);

  // Modal close / cancel
  $('modalClose').addEventListener('click', closeModal);
  $('cancelBtn').addEventListener('click', closeModal);
  $('modalOverlay').addEventListener('click', e => { if (e.target === $('modalOverlay')) closeModal(); });

  // Save modal
  $('saveBtn').addEventListener('click', saveTransaction);

  // Type toggle in modal
  $$('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.formType = btn.dataset.type;
      $$('.type-btn').forEach(b => b.classList.toggle('active', b.dataset.type === state.formType));
    });
  });

  // Search
  $('searchInput').addEventListener('input', e => {
    state.search = e.target.value;
    renderTable();
  });

  // Filter buttons
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      $$('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === state.filter));
      renderTable();
    });
  });

  // Sort headers
  $$('.txn-table th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      if (state.sortCol === th.dataset.col) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortCol = th.dataset.col;
        state.sortDir = 'asc';
      }
      renderTable();
    });
  });

  // Close sidebar button
  $('sidebarClose').addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('open');
    }
  });


  // Keyboard: Escape closes modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

function getGreeting(name) {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 18) greeting = "Good Afternoon";
  else greeting = "Good Evening";

  return `${name}`;
}

/* INIT */
function init() {
  loadFromLS();
  applyTheme();
  navigateTo('overview');
  applyRoleUI();
  renderAll();
  initEvents();
  $('welcomeText').textContent = getGreeting("User");
}

document.addEventListener('DOMContentLoaded', init);
