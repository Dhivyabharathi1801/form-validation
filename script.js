// Fade-in animation on scroll
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.15 }
);

sections.forEach(sec => {
  sec.style.opacity = 0;
  sec.style.transform = "translateY(40px)";
  sec.style.transition = "all 0.8s ease";
  observer.observe(sec);
});
const form = document.getElementById("registerForm");
const submitBtn = document.getElementById("submitBtn");
const terms = document.getElementById("terms");
const password = document.getElementById("password");
const strength = document.getElementById("strength");

terms.addEventListener("change", () => {
  submitBtn.disabled = !terms.checked;
});

password.addEventListener("input", () => {
  const val = password.value;
  let score = 0;

  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[a-z]/.test(val)) score++;
  if (/\d/.test(val)) score++;
  if (/[@$!%*?&]/.test(val)) score++;

  if (score <= 2) strength.textContent = "Weak password";
  else if (score <= 4) strength.textContent = "Medium password";
  else strength.textContent = "Strong password";
});

function togglePassword() {
  password.type = password.type === "password" ? "text" : "password";
}

form.addEventListener("submit", e => {
  e.preventDefault();

  let valid = true;
  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  const email = document.getElementById("email");
  const mobile = document.getElementById("mobile");
  const confirm = document.getElementById("confirmPassword");

  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    email.nextElementSibling.textContent = "Invalid email";
    valid = false;
  }

  if (!/^[0-9]{10}$/.test(mobile.value)) {
    mobile.nextElementSibling.textContent = "Invalid mobile number";
    valid = false;
  }

  if (password.value !== confirm.value) {
    confirm.nextElementSibling.textContent = "Password mismatch";
    valid = false;
  }

  if (!valid) return;

  alert("Registration successful!");
  window.location.href = "login.html";
});

function togglePassword() {
  password.type = password.type === "password" ? "text" : "password";
}

/* ENABLE BUTTON WHEN INPUT FILLED */
[email, password].forEach(input => {
  input.addEventListener("input", () => {
    loginBtn.disabled = !(email.value && password.value);
  });
});

/* LOGIN VALIDATION */
form.addEventListener("submit", e => {
  e.preventDefault();

  clearErrors();

  let valid = true;

  if (!email.value) {
    showError(email, "Email required");
    valid = false;
  }

  if (!password.value) {
    showError(password, "Password required");
    valid = false;
  }

  if (!valid) return;

  /* DEMO ROLE-BASED LOGIN */
  if (email.value === "admin@gmail.com" && password.value === "admin123") {
    alert("Admin login successful");
    location.href = "admin.html";
  } else {
    alert("Login successful");
    location.href = "user.html";
  }
});

/* HELPERS */
function showError(input, msg) {
  input.parentElement.querySelector(".error").textContent = msg;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
}


const checkboxes = document.querySelectorAll(".jobCheck");
const applyBtn = document.getElementById("applyBtn");

checkboxes.forEach(cb => {
  cb.addEventListener("change", () => {
    const checked = document.querySelectorAll(".jobCheck:checked");

    if (checked.length > 5) {
      cb.checked = false;
      alert("You can select only 5 jobs");
      return;
    }

    if (checked.length > 0) {
      applyBtn.classList.add("active");
      applyBtn.disabled = false;
    } else {
      applyBtn.classList.remove("active");
      applyBtn.disabled = true;
    }
  });
});

applyBtn.addEventListener("click", () => {
  alert("✅ Applied successfully for selected jobs!");
});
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
