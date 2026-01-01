/* ===============================
   USER DASHBOARD LOGIC
================================ */

/* 🔐 SESSION CHECK */
const loggedUser = localStorage.getItem("loggedInUser");

if (!loggedUser) {
  alert("Please login first");
  window.location.href = "login.html";
}

/* ===============================
   LOAD USER PROFILE
================================ */
const userData = JSON.parse(localStorage.getItem(loggedUser)) || {
  name: "User",
  email: loggedUser,
  role: "Student"
};

document.getElementById("username").innerText = userData.name;

/* ===============================
   APPLICATION DATA (DEMO)
================================ */
const applications = JSON.parse(localStorage.getItem("applications")) || [
  {
    role: "Frontend Developer",
    status: "Pending"
  },
  {
    role: "Data Analyst",
    status: "Approved"
  }
];

/* ===============================
   GAMIFICATION DATA
================================ */
const gamification = {
  streak: 7,
  points: 1250,
  badge: "Intermediate"
};

/* ===============================
   CERTIFICATE DATA
================================ */
const certificates = [
  {
    course: "HTML & CSS Fundamentals",
    id: "SLP-HTML-1023",
    status: "Issued"
  },
  {
    course: "JavaScript Basics",
    status: "In Progress"
  }
];

/* ===============================
   RENDER APPLICATIONS
================================ */
const appList = document.querySelector(".card ul");

if (appList) {
  appList.innerHTML = "";
  applications.forEach(app => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${app.role} – 
      <span class="${app.status.toLowerCase()}">${app.status}</span>
    `;
    appList.appendChild(li);
  });
}

/* ===============================
   RENDER CERTIFICATES
================================ */
const certSection = document.querySelector(".card .certificate")?.parentElement;

if (certSection) {
  certSection.innerHTML = "<h3>🎓 My Certificates</h3>";

  certificates.forEach(cert => {
    const div = document.createElement("div");
    div.className = "certificate";

    if (cert.status === "Issued") {
      div.innerHTML = `
        <p><b>${cert.course}</b></p>
        <p>ID: ${cert.id}</p>
        <p>Status: <span class="issued">Issued</span></p>
        <button onclick="downloadCertificate('${cert.id}')">Download PDF</button>
      `;
    } else {
      div.innerHTML = `
        <p><b>${cert.course}</b></p>
        <p>Status: <span class="pending">In Progress</span></p>
        <button disabled>Not Eligible</button>
      `;
    }

    certSection.appendChild(div);
  });
}

/* ===============================
   CERTIFICATE DOWNLOAD (DEMO)
================================ */
function downloadCertificate(certId) {
  alert(`Certificate ${certId} download started (PDF demo)`);
}

/* ===============================
   LOGOUT
================================ */
function logout() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out successfully");
  window.location.href = "login.html";
}
localStorage.setItem(email, JSON.stringify({
  name,
  email,
  role
}));
localStorage.setItem("loggedInUser", email);
function logout() {
  alert("Logged out");
  window.location.href = "login.html";
}

function downloadCert() {
  alert("Certificate download started (PDF)");
}
