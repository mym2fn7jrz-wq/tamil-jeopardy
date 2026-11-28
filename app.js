const $ = id => document.getElementById(id);
const levelNames = ["ஆரம்பம்","சவால்","வல்லுநர்"];
const levelEnglish = ["Beginner","Challenge","Expert"];
const storageKey = "tamil-jeopardy-v1-completed";
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]").filter(id => questions.some(q => q.id === id))); } catch {}
let filter = "all";
let current = null;
let selected = null;
let opener = null;
function save() {
 try { localStorage.setItem(storageKey, JSON.stringify([...completed])); }
 catch { $("status").textContent = "Progress is available for this visit only."; }
}
function render() {
 $("board").replaceChildren();
 categories.forEach((category,index) => {
  const column = document.createElement("div");
  column.className = "column";
  const heading = document.createElement("div");
  heading.className = "category";
  const title = document.createElement("h3");
  title.textContent = category.name;
  const english = document.createElement("p");
  english.textContent = category.en;
  heading.append(title,english);
  column.append(heading);
  questions.filter(q => q.category === index && (filter === "all" || q.level === Number(filter))).forEach(q => {
   const button = document.createElement("button");
   const done = completed.has(q.id);
   button.className = "tile" + (done ? " done" : "");
   button.id = "tile-" + q.id;
   button.setAttribute("aria-label",category.name + " · " + levelEnglish[q.level] + " · " + q.id + (done ? " · Completed, review" : ""));
   const label = document.createElement("span");
   label.className = "level";
   label.textContent = done ? "✓ முடிந்தது" : levelNames[q.level];
   const sub = document.createElement("span");
   sub.className = "english";
   sub.textContent = done ? "Review answer" : levelEnglish[q.level];
   const number = document.createElement("span");
   number.className = "number";
   number.textContent = q.id;
   button.append(label,sub,number);
   button.addEventListener("click",() => openQuestion(q,button.id));
   column.append(button);
  });
  $("board").append(column);
 });
 $("count").textContent = completed.size + " / 30";
}
function openQuestion(q,buttonId) {
 current = q; selected = null; opener = buttonId;
 $("questionMeta").textContent = categories[q.category].name + " · " + levelEnglish[q.level] + " · " + q.id;
 $("task").textContent = q.task;
 $("questionTitle").textContent = q.prompt;
 $("answerText").textContent = q.answer;
 $("explanation").textContent = q.explanation;
 $("hint").textContent = q.hint;
 $("hint").hidden = true;
 $("answer").hidden = true;
 $("showHint").hidden = false;
 $("reveal").hidden = false;
 $("complete").hidden = true;
 $("choices").replaceChildren();
 q.choices.forEach(choice => {
  const button = document.createElement("button");
  button.className = "choice";
  button.textContent = choice;
  button.setAttribute("aria-pressed","false");
  button.addEventListener("click",() => {
   selected = choice;
   [...$("choices").children].forEach(b => {
    b.classList.toggle("selected",b===button);
    b.setAttribute("aria-pressed",String(b===button));
   });
  });
  $("choices").append(button);
 });
 $("questionDialog").showModal();
}
$("levels").addEventListener("click",event => {
 const button = event.target.closest("button");
 if (!button) return;
 filter = button.dataset.level;
 document.querySelectorAll("#levels button").forEach(b => {
  b.classList.toggle("active",b===button);
  b.setAttribute("aria-pressed",String(b===button));
 });
 render();
});
$("showHint").addEventListener("click",() => { $("hint").hidden = false; $("showHint").hidden = true; });
$("reveal").addEventListener("click",() => {
 $("answer").hidden = false;
 $("reveal").hidden = true;
 $("complete").hidden = false;
 [...$("choices").children].forEach(button => {
  button.disabled = true;
  button.classList.toggle("correct",button.textContent === current.answer);
  button.classList.toggle("incorrect",button.textContent === selected && selected !== current.answer);
 });
 $("complete").focus();
});
$("complete").addEventListener("click",() => {
 completed.add(current.id);
 save(); render();
 $("status").textContent = completed.size === 30 ? "சுற்று முடிந்தது! All 30 questions completed." : "Question " + current.id + " completed.";
 $("questionDialog").close();
});
$("close").addEventListener("click",() => $("questionDialog").close());
$("questionDialog").addEventListener("close",() => document.getElementById(opener)?.focus());
$("reset").addEventListener("click",() => $("resetDialog").showModal());
$("cancelReset").addEventListener("click",() => $("resetDialog").close());
$("confirmReset").addEventListener("click",() => {
 completed.clear(); save(); render();
 $("status").textContent = "New round ready";
 $("resetDialog").close();
});
$("fullscreen").addEventListener("click",async () => {
 try {
  if (document.fullscreenElement) await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 } catch { $("status").textContent = "Use your browser’s full-screen control for a larger board."; }
});
document.addEventListener("fullscreenchange",() => { $("fullscreen").textContent = document.fullscreenElement ? "Exit full screen" : "Full screen"; });
render();
