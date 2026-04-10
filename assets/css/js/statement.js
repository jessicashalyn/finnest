let data = [
  { desc: "Grocery Shopping", amount: -120, date: "2024-07-25", ref: "TXN123", type: "debit", status: "Completed" },
  { desc: "Salary Deposit", amount: 2500, date: "2024-07-20", ref: "TXN456", type: "credit", status: "Completed" },
  { desc: "Online Purchase", amount: -80, date: "2024-07-18", ref: "TXN789", type: "debit", status: "Completed" },
  { desc: "ATM Withdrawal", amount: -200, date: "2024-07-15", ref: "TXN111", type: "debit", status: "Completed" },
  { desc: "Pending Transfer", amount: -300, date: "2024-07-10", ref: "TXN222", type: "debit", status: "Pending" }
];

let filtered = [...data];

/* RENDER TABLE */
function renderTable() {
  const tbody = document.getElementById("tableBody");
  const empty = document.getElementById("emptyState");

  tbody.innerHTML = "";

  if (filtered.length === 0) {
    empty.style.display = "block";
    return;
  } else {
    empty.style.display = "none";
  }

  filtered.forEach(txn => {
    const row = `
      <tr>
        <td>${txn.desc}</td>
        <td>${txn.amount}</td>
        <td>${txn.date}</td>
        <td>${txn.ref}</td>
        <td>${txn.status}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

/* FILTER BY TYPE */
function filterType(type) {
  if (type === "all") {
    filtered = [...data];
  } else {
    filtered = data.filter(d => d.type === type);
  }
  renderTable();
}

/* DATE FILTER */
function filterRange(days) {
  const today = new Date();
  filtered = data.filter(d => {
    const dDate = new Date(d.date);
    return (today - dDate) / (1000 * 3600 * 24) <= days;
  });
  renderTable();
}

/* SEARCH */
function searchData(val) {
  filtered = data.filter(d =>
    d.desc.toLowerCase().includes(val.toLowerCase())
  );
  renderTable();
}

/* RESET */
function resetFilters() {
  filtered = [...data];
  renderTable();
}

/* EXPORT (DEMO) */
function downloadPDF() {
  alert("PDF Downloaded (Demo)");
}

function downloadExcel() {
  alert("Excel Downloaded (Demo)");
}

function emailStatement() {
  alert("Email Sent (Demo)");
}

/* NAV */
function goToNotifications() {
  window.location.href = "notifications.html";
}

/* INIT */
window.onload = renderTable;