// ===== TaskFlow: simple task manager =====

const STORAGE_KEY = "taskflow-tasks";
const THEME_KEY = "taskflow-theme";

// ----- Elements -----
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const list = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const countEl = document.getElementById("count");
const clearBtn = document.getElementById("clearDone");
const filterBtns = document.querySelectorAll(".filter");
const themeBtn = document.getElementById("themeBtn");

// ----- State -----
let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ----- Render -----
function render() {
  list.innerHTML = "";

  const visible = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visible.forEach(task => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task as done");

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text; // textContent keeps user input safe

    const badge = document.createElement("span");
    badge.className = "badge " + task.priority;
    badge.textContent = task.priority;

    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.setAttribute("aria-label", "Delete task");
    del.textContent = "×";

    li.append(checkbox, text, badge, del);
    list.appendChild(li);
  });

  emptyMsg.hidden = visible.length > 0;

  const left = tasks.filter(t => !t.done).length;
  countEl.textContent = left + (left === 1 ? " task left" : " tasks left");
}

// ----- Actions -----
form.addEventListener("submit", event => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  tasks.unshift({
    id: Date.now(),
    text: value,
    priority: prioritySelect.value,
    done: false,
  });

  saveTasks();
  render();
  form.reset();
  prioritySelect.value = "medium";
  input.focus();
});

list.addEventListener("click", event => {
  const li = event.target.closest(".task");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.matches(".delete")) {
    tasks = tasks.filter(t => t.id !== id);
  } else if (event.target.matches("input[type='checkbox']")) {
    const task = tasks.find(t => t.id === id);
    task.done = event.target.checked;
  } else {
    return;
  }

  saveTasks();
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.toggle("is-active", b === btn));
    render();
  });
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
});

// ----- Dark mode -----
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

applyTheme(localStorage.getItem(THEME_KEY) || "light");

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

// ----- Start -----
render();
