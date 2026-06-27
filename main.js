document.addEventListener("DOMContentLoaded", () => {
  const authArea = document.querySelectorAll(".auth-area");

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const username = localStorage.getItem("username");
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  authArea.forEach((area) => {
    if (isLoggedIn && username) {
      area.innerHTML = `
        <div class="d-flex align-items-center gap-2 flex-wrap">
          <div class="account-badge">${username}</div>
          ${isAdmin ? '<a href="admin.html" class="btn login-btn admin-link-btn">Admin panel</a>' : ""}
          <button class="logout-btn logout-trigger">Chiqish</button>
        </div>
      `;
    } else {
      area.innerHTML = `
        <a href="signin.html" class="btn login-btn">Kirish</a>
      `;
    }
  });

  document.querySelectorAll(".logout-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("username");
      localStorage.removeItem("isAdmin");
      window.location.href = "index.html";
    });
  });
});
