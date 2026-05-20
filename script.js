const introScreen = document.querySelector("#introScreen");
const confessionScreen = document.querySelector("#confessionScreen");
const roseFinalScreen = document.querySelector("#roseFinalScreen");
const startButton = document.querySelector("#startButton");
const yesButton = document.querySelector("#yesButton");
const noButton = document.querySelector("#noButton");
const bgMusic = document.querySelector("#bgMusic");
const namePanel = document.querySelector(".name-panel");
const boyNameInput = document.querySelector("#boyNameInput");
const girlNameInput = document.querySelector("#girlNameInput");

const defaultName = "某某";
const screens = [introScreen, confessionScreen, roseFinalScreen];
const screenByHash = {
  "": introScreen,
  "#introScreen": introScreen,
  "#confessionScreen": confessionScreen,
  "#roseFinalScreen": roseFinalScreen,
};
const unlockedScreens = new Set([introScreen.id]);

function cleanName(value) {
  return value.trim() || defaultName;
}

function updateNames() {
  const boyName = cleanName(boyNameInput.value);
  const girlName = cleanName(girlNameInput.value);

  document.querySelectorAll('[data-role="boy-name"]').forEach((node) => {
    node.textContent = boyName;
  });
  document.querySelectorAll('[data-role="girl-name"]').forEach((node) => {
    node.textContent = girlName;
  });
  document.title = `${boyName}给${girlName}的 520`;
}

function playMusic() {
  if (!bgMusic) return;

  bgMusic.volume = 0.55;
  bgMusic.play().catch(() => {
    // Browsers may block audio or the local mp3 may not exist yet.
  });
}

function armMusicFallback() {
  document.addEventListener("click", playMusic, { once: true });
  document.addEventListener("touchstart", playMusic, { once: true });
}

function setActiveScreen(nextScreen) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen === nextScreen);
  });
  namePanel.classList.toggle("is-name-panel-hidden", nextScreen !== introScreen);
  nextScreen.scrollTop = 0;
}

function unlockScreen(screen) {
  unlockedScreens.add(screen.id);
}

function safeScreenFromHash() {
  const requestedScreen = screenByHash[window.location.hash] || introScreen;
  return unlockedScreens.has(requestedScreen.id) ? requestedScreen : introScreen;
}

function showScreen(nextScreen) {
  unlockScreen(nextScreen);
  const nextHash = `#${nextScreen.id}`;
  if (window.location.hash === nextHash) {
    setActiveScreen(nextScreen);
    return;
  }
  window.location.hash = nextHash;
}

function moveNoButton() {
  const offsetX = Math.round((Math.random() * 140) - 70);
  const offsetY = Math.round((Math.random() * 80) - 40);
  noButton.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  noButton.textContent = "再想想嘛";
}

function celebrateYes() {
  playMusic();
  showScreen(roseFinalScreen);
  document.body.classList.add("celebration-burst");
  window.setTimeout(() => {
    document.body.classList.remove("celebration-burst");
  }, 1300);
}

startButton.addEventListener("click", () => {
  playMusic();
  showScreen(confessionScreen);
});
yesButton.addEventListener("click", celebrateYes);
noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("click", moveNoButton);
boyNameInput.addEventListener("input", updateNames);
girlNameInput.addEventListener("input", updateNames);
window.addEventListener("hashchange", () => {
  const nextScreen = safeScreenFromHash();
  if (nextScreen !== screenByHash[window.location.hash]) {
    window.location.hash = `#${nextScreen.id}`;
    return;
  }
  setActiveScreen(nextScreen);
});
document.addEventListener("DOMContentLoaded", () => {
  updateNames();
  const nextScreen = safeScreenFromHash();
  if (nextScreen !== screenByHash[window.location.hash]) {
    window.location.replace(`#${nextScreen.id}`);
  }
  setActiveScreen(nextScreen);
  playMusic();
  armMusicFallback();
});
