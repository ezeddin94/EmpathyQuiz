import { SCENES, drawScene } from "./scenes.js";

// ─── State
const state = {
  name: "",
  index: 0,
  answers: new Array(SCENES.length).fill(null), // { value, time }
};

const HISTORY_KEY = "empathy-quiz-history";
const $ = (id) => document.getElementById(id);

// ─── Screens
function show(screen) {
  for (const s of document.querySelectorAll(".screen")) s.hidden = s.id !== `screen-${screen}`;
  document.querySelector(`#screen-${screen} h1, #screen-${screen} h2`)?.focus?.();
}

// ─── Start
$("scene-count").textContent = SCENES.length;

$("start-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("name").value.trim();
  if (!name) return;
  state.name = name;
  state.index = 0;
  state.answers.fill(null);
  show("quiz");
  renderQuestion();
});

// ─── Quiz
const scale = $("scale");
for (let v = 0; v <= 10; v++) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = v;
  b.dataset.value = v;
  b.setAttribute("role", "radio");
  b.setAttribute("aria-checked", "false");
  b.style.setProperty("--heat", v / 10);
  b.addEventListener("click", () => answer(v));
  scale.append(b);
}

function renderQuestion() {
  const scene = SCENES[state.index];
  $("scene").innerHTML = drawScene(scene);
  $("scene").querySelector("svg").setAttribute("aria-label", `Picture ${state.index + 1}: ${scene.title}`);
  $("progress-text").textContent = `Picture ${state.index + 1} of ${SCENES.length}`;
  $("progress-bar").style.width = `${(state.index / SCENES.length) * 100}%`;

  const current = state.answers[state.index]?.value;
  for (const b of scale.children) {
    const selected = Number(b.dataset.value) === current;
    b.classList.toggle("selected", selected);
    b.setAttribute("aria-checked", String(selected));
  }
  $("btn-prev").disabled = state.index === 0;
  $("btn-next").disabled = current == null;
  $("btn-next").textContent = state.index === SCENES.length - 1 ? "Show result" : "Next →";
}

function answer(value) {
  state.answers[state.index] = { value, time: new Date().toISOString() };
  renderQuestion();
}

function next() {
  if (state.answers[state.index] == null) return;
  if (state.index < SCENES.length - 1) {
    state.index++;
    renderQuestion();
  } else {
    finish();
  }
}

function prev() {
  if (state.index > 0) {
    state.index--;
    renderQuestion();
  }
}

$("btn-next").addEventListener("click", next);
$("btn-prev").addEventListener("click", prev);
$("btn-quit").addEventListener("click", () => show("start"));

document.addEventListener("keydown", (e) => {
  if ($("screen-quiz").hidden || e.target.tagName === "INPUT") return;
  if (/^[0-9]$/.test(e.key)) answer(Number(e.key));
  else if (e.key.toLowerCase() === "t") answer(10);
  else if (e.key === "ArrowRight" || e.key === "Enter") next();
  else if (e.key === "ArrowLeft") prev();
});

// ─── Result
// Same idea as the original university version: the score is the average of all ratings.
function average(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function finish() {
  const values = state.answers.map((a) => a.value);
  const score = average(values);

  $("result-name").textContent = state.name;
  $("score").textContent = score.toFixed(1);
  $("gauge-value").style.strokeDasharray = `${(score / 10) * 251.3} 251.3`;
  $("result-text").textContent =
    "This is the average of your ratings. A higher score means you saw more pain in the pictures. " +
    "It is a fun self-reflection, not a psychological test.";

  $("ratings").innerHTML = SCENES.map((s, i) => `
    <li>
      <span class="thumb">${drawScene(s)}</span>
      <span class="r-title">${s.title}</span>
      <span class="bar"><span style="width:${values[i] * 10}%; --heat:${values[i] / 10}"></span></span>
      <span class="r-value">${values[i]}</span>
    </li>`).join("");

  const history = loadHistory();
  if (history.length) {
    $("history-block").hidden = false;
    $("history").innerHTML = history.slice(-5).reverse().map((h) =>
      `<li><span>${escapeHtml(h.name)}</span><span>${new Date(h.date).toLocaleString()}</span><strong>${h.score.toFixed(1)}</strong></li>`).join("");
  } else {
    $("history-block").hidden = true;
  }
  saveHistory([...history, { name: state.name, date: new Date().toISOString(), score }]);

  $("progress-bar").style.width = "100%";
  show("result");
}

$("btn-again").addEventListener("click", () => {
  $("name").value = state.name;
  show("start");
});

// ─── Export (same structure as the original data.txt)
function exportData() {
  return {
    UserName: state.name,
    Score: Number(average(state.answers.map((a) => a.value)).toFixed(2)),
    PicValuation: SCENES.map((s, i) => ({
      Id: i,
      ImageName: s.id,
      value: state.answers[i].value,
      Time: state.answers[i].time,
    })),
  };
}

$("btn-json").addEventListener("click", () => {
  download(`empathy-${slug(state.name)}.json`, JSON.stringify(exportData(), null, 2), "application/json");
});

$("btn-csv").addEventListener("click", () => {
  const rows = [["id", "picture", "rating", "time"], ...exportData().PicValuation.map((p) => [p.Id, p.ImageName, p.value, p.Time])];
  download(`empathy-${slug(state.name)}.csv`, rows.map((r) => r.join(";")).join("\n"), "text/csv");
});

function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ─── Helpers
function loadHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) ?? []; } catch { return []; }
}

function saveHistory(items) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(-20))); } catch { /* storage unavailable */ }
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "result";
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
