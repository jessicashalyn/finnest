const data = {
  today: [
    { icon: "💸", text: "Payment Sent" },
    { icon: "💳", text: "Balance Update" }
  ],
  yesterday: [
    { icon: "🔒", text: "Security Alert" },
    { icon: "💰", text: "Payment Received" }
  ],
  lastWeek: [
    { icon: "🎁", text: "Special Offer" }
  ]
};

const container = document.getElementById("notificationsContainer");

/* FUNCTION TO CREATE SECTION */
function createSection(title, items) {
  let html = `<div class="section"><h4>${title}</h4>`;

  items.forEach(item => {
    html += `
      <div class="card">
        <div class="icon-box">${item.icon}</div>
        <p>${item.text}</p>
      </div>
    `;
  });

  html += `</div>`;
  return html;
}

/* RENDER */
container.innerHTML =
  createSection("Today", data.today) +
  createSection("Yesterday", data.yesterday) +
  createSection("Last Week", data.lastWeek);