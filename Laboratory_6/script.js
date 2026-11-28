console.log("hi i just made this script and also including html, i hope i get a good grade if i dont then idk i am humble tuff and really cool also i like these two buildings in manhattan theyre twins");

const form = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const groupInput = document.getElementById("group");
const emailInput = document.getElementById("email");
const errorBox = document.getElementById("error");
const studentsList = document.getElementById("students-list");

let students = [];

// Încărcarea datelor din Local Storage la deschiderea paginii
function loadStudents() {
  const saved = localStorage.getItem("elevi");
  if (saved) {
    students = JSON.parse(saved);
  } else {
    students = [];
  }
}

function saveStudents() {
  localStorage.setItem("elevi", JSON.stringify(students));
}

// Afișarea cardurilor
function showStudents() {
  studentsList.innerHTML = "";

  if (students.length === 0) {
    studentsList.innerHTML = '<p class="text-center text-muted">Nu există elevi înregistrați</p>';
    return;
  }

  for (const student of students) {
    studentsList.innerHTML += `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${student.name}</h5>
            <p class="card-text mb-1">Vârstă: ${student.age}</p>
            <p class="card-text mb-1">Grupă/clasă: ${student.group}</p>
            <p class="card-text">E-mail: ${student.email}</p>
            <button class="btn btn-danger btn-sm delete-btn" data-id="${student.id}">Șterge</button>
          </div>
        </div>
      </div>
    `;
  }

  // Butoanele există abia acum, deci adăugăm evenimentul aici
  const deleteButtons = document.querySelectorAll(".delete-btn");
  for (const button of deleteButtons) {
    button.addEventListener("click", function () {
      deleteStudent(Number(button.dataset.id));
    });
  }
}

function deleteStudent(id) {
  students = students.filter(function (student) {
    return student.id !== id;
  });
  saveStudents();
  showStudents();
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("d-none");
}

function hideError() {
  errorBox.classList.add("d-none");
}

// Validarea formularului; returnează textul erorii sau "" dacă totul e corect
function validate(name, age, group, email) {
  if (name === "" || age === "" || group === "" || email === "") {
    return "Toate câmpurile trebuie completate.";
  }
  if (isNaN(age) || Number(age) <= 0) {
    return "Vârsta trebuie să fie un număr pozitiv.";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return "E-mailul nu are un format valid.";
  }
  return "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const group = groupInput.value.trim();
  const email = emailInput.value.trim();

  const error = validate(name, age, group, email);
  if (error !== "") {
    showError(error);
    return;
  }

  hideError();

  const student = {
    id: Date.now(),
    name: name,
    age: Number(age),
    group: group,
    email: email
  };

  students.push(student);
  saveStudents();
  showStudents();
  form.reset();
});

loadStudents();
showStudents();