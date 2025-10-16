// ======= COURSE DATA =======
const courses = [
  {
    id: 1,
    title: "Intro to HTML",
    description: "Learn the basics of building web pages with HTML.",
    lessons: ["What is HTML?", "Basic Tags", "Building Your First Page"]
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Style your pages beautifully with modern CSS.",
    lessons: ["Selectors & Properties", "Layouts", "Flexbox & Grid"]
  },
  {
    id: 3,
    title: "JavaScript for Beginners",
    description: "Add interactivity and logic to your websites.",
    lessons: ["Variables", "Functions", "DOM Manipulation"]
  }
];

// ======= LOGIN FUNCTION =======
function login(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  localStorage.setItem("user", username);
  window.location.href = "home.html";
}

// ======= LOGOUT FUNCTION =======
function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// ======= CHECK LOGIN =======
if (window.location.pathname.includes("home.html") || window.location.pathname.includes("course.html")) {
  const user = localStorage.getItem("user");
  if (!user) {
    window.location.href = "index.html";
  } else {
    const info = document.getElementById("user-info");
    if (info) info.textContent = `Welcome, ${user}!`;
  }
}

// ======= DISPLAY COURSE LIST =======
if (document.getElementById("course-list")) {
  const courseList = document.getElementById("course-list");
  const completedCourses = JSON.parse(localStorage.getItem("completed")) || [];
  const progressData = JSON.parse(localStorage.getItem("progress")) || {};

  courses.forEach(course => {
    const completedLessons = progressData[course.id]?.length || 0;
    const totalLessons = course.lessons.length;
    const percent = Math.round((completedLessons / totalLessons) * 100);

    const card = document.createElement("div");
    card.classList.add("course-card");
    card.innerHTML = `
      <h2>${course.title}</h2>
      <p>${course.description}</p>
      <div class="progress-bar-bg small">
        <div class="progress-bar-fill" style="width:${percent}%;"></div>
      </div>
      <p class="progress-label">${completedLessons} of ${totalLessons} lessons</p>
      <button onclick="viewCourse(${course.id})">${completedCourses.includes(course.id) ? "View Again" : "View Details"}</button>
    `;
    courseList.appendChild(card);
  });
}

// ======= NAVIGATE TO COURSE DETAILS =======
function viewCourse(id) {
  window.location.href = `course.html?id=${id}`;
}

// ======= LOAD COURSE DETAILS =======
if (window.location.pathname.includes("course.html")) {
  const params = new URLSearchParams(window.location.search);
  const courseId = parseInt(params.get("id"));
  const course = courses.find(c => c.id === courseId);
  const progressData = JSON.parse(localStorage.getItem("progress")) || {};

  if (course) {
    document.getElementById("course-title").textContent = course.title;
    document.getElementById("course-description").textContent = course.description;

    const lessonList = document.getElementById("lessons-list");
    const completedLessons = progressData[courseId] || [];

    course.lessons.forEach((lesson, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <label>
          <input type="checkbox" onchange="toggleLesson(${courseId}, ${index})" ${completedLessons.includes(index) ? "checked" : ""}>
          ${lesson}
        </label>
      `;
      lessonList.appendChild(li);
    });

    updateProgress(courseId);

    const completedCourses = JSON.parse(localStorage.getItem("completed")) || [];
    if (completedCourses.includes(courseId)) {
      const btn = document.getElementById("complete-btn");
      btn.textContent = "Completed ✅";
      btn.classList.add("completed");
      btn.disabled = true;
    }
  }
}

// ======= TOGGLE LESSON COMPLETION =======
function toggleLesson(courseId, lessonIndex) {
  let progressData = JSON.parse(localStorage.getItem("progress")) || {};
  if (!progressData[courseId]) progressData[courseId] = [];

  if (progressData[courseId].includes(lessonIndex)) {
    progressData[courseId] = progressData[courseId].filter(i => i !== lessonIndex);
  } else {
    progressData[courseId].push(lessonIndex);
  }

  localStorage.setItem("progress", JSON.stringify(progressData));
  updateProgress(courseId);
}

// ======= UPDATE PROGRESS BAR =======
function updateProgress(courseId) {
  const course = courses.find(c => c.id === courseId);
  const progressData = JSON.parse(localStorage.getItem("progress")) || {};
  const completedLessons = progressData[courseId] || [];

  const percent = Math.round((completedLessons.length / course.lessons.length) * 100);
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar-fill");

  if (progressText && progressBar) {
    progressText.textContent = `${completedLessons.length} of ${course.lessons.length} lessons completed`;
    progressBar.style.width = `${percent}%`;
  }
}

// ======= MARK COURSE AS COMPLETED =======
function markCourseCompleted() {
  const params = new URLSearchParams(window.location.search);
  const courseId = parseInt(params.get("id"));

  let completed = JSON.parse(localStorage.getItem("completed")) || [];
  if (!completed.includes(courseId)) {
    completed.push(courseId);
    localStorage.setItem("completed", JSON.stringify(completed));
  }

  const btn = document.getElementById("complete-btn");
  btn.textContent = "Completed ✅";
  btn.classList.add("completed");
  btn.disabled = true;
}
