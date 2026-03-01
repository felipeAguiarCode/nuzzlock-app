const POKETCH_APPS = ["run", "encounters", "sidequests", "stopwatch"];

let state = {
  run: null,
  currentScreen: "home",
  /** Qual app do pokétch está ativo: "run" | "encounters" | "sidequests" | "stopwatch" */
  currentPoketchApp: "run",
  /** Contador da tela encounters */
  encountersCount: 0,
  /** ID do Pokémon exibido na tela encounters (ex.: 1 = Bulbasaur) */
  encountersPokemonId: 1,
  /** Cronômetro: tempo decorrido em milissegundos */
  stopwatchElapsedMs: 0,
  /** Cronômetro: está rodando? */
  stopwatchRunning: false,
};

function getState() {
  return { ...state };
}

function setState(partial) {
  state = { ...state, ...partial };
}

function getRun() {
  return state.run;
}

function setRun(run) {
  state.run = run;
}

function getCurrentScreen() {
  return state.currentScreen;
}

function setCurrentScreen(screenName) {
  state.currentScreen = screenName;
}

function getCurrentPoketchApp() {
  return state.currentPoketchApp;
}

function setCurrentPoketchApp(appName) {
  if (POKETCH_APPS.includes(appName)) {
    state.currentPoketchApp = appName;
  }
}

function getEncountersCount() {
  return state.encountersCount;
}

function setEncountersCount(n) {
  state.encountersCount = Math.max(0, Math.floor(Number(n)) || 0);
}

function getEncountersPokemonId() {
  return state.encountersPokemonId;
}

function setEncountersPokemonId(id) {
  const n = Math.max(1, Math.min(1025, Math.floor(Number(id)) || 1));
  state.encountersPokemonId = n;
}

function getPoketchAppsOrder() {
  return [...POKETCH_APPS];
}

function getStopwatchElapsedMs() {
  return state.stopwatchElapsedMs;
}

function setStopwatchElapsedMs(ms) {
  state.stopwatchElapsedMs = Math.max(0, Math.floor(Number(ms)) || 0);
}

function getStopwatchRunning() {
  return state.stopwatchRunning;
}

function setStopwatchRunning(running) {
  state.stopwatchRunning = Boolean(running);
}

export {
  getState,
  setState,
  getRun,
  setRun,
  getCurrentScreen,
  setCurrentScreen,
  getCurrentPoketchApp,
  setCurrentPoketchApp,
  getEncountersCount,
  setEncountersCount,
  getEncountersPokemonId,
  setEncountersPokemonId,
  getPoketchAppsOrder,
  getStopwatchElapsedMs,
  setStopwatchElapsedMs,
  getStopwatchRunning,
  setStopwatchRunning,
};
