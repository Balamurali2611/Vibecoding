let total = 0;
let categories = {};
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expenseForm");
const descEl = document.getElementById("desc");
const amountEl = document.getElementById("amount");
const categoryEl = document.getElementById("category");
const totalEl = document.getElementById("total");
const listEl = document.getElementById("expenseList");

// Initialize Chart
const ctx = document.getElementById("expenseChart").getContext("2d");
let chart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: [],
    datasets: [{
      label: "Expenses by Category",
      data: [],
      backgroundColor: [
        "#0077cc", "#f39c12", "#27ae60", "#c0392b",
        "#8e44ad", "#2ecc71", "#34495e", "#d35400"
      ],
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: "bottom" } }
  }
});

function updateChart() {
  categories = {};
  expenses.forEach(exp => {
    categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
  });
  chart.data.labels = Object.keys(categories);
  chart.data.datasets[0].data = Object.values(categories);
  chart.update();
}

function renderExpenses() {
  listEl.innerHTML = "";
  total = 0;
  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.textContent = `${exp.desc} (${exp.category}): ₹${exp.amount.toFixed(2)}`;
    listEl.appendChild(li);
    total += exp.amount;
  });
  totalEl.textContent = total.toFixed(2);
  updateChart();
}

// Initial render
renderExpenses();

// Submit handler
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const desc = descEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const category = categoryEl.value;

  if (!desc || isNaN(amount)) return;

  const exp = { desc, amount, category };
  expenses.push(exp);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
  form.reset();
});

// Export CSV
document.getElementById("exportCSV").addEventListener("click", () => {
  let csvContent = "data:text/csv;charset=utf-8,Description,Amount,Category\n";
  expenses.forEach(exp => {
    csvContent += `${exp.desc},${exp.amount.toFixed(2)},${exp.category}\n`;
  });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "budget_expenses.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
