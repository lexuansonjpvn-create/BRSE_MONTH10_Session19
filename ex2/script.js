const STORAGE_KEY = "courses";

const DEFAULT_COURSES = [
  { id: 1, content: "Learn Javascript Session 01", dueDate: "2023-04-17", status: "Pending", assignedTo: "Anh Bách" },
  { id: 2, content: "Learn Javascript Session 2", dueDate: "2023-04-17", status: "Pending", assignedTo: "Lâm" },
  { id: 3, content: "Learn CSS Session 1", dueDate: "2023-04-17", status: "Pending", assignedTo: "Hiếu Ci ớt" },
];

let courses = loadCourses();
let editingId = null;

const form = document.getElementById("task-form");
const contentInput = document.getElementById("content-input");
const dueDateInput = document.getElementById("due-date-input");
const statusInput = document.getElementById("status-input");
const assignedInput = document.getElementById("assigned-input");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const tbody = document.getElementById("task-tbody");

function loadCourses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COURSES));
      return [...DEFAULT_COURSES];
    }
    return JSON.parse(raw);
  } catch {
    return [...DEFAULT_COURSES];
  }
}

function saveCourses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

function render() {
  tbody.innerHTML = courses
    .map(
      (item, index) => `
      <tr data-id="${item.id}">
        <td>${index + 1}</td>
        <td>${item.content}</td>
        <td>${item.dueDate}</td>
        <td>${item.status}</td>
        <td>${item.assignedTo}</td>
        <td>
          <button type="button" class="btn-edit" data-action="edit">Sửa</button>
          <button type="button" class="btn-delete" data-action="delete">Xóa</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function resetForm() {
  editingId = null;
  form.reset();
  submitBtn.textContent = "Thêm";
  cancelBtn.hidden = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const payload = {
    content: contentInput.value.trim(),
    dueDate: dueDateInput.value,
    status: statusInput.value,
    assignedTo: assignedInput.value.trim(),
  };
  if (!payload.content || !payload.dueDate || !payload.assignedTo) return;

  if (editingId !== null) {
    const target = courses.find((c) => c.id === editingId);
    if (target) Object.assign(target, payload);
  } else {
    const nextId = courses.length ? Math.max(...courses.map((c) => c.id)) + 1 : 1;
    courses.push({ id: nextId, ...payload });
  }

  saveCourses();
  resetForm();
  render();
});

tbody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  const row = e.target.closest("tr[data-id]");
  if (!btn || !row) return;

  const id = Number(row.dataset.id);
  const action = btn.dataset.action;

  if (action === "delete") {
    courses = courses.filter((c) => c.id !== id);
    if (editingId === id) resetForm();
    saveCourses();
    render();
  } else if (action === "edit") {
    const target = courses.find((c) => c.id === id);
    if (!target) return;
    editingId = id;
    contentInput.value = target.content;
    dueDateInput.value = target.dueDate;
    statusInput.value = target.status;
    assignedInput.value = target.assignedTo;
    submitBtn.textContent = "Cập nhật";
    cancelBtn.hidden = false;
  }
});

cancelBtn.addEventListener("click", resetForm);
render();