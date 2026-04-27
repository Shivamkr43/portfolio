const yearElement = document.getElementById("year");
const themeToggle = document.getElementById("theme-toggle");
const revealItems = document.querySelectorAll(".reveal");
const typingText = document.getElementById("typing-text");
const avatar = document.getElementById("ai-avatar");
const aiHead = document.querySelector(".ai-head");
const aiGlow = document.querySelector(".ai-glow");
const aiPupils = document.querySelectorAll(".ai-pupil");
const profilePhoto = document.getElementById("profile-photo");
const cursorOrb = document.getElementById("cursor-orb");
const cards = document.querySelectorAll(".card");
const interactiveElements = document.querySelectorAll("a, button, .card");
const introScreen = document.getElementById("intro-screen");
const introLoader = document.getElementById("intro-loader");
const introGreet = document.getElementById("intro-greet");
const mainContent = document.getElementById("main-content");
const assistantFab = document.getElementById("assistant-fab");
const assistantPanel = document.getElementById("assistant-panel");
const assistantClose = document.getElementById("assistant-close");
const assistantForm = document.getElementById("assistant-form");
const assistantInput = document.getElementById("assistant-input");
const assistantBody = document.getElementById("assistant-body");

yearElement.textContent = new Date().getFullYear();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.16 });
revealItems.forEach((item) => observer.observe(item));

const textToType = "BCA Student at Rayat Bahra University, Mohali, Punjab";
let typeIndex = 0;
function runTypingAnimation() {
  if (typeIndex <= textToType.length) {
    typingText.textContent = textToType.slice(0, typeIndex);
    typeIndex += 1;
    setTimeout(runTypingAnimation, 55);
  }
}
runTypingAnimation();

let orbX = window.innerWidth / 2;
let orbY = window.innerHeight / 2;
let targetX = orbX;
let targetY = orbY;
function animateOrb() {
  orbX += (targetX - orbX) * 0.18;
  orbY += (targetY - orbY) * 0.18;
  cursorOrb.style.left = `${orbX}px`;
  cursorOrb.style.top = `${orbY}px`;
  requestAnimationFrame(animateOrb);
}
animateOrb();

document.addEventListener("mousemove", (event) => {
  targetX = event.clientX;
  targetY = event.clientY;
  if (!avatar) return;
  const rect = avatar.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const tiltX = ((event.clientY - centerY) / window.innerHeight) * 9;
  const tiltY = ((event.clientX - centerX) / window.innerWidth) * -9;
  avatar.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

  const localX = event.clientX - centerX;
  const localY = event.clientY - centerY;
  const faceMoveX = Math.max(-10, Math.min(10, localX * 0.07));
  const faceMoveY = Math.max(-8, Math.min(8, localY * 0.07));
  if (aiHead) {
    aiHead.style.transform = `translate(${faceMoveX}px, ${faceMoveY}px)`;
  }
  if (aiGlow) {
    aiGlow.style.transform = `translate(${faceMoveX * 0.45}px, ${faceMoveY * 0.45}px)`;
  }
  aiPupils.forEach((pupil) => {
    const eye = pupil.parentElement;
    const eyeRect = eye.getBoundingClientRect();
    const eyeCenterX = eyeRect.left + eyeRect.width / 2;
    const eyeCenterY = eyeRect.top + eyeRect.height / 2;
    const angle = Math.atan2(event.clientY - eyeCenterY, event.clientX - eyeCenterX);
    const maxTravel = 3.5;
    const moveX = Math.cos(angle) * maxTravel;
    const moveY = Math.sin(angle) * maxTravel;
    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

interactiveElements.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursorOrb.style.width = "30px";
    cursorOrb.style.height = "30px";
    cursorOrb.style.opacity = "0.75";
  });
  element.addEventListener("mouseleave", () => {
    cursorOrb.style.width = "18px";
    cursorOrb.style.height = "18px";
    cursorOrb.style.opacity = "1";
  });
});

cards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 5;
    const rotateX = ((y / rect.height) - 0.5) * -5;
    card.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

window.addEventListener("scroll", () => {
  const offset = window.scrollY * 0.04;
  document.documentElement.style.setProperty("--parallax-shift", `${offset}px`);
});

profilePhoto.addEventListener("error", () => {
  profilePhoto.style.display = "none";
});

function addAssistantMessage(text, sender = "bot") {
  const msg = document.createElement("p");
  msg.className = sender === "user" ? "user-msg" : "bot-msg";
  msg.textContent = text;
  assistantBody.appendChild(msg);
  assistantBody.scrollTop = assistantBody.scrollHeight;
}

function getAssistantReply(query) {
  const q = query.toLowerCase();
  if (q.includes("email") || q.includes("contact")) {
    return "You can contact Shivam at Skumar43@gmail.com.";
  }
  if (q.includes("github")) {
    return "GitHub: https://github.com/Shivamkr43";
  }
  if (q.includes("linkedin")) {
    return "LinkedIn: https://www.linkedin.com/in/shivam-kumar";
  }
  if (q.includes("skills")) {
    return "Shivam focuses on HTML, CSS, JavaScript, C Programming, and problem solving.";
  }
  if (q.includes("project")) {
    return "Current featured project is this interactive developer portfolio.";
  }
  return "I can help you navigate this portfolio. Try asking about skills, projects, email, GitHub, or LinkedIn.";
}

assistantFab.addEventListener("click", () => {
  assistantPanel.classList.toggle("show");
  assistantPanel.setAttribute("aria-hidden", assistantPanel.classList.contains("show") ? "false" : "true");
});
assistantClose.addEventListener("click", () => {
  assistantPanel.classList.remove("show");
  assistantPanel.setAttribute("aria-hidden", "true");
});
assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = assistantInput.value.trim();
  if (!query) return;
  addAssistantMessage(query, "user");
  const reply = getAssistantReply(query);
  setTimeout(() => addAssistantMessage(reply, "bot"), 350);
  assistantInput.value = "";
});

window.addEventListener("load", () => {
  document.body.classList.add("intro-active");
  setTimeout(() => {
    introLoader.style.display = "none";
    introGreet.classList.add("show");
  }, 4500);

  setTimeout(() => {
    introScreen.classList.add("hide");
    mainContent.classList.add("show");
    document.body.classList.remove("intro-active");
  }, 7000);
});
