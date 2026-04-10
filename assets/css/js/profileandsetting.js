/* LOAD SAVED SETTINGS */
window.onload = function () {
  const biometric = localStorage.getItem("biometric");
  const lang = localStorage.getItem("language");

  if (biometric === "true") {
    document.getElementById("biometricToggle").checked = true;
  }

  if (lang) {
    document.getElementById("language").value = lang;
  }
};

/* SAVE BIOMETRIC */
document.getElementById("biometricToggle").addEventListener("change", function () {
  localStorage.setItem("biometric", this.checked);
});

/* SAVE LANGUAGE */
document.getElementById("language").addEventListener("change", function () {
  localStorage.setItem("language", this.value);
});

/* ACTIONS */
function editProfile() {
  alert("Opening profile editor...");
}

function changePassword() {
  alert("Redirecting to change password...");
}