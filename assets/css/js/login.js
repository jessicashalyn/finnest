/* ✅ STEP 1: Initialize users (only first time) */
let users = JSON.parse(localStorage.getItem("users")) || [];

const defaultUsers = [
  { username: "gaythiri", password: "1234" },
  { username: "jessica", password: "123" }
];

// Merge users (avoid duplicates)
defaultUsers.forEach(newUser => {
  if (!users.find(u => u.username === newUser.username)) {
    users.push(newUser);
  }
});

localStorage.setItem("users", JSON.stringify(users));


/* ✅ STEP 2: Login Logic */
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const remember = document.getElementById("remember").checked;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Validation
  if (!username || !password) {
    alert("Please fill all fields!");
    return;
  }

  // Check user
  const validUser = users.find(user => 
    user.username === username && user.password === password
  );

  if (validUser) {
    alert("Login successful!");

    // Save logged-in user
    localStorage.setItem("loggedInUser", username);

    if (remember) {
      localStorage.setItem("rememberUser", username);
    } else {
      localStorage.removeItem("rememberUser");
    }

    // Redirect
    window.location.href = "index.html";

  } else {
    alert("Invalid username or password!");
  }
});


/* ✅ STEP 3: Auto-fill remembered user */
window.onload = function() {
  const rememberedUser = localStorage.getItem("rememberUser");

  if (rememberedUser) {
    document.getElementById("username").value = rememberedUser;
    document.getElementById("remember").checked = true;
  }
};


/* ✅ Forgot Password */
function forgotPassword() {
  alert("Password recovery link sent (demo)");
} 