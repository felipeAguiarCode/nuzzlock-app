import { loadSeed, getRandomRun, getRandomSideQuests } from "./generator.js";
import {
  setRun,
  setCurrentScreen,
  getCurrentPoketchApp,
  setCurrentPoketchApp,
  getPoketchAppsOrder,
  getEncountersCount,
  setEncountersCount,
  getEncountersPokemonId,
  setEncountersPokemonId,
  getStopwatchElapsedMs,
  setStopwatchElapsedMs,
  getStopwatchRunning,
  setStopwatchRunning,
} from "./state.js";
import { splash as splashConfig } from "./settings.js";
import { renderRun, showScreen, showPoketchApp, getSidequestsListEl, renderSidequests, updateEncountersUI, updateStopwatchDisplay } from "./dom.js";

function handleGenerateRun() {
  loadSeed()
    .then((seed) => {
      const run = getRandomRun(seed);
      setRun(run);
      setCurrentScreen("run");
      renderRun(run);
      showScreen("run");
    })
    .catch((err) => {
      console.error(err);
      alert("Não foi possível carregar as regras. Verifique se data/seed.json está acessível.");
    });
}

function handlePoketchPrev() {
  const order = getPoketchAppsOrder();
  const current = getCurrentPoketchApp();
  const idx = order.indexOf(current);
  const prevIdx = idx <= 0 ? order.length - 1 : idx - 1;
  setCurrentPoketchApp(order[prevIdx]);
  showPoketchApp(getCurrentPoketchApp());
  syncEncountersUI();
  syncStopwatchDisplay();
  if (getCurrentPoketchApp() === "sidequests") syncSidequests();
}

function handlePoketchHome() {
  const carousel = document.querySelector("[data-carousel]");
  const appsWrap = document.querySelector("[data-gameboy-apps]");
  if (!carousel || !appsWrap) return;
  carousel.classList.remove("is-hidden");
  appsWrap.classList.add("is-hidden");
}

function handlePoketchNext() {
  const order = getPoketchAppsOrder();
  const current = getCurrentPoketchApp();
  const idx = order.indexOf(current);
  const nextIdx = idx >= order.length - 1 ? 0 : idx + 1;
  setCurrentPoketchApp(order[nextIdx]);
  showPoketchApp(getCurrentPoketchApp());
  syncEncountersUI();
  syncStopwatchDisplay();
  if (getCurrentPoketchApp() === "sidequests") syncSidequests();
}

function syncEncountersUI() {
  updateEncountersUI(getEncountersPokemonId(), getEncountersCount());
}

function syncStopwatchDisplay() {
  updateStopwatchDisplay(getStopwatchElapsedMs());
}

function syncSidequests() {
  loadSeed()
    .then((seed) => {
      const quests = getRandomSideQuests(seed, 3);
      const listEl = getSidequestsListEl();
      if (listEl) renderSidequests(listEl, quests);
    })
    .catch((err) => console.error(err));
}

let stopwatchIntervalId = null;

function handleStopwatchStart() {
  if (getStopwatchRunning()) return;
  setStopwatchRunning(true);
  stopwatchIntervalId = setInterval(() => {
    setStopwatchElapsedMs(getStopwatchElapsedMs() + 100);
    updateStopwatchDisplay(getStopwatchElapsedMs());
  }, 100);
}

function handleStopwatchStop() {
  setStopwatchRunning(false);
  if (stopwatchIntervalId != null) {
    clearInterval(stopwatchIntervalId);
    stopwatchIntervalId = null;
  }
}

function handleStopwatchReset() {
  setStopwatchRunning(false);
  if (stopwatchIntervalId != null) {
    clearInterval(stopwatchIntervalId);
    stopwatchIntervalId = null;
  }
  setStopwatchElapsedMs(0);
  updateStopwatchDisplay(0);
}

function openEncountersNumberModal() {
  const modal = document.getElementById("encounters-number-modal");
  const input = document.getElementById("encounters-number-input");
  if (!modal || !input) return;
  input.value = String(getEncountersPokemonId());
  modal.classList.remove("is-hidden");
  modal.setAttribute("aria-hidden", "false");
  input.focus();
}

function closeEncountersNumberModal() {
  const modal = document.getElementById("encounters-number-modal");
  if (!modal) return;
  modal.classList.add("is-hidden");
  modal.setAttribute("aria-hidden", "true");
}

function submitEncountersNumberModal() {
  const input = document.getElementById("encounters-number-input");
  if (!input) return;
  const num = parseInt(input.value, 10);
  if (!Number.isNaN(num)) {
    setEncountersPokemonId(num);
    syncEncountersUI();
  }
  closeEncountersNumberModal();
}

function handleEncountersIncrement() {
  setEncountersCount(getEncountersCount() + 1);
  updateEncountersUI(getEncountersPokemonId(), getEncountersCount());
}

function openEncountersResetModal() {
  const modal = document.getElementById("encounters-reset-modal");
  if (!modal) return;
  modal.classList.remove("is-hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeEncountersResetModal() {
  const modal = document.getElementById("encounters-reset-modal");
  if (!modal) return;
  modal.classList.add("is-hidden");
  modal.setAttribute("aria-hidden", "true");
}

function confirmEncountersResetModal() {
  setEncountersCount(0);
  updateEncountersUI(getEncountersPokemonId(), getEncountersCount());
  closeEncountersResetModal();
}

function handlePokemonPrev() {
  setEncountersPokemonId(getEncountersPokemonId() - 1);
  updateEncountersUI(getEncountersPokemonId(), getEncountersCount());
}

function handlePokemonNext() {
  setEncountersPokemonId(getEncountersPokemonId() + 1);
  updateEncountersUI(getEncountersPokemonId(), getEncountersCount());
}

/* Segurar −/+ para passar mais rápido (repeat com aceleração) */
const HOLD_INITIAL_MS = 480;
const HOLD_REPEAT_MS = 160;
const HOLD_FAST_MS = 70;
const HOLD_STEPS_BEFORE_FAST = 6;

let holdTimeoutId = null;
let holdIntervalId = null;
let holdStepCount = 0;

function stopHoldRepeat() {
  if (holdTimeoutId != null) {
    clearTimeout(holdTimeoutId);
    holdTimeoutId = null;
  }
  if (holdIntervalId != null) {
    clearInterval(holdIntervalId);
    holdIntervalId = null;
  }
  holdStepCount = 0;
}

function startHoldRepeat(direction) {
  stopHoldRepeat();
  holdTimeoutId = setTimeout(() => {
    holdTimeoutId = null;
    if (direction === "prev") handlePokemonPrev();
    else handlePokemonNext();
    holdStepCount = 1;
    holdIntervalId = setInterval(() => {
      if (direction === "prev") handlePokemonPrev();
      else handlePokemonNext();
      holdStepCount++;
      if (holdStepCount === HOLD_STEPS_BEFORE_FAST) {
        clearInterval(holdIntervalId);
        holdIntervalId = setInterval(() => {
          if (direction === "prev") handlePokemonPrev();
          else handlePokemonNext();
        }, HOLD_FAST_MS);
      }
    }, HOLD_REPEAT_MS);
  }, HOLD_INITIAL_MS);
}

function setupHoldRepeat() {
  const prevBtn = document.querySelector("[data-action='pokemon-prev']");
  const nextBtn = document.querySelector("[data-action='pokemon-next']");
  const endHold = () => stopHoldRepeat();

  [prevBtn, nextBtn].forEach((btn, i) => {
    if (!btn) return;
    const direction = i === 0 ? "prev" : "next";
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      startHoldRepeat(direction);
    });
    btn.addEventListener("mouseup", endHold);
    btn.addEventListener("mouseleave", endHold);
    btn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      startHoldRepeat(direction);
    }, { passive: false });
    btn.addEventListener("touchend", endHold);
    btn.addEventListener("touchcancel", endHold);
  });
}

const CAROUSEL_SPRITE_BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

function hideSplash() {
  const splashEl = document.getElementById("splash");
  if (!splashEl) return;
  splashEl.classList.add("splash--out");
  setTimeout(() => splashEl.remove(), splashConfig.exitDurationMs);
}

function initSplashText() {
  const splashEl = document.getElementById("splash");
  if (!splashEl) return;
  const titleEl = splashEl.querySelector(".splash__title");
  const creditEl = splashEl.querySelector(".splash__credit");
  const versionEl = splashEl.querySelector(".splash__version");
  if (titleEl) titleEl.textContent = splashConfig.title;
  if (creditEl) creditEl.innerHTML = `${splashConfig.creditPrefix}<span class="splash__credit-name">${splashConfig.creditName}</span>`;
  if (versionEl) versionEl.textContent = splashConfig.version;
}

function randomPokemonId() {
  return Math.floor(1 + Math.random() * 1025);
}

function initCarousel() {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;
  const list = carousel.querySelector("[data-carousel-track]");
  if (list) {
    const buttons = list.querySelectorAll("[data-app-card]");
    buttons.forEach((btn) => {
      const img = btn.querySelector("[data-carousel-sprite]");
      if (img) img.src = `${CAROUSEL_SPRITE_BASE}${randomPokemonId()}.png`;
    });
  }
  const versionEl = carousel.querySelector("[data-carousel-version]");
  if (versionEl) versionEl.textContent = splashConfig.version;
}

function handleCarouselCardClick(appName) {
  const carousel = document.querySelector("[data-carousel]");
  const appsWrap = document.querySelector("[data-gameboy-apps]");
  if (!carousel || !appsWrap || !appName) return;
  carousel.classList.add("is-hidden");
  appsWrap.classList.remove("is-hidden");
  setCurrentPoketchApp(appName);
  showPoketchApp(appName);
  syncEncountersUI();
  syncStopwatchDisplay();
  if (appName === "sidequests") syncSidequests();
}

function init() {
  loadSeed().catch(() => {});

  initSplashText();
  setTimeout(hideSplash, splashConfig.durationMs);

  initCarousel();
  showPoketchApp(getCurrentPoketchApp());
  syncEncountersUI();
  syncStopwatchDisplay();
  setupHoldRepeat();

  const main = document.querySelector("[data-main]");
  if (main) {
    main.addEventListener("click", (e) => {
      const card = e.target.closest("[data-app-card]");
      if (card) {
        handleCarouselCardClick(card.getAttribute("data-app-card"));
        return;
      }
      const action = e.target.closest("[data-action]")?.getAttribute("data-action");
      switch (action) {
        case "generate-run":
          handleGenerateRun();
          break;
        case "poketch-home":
          handlePoketchHome();
          break;
        case "poketch-prev":
          handlePoketchPrev();
          break;
        case "poketch-next":
          handlePoketchNext();
          break;
        case "encounters-increment":
          handleEncountersIncrement();
          break;
        case "encounters-open-reset-modal":
          openEncountersResetModal();
          break;
        case "stopwatch-start":
          handleStopwatchStart();
          break;
        case "stopwatch-stop":
          handleStopwatchStop();
          break;
        case "stopwatch-reset":
          handleStopwatchReset();
          break;
        case "pokemon-prev":
          handlePokemonPrev();
          break;
        case "pokemon-next":
          handlePokemonNext();
          break;
        case "encounters-open-number-modal":
          openEncountersNumberModal();
          break;
        case "sidequest-toggle-done":
          e.preventDefault();
          e.stopPropagation();
          e.target.closest("[data-sidequest-item]")?.classList.toggle("sidequests__item--done");
          break;
        case "sidequest-roll":
          syncSidequests();
          break;
      }
    });
  }

  document.addEventListener("click", (e) => {
    const action = e.target.closest("[data-action]")?.getAttribute("data-action");
    if (action === "encounters-close-number-modal") closeEncountersNumberModal();
    if (action === "encounters-submit-number-modal") submitEncountersNumberModal();
    if (action === "encounters-close-reset-modal") closeEncountersResetModal();
    if (action === "encounters-confirm-reset-modal") confirmEncountersResetModal();
  });

  const numberInput = document.getElementById("encounters-number-input");
  if (numberInput) {
    numberInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitEncountersNumberModal();
      }
      if (e.key === "Escape") {
        e.preventDefault();
        closeEncountersNumberModal();
      }
    });
  }
}

init();
