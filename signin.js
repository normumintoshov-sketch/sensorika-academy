document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("floatingInput").value.trim();
    const password = document.getElementById("floatingPassword").value.trim();

    const params = new URLSearchParams(window.location.search);
    const page = params.get("page");
    const id = params.get("id");

    const foundUser = Users.find(
      (user) => user.username === username && user.password === password
    );

    if (!foundUser) {
      alert("Login yoki parol noto'g'ri");
      return;
    }

    localStorage.setItem("username", foundUser.username);
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("isAdmin", foundUser.role === "admin" ? "true" : "false");

    if (page && id) {
      window.location.href = `singlPage.html?page=${page}&id=${id}`;
      return;
    }

    if (foundUser.role === "admin") {
      window.location.href = "admin.html";
      return;
    }

    window.location.href = "index.html";
  });
});