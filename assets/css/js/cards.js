/* CARD DATA (IMAGES INCLUDED HERE ✅) */

const debitCards = [
  {
    title: "Checking Account Debit Card",
    number: "Ending in 4567",
    img: "images/Depth 6, Frame 1.jpg"
  }
];

const creditCards = [
  {
    title: "Rewards Credit Card",
    number: "Ending in 8901",
    img: "images/Depth 6, Frame 1 (1).jpg"
  },
  {
    title: "Travel Credit Card",
    number: "Ending in 2345",
    img: "images/Depth 6, Frame 1 (2).jpg"
  }
];

/* RENDER FUNCTION */
function renderCards(data, containerId) {
  const container = document.getElementById(containerId);

  data.forEach(card => {
    const div = document.createElement("div");
    div.className = "card-item";

    div.innerHTML = `
      <div class="card-info">
        <p>${card.title}</p>
        <small>${card.number}</small><br>
        <button onclick="manageCard('${card.title}')">Manage</button>
      </div>
      <img src="${card.img}" class="card-img">
    `;

    container.appendChild(div);
  });
}

/* MANAGE BUTTON */
function manageCard(name) {
  alert("Managing: " + name);
}

/* LOAD DATA */
renderCards(debitCards, "debitCards");
renderCards(creditCards, "creditCards");