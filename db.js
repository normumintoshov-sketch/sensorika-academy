const Users = [
  { username: "admin", password: "12345", role: "admin" },
  { username: "sensorika", password: "2025", role: "user" }
];

const Students = {
  front: [
    {
      id: "front1",
      name: "RAXMONOVA DIYORA NODIR QIZI",
      course: "Front-End dasturlash",
      group: '"FRONT-END" 54-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_10_2026-02-19_09-42-11.webp",
      info: "HTML, CSS, Bootstrap va JavaScript bo'yicha tayyorlangan bitiruvchi."
    },
    {
      id: "front2",
      name: "QODIROVA SHAXNOZA SHUXRAT QIZI",
      course: "Front-End dasturlash",
      group: '"FRONT-END" 54-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_21_2026-02-19_09-42-11.webp",
      info: "Responsive web sahifalar, UI komponentlar va amaliy frontend ishlari bajargan."
    },
    {
      id: "front3",
      name: "YUSUPOVA MUSLIMA ELDOR QIZI",
      course: "Front-End dasturlash",
      group: '"FRONT-END" 48-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_5_2026-02-20_14-12-44.webp",
      info: "Frontend layout, Bootstrap va zamonaviy interfeyslar bilan ishlagan."
    },
    {
      id: "front4",
      name: "ABDULLAYEVA NOZIMA OYBEK QIZI",
      course: "Front-End dasturlash",
      group: '"FRONT-END" 47-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_10_2026-02-19_09-42-11.webp",
      info: "Bootstrap va responsiv dizayn yo'nalishida ishlagan."
    },
    {
      id: "front5",
      name: "ISMOILOVA MUBINA SHAVKAT QIZI",
      course: "Front-End dasturlash",
      group: '"FRONT-END" 46-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_21_2026-02-19_09-42-11.webp",
      info: "Web interfeyslar va komponentli dizaynlar yaratgan."
    },
    {
      id: "front6",
      name: "TO'XTAYEVA MAFTUNA ILHOM QIZI",
      course: "Front-End dasturlash",
      group: '"FRONT-END" 45-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_5_2026-02-20_14-12-44.webp",
      info: "HTML, CSS va JavaScript asosida amaliy ishlar qilgan."
    }
  ],

  python: [
    {
      id: "python1",
      name: "BATUROV SAMIR SUXROB O'G'LI",
      course: "Python dasturlash",
      group: '"PYTHON" 36-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_18_2026-02-19_09-42-11.webp",
      info: "Python asoslari, funksiyalar va amaliy masalalar bilan ishlagan."
    },
    {
      id: "python2",
      name: "BAXODIROV BEXRUZ BAXODIR O'G'LI",
      course: "Python dasturlash",
      group: '"PYTHON" 36-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_2026-02-19_09-19-21.webp",
      info: "Python, fayllar bilan ishlash va mini loyihalar qilgan."
    },
    {
      id: "python3",
      name: "ABDURAXMONOV ALI",
      course: "Python dasturlash",
      group: '"PYTHON" 35-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_29_2026-02-19_09-42-11.webp",
      info: "Python algoritmlar va boshlang'ich backend asoslarini o'rgangan."
    },
    {
      id: "python4",
      name: "QODIRJONOV SHOXRUX",
      course: "Python dasturlash",
      group: '"PYTHON" 34-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_18_2026-02-19_09-42-11.webp",
      info: "Konsol dasturlar va amaliy algoritmlar yozgan."
    },
    {
      id: "python5",
      name: "MAMATQULOV JASUR",
      course: "Python dasturlash",
      group: '"PYTHON" 34-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_2026-02-19_09-19-21.webp",
      info: "Fayllar va shart operatorlari bo'yicha amaliy ishlar qilgan."
    },
    {
      id: "python6",
      name: "NORMATOV ASILBEK",
      course: "Python dasturlash",
      group: '"PYTHON" 33-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_29_2026-02-19_09-42-11.webp",
      info: "Python sintaksisi va algoritmik fikrlashni puxta o'rgangan."
    }
  ],

  ks: [
    {
      id: "ks1",
      name: "KARIMOV AZIZBEK",
      course: "Kompyuter savodxonligi",
      group: '"KS" 12-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_18_2026-02-19_09-42-11.webp",
      info: "Office dasturlari va internet bilan ishlashni o'rgangan."
    },
    {
      id: "ks2",
      name: "QODIROVA SHAXNOZA",
      course: "Kompyuter savodxonligi",
      group: '"KS" 12-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_2026-02-19_09-19-21.webp",
      info: "Kompyuter va internet asoslari bo'yicha bitiruvchi."
    },
    {
      id: "ks3",
      name: "MIRZAYEV BEKZOD",
      course: "Kompyuter savodxonligi",
      group: '"KS" 11-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_29_2026-02-19_09-42-11.webp",
      info: "Windows, Word, Excel va PowerPoint asoslarini o'zlashtirgan."
    },
    {
      id: "ks4",
      name: "ASQAROVA MAHLIYO",
      course: "Kompyuter savodxonligi",
      group: '"KS" 11-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_18_2026-02-19_09-42-11.webp",
      info: "Office hujjatlari bilan ishlashni puxta egallagan."
    },
    {
      id: "ks5",
      name: "XOLIQOVA GULRUH",
      course: "Kompyuter savodxonligi",
      group: '"KS" 10-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_2026-02-19_09-19-21.webp",
      info: "Word va Excel dasturlarida amaliy topshiriqlar bajargan."
    },
    {
      id: "ks6",
      name: "ODILOV JAVOHIR",
      course: "Kompyuter savodxonligi",
      group: '"KS" 10-guruh bitiruvchisi',
      image: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_29_2026-02-19_09-42-11.webp",
      info: "Elektron hujjatlar va internet platformalari bilan ishlagan."
    }
  ]
};

function getCustomStudents() {
  try {
    const stored = JSON.parse(localStorage.getItem("customStudents") || "{}");
    return {
      front: Array.isArray(stored.front) ? stored.front : [],
      python: Array.isArray(stored.python) ? stored.python : [],
      ks: Array.isArray(stored.ks) ? stored.ks : []
    };
  } catch (error) {
    return { front: [], python: [], ks: [] };
  }
}

function getAllStudents() {
  const customStudents = getCustomStudents();
  return {
    front: [...Students.front, ...customStudents.front],
    python: [...Students.python, ...customStudents.python],
    ks: [...Students.ks, ...customStudents.ks]
  };
}

window.Users = Users;
window.Students = Students;
window.getCustomStudents = getCustomStudents;
window.getAllStudents = getAllStudents;
