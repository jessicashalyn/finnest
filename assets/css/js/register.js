let generatedOTP = "";
let otpSent = false;

/* HANDLE OTP BUTTON */
function handleOTP() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const otpInput = document.getElementById("otp").value.trim();
  const button = document.querySelector("button");

  // VALIDATION
  if (!name || !email || !phone || !password || !confirmPassword) {
    alert("Please fill all fields!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  /* STEP 1 → SEND OTP */
  if (!otpSent) {
    generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();
    alert("Your OTP is: " + generatedOTP); // demo only

    document.getElementById("otpSection").style.display = "block";

    otpSent = true;
    button.innerText = "Verify & Register"; // change button text

    return;
  }

  /* STEP 2 → VERIFY OTP */
  if (otpInput !== generatedOTP) {
    alert("Invalid OTP!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find(user => user.username === email);

  if (exists) {
    alert("User already exists!");
    return;
  }

  // SAVE USER
  users.push({
    username: email,
    password: password,
    name: name,
    phone: phone
  });

  localStorage.setItem("users", JSON.stringify(users));

  // ✅ HIDE FULL CONTAINER (IMPORTANT FIX)
  document.querySelector(".register-container").style.display = "none";

  // ✅ SHOW SUCCESS SCREEN
  document.getElementById("successScreen").style.display = "block";
}


/* NAVIGATION */
function goToLogin() {
  window.location.href = "login.html";
}