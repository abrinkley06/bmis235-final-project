// Quiz logic for the solution page.

const PER_PAGE = 10; // statements per page in the full quiz

const state = {
  type: null,   // "short" or "long"
  step: 0,      // question index (short) or page index (long)
  answers: []   // short: chosen option index; long: rating 1-5
};

const $ = (id) => document.getElementById(id);

function show(viewId) {
  for (const id of ["start", "quiz", "results"]) {
    $(id).classList.toggle("hidden", id !== viewId);
  }
  window.scrollTo(0, 0);
}

function startQuiz(type) {
  state.type = type;
  state.step = 0;
  const length = type === "short" ? SHORT_QUIZ.length : LONG_QUIZ.length;
  state.answers = new Array(length).fill(null);
  show("quiz");
  renderStep();
}

function totalSteps() {
  return state.type === "short"
    ? SHORT_QUIZ.length
    : Math.ceil(LONG_QUIZ.length / PER_PAGE);
}

function updateProgress() {
  const answered = state.answers.filter((a) => a !== null).length;
  $("progress-bar").style.width = (answered / state.answers.length) * 100 + "%";

  if (state.type === "short") {
    $("progress-text").textContent =
      "Question " + (state.step + 1) + " of " + SHORT_QUIZ.length;
  } else {
    $("progress-text").textContent =
      "Page " + (state.step + 1) + " of " + totalSteps() +
      " · " + answered + " of " + LONG_QUIZ.length + " answered";
  }
}

function renderStep() {
  $("quiz-error").classList.add("hidden");
  $("back-btn").disabled = false;
  $("next-btn").textContent =
    state.step === totalSteps() - 1 ? "See my results →" : "Next →";

  if (state.type === "short") renderShortQuestion();
  else renderLongPage();

  updateProgress();
}

// ---------- Quick quiz ----------

function renderShortQuestion() {
  const question = SHORT_QUIZ[state.step];
  const body = $("quiz-body");
  body.innerHTML = "";

  const title = document.createElement("h2");
  title.className = "question-title";
  title.textContent = question.q;
  body.appendChild(title);

  const list = document.createElement("div");
  list.className = "options";

  question.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    if (state.answers[state.step] === i) btn.classList.add("selected");
    btn.textContent = option.t;
    btn.addEventListener("click", () => {
      state.answers[state.step] = i;
      // Move on automatically after a short pause.
      renderShortQuestion();
      updateProgress();
      const stepAtClick = state.step;
      setTimeout(() => {
        // Ignore extra clicks once we've already moved on.
        if (state.step === stepAtClick && !$("quiz").classList.contains("hidden")) goNext();
      }, 250);
    });
    list.appendChild(btn);
  });

  body.appendChild(list);
}

// ---------- Full quiz ----------

function renderLongPage() {
  const body = $("quiz-body");
  body.innerHTML = "";

  const help = document.createElement("p");
  help.className = "likert-help";
  help.textContent =
    "Rate how much you agree with each statement: 1 = strongly disagree, 5 = strongly agree.";
  body.appendChild(help);

  const start = state.step * PER_PAGE;
  const end = Math.min(start + PER_PAGE, LONG_QUIZ.length);

  for (let i = start; i < end; i++) {
    const row = document.createElement("div");
    row.className = "likert-row";
    row.id = "row-" + i;

    const statement = document.createElement("p");
    statement.className = "likert-statement";
    statement.textContent = i + 1 + ". " + LONG_QUIZ[i].t;
    row.appendChild(statement);

    const scale = document.createElement("div");
    scale.className = "likert-scale";
    scale.innerHTML = '<span class="likert-end">Disagree</span>';

    for (let value = 1; value <= 5; value++) {
      const btn = document.createElement("button");
      btn.className = "likert-btn";
      btn.textContent = value;
      btn.setAttribute("aria-label", "Rate " + value + " out of 5");
      if (state.answers[i] === value) btn.classList.add("selected");
      btn.addEventListener("click", () => {
        state.answers[i] = value;
        scale.querySelectorAll(".likert-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        row.classList.remove("missing");
        updateProgress();
      });
      scale.appendChild(btn);
    }

    const agree = document.createElement("span");
    agree.className = "likert-end";
    agree.textContent = "Agree";
    scale.appendChild(agree);

    row.appendChild(scale);
    body.appendChild(row);
  }
}

// ---------- Navigation ----------

function goNext() {
  if (state.type === "short") {
    if (state.answers[state.step] === null) {
      showError("Please choose an answer to continue.");
      return;
    }
  } else {
    const start = state.step * PER_PAGE;
    const end = Math.min(start + PER_PAGE, LONG_QUIZ.length);
    let firstMissing = null;
    for (let i = start; i < end; i++) {
      if (state.answers[i] === null) {
        $("row-" + i).classList.add("missing");
        if (firstMissing === null) firstMissing = i;
      }
    }
    if (firstMissing !== null) {
      showError("Please rate every statement on this page. The highlighted ones still need an answer.");
      $("row-" + firstMissing).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
  }

  if (state.step < totalSteps() - 1) {
    state.step++;
    renderStep();
    if (state.type === "long") window.scrollTo(0, 0);
  } else {
    showResults();
  }
}

function goBack() {
  if (state.step === 0) {
    show("start");
  } else {
    state.step--;
    renderStep();
  }
}

function showError(message) {
  const el = $("quiz-error");
  el.textContent = message;
  el.classList.remove("hidden");
}

// ---------- Scoring ----------

// Returns [{ key, percent }] sorted from best to worst match.
function calculateScores() {
  const keys = Object.keys(CONCENTRATIONS);
  const score = {};
  const max = {};
  keys.forEach((k) => { score[k] = 0; max[k] = 0; });

  if (state.type === "short") {
    SHORT_QUIZ.forEach((question, qi) => {
      // Highest points each concentration could get from this question.
      keys.forEach((k) => {
        max[k] += Math.max(0, ...question.options.map((o) => o.s[k] || 0));
      });
      const chosen = question.options[state.answers[qi]];
      for (const k in chosen.s) score[k] += chosen.s[k];
    });
  } else {
    LONG_QUIZ.forEach((item, i) => {
      // A rating of 1 counts as 0 points, 5 counts as 4 points.
      score[item.key] += state.answers[i] - 1;
      max[item.key] += 4;
    });
  }

  return keys
    .map((k) => ({ key: k, percent: max[k] ? Math.round((score[k] / max[k]) * 100) : 0 }))
    .sort((a, b) => b.percent - a.percent);
}

// ---------- Results ----------

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function list(items) {
  const ul = el("ul");
  items.forEach((item) => ul.appendChild(el("li", null, item)));
  return ul;
}

function showResults() {
  const results = calculateScores();
  const body = $("results-body");
  body.innerHTML = "";

  results.slice(0, 3).forEach((result, i) => {
    const c = CONCENTRATIONS[result.key];
    const card = el("article", "result-card rank-" + (i + 1));

    const header = el("div", "result-header");
    const titleWrap = el("div");
    titleWrap.appendChild(el("p", "result-rank", "#" + (i + 1) + " match"));
    titleWrap.appendChild(el("h3", "result-name", c.name));
    header.appendChild(titleWrap);
    header.appendChild(el("p", "result-match", result.percent + "% match"));
    card.appendChild(header);

    card.appendChild(el("p", "result-overview", c.overview));

    const cols = el("div", "result-cols");
    const fitCol = el("div");
    fitCol.appendChild(el("h4", null, "You might like it if..."));
    fitCol.appendChild(list(c.fit));
    const learnCol = el("div");
    learnCol.appendChild(el("h4", null, "What you'll study"));
    learnCol.appendChild(list(c.learn));
    cols.appendChild(fitCol);
    cols.appendChild(learnCol);
    card.appendChild(cols);

    card.appendChild(el("h4", null, "What careers look like"));
    const table = el("table", "career-table");
    table.innerHTML = "<thead><tr><th>Example career</th><th>Median pay</th></tr></thead>";
    const tbody = el("tbody");
    c.careers.forEach(([title, pay]) => {
      const tr = el("tr");
      tr.appendChild(el("td", null, title));
      tr.appendChild(el("td", null, pay));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    card.appendChild(table);

    card.appendChild(el("p", "career-outlook", c.outlook));

    body.appendChild(card);
  });

  // Bar chart of every concentration's score.
  const all = $("all-scores");
  all.innerHTML = "";
  results.forEach((result, i) => {
    const row = el("div", "score-row" + (i < 3 ? " top" : ""));
    row.appendChild(el("span", null, CONCENTRATIONS[result.key].name));
    const track = el("div", "score-track");
    const fill = el("div", "score-fill");
    fill.style.width = result.percent + "%";
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el("span", "score-value", result.percent + "%"));
    all.appendChild(row);
  });

  show("results");
}

// ---------- Wire up buttons ----------

document.querySelectorAll("[data-quiz]").forEach((btn) => {
  btn.addEventListener("click", () => startQuiz(btn.dataset.quiz));
});
$("next-btn").addEventListener("click", goNext);
$("back-btn").addEventListener("click", goBack);
$("retake-btn").addEventListener("click", () => startQuiz(state.type));
$("restart-btn").addEventListener("click", () => show("start"));
