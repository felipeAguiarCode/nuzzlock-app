let seedCache = null;

function getSeedUrl() {
  return new URL("../data/seed.json", import.meta.url).href;
}

async function loadSeed() {
  if (seedCache) return seedCache;
  const url = getSeedUrl();
  const response = await fetch(url);
  if (!response.ok) throw new Error("Falha ao carregar seed.json");
  seedCache = await response.json();
  return seedCache;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickRandomSubset(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, arr.length));
}

function pickN(arr, n) {
  const list = arr || [];
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(pickRandom(list));
  }
  return result;
}

function buildCapture(seed) {
  const c = seed.capture || {};
  return {
    perRoute: pickRandom(c.perRoute ?? [2]),
    useUntilNextGym: pickRandom(c.useUntilNextGym ?? [1]),
    canSubstitute: pickRandom(c.canSubstitute ?? [true]),
  };
}

function buildBattle(seed) {
  const b = seed.battle || {};
  return {
    itemsAllowed: pickRandom(b.itemsAllowed ?? [true]),
    itemsMaxPerBattle: pickRandom(b.itemsMaxPerBattle ?? [3]),
    reviveAllowed: pickRandom(b.reviveAllowed ?? [false]),
    levelCap: pickRandom(b.levelCap ?? [true]),
  };
}

const MAX_ITEMS_PER_BOX = 3;

function getRandomRun(seed) {
  const meta = seed.meta || {};
  const name = pickRandom(meta.seedNames || ["oak"]);
  const sixDigits = String(Math.floor(100000 + Math.random() * 900000));
  const region = pickRandom(meta.regions || ["kanto"]);
  const seedId = `${name}-${sixDigits}-${region}`;
  const game = pickRandom(meta.games || ["Pokémon FireRed"]);

  const identity = pickRandom(seed.identity || []);
  const identityExtrasList = seed.identityExtras || [];
  const identityExtras = identityExtrasList.length ? [pickRandom(identityExtrasList)] : [];
  const capture = buildCapture(seed);
  const battle = buildBattle(seed);
  const progression = pickRandomSubset(seed.progression || [], MAX_ITEMS_PER_BOX);
  const consequence = pickRandom(seed.consequence || []) || {};

  return {
    meta: {
      seedId,
      game,
      difficultyLabel: meta.difficultyLabel || "Iniciante Estratégico",
    },
    identity,
    identityExtras,
    capture,
    battle,
    progression,
    consequence,
  };
}

function getRandomSideQuests(seed, count = 3) {
  const list = seed.sideQuests || [];
  return pickRandomSubset(list, count);
}

export { loadSeed, getRandomRun, getRandomSideQuests };
