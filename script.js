// ---------- Config ----------
// Word sets. Letters a-z only, 3-9 letters, so every word fits on screen.
const WORD_SETS = {
  classic: [
    "apple", "river", "stone", "planet", "tiger", "shadow", "rocket", "forest",
    "silver", "ocean", "dragon", "window", "desert", "galaxy", "thunder",
    "anchor", "beacon", "candle", "canyon", "castle", "cloud", "coral",
    "crystal", "ember", "falcon", "feather", "garden", "glacier", "harbor",
    "island", "jungle", "kettle", "lantern", "marble", "meadow", "mirror",
    "mountain", "needle", "orchard", "pebble", "pepper", "pillow", "puzzle",
    "quartz", "rabbit", "ribbon", "saddle", "spider", "sunset", "temple",
    "tunnel", "valley", "velvet", "violin", "walnut", "whisper", "willow",
    "winter", "wizard", "zephyr", "cat", "dog", "sun", "moon", "star", "tree",
    "fish", "bird", "frog", "duck", "bear", "wolf", "lion", "deer", "rain",
    "snow", "wind", "fire", "wave", "rock", "sand", "leaf", "rose", "book",
    "door", "lamp", "chair", "table", "bread", "cake", "milk", "rice", "soup",
    "salt", "farm", "road", "boat", "ship", "bike", "park", "town", "home",
    "hand", "foot", "nose", "eyes", "smile", "happy", "green", "brown",
    "black", "white", "pink", "fruit", "grape", "lemon", "peach", "mango",
    "melon", "berry", "honey", "sugar", "candy", "pizza", "tooth", "heart",
    "brain", "dream", "night", "light", "sleep", "sweet", "music", "dance",
    "water", "earth", "plant", "beach", "horse", "mouse", "snake", "whale",
    "shark", "eagle", "zebra", "panda", "koala", "camel", "sheep", "goose",
    "blanket", "bottle", "bucket", "button", "cactus", "camera", "carpet",
    "circus", "cookie", "copper", "corner", "dinner", "doctor", "dollar",
    "engine", "farmer", "finger", "flower", "friend", "garage", "ginger",
    "guitar", "hammer", "helmet", "jacket", "ladder", "lizard", "magnet",
    "market", "monkey", "muffin", "orange", "palace", "parrot", "pencil",
    "pirate", "pocket", "safari", "school", "spirit", "spring", "summer",
    "tablet", "ticket", "tomato", "tractor", "turtle", "wallet", "yellow",
    "zipper", "bridge", "balloon", "blossom", "cabbage", "captain", "chicken",
    "cushion", "diamond", "dolphin", "factory", "fortune", "giraffe",
    "harvest", "kitchen", "library", "machine", "mystery", "octopus",
    "penguin", "picture", "pumpkin", "rainbow", "shelter", "soldier",
    "sunrise", "teacher", "tourist", "village", "volcano", "warrior",
    "weather", "whistle", "elephant", "umbrella", "notebook", "butterfly",
    "adventure", "beautiful", "chocolate", "dinosaur", "education",
    "fireplace", "furniture", "hospital", "internet", "keyboard", "landscape",
    "lightning", "medicine", "midnight", "mushroom", "necklace", "orchestra",
    "painting", "passport", "pineapple", "sandwich", "scissors", "shoulder",
    "skeleton", "snowball", "spaceship", "squirrel", "strength", "sunshine",
    "telephone", "tomorrow", "treasure", "triangle", "universe", "vacation",
    "waterfall", "wonderful", "yesterday", "backpack", "bathroom", "blizzard",
    "bracelet", "building", "campfire", "daughter", "daylight", "football",
    "gathering", "hurricane", "kangaroo", "labyrinth", "lollipop", "marathon",
    "memories", "mosquito", "nightmare", "pancakes", "paradise", "pendulum",
    "platypus", "porcupine", "questions", "rectangle", "sailboat", "scarecrow",
    "seashell", "snowflake", "starfish", "stopwatch", "tangerine", "tortoise",
    "vineyard", "wildlife", "windmill", "wireless",
  ],
  pokemon: [
    "pikachu", "charizard", "bulbasaur", "squirtle", "eevee", "snorlax",
    "gengar", "mewtwo", "lucario", "gyarados", "dragonite", "togepi",
    "psyduck", "machamp", "alakazam", "arcanine", "blastoise", "venusaur",
    "vaporeon", "jolteon", "flareon", "umbreon", "espeon", "lapras", "onix",
    "geodude", "zubat", "magikarp", "ditto", "articuno", "zapdos", "moltres",
    "lugia", "celebi", "rayquaza", "groudon", "kyogre", "greninja", "garchomp",
    "blaziken", "gardevoir", "tyranitar", "scizor", "absol", "ralts",
    "torchic", "mudkip", "treecko", "piplup", "chimchar", "turtwig", "sylveon",
    "wartortle", "ivysaur", "raichu", "meowth", "vulpix", "growlithe", "abra",
    "kadabra", "slowpoke", "cubone", "marowak", "magnemite", "gastly",
    "haunter", "oddish", "poliwag", "ponyta", "rapidash", "tentacool",
    "sandshrew", "dratini", "pidgey", "rattata", "caterpie", "weedle",
    "mankey", "golem", "krabby", "voltorb", "staryu", "scyther", "pinsir",
    "tauros",
  ],
  trainers: [
    "ash", "misty", "brock", "gary", "oak", "lance", "cynthia", "steven",
    "erika", "sabrina", "blaine", "giovanni", "koga", "janine", "whitney",
    "falkner", "bugsy", "clair", "jasmine", "morty", "chuck", "pryce", "dawn",
    "serena", "lillie", "hilbert", "hilda", "wallace", "flannery", "norman",
    "roxanne", "brawly", "wattson", "winona", "gladion", "nemona", "arven",
    "raihan", "piers", "marnie", "opal", "nessa", "allister", "ethan", "lyra",
    "brendan", "may", "lucas", "barry", "nate", "rosa", "calem", "elio",
    "selene", "victor", "gloria", "hop", "bede", "leon", "geeta", "penny",
    "clemont", "bonnie", "iris", "cilan", "cheren", "bianca", "ghetsis",
    "lysandre", "cyrus", "archie", "maxie", "wally", "drake", "glacia",
    "phoebe", "sidney", "agatha", "bruno", "lorelei", "karen", "lenora",
    "burgh", "elesa", "skyla", "drayden", "marlon", "grant", "olympia",
    "wulfric", "viola", "korrina", "ramos", "valerie", "byron", "candice",
    "volkner", "gardenia", "maylene", "fantina", "roark",
  ],
  items: [
    "pokeball", "greatball", "ultraball", "timerball", "potion", "revive",
    "antidote", "elixir", "repel", "pokedex", "oranberry", "lumberry",
    "lemonade", "moonstone", "firestone", "sunstone", "dawnstone", "duskstone",
    "leafstone", "ovalstone", "leftovers", "everstone", "pokeflute",
    "surfboard", "bicycle", "focusband", "lifeorb", "rarecandy", "fullheal",
    "maxrevive", "maxpotion", "maxether", "maxrepel", "oldrod", "goodrod",
    "superrod", "expshare", "luckyegg", "charcoal", "magnet", "spelltag",
    "silkscarf", "blackbelt", "shellbell", "razorfang", "kingsrock", "nugget",
    "pearl", "stardust", "starpiece", "poketch", "townmap", "protein",
    "calcium", "carbos", "zinc", "iron",
  ],
  moves: [
    "tackle", "scratch", "ember", "surf", "psychic", "hyperbeam", "razorleaf",
    "vinewhip", "watergun", "growl", "leer", "bite", "slam", "splash",
    "recover", "rest", "sleeptalk", "protect", "firespin", "toxic", "hypnosis",
    "confusion", "fly", "dig", "cut", "strength", "flash", "teleport",
    "transform", "mimic", "metronome", "explosion", "bodyslam", "headbutt",
    "thrash", "outrage", "overheat", "blizzard", "icebeam", "icepunch",
    "firepunch", "skullbash", "rockslide", "rocksmash", "stoneedge", "lick",
    "acid", "sludge", "leechseed", "megadrain", "gigadrain", "solarbeam",
    "spore", "stunspore", "willowisp", "gust", "peck", "drillpeck", "twister",
    "waterfall", "whirlpool", "hydropump", "scald", "sunnyday", "sandstorm",
    "hail", "harden", "minimize", "agility", "swift", "bide", "rage", "pound",
    "stomp", "tailwhip", "sing", "screech", "roar", "whirlwind", "sharpen",
    "bind", "wrap", "constrict",
  ],
  places: [
    "pallet", "viridian", "pewter", "cerulean", "vermilion", "lavender",
    "celadon", "fuchsia", "saffron", "cinnabar", "indigo", "kanto", "johto",
    "hoenn", "sinnoh", "unova", "kalos", "alola", "galar", "paldea", "oldale",
    "petalburg", "rustboro", "dewford", "slateport", "mauville", "lavaridge",
    "fallarbor", "fortree", "lilycove", "mossdeep", "twinleaf", "sandgem",
    "jubilife", "oreburgh", "eterna", "veilstone", "pastoria", "hearthome",
    "solaceon", "celestic", "canalave", "snowpoint", "sunyshore", "violet",
    "azalea", "goldenrod", "ecruteak", "olivine", "cianwood", "mahogany",
    "newbark",
  ],
  javascript: [
    "const", "let", "var", "function", "return", "else", "for", "while",
    "switch", "case", "break", "continue", "class", "extends", "super", "this",
    "new", "typeof", "async", "await", "promise", "import", "export",
    "default", "try", "catch", "finally", "throw", "null", "undefined", "true",
    "false", "array", "object", "string", "number", "boolean", "symbol", "map",
    "filter", "reduce", "foreach", "push", "pop", "shift", "unshift", "slice",
    "splice", "join", "split", "concat", "includes", "indexof", "find", "some",
    "every", "sort", "reverse", "json", "parse", "stringify", "fetch",
    "console", "log", "window", "document", "event", "listener", "callback",
    "closure", "scope", "hoisting", "prototype", "module", "require", "arrow",
    "spread", "rest", "generator", "iterator", "yield", "getter", "setter",
    "static", "interval", "timeout", "regex", "template", "literal",
    "bubbling", "dataset",
  ],
  htmlcss: [
    "html", "head", "body", "div", "span", "section", "article", "header",
    "footer", "nav", "main", "aside", "form", "input", "button", "label",
    "select", "option", "textarea", "table", "thead", "tbody", "row", "cell",
    "image", "video", "audio", "canvas", "iframe", "link", "meta", "script",
    "style", "class", "href", "src", "alt", "title", "flex", "grid", "block",
    "inline", "margin", "padding", "border", "outline", "color", "opacity",
    "display", "position", "absolute", "relative", "fixed", "sticky",
    "overflow", "hover", "focus", "active", "before", "after", "content",
    "transform", "rotate", "scale", "translate", "animation", "keyframes",
    "gradient", "shadow", "radius", "font", "weight", "height", "width",
    "media", "query", "viewport", "selector", "pseudo", "inherit", "initial",
    "important", "cursor", "wrap", "align", "justify", "center", "stretch",
    "baseline", "gap", "columns", "repeat", "minmax", "ellipsis", "uppercase",
    "lowercase", "underline", "doctype", "favicon", "semantic",
  ],
  general: [
    "git", "commit", "push", "pull", "branch", "merge", "rebase", "clone",
    "fork", "stash", "remote", "origin", "main", "bug", "debug", "compile",
    "deploy", "server", "client", "api", "request", "response", "database",
    "query", "index", "schema", "table", "cache", "token", "session", "cookie",
    "hash", "encrypt", "login", "logout", "router", "route", "endpoint",
    "docker", "container", "kernel", "thread", "process", "stack", "queue",
    "heap", "tree", "graph", "node", "binary", "integer", "float", "string",
    "loop", "recursion", "algorithm", "variable", "constant", "function",
    "method", "object", "parameter", "argument", "syntax", "runtime",
    "library", "package", "framework", "module", "test", "unit", "mock",
    "lint", "format", "compiler", "terminal", "software", "hardware",
    "frontend", "backend", "fullstack", "devops", "agile", "sprint", "scrum",
    "ticket", "review", "release", "version", "patch", "hotfix", "pipeline",
    "build", "script", "shell", "linux", "python", "java", "rust", "golang",
    "swift", "kotlin", "ruby", "sql", "nosql", "redis", "json", "yaml",
    "markdown", "regex", "cloud",
  ],
};

// Classic difficulty = word length
const CLASSIC_TIERS = {
  easy: { min: 3, max: 5 },
  medium: { min: 6, max: 7 },
  hard: { min: 8, max: 9 },
};

// Every mode has categories. "all" mixes the mode's sets.
const MODE_CONFIG = {
  classic: {
    label: "Classic",
    categories: [
      { value: "all", label: "All" },
      { value: "easy", label: "Easy", title: "3-5 letters" },
      { value: "medium", label: "Medium", title: "6-7 letters" },
      { value: "hard", label: "Hard", title: "8-9 letters" },
    ],
    pool(category) {
      const tier = CLASSIC_TIERS[category];
      if (!tier) return WORD_SETS.classic;
      return WORD_SETS.classic.filter((w) => w.length >= tier.min && w.length <= tier.max);
    },
  },
  pokemon: {
    label: "Pokémon",
    categories: [
      { value: "all", label: "All" },
      { value: "pokemon", label: "Pokémon" },
      { value: "trainers", label: "Trainers" },
      { value: "items", label: "Items" },
      { value: "moves", label: "Moves" },
      { value: "places", label: "Places" },
    ],
    pool(category) {
      if (category !== "all") return WORD_SETS[category];
      return unique(["pokemon", "trainers", "items", "moves", "places"].flatMap((k) => WORD_SETS[k]));
    },
  },
  code: {
    label: "Code",
    categories: [
      { value: "all", label: "All" },
      { value: "javascript", label: "JavaScript" },
      { value: "htmlcss", label: "HTML & CSS" },
      { value: "general", label: "General" },
    ],
    pool(category) {
      if (category !== "all") return WORD_SETS[category];
      return unique(["javascript", "htmlcss", "general"].flatMap((k) => WORD_SETS[k]));
    },
  },
};
const MODES = Object.entries(MODE_CONFIG).map(([value, config]) => ({
  value,
  label: config.label,
}));

// What the game starts with (and what a first-time visitor sees)
const DEFAULT_MODE = "classic";
const DEFAULT_CATEGORY = "all";

function unique(list) {
  return [...new Set(list)];
}
const WORD_COUNT_OPTIONS = [10, 20, 30, 50];
const DEFAULT_WORD_COUNT = 10;
const VISIBLE_WORDS = 3;
const POINTS_PER_WORD = 5;
const CLEAN_BONUS_PER_WORD = 5;
const SLIDE_OUT_MS = 300;
const FONTS = ["Sora", "Space Mono", "Georgia", "Arial", "Comic Sans MS"];

// Bonus tiers, checked top to bottom.
const WPM_BONUS_TIERS = [
  { min: 50, bonus: 10 },
  { min: 40, bonus: 7 },
  { min: 30, bonus: 5 },
  { min: 20, bonus: 3 },
];
// Time tiers are seconds PER WORD so they scale with the word count
// (for a 10 word game these equal 10s / 15s / 20s / 25s).
const TIME_BONUS_TIERS = [
  { maxPerWord: 1, bonus: 10 },
  { maxPerWord: 1.5, bonus: 7 },
  { maxPerWord: 2, bonus: 5 },
  { maxPerWord: 2.5, bonus: 3 },
];

// ---------- DOM ----------
const container = document.getElementById("wordContainer");
const inputElement = document.getElementById("input");
const progressElement = document.getElementById("progress");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const bestElement = document.getElementById("best");
const scoreContainer = document.getElementById("scoreContainer");
const hintElement = document.getElementById("hint");
const countOptions = document.getElementById("countOptions");
const modeToggle = document.getElementById("modeToggle");
const optionsPanel = document.getElementById("optionsPanel");
const modeOptions = document.getElementById("modeOptions");
const categoryOptions = document.getElementById("categoryOptions");
const fontButton = document.getElementById("fontButton");
const themeButton = document.getElementById("themeButton");
const restartButton = document.getElementById("restartButton");

// ---------- State ----------
let wordCount = DEFAULT_WORD_COUNT;
let mode = DEFAULT_MODE;
// each mode remembers its own category
const categories = { classic: DEFAULT_CATEGORY, pokemon: DEFAULT_CATEGORY, code: DEFAULT_CATEGORY };
let gameWords = [];
let nextToRender = 0;
let currentIndex = 0;
let completedWords = 0;
let cleanWords = 0;
let currentWordHadMistake = false;
let startTime = null;
let timerInterval = null;
let finished = false;
let fontIndex = 0;
let totalKeystrokes = 0;
let correctKeystrokes = 0;
let previousLength = 0;

// ---------- Helpers ----------
function tierBonus(value, tiers, compare) {
  const tier = tiers.find((t) => compare(value, t));
  return tier ? tier.bonus : 0;
}

function currentPool() {
  return MODE_CONFIG[mode].pool(categories[mode]);
}

// Picks `count` words; if a set has fewer words than that, it is reshuffled
// and reused (never the same word twice in a row).
function pickWords(pool, count) {
  const picked = [];
  while (picked.length < count) {
    const batch = shuffle(pool);
    if (picked.length && batch[0] === picked[picked.length - 1]) {
      batch.push(batch.shift());
    }
    picked.push(...batch.slice(0, count - picked.length));
  }
  return picked;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Classic "All" keeps the original key so earlier best scores still count
function bestKey() {
  const category = categories[mode];
  return mode === DEFAULT_MODE && category === DEFAULT_CATEGORY
    ? `typingGameBest_${wordCount}`
    : `typingGameBest_${mode}_${category}_${wordCount}`;
}

function loadBest() {
  try {
    return Number(localStorage.getItem(bestKey())) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    localStorage.setItem(bestKey(), String(score));
  } catch {
    // localStorage unavailable (private mode etc.), ignore
  }
}

function showBest() {
  const best = loadBest();
  bestElement.textContent = best ? `Best: ${best}` : "Best: -";
}

// ---------- Rendering ----------
function createWordElement(word) {
  const div = document.createElement("div");
  div.classList.add("word");

  word.split("").forEach((letter) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.dataset.letter = letter;
    div.appendChild(span);
  });

  return div;
}

// Words still in play. A completed word keeps animating out as ".leaving",
// but it no longer counts as part of the game.
function liveWords() {
  return [...container.querySelectorAll(".word:not(.leaving)")];
}

function activeWord() {
  return container.querySelector(".word:not(.leaving)");
}

function fillWordQueue() {
  while (liveWords().length < VISIBLE_WORDS && nextToRender < gameWords.length) {
    container.appendChild(createWordElement(gameWords[nextToRender]));
    nextToRender++;
  }
}

function updateOpacity() {
  liveWords().forEach((word, i) => {
    word.classList.remove("opacity100", "opacity50", "opacity0", "current");
    if (i === 0) word.classList.add("opacity100", "current");
    else if (i === 1) word.classList.add("opacity50");
    else word.classList.add("opacity0");
  });
}

// Colours each letter, shows the typed letter in place of a wrong one,
// and puts the caret (the stripe) at the current typing position.
function markLetters(wordElement, typed) {
  wordElement.querySelectorAll("span").forEach((span, i) => {
    span.classList.remove("correct", "wrong", "caret");
    span.textContent = span.dataset.letter;

    if (i === typed.length) span.classList.add("caret");
    if (typed[i] == null) return;

    if (typed[i] === span.dataset.letter) {
      span.classList.add("correct");
    } else {
      span.classList.add("wrong");
      span.textContent = typed[i] === " " ? "_" : typed[i];
      currentWordHadMistake = true;
    }
  });
}

function shakeWord(wordElement) {
  wordElement.classList.remove("shake");
  void wordElement.offsetWidth; // restart the animation if it is already running
  wordElement.classList.add("shake");
}

function prepareCurrentWord() {
  inputElement.value = "";
  previousLength = 0;
  inputElement.maxLength = gameWords[currentIndex].length;
  currentWordHadMistake = false;
  updateOpacity();
  markLetters(activeWord(), "");
}

// ---------- Game flow ----------
function startTimer() {
  startTime = Date.now();
  hintElement.classList.add("hintGone");
  // collapse the options once the game is underway
  if (!optionsPanel.hidden) toggleOptionsPanel();
  timerInterval = setInterval(() => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
    timerElement.textContent = `Time: ${elapsed}s`;
  }, 50);
}

function setTip(id, text, tip) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.dataset.tip = tip;
}

function finishGame() {
  clearInterval(timerInterval);
  finished = true;

  const seconds = (Date.now() - startTime) / 1000;
  const wpm = Math.round((completedWords / seconds) * 60);

  const baseScore = completedWords * POINTS_PER_WORD;
  const cleanBonus = cleanWords * CLEAN_BONUS_PER_WORD;
  const wpmBonus = tierBonus(wpm, WPM_BONUS_TIERS, (v, t) => v >= t.min);
  const timeBonus = tierBonus(
    seconds,
    TIME_BONUS_TIERS,
    (v, t) => v <= t.maxPerWord * wordCount,
  );
  const score = baseScore + cleanBonus + timeBonus + wpmBonus;

  const previousBest = loadBest();
  const isNewBest = score > previousBest;
  if (isNewBest) saveBest(score);

  liveWords().forEach((word) => word.remove());
  const doneMessage = document.createElement("div");
  doneMessage.textContent = "Finished!";
  container.appendChild(doneMessage);
  container.classList.add("finished");
  timerElement.textContent = `Time: ${seconds.toFixed(2)}s`;
  setTip(
    "wpm",
    `Speed: ${wpm} WPM`,
    `${completedWords} words ÷ ${seconds.toFixed(2)}s × 60 = ${wpm} words per minute. ` +
      `This is what the WPM bonus is based on.`,
  );
  scoreElement.textContent = `Score: ${score} points`;
  showBest();

  setTip(
    "baseScore",
    `Base score: ${baseScore}`,
    `${completedWords} words × ${POINTS_PER_WORD} points = ${baseScore}.`,
  );
  setTip(
    "cleanBonus",
    `Clean bonus: ${cleanBonus}`,
    `A word is clean if you never typed a wrong letter in it, even if you corrected it. ` +
      `${cleanWords} of ${completedWords} words were clean × ${CLEAN_BONUS_PER_WORD} points = ${cleanBonus}.`,
  );
  setTip(
    "timeBonus",
    `Time bonus: ${timeBonus}`,
    `You finished in ${seconds.toFixed(2)}s. Per word thresholds: ` +
      TIME_BONUS_TIERS.map(
        (t) => `${(t.maxPerWord * wordCount).toFixed(0)}s or less = +${t.bonus}`,
      ).join(", ") +
      ` (for ${wordCount} words).`,
  );
  setTip(
    "wpmBonus",
    `WPM bonus: ${wpmBonus}`,
    `Your speed was ${wpm} WPM (words completed ÷ seconds × 60). ` +
      WPM_BONUS_TIERS.map((t) => `${t.min}+ WPM = +${t.bonus}`).join(", ") +
      ".",
  );
  setTip(
    "finalScore",
    `Total score: ${score}${isNewBest ? " (new best!)" : ""}`,
    `Base ${baseScore} + clean ${cleanBonus} + time ${timeBonus} + WPM ${wpmBonus} = ${score}. ` +
      `Press Enter or Esc to play again.`,
  );

  const accuracy = totalKeystrokes
    ? Math.round((correctKeystrokes / totalKeystrokes) * 100)
    : 100;
  setTip(
    "accuracy",
    `Accuracy: ${accuracy}%`,
    `${correctKeystrokes} of ${totalKeystrokes} keystrokes were the right letter ` +
      `(corrections with backspace don't count as keystrokes). Accuracy does not affect your score.`,
  );

  scoreContainer.classList.remove("hidden");
  inputElement.disabled = true;
  restartButton.focus(); // keep keyboard users in the page: Enter plays again
}

// Lifts a finished word out of the layout (right where it stands) and fades it out,
// so the next word becomes active immediately and no keystrokes are lost.
function leaveWord(wordElement) {
  wordElement.style.position = "absolute";
  wordElement.style.top = `${wordElement.offsetTop}px`;
  wordElement.style.left = `${wordElement.offsetLeft}px`;
  wordElement.style.width = `${wordElement.offsetWidth}px`;
  wordElement.classList.add("leaving", "slideOut");
  setTimeout(() => wordElement.remove(), SLIDE_OUT_MS + 50);
}

// Smoothly glides the remaining words from their old positions into their new ones
// (they all jump instantly in the layout, then we animate the difference).
function glideWords(oldTops) {
  liveWords().forEach((word) => {
    if (!oldTops.has(word)) {
      // a word that just joined the queue fades in instead of popping over the others
      word.style.transition = "none";
      word.style.opacity = "0";
      void word.offsetWidth;
      word.style.transition = "";
      word.style.opacity = "";
      return;
    }
    const delta = oldTops.get(word) - word.getBoundingClientRect().top;
    if (!delta) return;
    word.style.transition = "none";
    word.style.transform = `translateY(${delta}px)`;
    void word.offsetWidth; // apply the starting offset before animating back to 0
    word.style.transition = "";
    word.style.transform = "";
  });
}

function completeWord(wordElement) {
  completedWords++;
  if (!currentWordHadMistake) cleanWords++;

  const oldTops = new Map(
    liveWords()
      .filter((word) => word !== wordElement)
      .map((word) => [word, word.getBoundingClientRect().top]),
  );
  leaveWord(wordElement);
  currentIndex++;

  if (currentIndex < gameWords.length) {
    progressElement.textContent = `Word ${currentIndex + 1} / ${gameWords.length}`;
    fillWordQueue();
    prepareCurrentWord();
    glideWords(oldTops);
  } else {
    finishGame();
  }
}

function startGame({ focusInput = true } = {}) {
  clearInterval(timerInterval);

  gameWords = pickWords(currentPool(), wordCount);
  nextToRender = 0;
  currentIndex = 0;
  completedWords = 0;
  cleanWords = 0;
  startTime = null;
  finished = false;
  totalKeystrokes = 0;
  correctKeystrokes = 0;

  progressElement.textContent = `Word 1 / ${gameWords.length}`;
  timerElement.textContent = "Time: 0.00s";
  scoreElement.textContent = "Score: 0 points";
  showBest();

  scoreContainer.classList.add("hidden");
  hintElement.classList.remove("hintGone");

  container.innerHTML = "";
  container.classList.remove("finished");
  fillWordQueue();

  inputElement.disabled = false;
  prepareCurrentWord();
  if (focusInput) inputElement.focus();
}

// Option groups are built once so keyboard focus stays on a button after it is activated
function buildOptionGroup(groupElement, options, onSelect) {
  options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option.label;
    button.dataset.value = option.value;
    if (option.ariaLabel) button.setAttribute("aria-label", option.ariaLabel);
    if (option.title) button.title = option.title;
    button.addEventListener("click", () => {
      onSelect(option.value);
      updateOptionGroups();
      saveSettings();
      // keep focus on the button so Tab / Shift+Tab continue from here
      startGame({ focusInput: false });
    });
    groupElement.appendChild(button);
  });
}

function updateOptionGroup(groupElement, selectedValue) {
  groupElement.querySelectorAll("button").forEach((button) => {
    const selected = button.dataset.value === String(selectedValue);
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

// The category buttons depend on the mode, so they are rebuilt when the mode changes
function buildCategoryOptions() {
  categoryOptions.innerHTML = "";
  categoryOptions.dataset.mode = mode;
  categoryOptions.setAttribute("aria-label", `${MODE_CONFIG[mode].label} category`);
  buildOptionGroup(categoryOptions, MODE_CONFIG[mode].categories, (value) => {
    categories[mode] = value;
  });
}

// The compact summary shown while the options are collapsed
function updateModeToggle() {
  const categoryLabel = MODE_CONFIG[mode].categories.find(
    (c) => c.value === categories[mode],
  ).label;
  const arrow = optionsPanel.hidden ? "▾" : "▴";
  modeToggle.textContent =
    `${MODE_CONFIG[mode].label} · ${categoryLabel} · ${wordCount} words ${arrow}`;
  modeToggle.setAttribute("aria-expanded", String(!optionsPanel.hidden));
}

function toggleOptionsPanel() {
  optionsPanel.hidden = !optionsPanel.hidden;
  updateModeToggle();
}

function updateOptionGroups() {
  if (categoryOptions.dataset.mode !== mode) buildCategoryOptions();
  updateOptionGroup(modeOptions, mode);
  updateOptionGroup(categoryOptions, categories[mode]);
  updateOptionGroup(countOptions, wordCount);
  updateModeToggle();
}

function buildOptions() {
  buildOptionGroup(modeOptions, MODES, (value) => (mode = value));
  buildOptionGroup(
    countOptions,
    WORD_COUNT_OPTIONS.map((count) => ({
      value: count,
      label: String(count),
      ariaLabel: `${count} words`,
    })),
    (value) => (wordCount = Number(value)),
  );
  updateOptionGroups();
}

function saveSettings() {
  try {
    localStorage.setItem("typingGameSettings", JSON.stringify({ mode, categories, wordCount }));
  } catch {
    // localStorage unavailable, settings just won't be remembered
  }
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("typingGameSettings"));
    if (!saved) return;
    if (MODE_CONFIG[saved.mode]) mode = saved.mode;
    if (WORD_COUNT_OPTIONS.includes(saved.wordCount)) wordCount = saved.wordCount;
    // newer format: one category per mode; older format: a single category for Pokemon
    const savedCategories = saved.categories || { pokemon: saved.category };
    Object.keys(MODE_CONFIG).forEach((key) => {
      const valid = MODE_CONFIG[key].categories.some((c) => c.value === savedCategories[key]);
      if (valid) categories[key] = savedCategories[key];
    });
  } catch {
    // ignore unreadable saved settings
  }
}

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === "dark";
  themeButton.textContent = isDark ? "☀ Light" : "☾ Dark";
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("typingGameTheme", next);
  } catch {
    // localStorage unavailable, theme just won't be remembered
  }
  updateThemeButton();
}

function changeFont() {
  fontIndex = (fontIndex + 1) % FONTS.length;
  document.body.style.fontFamily = FONTS[fontIndex];
  fontButton.textContent = `Aa ${FONTS[fontIndex]}`;
}

// ---------- Events ----------
inputElement.addEventListener("input", () => {
  if (finished) return;
  if (startTime === null && inputElement.value.length > 0) startTimer();

  const wordElement = activeWord();
  if (!wordElement) return;

  // Words are shown in capitals, so matching ignores case (phone keyboards and Caps Lock)
  const typed = inputElement.value.toLowerCase();

  // Count a keystroke only when a letter was added (not on backspace)
  if (typed.length > previousLength) {
    totalKeystrokes++;
    if (typed[typed.length - 1] === gameWords[currentIndex][typed.length - 1]) {
      correctKeystrokes++;
    } else {
      shakeWord(wordElement);
    }
  }
  previousLength = typed.length;

  markLetters(wordElement, typed);

  if (typed === gameWords[currentIndex]) completeWord(wordElement);
});

restartButton.addEventListener("click", () => startGame());
fontButton.addEventListener("click", changeFont);
themeButton.addEventListener("click", toggleTheme);
modeToggle.addEventListener("click", toggleOptionsPanel);

// Clicking empty page space returns focus to the typing input,
// but never steals it from a button or other control the user activated.
document.body.addEventListener("click", (event) => {
  if (event.target.closest("button, .scoreRow")) return;
  inputElement.focus();
});

function isControlFocused() {
  return document.activeElement?.closest("button, .scoreRow") != null;
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    startGame();
    return;
  }

  // Enter plays again after finishing, unless it is activating a focused control
  if (finished && event.key === "Enter" && !isControlFocused()) {
    event.preventDefault();
    startGame();
    return;
  }

  // Tab, arrows, Space/Enter on a control, and shortcuts keep their normal behaviour.
  // Any plain letter jumps back to the typing input so you can just start typing.
  const isTypingKey =
    event.key.length === 1 &&
    event.key !== " " &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey;
  if (isTypingKey) inputElement.focus();
});

document.addEventListener("DOMContentLoaded", () => {
  // Touch devices have no keyboard until the input is focused by a tap
  if (window.matchMedia("(pointer: coarse)").matches) {
    hintElement.textContent = "Tap here and start typing";
  }
  updateThemeButton();
  fontButton.textContent = `Aa ${FONTS[fontIndex]}`;
  loadSettings();
  buildOptions();
  startGame();
});
