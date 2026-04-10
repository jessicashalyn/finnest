/* FAQ DATA */
const faqs = [
  "How do I reset my password?",
  "How can I transfer money?",
  "What are the fees?",
  "How do I update info?",
  "What should I do if I suspect fraud?",
  "How do I close my account?"
];

const container = document.getElementById("faqContainer");

/* RENDER FAQ */
faqs.forEach(q => {
  const div = document.createElement("div");
  div.className = "faq-card";
  div.innerText = q;

  div.onclick = () => {
    showAnswer(q);
  };

  container.appendChild(div);
});

/* FAQ ANSWERS (Dynamic) */
function showAnswer(question) {
  let answer = "";

  switch (question) {
    case "How do I reset my password?":
      answer = "Go to Profile & Settings → Change Password.";
      break;
    case "How can I transfer money?":
      answer = "Go to Transfers → Enter details → Confirm.";
      break;
    case "What are the fees?":
      answer = "Basic banking is free. Charges apply for premium services.";
      break;
    case "How do I update info?":
      answer = "Go to Profile & Settings → Edit Profile.";
      break;
    case "What should I do if I suspect fraud?":
      answer = "Immediately contact support or block your account.";
      break;
    case "How do I close my account?":
      answer = "Contact support to request account closure.";
      break;
  }

  alert(answer);
}

/* ========================= */
/* 💬 DYNAMIC CHAT SUPPORT   */
/* ========================= */

function startChat() {
  document.getElementById("chatBox").style.display = "block";
}

/* SEND MESSAGE */
function sendMessage() {
  const input = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  const message = input.value.trim();

  if (!message) return;

  /* USER MESSAGE */
  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.innerText = message;
  chatMessages.appendChild(userMsg);

  input.value = "";

  /* AUTO BOT RESPONSE */
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "bot-msg";
    botMsg.innerText = getBotReply(message);
    chatMessages.appendChild(botMsg);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 800);
}

/* BOT LOGIC */
function getBotReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("password")) {
    return "You can reset your password in Profile & Settings.";
  }

  if (msg.includes("transfer")) {
    return "Go to Transfers section to send money.";
  }

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hello! How can I help you today?";
  }

  if (msg.includes("fraud")) {
    return "Please contact support immediately and secure your account.";
  }

  return "Our support team will contact you soon.";
}

/* CLOSE CHAT */
function closeChat() {
  document.getElementById("chatBox").style.display = "none";
}