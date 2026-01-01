/* =============================
   LOGIN DATE & TIME
============================= */
const now = new Date();
document.getElementById("loginInfo").innerText =
  `Logged in on ${now.toDateString()} | ${now.toLocaleTimeString()}`;

/* =============================
   FETCH REAL DATA
============================= */
let users = JSON.parse(localStorage.getItem("users")) || [];
let applications = JSON.parse(localStorage.getItem("applications")) || [];

/* =============================
   UPDATE COUNTS
============================= */
function updateStats() {
  document.getElementById("usersCount").innerText = users.length;
  document.getElementById("appsCount").innerText = applications.length;

  document.getElementById("approvedCount").innerText =
    applications.filter(a => a.status === "Approved").length;

  document.getElementById("pendingCount").innerText =
    applications.filter(a => a.status === "Pending").length;

  document.getElementById("rejectedCount").innerText =
    applications.filter(a => a.status === "Rejected").length;
}

updateStats();

/* =============================
   RENDER APPLICATIONS
============================= */
const table = document.getElementById("applicationTable");

function renderApplications() {
  table.innerHTML = "";

  applications.forEach((app, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${app.name}</td>
      <td>${app.role}</td>
      <td>${app.skills}</td>
      <td>${app.appliedAt}</td>
      <td class="status ${app.status.toLowerCase()}">${app.status}</td>
      <td>
        <button class="approve-btn" onclick="approve(${index})">Approve</button>
        <button class="reject-btn" onclick="reject(${index})">Reject</button>
      </td>
    `;

    table.appendChild(row);
  });
}

renderApplications();

/* =============================
   APPROVE / REJECT
============================= */
function approve(i) {
  applications[i].status = "Approved";
  saveData();
}

function reject(i) {
  applications[i].status = "Rejected";
  saveData();
}

function saveData() {
  localStorage.setItem("applications", JSON.stringify(applications));
  updateStats();
  renderApplications();
}

/* =============================
   LOGOUT
============================= */
function logout() {
  localStorage.removeItem("loggedInAdmin");
  window.location.href = "login.html";
}
function showSection(sectionId, element) {
  // Hide all sections
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });

  // Remove active menu
  document.querySelectorAll(".menu").forEach(item => {
    item.classList.remove("active");
  });

  // Show selected section
  document.getElementById(sectionId).classList.add("active");

  // Highlight menu
  element.classList.add("active");
}
