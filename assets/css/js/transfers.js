const transactions = [
  { date: "2024-01-15", desc: "Grocery Store Purchase", to: "UID-1000256458695", amount: -75.50 },
  { date: "2024-01-14", desc: "Salary Deposit", to: "UID-1000085698598", amount: 3500.00 },
  { date: "2024-01-12", desc: "Online Shopping", to: "UID-10000123654789", amount: -120.00 },
  { date: "2024-01-10", desc: "Restaurant Bill", to: "UID-10012356896712", amount: -60.75 },
  { date: "2024-01-08", desc: "ATM Withdrawal", to: "UID-100156978965423", amount: -200.00 }
];

const table = document.getElementById("transactionTable");

/* RENDER TABLE */
function render(data) {
  table.innerHTML = "";

  data.forEach(tx => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${tx.date}</td>
      <td>${tx.desc}</td>
      <td>${tx.to}</td>
      <td style="color:${tx.amount > 0 ? 'lightgreen' : 'salmon'}">
        ${tx.amount > 0 ? '+' : ''}${tx.amount}
      </td>
    `;

    table.appendChild(row);
  });
}

/* FILTER LOGIC */
function applyFilters() {
  let filtered = [...transactions];

  const type = document.getElementById("typeFilter").value;

  if (type === "credit") {
    filtered = filtered.filter(tx => tx.amount > 0);
  } else if (type === "debit") {
    filtered = filtered.filter(tx => tx.amount < 0);
  }

  render(filtered);
}

/* EVENT LISTENERS */
document.getElementById("typeFilter").addEventListener("change", applyFilters);
document.getElementById("dateFilter").addEventListener("change", applyFilters);

/* INITIAL LOAD */
render(transactions);