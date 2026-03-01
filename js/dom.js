const MAIN = "[data-main]";
const SCREEN_HOME = "[data-screen='home']";
const SCREEN_RUN = "[data-screen='run']";
const RUN_META = "[data-run-meta]";
const RUN_CONTENT = "[data-run-content]";
const SECTION = "[data-section]";
const POKETCH_APP = "[data-app]";
const ENCOUNTERS_SPRITE = "[data-encounters-sprite]";
const ENCOUNTERS_NUMBER = "[data-encounters-number]";
const ENCOUNTERS_DIGITS = "[data-encounters-digits]";
const ENCOUNTERS_NAME = "[data-encounters-name]";
const POKEMON_SPRITE_BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/";
const POKEAPI_POKEMON = "https://pokeapi.co/api/v2/pokemon/";
const SIDEQUESTS_LIST = "[data-sidequests-list]";

function getMain() {
  return document.querySelector(MAIN);
}

function getHomeContainer() {
  return document.querySelector(SCREEN_HOME);
}

function getRunContainer() {
  return document.querySelector(SCREEN_RUN);
}

function getRunMetaEl() {
  return document.querySelector(RUN_META);
}

function getSectionEl(sectionKey) {
  return document.querySelector(`[data-section="${sectionKey}"]`);
}

function getPoketchAppEl(appName) {
  return document.querySelector(`[data-app="${appName}"]`);
}

function getSidequestsListEl() {
  return document.querySelector(SIDEQUESTS_LIST);
}

function showPoketchApp(appName) {
  const apps = document.querySelectorAll(POKETCH_APP);
  apps.forEach((el) => {
    const isActive = el.getAttribute("data-app") === appName;
    el.classList.toggle("is-hidden", !isActive);
    el.setAttribute("aria-hidden", isActive ? "false" : "true");
  });
  window.scrollTo(0, 0);
}

function showScreen(screenName) {
  const home = getHomeContainer();
  const run = getRunContainer();
  if (!home || !run) return;

  const isRun = screenName === "run";
  home.classList.toggle("is-hidden", isRun);
  run.classList.toggle("is-hidden", !isRun);
  run.setAttribute("aria-hidden", isRun ? "false" : "true");
  if (isRun) {
    window.scrollTo(0, 0);
  }
}

function renderRunMeta(meta) {
  const el = getRunMetaEl();
  if (!el || !meta) return;
  el.textContent = meta.seedId ? "seed : " + meta.seedId : "";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

const SECTION_ICONS = {
  identity: '<svg class="rule-block__icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/></svg>',
  capture: '<svg class="rule-block__icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12c0 4.97 4.03 9 9 9s9-4.03 9-9-4.03-9-9-9"/></svg>',
  battle: '<svg class="rule-block__icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  progression: '<svg class="rule-block__icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l5-5-5-5M13 17l5-5-5-5"/><path d="M3 12h18"/></svg>',
  consequence: '<svg class="rule-block__icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
};

const MAX_ITEMS_PER_BOX = 3;

function pickRandomSubset(arr, count) {
  const list = arr || [];
  const shuffled = [...list].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, list.length));
}

function wrapCollapsibleSection(sectionKey, title, bodyHtml) {
  const icon = SECTION_ICONS[sectionKey] || "";
  return `<details class="rule-block__details" open><summary class="rule-block__header"><span class="rule-block__icon">${icon}</span><span class="rule-block__title">${escapeHtml(title)}</span></summary><div class="rule-block__body">${bodyHtml}</div></details>`;
}

function renderIdentity(sectionEl, identity, identityExtras) {
  if (!sectionEl || !identity) return;
  const title = "IDENTIDADE DA RUN";
  const restrictions = identity.restrictions || [];
  const listItems = [...restrictions, ...(identityExtras || [])];
  let body = `<p><strong>${escapeHtml(identity.name)}</strong></p><p>${escapeHtml(identity.description || "")}</p>`;
  if (listItems.length) {
    body += "<ul class=\"rule-block__list\">";
    listItems.forEach((r) => { body += `<li>${escapeHtml(r)}</li>`; });
    body += "</ul>";
  }
  sectionEl.innerHTML = wrapCollapsibleSection("identity", title, `<div class="rule-block__item">${body}</div>`);
  sectionEl.classList.remove("rule-block--scoring");
}

function renderCapture(sectionEl, capture) {
  if (!sectionEl || !capture) return;
  const title = "REGRAS DE CAPTURA";
  const perRoute = capture.perRoute ?? 2;
  const useOne = capture.useUntilNextGym ?? 1;
  const substituteText = capture.canSubstitute !== false ? "Substituir livremente" : "Não substituir até próximo ginásio";
  const allRules = [
    `Até ${perRoute} por rota`,
    `Usar ${useOne} até próximo ginásio`,
    substituteText,
  ];
  const rules = pickRandomSubset(allRules, MAX_ITEMS_PER_BOX);
  let body = "<ul class=\"rule-block__list\">";
  rules.forEach((r) => { body += `<li>${r}</li>`; });
  body += "</ul>";
  sectionEl.innerHTML = wrapCollapsibleSection("capture", title, `<div class="rule-block__item">${body}</div>`);
  sectionEl.classList.remove("rule-block--scoring");
}

function renderBattle(sectionEl, battle) {
  if (!sectionEl || !battle) return;
  const title = "REGRAS DE BATALHA";
  const allRules = [
    battle.itemsAllowed ? `Itens: máx ${battle.itemsMaxPerBattle ?? 3}/batalha` : "Sem itens em batalha",
    "Trocar livremente",
    battle.reviveAllowed ? "Revive permitido" : "Sem Revive",
    battle.levelCap ? "Level cap no líder" : "Sem level cap",
  ];
  const rules = pickRandomSubset(allRules, MAX_ITEMS_PER_BOX);
  let body = "<ul class=\"rule-block__list\">";
  rules.forEach((r) => { body += `<li>${r}</li>`; });
  body += "</ul>";
  sectionEl.innerHTML = wrapCollapsibleSection("battle", title, `<div class="rule-block__item">${body}</div>`);
  sectionEl.classList.remove("rule-block--scoring");
}

function renderProgression(sectionEl, progression) {
  if (!sectionEl || !progression || !progression.length) return;
  const title = "PROGRESSÃO LEVE";
  let body = "<ul class=\"rule-block__list\">";
  progression.forEach((ev) => {
    body += `<li>Ginásio ${ev.gym}: ${escapeHtml(ev.text)}</li>`;
  });
  body += "</ul>";
  sectionEl.innerHTML = wrapCollapsibleSection("progression", title, `<div class="rule-block__item">${body}</div>`);
  sectionEl.classList.remove("rule-block--scoring");
}

function renderConsequence(sectionEl, consequence) {
  if (!sectionEl) return;
  const title = "SISTEMA DE QUEDA";
  const c = consequence && typeof consequence === "object" ? consequence : {};
  const lines = [c.singleFaint, c.faintRule].filter(Boolean);
  const displayLines = pickRandomSubset(lines, MAX_ITEMS_PER_BOX);
  let body = displayLines.length
    ? displayLines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")
    : "<p>Sem consequência por desmaio.</p>";
  sectionEl.innerHTML = wrapCollapsibleSection("consequence", title, `<div class="rule-block__item">${body}</div>`);
  sectionEl.classList.remove("rule-block--scoring");
}

function renderRun(run) {
  if (!run) return;
  renderRunMeta(run.meta);
  renderIdentity(getSectionEl("identity"), run.identity, run.identityExtras);
  renderCapture(getSectionEl("capture"), run.capture);
  renderBattle(getSectionEl("battle"), run.battle);
  renderProgression(getSectionEl("progression"), run.progression);
  renderConsequence(getSectionEl("consequence"), run.consequence);
}

function getEncountersSpriteEl() {
  return document.querySelector(ENCOUNTERS_SPRITE);
}
function getEncountersNumberEl() {
  return document.querySelector(ENCOUNTERS_NUMBER);
}
function getEncountersDigitsEl() {
  return document.querySelector(ENCOUNTERS_DIGITS);
}
function getEncountersNameEl() {
  return document.querySelector(ENCOUNTERS_NAME);
}

function renderSidequests(containerEl, quests) {
  if (!containerEl || !Array.isArray(quests)) return;
  const html = quests
    .map(
      (q) =>
        `<li class="sidequests__item" data-sidequest-item>
          <details class="sidequests__details">
            <summary class="sidequests__summary">
              <span class="sidequests__name">${escapeHtml(q.name || "")}</span>
              <button type="button" class="sidequests__done btn-poketch" data-action="sidequest-toggle-done" aria-label="Marcar como feito">
                <span class="btn-poketch-face">OK</span>
              </button>
            </summary>
            <p class="sidequests__desc">${escapeHtml(q.description || "")}</p>
          </details>
        </li>`
    )
    .join("");
  containerEl.innerHTML = html;
}

function updateEncountersUI(pokemonId, count) {
  const spriteEl = getEncountersSpriteEl();
  const numberEl = getEncountersNumberEl();
  const digitsEl = getEncountersDigitsEl();
  if (spriteEl) {
    spriteEl.src = `${POKEMON_SPRITE_BASE}${pokemonId}.png`;
    spriteEl.alt = `Pokémon #${pokemonId}`;
  }
  if (numberEl) {
    numberEl.textContent = `# ${String(pokemonId).padStart(3, "0")}`;
  }
  if (digitsEl) {
    digitsEl.textContent = String(count).padStart(4, "0");
  }
  fetchAndSetPokemonName(pokemonId);
}

function fetchAndSetPokemonName(pokemonId) {
  const nameEl = getEncountersNameEl();
  if (!nameEl) return;
  nameEl.textContent = "…";
  fetch(`${POKEAPI_POKEMON}${pokemonId}`)
    .then((res) => (res.ok ? res.json() : Promise.reject(res)))
    .then((data) => {
      if (nameEl && data?.name) {
        nameEl.textContent = data.name;
      }
    })
    .catch(() => {
      if (nameEl) nameEl.textContent = "—";
    });
}

function formatStopwatchMs(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  return `${m}:${s}`;
}

function getStopwatchDisplayEl() {
  return document.querySelector("[data-stopwatch-display]");
}

function updateStopwatchDisplay(ms) {
  const el = getStopwatchDisplayEl();
  if (el) el.textContent = formatStopwatchMs(ms);
}

export {
  getMain,
  getHomeContainer,
  getRunContainer,
  getRunMetaEl,
  getSectionEl,
  getPoketchAppEl,
  getSidequestsListEl,
  showPoketchApp,
  showScreen,
  renderRun,
  renderSidequests,
  updateEncountersUI,
  getEncountersSpriteEl,
  getEncountersNumberEl,
  getEncountersDigitsEl,
  getEncountersNameEl,
  updateStopwatchDisplay,
  formatStopwatchMs,
};
