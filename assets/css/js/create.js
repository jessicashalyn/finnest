function transferMoney() {
  const from = document.getElementById("fromAccount").value;
  const to = document.getElementById("toAccount").value;
  const amount = document.getElementById("amount").value;
  const remarks = document.getElementById("remarks").value;

  if (!from || !to || !amount) {
    alert("Please fill all required fields!");
    return;
  }

  // SAVE TRANSACTION
  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  const newTransaction = {
    from,
    to,
    amount,
    remarks,
    date: new Date().toLocaleString(),
    status: "Completed"
  };

  transactions.push(newTransaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  // SHOW SUCCESS
  document.querySelector(".form-box").style.display = "none";
  document.getElementById("successBox").style.display = "block";

  document.getElementById("successDetails").innerText =
    `₹${amount} sent successfully to ${to}`;
}

/* CANCEL */
function cancelTransfer() {
  window.location.href = "accounts.html";
}

/* BACK */
function goBack() {
  window.location.href = "accounts.html";
}


window.onload = function () {
  const dropdown = document.getElementById("beneficiarySelect");

  let beneficiaries = JSON.parse(localStorage.getItem("beneficiaries")) || [];

  beneficiaries.forEach(b => {
    let option = document.createElement("option");
    option.value = b.account;
    option.textContent = `${b.name} - ${b.account}`;
    dropdown.appendChild(option);
  });
};