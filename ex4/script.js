const STORAGE_KEY = "todos_ss19_4";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const countEl = document.getElementById("todo-count");
const clearAllBtn = document.getElementById("clear-all-btn");

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function updateCount() {
  countEl.textContent = `You have ${todos.length} pending tasks.`;
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  list.replaceChildren();

  todos.forEach((todo) => {
    const itemEl = document.createElement("li");
    itemEl.className = `todo-item ${todo.done ? "done" : ""}`;
    itemEl.dataset.id = todo.id;

    const titleEl = document.createElement("span");
    titleEl.className = "todo-title";
    titleEl.dataset.action = "toggle";
    titleEl.textContent = todo.title;

    const actionsEl = document.createElement("div");
    actionsEl.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.dataset.action = "edit";
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.dataset.action = "delete";
    deleteBtn.textContent = "Delete";

    actionsEl.append(editBtn, deleteBtn);
    itemEl.append(titleEl, actionsEl);
    list.append(itemEl);
  });

  updateCount();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  todos.push({ id: Date.now(), title, done: false });
  input.value = "";
  saveAndRender();
});

list.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  const itemEl = target.closest(".todo-item");
  const actionEl = target.closest("[data-action]");
  if (!itemEl || !actionEl) return;

  const id = Number(itemEl.dataset.id);
  const action = actionEl.dataset.action;
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  if (action === "toggle") {
    todo.done = !todo.done;
  } else if (action === "edit") {
    const next = prompt("Edit content:", todo.title);
    if (next !== null && next.trim()) todo.title = next.trim();
  } else if (action === "delete") {
    todos = todos.filter((t) => t.id !== id);
  } else {
    return;
  }

  saveAndRender();
});

clearAllBtn.addEventListener("click", () => {
  todos = [];
  saveAndRender();
});

saveAndRender();
