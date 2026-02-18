const assignments = [
  { course: "MATH", title: "Quiz review sheet", due: "2026-02-24", status: "in-progress" },
  { course: "ENGLISH", title: "Poetry response paragraph", due: "2026-02-25", status: "not-started" },
  { course: "BIO", title: "Lab reflection", due: "2026-02-28", status: "done" },
  { course: "HISTORY", title: "Primary source notes", due: "2026-03-02", status: "in-progress" }
];

const listRoot = document.getElementById("assignmentList");
const calendarRoot = document.getElementById("calendarGrid");
const calendarMonth = document.getElementById("calendarMonth");
const listView = document.getElementById("listView");
const calendarView = document.getElementById("calendarView");
const toggleBtn = document.getElementById("toggleView");

function renderList() {
  listRoot.innerHTML = "";

  assignments
    .slice()
    .sort((a, b) => a.due.localeCompare(b.due))
    .forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${item.course}: ${item.title}</strong>
        <p class="assignment-meta">Due ${item.due} · ${item.status}</p>
      `;
      listRoot.appendChild(li);
    });
}

function renderCalendar() {
  const month = new Date(assignments[0].due + "T00:00:00");
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  calendarRoot.innerHTML = "";
  calendarMonth.textContent = month.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  for (let i = 0; i < firstDay; i += 1) {
    const blank = document.createElement("div");
    blank.className = "day";
    calendarRoot.appendChild(blank);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const currentDate = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dueToday = assignments.filter((item) => item.due === currentDate);

    const cell = document.createElement("div");
    cell.className = "day";
    cell.innerHTML = `<b>${day}</b>`;

    dueToday.forEach((task) => {
      const pill = document.createElement("span");
      pill.className = "deadline-pill";
      pill.textContent = `${task.course}: ${task.title}`;
      cell.appendChild(pill);
    });

    calendarRoot.appendChild(cell);
  }
}

function toggleView() {
  const calendarIsVisible = !calendarView.classList.contains("hidden");

  if (calendarIsVisible) {
    calendarView.classList.add("hidden");
    calendarView.setAttribute("aria-hidden", "true");
    listView.classList.remove("hidden");
    toggleBtn.textContent = "Switch to Calendar View";
  } else {
    listView.classList.add("hidden");
    calendarView.classList.remove("hidden");
    calendarView.setAttribute("aria-hidden", "false");
    toggleBtn.textContent = "Switch to List View";
  }
}

toggleBtn.addEventListener("click", toggleView);
renderList();
renderCalendar();
