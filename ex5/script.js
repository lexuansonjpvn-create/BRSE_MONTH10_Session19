const STORAGE_KEY = "bookmarks_ss19_5";

const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const modal = document.getElementById("modal");
const form = document.getElementById("bookmark-form");
const nameInput = document.getElementById("site-name");
const urlInput = document.getElementById("site-url");
const listEl = document.getElementById("bookmark-list");

let bookmarks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));

  if (!bookmarks.length) {
    listEl.innerHTML = "";
    return;
  }

  listEl.innerHTML = bookmarks
    .map(
      (b) => `
      <div class="bookmark-card" data-id="${b.id}">
        <a class="bookmark-link" href="${b.url}" target="_blank" rel="noopener noreferrer">
          ${b.name.toUpperCase()}
        </a>
        <button type="button" class="btn-delete" data-action="delete" title="Xóa">&times;</button>
      </div>
    `
    )
    .join("");
}

function normalizeUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

openModalBtn.addEventListener("click", () => {
  modal.hidden = false;
  nameInput.focus();
});

closeModalBtn.addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.hidden = true;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const url = normalizeUrl(urlInput.value);
  if (!name || !url) return;

  bookmarks.push({ id: Date.now(), name, url });
  saveAndRender();
  form.reset();
  modal.hidden = true;
});

listEl.addEventListener("click", (e) => {
  const delBtn = e.target.closest('[data-action="delete"]');
  const card = e.target.closest(".bookmark-card");
  if (!delBtn || !card) return;

  const id = Number(card.dataset.id);
  bookmarks = bookmarks.filter((b) => b.id !== id);
  saveAndRender();
});

saveAndRender();