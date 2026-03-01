/**
 * Configurable UI strings and order for the app.
 * Use these in state, DOM init, and when rendering titles/buttons.
 */

/** Splash screen: texts and animation timing */
export const splash = {
  /** Main title (e.g. "nuzzlock pokétch app") */
  title: "nuzzlock pokétch app",
  /** Line before the name (e.g. "created by ") */
  creditPrefix: "created by ",
  /** Author name shown in the credit line */
  creditName: "Felipe Aguiar",
  /** Version line (e.g. "v1.0.0 – vanilla") */
  version: "v1.0.0 – vanilla",
  /** Time in ms the splash is visible before the exit animation starts */
  durationMs: 4200,
  /** Duration in ms of the exit (slide-out) animation */
  exitDurationMs: 500,
};

/** Display names: home menu label + screen title (h1/h2) for each app */
export const screenNames = {
  run: "Nuzzlock Generator",
  encounters: "Shiny Encounters",
  sidequests: "Professor Side Quest",
  stopwatch: "Stopwatch",
};

/** Button labels per screen (main action buttons, etc.) */
export const buttonLabels = {
  run: {
    newRun: "+ new run",
  },
  encounters: {
    // optional overrides if you add configurable labels later
  },
  sidequests: {},
  stopwatch: {
    start: "START",
    stop: "STOP",
    reset: "RESET",
  },
};

/** Order of apps on the home screen and for prev/next navigation */
export const screenOrder = ["run", "encounters", "sidequests", "stopwatch"];
