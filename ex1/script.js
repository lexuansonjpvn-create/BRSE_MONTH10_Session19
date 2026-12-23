const STORAGE_KEY = "users";

const form = document.getElementById("register-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const messageEl = document.getElementById("message");

function getUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (!email) return setMessage("Email không được bỏ trống.", "error");
  if (!password) return setMessage("Mật khẩu không được bỏ trống.", "error");
  if (password !== confirmPassword) {
    return setMessage("Xác nhận mật khẩu không trùng khớp.", "error");
  }

  const users = getUsers();
  const isExists = users.some((user) => user.email === email);
  if (isExists) {
    return setMessage("Email đã tồn tại.", "error");
  }

  users.push({ email, password });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

  setMessage("Đăng ký thành công!", "success");
  form.reset();
});