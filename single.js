document.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const params = new URLSearchParams(window.location.search);
  const page = params.get("page");
  const id = params.get("id");

  if (!isLoggedIn) {
    if (page && id) {
      window.location.href = `signin.html?page=${page}&id=${id}`;
    } else {
      window.location.href = "signin.html";
    }
    return;
  }

  const allStudents = typeof getAllStudents === "function" ? getAllStudents() : Students;

  if (!page || !id || !allStudents[page]) {
    document.body.innerHTML = `
      <div style="background:#071d4a;min-height:100vh;display:flex;align-items:center;justify-content:center;color:white;font-size:32px;font-weight:700;">
        Ma'lumot topilmadi
      </div>
    `;
    return;
  }

  const student = allStudents[page].find((item) => item.id === id);

  if (!student) {
    document.body.innerHTML = `
      <div style="background:#071d4a;min-height:100vh;display:flex;align-items:center;justify-content:center;color:white;font-size:32px;font-weight:700;">
        O'quvchi topilmadi
      </div>
    `;
    return;
  }

  document.getElementById("studentImage").src = student.image;
  document.getElementById("studentImage").alt = student.name;
  document.getElementById("studentName").textContent = student.name;
  document.getElementById("studentCourse").textContent = student.course;
  document.getElementById("studentGroup").textContent = student.group;
  document.getElementById("studentInfo").textContent = student.info;
});
