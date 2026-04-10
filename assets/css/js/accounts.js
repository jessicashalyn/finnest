/* ACCOUNT DATA */
const account = {
  type: "Checking",
  branch: "Main Branch",
  accNo: "MB0001234",
  balance: "$5,250.00"
};

/* LINKED CARDS */
const cards = [
  { type: "Debit Card" },
  { type: "Credit Card" }
];

/* LOAD ACCOUNT INFO */
function loadAccount() {
  const container = document.getElementById("accountInfo");

  container.innerHTML = `
    <div class="account-row">
      <span><strong>Account Type:</strong> ${account.type}</span>
      <span><strong>Branch:</strong> ${account.branch}</span>
    </div>

    <div class="account-row">
      <span><strong>Account No:</strong> ${account.accNo}</span>
      <span><strong>Balance:</strong> ${account.balance}</span>
    </div>
  `;
}

/* LOAD LINKED CARDS */
function loadCards() {
  const container = document.getElementById("cardsContainer");

  cards.forEach(card => {
    const div = document.createElement("div");
    div.className = "card-item";

    div.innerHTML = `
      💳 ${card.type}
    `;

    container.appendChild(div);
  });
}

/* NAVIGATION */
function goToNotifications() {
  window.location.href = "notifications.html";
}

/* INIT */
window.onload = function () {
  loadAccount();
  loadCards();
};