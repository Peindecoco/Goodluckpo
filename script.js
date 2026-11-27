const openButtons = [document.querySelector("#openLetter"), document.querySelector("#openLetterText")];
const envelope = document.querySelector(".envelope");
const welcome = document.querySelector("#welcome");
const letter = document.querySelector("#letter");
const reminders = document.querySelector("#reminders");
const finalSection = document.querySelector("#final");

function revealSection(section) {
  section.classList.remove("hidden-section");
  section.classList.add("visible-section");
  window.setTimeout(() => section.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
}

function openTheLetter() {
  envelope.classList.add("open");
  window.setTimeout(() => {
    welcome.style.display = "none";
    revealSection(letter);
  }, 450);
}
openButtons.forEach(button => button.addEventListener("click", openTheLetter));

document.querySelector("#toReminders").addEventListener("click", () => revealSection(reminders));
document.querySelector("#toFinal").addEventListener("click", () => revealSection(finalSection));

document.querySelectorAll(".reminder-card").forEach(card => {
  card.addEventListener("click", () => {
    const expanded = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!expanded));
  });
});

const encouragements = [
  "You are capable of more than you give yourself credit for.",
  "Your pace is still progress. Keep going at your own rhythm.",
  "You deserve to make time for the things that make you happy.",
  "Even the little steps deserve to be celebrated.",
  "You don't need to be perfect to make the people who care about you proud.",
  "Keep being curious. Keep creating. Keep being you.",
  "Whatever you decide to pursue, I'll be cheering you on."
];
let lastEncouragement = -1;
document.querySelector("#anotherReminder").addEventListener("click", () => {
  let next;
  do { next = Math.floor(Math.random() * encouragements.length); } while (next === lastEncouragement);
  lastEncouragement = next;
  document.querySelector("#encouragement").textContent = encouragements[next];
});

document.querySelector("#sendHearts").addEventListener("click", () => {
  const container = document.querySelector(".floating-hearts");
  const symbols = ["♡", "♥", "✧", "♡", "♥"];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    heart.style.fontSize = `${14 + Math.random() * 19}px`;
    container.appendChild(heart);
    window.setTimeout(() => heart.remove(), 3600);
  }
  document.querySelector("#heartFeedback").textContent = "A little love, sent your way. ♡";
});

document.querySelector("#readAgain").addEventListener("click", () => {
  finalSection.classList.add("hidden-section");
  finalSection.classList.remove("visible-section");
  reminders.classList.add("hidden-section");
  reminders.classList.remove("visible-section");
  letter.classList.add("hidden-section");
  letter.classList.remove("visible-section");
  welcome.style.display = "";
  envelope.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Optional gentle tone: generated in-browser only after the visitor taps the sound control.
let audioContext = null;
let oscillator = null;
let gainNode = null;
const musicToggle = document.querySelector("#musicToggle");
musicToggle.addEventListener("click", () => {
  const isOn = musicToggle.getAttribute("aria-pressed") === "true";
  if (isOn) {
    if (gainNode) gainNode.gain.setTargetAtTime(0, audioContext.currentTime, 0.15);
    if (oscillator) oscillator.stop(audioContext.currentTime + 0.4);
    oscillator = null;
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.innerHTML = '♫ <span>sound off</span>';
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    musicToggle.innerHTML = '♫ <span>not supported</span>';
    return;
  }
  audioContext = new AudioCtx();
  oscillator = audioContext.createOscillator();
  gainNode = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 261.63;
  gainNode.gain.value = 0.018;
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start();
  musicToggle.setAttribute("aria-pressed", "true");
  musicToggle.innerHTML = '♫ <span>sound on</span>';
});
