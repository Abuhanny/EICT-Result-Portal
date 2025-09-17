// ================= PROFILE PICTURE PREVIEW =================
function previewImage(event) {
  const preview = document.getElementById("preview");
  if (event.target.files.length > 0) {
    preview.src = URL.createObjectURL(event.target.files[0]);
    preview.classList.remove("hidden");
  }
}

// ================= MAIN APP =================
document.addEventListener("DOMContentLoaded", () => {
  // ---------- SIGNUP ----------
  const studentBtn = document.getElementById("studentBtn");
  const teacherBtn = document.getElementById("teacherBtn");
  const studentFields = document.getElementById("studentFields");
  const teacherFields = document.getElementById("teacherFields");
  const signupForm = document.getElementById("signupForm");

  let role = "student"; // Default role
  if (studentBtn && teacherBtn && signupForm) {
    // Default highlight
    studentBtn.classList.add("bg-blue-500", "text-white");

    // Student toggle
    studentBtn.addEventListener("click", () => {
      role = "student";
      studentFields?.classList.remove("hidden");
      teacherFields?.classList.add("hidden");

      studentBtn.classList.add("bg-blue-500", "text-white");
      teacherBtn.classList.remove("bg-green-500", "text-white");
    });

    // Teacher toggle
    teacherBtn.addEventListener("click", () => {
      role = "teacher";
      studentFields?.classList.add("hidden");
      teacherFields?.classList.remove("hidden");

      teacherBtn.classList.add("bg-green-500", "text-white");
      studentBtn.classList.remove("bg-blue-500", "text-white");
    });

    // Signup form submit
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const user = {
        name:
          document.querySelector('input[placeholder="First Name"]').value +
          " " +
          document.querySelector('input[placeholder="Last Name"]').value,
        type: role,
        regNo:
          role === "student"
            ? document.querySelector("#studentFields input").value
            : "",
        teacherId:
          role === "teacher"
            ? document.querySelector("#teacherFields input").value
            : "",
      };

      localStorage.setItem("user", JSON.stringify(user));

      if (role === "student") {
        alert("✅ Student registered successfully!");
        window.location.href = "student-dashboard.html";
      } else {
        alert("✅ Teacher registered successfully!");
        window.location.href = "teacher-dashboard.html";
      }
    });
  }

  // ---------- LOGIN ----------
  const studentLoginBtn = document.getElementById("studentLoginBtn");
  const teacherLoginBtn = document.getElementById("teacherLoginBtn");
  const studentLoginForm = document.getElementById("studentLoginForm");
  const teacherLoginForm = document.getElementById("teacherLoginForm");

  if (studentLoginBtn && teacherLoginBtn) {
    studentLoginBtn.addEventListener("click", () => {
      studentLoginForm?.classList.remove("hidden");
      teacherLoginForm?.classList.add("hidden");
      studentLoginBtn.classList.add("bg-blue-500", "text-white");
      teacherLoginBtn.classList.remove("bg-green-500", "text-white");
    });

    teacherLoginBtn.addEventListener("click", () => {
      teacherLoginForm?.classList.remove("hidden");
      studentLoginForm?.classList.add("hidden");
      teacherLoginBtn.classList.add("bg-green-500", "text-white");
      studentLoginBtn.classList.remove("bg-blue-500", "text-white");
    });

    studentLoginForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = JSON.parse(localStorage.getItem("user")) || {};
      if (user.type === "student") {
        window.location.href = "student-dashboard.html";
      } else {
        alert("⚠️ Please sign up as Student first!");
      }
    });

    teacherLoginForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = JSON.parse(localStorage.getItem("user")) || {};
      if (user.type === "teacher") {
        window.location.href = "teacher-dashboard.html";
      } else {
        alert("⚠️ Please sign up as Teacher first!");
      }
    });
  }

  // ---------- PROFILE ----------
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    document.getElementById("studentName")?.textContent = user.name || "";
    document.getElementById("studentRegNo")?.textContent = user.regNo || "";
    document.getElementById("teacherName")?.textContent = user.name || "";
    document.getElementById("teacherId")?.textContent = user.teacherId || "";
  }

  // ---------- LOGOUT ----------
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  // Optional: clear stored data
  localStorage.clear();
  sessionStorage.clear();

  // Redirect to login page
  window.location.href = "login.html";
});

  // ---------- ANNOUNCEMENTS ----------
  const announcementForm = document.getElementById("announcementForm");
  const announcementInput = document.getElementById("announcementInput");
  const announcementsList = document.getElementById("announcementsList");

  if (announcementForm) {
    announcementForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = announcementInput.value.trim();
      if (text) {
        let announcements =
          JSON.parse(localStorage.getItem("announcements")) || [];
        announcements.push(text);
        localStorage.setItem("announcements", JSON.stringify(announcements));
        announcementInput.value = "";
        alert("📢 Announcement posted!");
        location.reload();
      }
    });
  }

  if (announcementsList) {
    const announcements =
      JSON.parse(localStorage.getItem("announcements")) || [];
    announcements.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      announcementsList.appendChild(li);
    });
  }

  // ---------- RESULTS ----------
  const resultForm = document.getElementById("resultForm");
  const courseInput = document.getElementById("courseInput");
  const gradeInput = document.getElementById("gradeInput");
  const resultsTable = document.getElementById("resultsTable");

  if (resultForm) {
    resultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const course = courseInput.value.trim();
      const grade = gradeInput.value.trim();
      if (course && grade) {
        let results = JSON.parse(localStorage.getItem("results")) || [];
        results.push({ course, grade });
        localStorage.setItem("results", JSON.stringify(results));
        courseInput.value = "";
        gradeInput.value = "";
        alert("✅ Result added!");
        location.reload();
      }
    });
  }

  if (resultsTable) {
    const results = JSON.parse(localStorage.getItem("results")) || [];
    results.forEach((r) => {
      const row = document.createElement("tr");
      row.innerHTML = `<td class="p-2 border">${r.course}</td><td class="p-2 border">${r.grade}</td>`;
      resultsTable.appendChild(row);
    });
  }
});
// Example: students assigned to the teacher
const assignedStudents = [
  { name: "Alice Johnson", regNo: "EICT/DT/222/001" },
  { name: "David Smith", regNo: "EICT/DT/222/002" },
  { name: "Mary Okoro", regNo: "EICT/DT/222/003" }
];

// Populate the student dropdown
const studentSelect = document.getElementById("studentSelect");
assignedStudents.forEach(student => {
  const option = document.createElement("option");
  option.value = student.regNo;
  option.textContent = `${student.name} (${student.regNo})`;
  studentSelect.appendChild(option);
});

// Handle result submission
const resultForm = document.getElementById("resultForm");
resultForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const studentRegNo = studentSelect.value;
  const course = document.getElementById("courseInput").value;
  const grade = document.getElementById("gradeInput").value;

  if (!studentRegNo) {
    alert("Please select a student!");
    return;
  }

  // Simulate storing result
  console.log(`Result Added: ${studentRegNo} - ${course}: ${grade}`);
  alert(`Result for ${studentRegNo} added successfully!`);

  // Clear form
  resultForm.reset();
});

