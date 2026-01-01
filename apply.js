/*****************************
 * JOB DATA (20+ JOBS)
 *****************************/
const jobData = [
  "Frontend Developer","Backend Developer","Full Stack Developer",
  "UI Designer","UX Designer","Data Analyst","Data Scientist",
  "Machine Learning Engineer","AI Engineer","Cybersecurity Analyst",
  "Ethical Hacker","SOC Analyst","DevOps Engineer","Cloud Engineer",
  "QA Engineer","Product Manager","Business Analyst","Embedded Engineer",
  "VLSI Engineer","IoT Engineer","Digital Marketing Executive","SEO Analyst"
];

const jobList = document.getElementById("jobList");
const applyBtn = document.getElementById("applyBtn");
const MAX_SELECTION = 5;

/*****************************
 * RENDER JOBS
 *****************************/
function renderJobs() {
  jobList.innerHTML = "";

  jobData.forEach((role, index) => {
    const card = document.createElement("div");
    card.className = "job-card";

    card.innerHTML = `
      <input type="checkbox" class="jobCheck" />

      <div class="job-content">
        <h3>${role}</h3>
        <p class="company">Company ${index + 1}</p>
        <p class="meta">0–3 Yrs · ₹3–8 LPA · Chennai</p>
        <p class="desc">Looking for skilled candidates.</p>

        <div class="tags">
          <span>${role.split(" ")[0]}</span>
          <span>Full Time</span>
          <span>Fresher</span>
        </div>

        <div class="actions">
          <button class="hideBtn">Hide</button>
          <button class="saveBtn">Save</button>
        </div>
      </div>
    `;

    jobList.appendChild(card);
  });
}

/*****************************
 * CHECKBOX SELECTION
 *****************************/
function handleSelection(event) {
  const selected = document.querySelectorAll(".jobCheck:checked");

  if (selected.length > MAX_SELECTION) {
    alert("You can select only 5 jobs");
    event.target.checked = false;
    return;
  }

  applyBtn.disabled = selected.length === 0;
  applyBtn.classList.toggle("active", selected.length > 0);
}

/*****************************
 * JOB ACTIONS
 *****************************/
function handleActions(event) {
  if (event.target.classList.contains("hideBtn")) {
    event.target.closest(".job-card").style.display = "none";
  }

  if (event.target.classList.contains("saveBtn")) {
    alert("⭐ Job saved");
  }
}

/*****************************
 * EVENT LISTENERS
 *****************************/
document.addEventListener("change", e => {
  if (e.target.classList.contains("jobCheck")) {
    handleSelection(e);
  }
});

document.addEventListener("click", handleActions);

applyBtn.addEventListener("click", () => {
  const count = document.querySelectorAll(".jobCheck:checked").length;
  alert(`✅ Applied for ${count} job(s) successfully`);
});

/*****************************
 * INIT
 *****************************/
renderJobs();
applyBtn.disabled = true;
/*****************************
 * TAB NAVIGATION
 *****************************/
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    // Remove active from all tabs
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    // Add active to clicked tab
    tab.classList.add("active");

    // Show matching content
    const target = tab.dataset.tab;
    document.getElementById(target).classList.add("active");
  });
});
