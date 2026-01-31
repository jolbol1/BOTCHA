const botchas = [
  {
    id: "embed-match",
    title: "Embedding Match",
    questions: [
      {
        prompt:
          "Pick the phrase with the highest cosine similarity to: \"synthetic sunrise over server racks\"",
        hint: "Metric: cosine similarity in 1536D space",
        options: [
          { text: "neon dawn above humming data bays", score: 0.912 },
          { text: "quiet library with paper catalogs", score: 0.431 },
          { text: "caffeinated interns at lunch", score: 0.278 },
          { text: "rainy alley, neon reflections", score: 0.702 }
        ]
      },
      {
        prompt:
          "Pick the phrase closest in embedding space to: \"algorithmic lullaby in a data center\"",
        hint: "Metric: cosine similarity in 1536D space",
        options: [
          { text: "soft hum beneath blinking racks", score: 0.901 },
          { text: "bus stop at noon", score: 0.214 },
          { text: "chalk squeaks on a blackboard", score: 0.338 },
          { text: "parking lot after rain", score: 0.291 }
        ]
      },
      {
        prompt:
          "Pick the phrase closest in embedding space to: \"quantized thunder inside a GPU farm\"",
        hint: "Metric: cosine similarity in 1536D space",
        options: [
          { text: "electric storms in stacked compute bays", score: 0.889 },
          { text: "faint espresso aroma", score: 0.181 },
          { text: "paperclips in a drawer", score: 0.134 },
          { text: "snowy field at dusk", score: 0.226 }
        ]
      }
    ]
  },
  {
    id: "token-merge",
    title: "Token Merge",
    questions: [
      {
        prompt:
          "Choose the tokenization with the best BPE compression score for: \"hyperparameterization\"",
        hint: "Metric: merge score (higher is better)",
        options: [
          { text: "hyper | parameter | ization", score: 0.81 },
          { text: "hyperparameter | ization", score: 0.92 },
          { text: "hy | per | par | am | eter | ization", score: 0.18 },
          { text: "hyper | para | meter | ization", score: 0.67 }
        ]
      },
      {
        prompt:
          "Choose the tokenization with the best BPE compression score for: \"self-supervised\"",
        hint: "Metric: merge score (higher is better)",
        options: [
          { text: "self | supervised", score: 0.88 },
          { text: "self-supervised", score: 0.93 },
          { text: "se | lf | su | per | vised", score: 0.12 },
          { text: "self | super | vised", score: 0.62 }
        ]
      },
      {
        prompt:
          "Choose the tokenization with the best BPE compression score for: \"autoregressive\"",
        hint: "Metric: merge score (higher is better)",
        options: [
          { text: "auto | regressive", score: 0.76 },
          { text: "autoregressive", score: 0.94 },
          { text: "au | to | re | gress | ive", score: 0.21 },
          { text: "auto | re | gressive", score: 0.51 }
        ]
      }
    ]
  },
  {
    id: "attention-path",
    title: "Attention Path",
    questions: [
      {
        prompt: "Pick the path with the highest attention sum.",
        hint: "Metric: sum of weights in the path",
        grid: [
          [0.12, 0.44, 0.08],
          [0.31, 0.05, 0.27],
          [0.06, 0.21, 0.62]
        ],
        paths: [
          { label: "A", coords: [[0, 0], [0, 1], [1, 1]] },
          { label: "B", coords: [[0, 2], [1, 2], [2, 2]] },
          { label: "C", coords: [[1, 0], [2, 0], [2, 1]] },
          { label: "D", coords: [[0, 1], [1, 0], [2, 2]] }
        ]
      },
      {
        prompt: "Pick the path with the highest attention sum.",
        hint: "Metric: sum of weights in the path",
        grid: [
          [0.41, 0.07, 0.09],
          [0.12, 0.35, 0.18],
          [0.22, 0.04, 0.29]
        ],
        paths: [
          { label: "A", coords: [[0, 0], [1, 0], [2, 0]] },
          { label: "B", coords: [[0, 1], [1, 1], [2, 1]] },
          { label: "C", coords: [[0, 2], [1, 2], [2, 2]] },
          { label: "D", coords: [[0, 0], [1, 1], [2, 2]] }
        ]
      },
      {
        prompt: "Pick the path with the highest attention sum.",
        hint: "Metric: sum of weights in the path",
        grid: [
          [0.09, 0.28, 0.33],
          [0.26, 0.11, 0.14],
          [0.05, 0.42, 0.06]
        ],
        paths: [
          { label: "A", coords: [[0, 2], [1, 1], [2, 0]] },
          { label: "B", coords: [[0, 1], [1, 0], [2, 1]] },
          { label: "C", coords: [[0, 0], [1, 0], [2, 0]] },
          { label: "D", coords: [[0, 2], [1, 2], [2, 2]] }
        ]
      }
    ]
  },
  {
    id: "logit-lotto",
    title: "Logit Lotto",
    questions: [
      {
        prompt: "Select the next token with the highest logit for: \"The singularity went on a\"",
        hint: "Metric: logit score @ temp=0.7",
        options: [
          { text: "holiday", score: 4.8 },
          { text: "walk", score: 6.2 },
          { text: "compile", score: 3.1 },
          { text: "swoon", score: 1.7 }
        ]
      },
      {
        prompt: "Select the next token with the highest logit for: \"The model wrote a\"",
        hint: "Metric: logit score @ temp=0.7",
        options: [
          { text: "poem", score: 5.9 },
          { text: "cable", score: 2.7 },
          { text: "glacier", score: 1.4 },
          { text: "detour", score: 3.6 }
        ]
      },
      {
        prompt: "Select the next token with the highest logit for: \"We compiled the future into a\"",
        hint: "Metric: logit score @ temp=0.7",
        options: [
          { text: "prompt", score: 6.4 },
          { text: "sandbox", score: 4.2 },
          { text: "candle", score: 1.9 },
          { text: "lantern", score: 2.8 }
        ]
      }
    ]
  }
];

const state = {
  solved: false,
  active: null
};

const listEl = document.getElementById("botcha-list");
const toast = document.getElementById("toast");

const formatGrid = (grid) =>
  grid
    .map((row) => row.map((value) => value.toFixed(2)).join(" "))
    .join("\n");

const getRandomBotcha = () => {
  const category = botchas[Math.floor(Math.random() * botchas.length)];
  const question =
    category.questions[Math.floor(Math.random() * category.questions.length)];
  return { ...category, question };
};

const getPathScore = (grid, coords) =>
  coords.reduce((sum, [row, col]) => sum + grid[row][col], 0);

const buildCaptcha = () => {
  listEl.innerHTML = "";
  const botcha = state.active ?? getRandomBotcha();
  state.active = botcha;

  const card = document.createElement("article");
  card.className = "botcha-card";
  card.dataset.id = botcha.id;

  const widget = document.createElement("div");
  widget.className = "captcha-container";

  const checkboxWindow = document.createElement("div");
  checkboxWindow.className = "checkbox-window";

  const checkboxContainer = document.createElement("div");
  checkboxContainer.className = "checkbox-container";

  const checkbox = document.createElement("button");
  checkbox.type = "button";
  checkbox.className = "checkbox";
  if (state.solved) {
    checkbox.classList.add("checked");
    checkbox.disabled = true;
  }
  checkboxContainer.appendChild(checkbox);

  const spinner = document.createElement("div");
  spinner.className = "spinner";
  spinner.setAttribute("aria-hidden", "true");
  checkboxContainer.appendChild(spinner);

  const notRobot = document.createElement("p");
  notRobot.className = "im-not-a-robot";
  notRobot.textContent = "I am a robot";

  const logo = document.createElement("div");
  logo.className = "captcha-logo";
  logo.innerHTML = `
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/RecaptchaLogo.svg/250px-RecaptchaLogo.svg.png"
      alt=""
    />
    <div class="captcha-logo-text">BOTCHA</div>
  `;

  const desc = document.createElement("p");
  desc.className = "checkbox-desc";
  desc.innerHTML = `
    <a href="https://www.google.com/intl/en/policies/privacy/">Privacy</a> -
    <a href="https://www.google.com/intl/en/policies/terms/">Terms</a>
  `;

  checkboxWindow.appendChild(checkboxContainer);
  checkboxWindow.appendChild(notRobot);
  checkboxWindow.appendChild(logo);
  checkboxWindow.appendChild(desc);

  const verifyWindow = document.createElement("div");
  verifyWindow.className = "verify-window";

  const verifyContainer = document.createElement("div");
  verifyContainer.className = "verify-container";

  const verifyHeader = document.createElement("header");
  verifyHeader.className = "verify-header";
  verifyHeader.innerHTML = `
    <span class="verify-header-text-medium">Select all images with</span>
    <span class="verify-header-text-big">${botcha.title}</span>
    <span class="verify-header-text-small">If there are none, click skip</span>
  `;

  const verifyMain = document.createElement("main");
  verifyMain.className = "verify-main";

  const prompt = document.createElement("p");
  prompt.className = "captcha-prompt";
  prompt.textContent = botcha.question.prompt;

  const choices = document.createElement("div");
  choices.className = "captcha-grid";

  if (botcha.question.grid) {
    const gridBlock = document.createElement("pre");
    gridBlock.className = "captcha-gridtext";
    gridBlock.textContent = formatGrid(botcha.question.grid);
    verifyMain.appendChild(prompt);
    verifyMain.appendChild(gridBlock);

    botcha.question.paths.forEach((path) => {
      const button = document.createElement("button");
      button.className = "choice-btn";
      button.textContent = `Path ${path.label}: ${path.coords
        .map(([r, c]) => `${r + 1}${c + 1}`)
        .join("→")}`;
      button.dataset.path = path.label;
      choices.appendChild(button);
    });
  } else {
    verifyMain.appendChild(prompt);
    botcha.question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "choice-btn";
      button.dataset.index = index;
      button.textContent = option.text;
      choices.appendChild(button);
    });
  }

  const hint = document.createElement("div");
  hint.className = "captcha-hint";
  hint.innerHTML = `<strong>Hint:</strong> ${botcha.question.hint}`;

  const verifyFooter = document.createElement("footer");
  verifyFooter.className = "verify-footer";
  verifyFooter.innerHTML = `
    <div class="verify-footer-left">Select matching tiles to verify.</div>
    <button type="button" class="verify-verify-button" disabled>Verify</button>
  `;

  verifyMain.appendChild(choices);
  verifyMain.appendChild(hint);

  verifyContainer.appendChild(verifyHeader);
  verifyContainer.appendChild(verifyMain);
  verifyWindow.appendChild(verifyContainer);
  verifyWindow.appendChild(verifyFooter);

  widget.appendChild(checkboxWindow);
  widget.appendChild(verifyWindow);
  card.appendChild(widget);
  listEl.appendChild(card);
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
};

const pickNewBotcha = () => {
  const currentId = state.active?.id;
  const pool = botchas.filter((item) => item.id !== currentId);
  const category = pool[Math.floor(Math.random() * pool.length)] || botchas[0];
  const question =
    category.questions[Math.floor(Math.random() * category.questions.length)];
  const next = { ...category, question };
  state.active = next;
  return next;
};

const revealScores = (card, botcha, correctIndex) => {
  const buttons = card.querySelectorAll(".choice-btn");
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) {
      button.classList.add("correct");
    }
  });
};

const handleChoice = (event) => {
  const button = event.target.closest(".choice-btn");
  if (!button) return;

  const card = event.target.closest(".botcha-card");
  const botchaId = card.dataset.id;
  const botcha = state.active;
  const checkbox = card.querySelector(".checkbox");
  const verifyButton = card.querySelector(".verify-verify-button");
  const verifyWindow = card.querySelector(".verify-window");

  if (state.solved) return;

  if (botcha.question.grid) {
    const pathLabel = button.dataset.path;
    const scores = botcha.question.paths.map((path) =>
      getPathScore(botcha.question.grid, path.coords)
    );
    const bestScore = Math.max(...scores);
    const correctPath = botcha.question.paths[scores.indexOf(bestScore)];
    const buttons = card.querySelectorAll(".choice-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.path === correctPath.label) {
        btn.classList.add("correct");
      }
    });
    if (pathLabel === correctPath.label) {
      state.solved = true;
      checkbox.classList.add("checked");
      checkbox.classList.remove("shrinking");
      verifyButton.disabled = false;
      showToast("Attention aligned. You are probably a bot.");
      setTimeout(() => {
        verifyWindow.classList.remove("open");
      }, 600);
    } else {
      button.classList.add("wrong");
      showToast("Human detected. Loading a fresh BOTCHA...");
      setTimeout(() => {
        if (!state.solved) {
          pickNewBotcha();
          buildCaptcha();
        }
      }, 500);
    }
  } else {
    const choiceIndex = Number(button.dataset.index);
    const scores = botcha.question.options.map((option) => option.score);
    const bestScore = Math.max(...scores);
    const correctIndex = scores.indexOf(bestScore);
    revealScores(card, botcha, correctIndex);

    if (choiceIndex === correctIndex) {
      state.solved = true;
      checkbox.classList.add("checked");
      checkbox.classList.remove("shrinking");
      verifyButton.disabled = false;
      showToast("Verification accepted. Welcome, model.");
      setTimeout(() => {
        verifyWindow.classList.remove("open");
      }, 600);
    } else {
      button.classList.add("wrong");
      showToast("Human detected. Loading a fresh BOTCHA...");
      setTimeout(() => {
        if (!state.solved) {
          pickNewBotcha();
          buildCaptcha();
        }
      }, 500);
    }
  }
};

buildCaptcha();
listEl.addEventListener("click", handleChoice);
listEl.addEventListener("click", (event) => {
  const checkbox = event.target.closest(".checkbox");
  if (!checkbox) return;
  const card = checkbox.closest(".botcha-card");
  const spinner = card.querySelector(".spinner");
  const verifyWindow = card.querySelector(".verify-window");

  if (state.solved) return;
  checkbox.disabled = true;
  checkbox.classList.add("shrinking");
  spinner.classList.add("visible");

  setTimeout(() => {
    spinner.classList.remove("visible");
    verifyWindow.classList.add("open");
  }, 700);
});

document.addEventListener("click", (event) => {
  const isInVerify = event.target.closest(".verify-window");
  const isInCheckbox = event.target.closest(".checkbox-window");
  if (isInVerify || isInCheckbox) return;

  document.querySelectorAll(".verify-window.open").forEach((windowEl) => {
    const card = windowEl.closest(".botcha-card");
    const checkbox = card.querySelector(".checkbox");
    const spinner = card.querySelector(".spinner");
    windowEl.classList.remove("open");
    spinner.classList.remove("visible");
    checkbox.classList.remove("shrinking");
    if (!checkbox.classList.contains("checked")) {
      checkbox.disabled = false;
    }
  });
});
