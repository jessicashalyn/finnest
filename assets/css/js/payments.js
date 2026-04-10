let selectedCategory = "";
let paymentData = {};

/* PROVIDERS */
const providers = {
  Electricity: ["EB", "PowerGrid"],
  Mobile: ["Jio", "Airtel", "VI"],
  Internet: ["ACT", "BSNL", "Airtel Fiber"],
  Water: ["Metro Water", "Local Supply"]
};

/* SELECT CATEGORY */
function selectCategory(category) {
  selectedCategory = category;

  document.getElementById("categoryTitle").innerText = category + " Bill";

  const providerSelect = document.getElementById("provider");
  providerSelect.innerHTML = `<option value="">Select Provider</option>`;

  providers[category].forEach(p => {
    let opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    providerSelect.appendChild(opt);
  });
}

/* PROCEED */
function proceedPayment() {
  const provider = document.getElementById("provider").value;
  const account = document.getElementById("accountNumber").value;
  const amount = document.getElementById("amount").value;

  if (!provider || !account || !amount) {
    alert("Fill all fields!");
    return;
  }

  paymentData = {
    category: selectedCategory,
    provider,
    account,
    amount
  };

  document.getElementById("confirmBox").style.display = "block";

  document.getElementById("summary").innerText =
    `${selectedCategory} | ${provider} | ₹${amount}`;
}

/* CONFIRM */
function confirmPayment() {
  alert("Payment Successful!");

  saveReceipt();
  downloadPDF();
}

/* SAVE TO LOCAL STORAGE */
function saveReceipt() {
  let payments = JSON.parse(localStorage.getItem("payments")) || [];

  payments.push({
    ...paymentData,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("payments", JSON.stringify(payments));
}

/* DOWNLOAD PDF */
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Bill Payment Receipt", 20, 20);

  doc.text(`Category: ${paymentData.category}`, 20, 40);
  doc.text(`Provider: ${paymentData.provider}`, 20, 50);
  doc.text(`Account: ${paymentData.account}`, 20, 60);
  doc.text(`Amount: ₹${paymentData.amount}`, 20, 70);

  const pdfBase64 = doc.output("datauristring");

  let savedPDFs = JSON.parse(localStorage.getItem("pdfStatements")) || [];

  savedPDFs.push({
    name: "Bill Receipt",
    file: pdfBase64
  });

  localStorage.setItem("pdfStatements", JSON.stringify(savedPDFs));

  doc.save("Bill_Receipt.pdf");
}