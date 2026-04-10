function showNotifications() {
  alert("No new notifications 🔔");
}

function openProfile() {
  alert("Opening profile settings 👤");
}

/* SHOW USER NAME */
const user = localStorage.getItem("loggedInUser") || "Guest";
document.getElementById("userName").innerText = user;
document.getElementById("welcomeText").innerText = "Welcome back, " + user.toUpperCase();

/* ADD IMAGE VIA JS */
const imgContainer = document.getElementById("accountImage");

const img = document.createElement("img");
img.src = "images/Depth 5, Frame 0.jpg"; // banking image
img.alt = "Account Overview";

imgContainer.appendChild(img);


/* ACTION BUTTONS */
function action(type) {
  alert(type + " clicked!");
}


/* TRANSACTIONS DATA */
const transactions = [
  { date: "2024-01-15", desc: "Grocery Store", to: "User123", amount: "-₹500" },
  { date: "2024-01-14", desc: "Salary", to: "Company", amount: "+₹50,000" },
  { date: "2024-01-12", desc: "Online Shopping", to: "Amazon", amount: "-₹2,000" },
  { date: "2024-01-10", desc: "Restaurant", to: "Cafe", amount: "-₹800" },
  { date: "2024-01-08", desc: "ATM Withdrawal", to: "ATM", amount: "-₹3,000" }
];

/* RENDER TABLE */
const table = document.getElementById("transactionTable");

transactions.forEach(tx => {
  const row = `
    <tr>
      <td>${tx.date}</td>
      <td>${tx.desc}</td>
      <td>${tx.to}</td>
      <td>${tx.amount}</td>
    </tr>
  `;
  table.innerHTML += row;
});

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}
