
const courseGrid = document.getElementById("course-grid");
const searchInput = document.getElementById("courseSearch");
const categoryFilter = document.getElementById("categoryFilter");
const courseCount = document.getElementById("courseCount");

function displayCourses() {
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = courses.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(search) ||
      course.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  courseGrid.innerHTML = filtered.map(course => `
    <article class="course">
      <div class="course-icon">${course.icon}</div>
      <h3>${course.title}</h3>
      <span class="level">${course.level}</span>
      <p>${course.description}</p>
      <div class="course-meta">
        ${course.category} • ${course.lessons} lessons
      </div>
      <span class="course-status">Content coming soon</span>
    </article>
  `).join("");

  if (filtered.length === 0) {
    courseGrid.innerHTML = "<p>No courses found.</p>";
  }

  courseCount.textContent =
    `Showing ${filtered.length} of ${courses.length} courses`;
}

searchInput.addEventListener("input", displayCourses);
categoryFilter.addEventListener("change", displayCourses);

displayCourses();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log("PWA:", error));
  });
}

