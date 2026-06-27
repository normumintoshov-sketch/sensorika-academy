document.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  if (!isLoggedIn || !isAdmin) {
    window.location.href = "signin.html";
    return;
  }

  const form = document.getElementById("studentForm");
  const listWrap = document.getElementById("studentList");
  const openAllBtn = document.getElementById("showAllStudentsBtn");

  const directions = {
    front: "Front-End dasturlash",
    python: "Python dasturlash",
    ks: "Kompyuter savodxonligi"
  };

  function readStudents() {
    return typeof getCustomStudents === "function"
      ? getCustomStudents()
      : { front: [], python: [], ks: [] };
  }

  function saveStudents(data) {
    localStorage.setItem("customStudents", JSON.stringify(data));
  }

  function renderAdminStudents() {
    const all = readStudents();
    const merged = [...all.front, ...all.python, ...all.ks];

    if (!merged.length) {
      listWrap.innerHTML = `
        <div class="admin-empty-box">
          Hozircha yangi o'quvchi qo'shilmagan.
        </div>
      `;
      return;
    }

    listWrap.innerHTML = merged
      .map(
        (student) => `
          <div class="col-lg-6">
            <div class="graduate-card admin-student-card">
              <img class="graduate-thumb" src="${student.image}" alt="${student.name}">
              <div class="graduate-info">
                <h6>${student.course}</h6>
                <h3>${student.name}</h3>
                <p>${student.group}. ${student.info}</p>
                <div class="d-flex gap-2 flex-wrap">
                  <a href="signin.html?page=${student.page}&id=${student.id}">O'quvchi haqida</a>
                  <button class="btn btn-sm btn-danger remove-student-btn" data-page="${student.page}" data-id="${student.id}">O'chirish</button>
                </div>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    document.querySelectorAll(".remove-student-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const page = button.dataset.page;
        const id = button.dataset.id;
        const students = readStudents();
        students[page] = students[page].filter((item) => item.id !== id);
        saveStudents(students);
        renderAdminStudents();
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("studentNameInput").value.trim();
    const image = document.getElementById("studentImageInput").value.trim();
    const group = document.getElementById("studentGroupInput").value.trim();
    const direction = document.getElementById("studentDirectionInput").value;

    if (!name || !image || !group || !direction) {
      alert("Barcha maydonlarni to'ldiring");
      return;
    }

    const students = readStudents();
    const studentId = `${direction}${Date.now()}`;
    const courseName = directions[direction];

    students[direction].push({
      id: studentId,
      page: direction,
      name: name.toUpperCase(),
      course: courseName,
      group: group,
      image,
      info: `${courseName} yo'nalishi bo'yicha qo'shilgan o'quvchi.`
    });

    saveStudents(students);
    form.reset();
    renderAdminStudents();
    alert("O'quvchi muvaffaqiyatli qo'shildi");
  });

  openAllBtn.addEventListener("click", () => {
    listWrap.scrollIntoView({ behavior: "smooth" });
  });

  renderAdminStudents();
});