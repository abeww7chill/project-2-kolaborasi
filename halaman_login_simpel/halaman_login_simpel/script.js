const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  message.className = "message";

  if (!email || !password) {
    message.textContent = "Email dan password wajib diisi.";
    message.classList.add("error");
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password minimal terdiri dari 6 karakter.";
    message.classList.add("error");
    return;
  }

  message.textContent = "Form berhasil divalidasi. Hubungkan ke backend untuk proses login.";
  message.classList.add("success");
});
