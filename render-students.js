document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.split("/").pop();
  const pageMap = {
    "front.html": "front",
    "python.html": "python",
    "ks.html": "ks"
  };

  const pageKey = pageMap[path];
  if (!pageKey) return;

  const customStudents = typeof getCustomStudents === "function" ? getCustomStudents() : { front: [], python: [], ks: [] };
  const students = customStudents[pageKey] || [];
  if (!students.length) return;

  const graduatesSection = document.querySelector(".graduates-section .row.g-4");
  if (!graduatesSection) return;

  graduatesSection.insertAdjacentHTML(
    "beforeend",
    students
      .map(
        (student) => `
          <div class="col-lg-6">
            <div class="graduate-card">
              <img class="graduate-thumb" src="${student.image}" alt="${student.name}">
              <div class="graduate-info">
                <h6>${student.course}</h6>
                <h3>${student.name}</h3>
                <p>${student.group}. ${student.info}</p>
                <a href="signin.html?page=${pageKey}&id=${student.id}">O'quvchi haqida</a>
              </div>
            </div>
          </div>
        `
      )
      .join("")
  );
});
