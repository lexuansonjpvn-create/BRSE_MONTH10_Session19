const form = document.getElementById("login-form");
const msg = document.getElementById("msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    msg.textContent = "Sai email hoặc mật khẩu.";
    msg.style.color = "#dc2626";
    return;
  }

  sessionStorage.setItem("currentUser", JSON.stringify({ email: user.email }));
  msg.textContent = "Đăng nhập thành công!";
  msg.style.color = "#16a34a";
});