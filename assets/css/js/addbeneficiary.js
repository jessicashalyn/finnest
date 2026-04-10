function saveBeneficiary() {
  const name = document.getElementById("name").value;
  const account = document.getElementById("account").value;
  const ifsc = document.getElementById("ifsc").value;
  const bank = document.getElementById("bank").value;

  if (!name || !account || !ifsc || !bank) {
    alert("Fill all fields!");
    return;
  }

  let beneficiaries = JSON.parse(localStorage.getItem("beneficiaries")) || [];

  beneficiaries.push({
    name,
    account,
    ifsc,
    bank
  });

  localStorage.setItem("beneficiaries", JSON.stringify(beneficiaries));

  alert("Beneficiary Added Successfully!");

  window.location.href = "create.html"; // go to send money
}

function cancel() {
  window.location.href = "accounts.html";
}