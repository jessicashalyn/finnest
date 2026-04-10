document.addEventListener("DOMContentLoaded", () => {
  const heroImageContainer = document.getElementById("hero-image");
  const img = document.createElement("img");
  img.src = "images/Depth 6, Frame 16.jpg";
  img.alt = "Mobile Banking";
  heroImageContainer.appendChild(img);
});

function login() {
  alert("Login functionality triggered!");
}

function register() {
  alert("Register functionality triggered!");
}

function startDemo() {
  alert("Demo Started!");
}

/* Optional: Add dynamic interaction */
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    alert(card.innerText + " clicked!");
  });
});

function navigate(section) {
  alert("Navigating to " + section);
}

function showDisclaimer() {
  alert("This is a mock UI for educational/demo purposes only.");
}

function login() {
  window.location.href = "login.html";
}

function register() {
  window.location.href = "register.html";
}

function goToHome() {
  const user = localStorage.getItem("loggedInUser");

  if (user) {
    window.location.href = "home.html";
  } else {
    alert("Please login first!");
    window.location.href = "login.html";
  }
}