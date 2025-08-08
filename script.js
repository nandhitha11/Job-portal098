// ======================== NAVBAR TOGGLE (if mobile menu) ========================
document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");
    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }
});

// ======================== LOGIN / REGISTER TAB SWITCH ========================
document.addEventListener("DOMContentLoaded", function() {
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const loginForm = document.getElementById("formLogin");
  const registerForm = document.getElementById("formRegister");

  tabLogin.addEventListener("click", () => {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    loginForm.style.display = "block";
    registerForm.style.display = "none";
  });

  tabRegister.addEventListener("click", () => {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    registerForm.style.display = "block";
    loginForm.style.display = "none";
  });
});


// ======================== FORM VALIDATIONS ========================
const formLogin = document.getElementById("formLogin");
const formRegister = document.getElementById("formRegister");

if (formLogin) {
    formLogin.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        const pass = document.getElementById("loginPass").value.trim();
        if (!email || !pass) {
            document.getElementById("loginMsg").innerText = "Please fill in all fields.";
            return;
        }
        document.getElementById("loginMsg").innerText = "Login successful!";
    });
}

if (formRegister) {
    formRegister.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const pass = document.getElementById("regPass").value.trim();
        if (!name || !email || !pass) {
            document.getElementById("regMsg").innerText = "All fields are required.";
            return;
        }
        document.getElementById("regMsg").innerText = "Registration successful!";
    });
}

// ======================== JOB LISTING FILTER ========================
const categoryFilter = document.getElementById("filterCategory");
const locationFilter = document.getElementById("filterLocation");
const jobCards = document.querySelectorAll(".job-card");

function filterJobs() {
    const catVal = categoryFilter ? categoryFilter.value : "";
    const locVal = locationFilter ? locationFilter.value : "";

    jobCards.forEach(card => {
        const cat = card.getAttribute("data-category");
        const loc = card.getAttribute("data-location");

        if ((catVal === "" || cat === catVal) && (locVal === "" || loc === locVal)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

if (categoryFilter && locationFilter) {
    categoryFilter.addEventListener("change", filterJobs);
    locationFilter.addEventListener("change", filterJobs);
}

// ======================== SAVE JOBS TO LOCAL STORAGE ========================
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("save-job")) {
        const jobId = e.target.getAttribute("data-id");
        let saved = JSON.parse(localStorage.getItem("savedJobs")) || [];
        if (!saved.includes(jobId)) {
            saved.push(jobId);
            localStorage.setItem("savedJobs", JSON.stringify(saved));
            alert("Job saved!");
        } else {
            alert("Job already saved.");
        }
    }
});

// ======================== LOAD JOB DETAILS ========================
const jobDetailContainer = document.getElementById("job-detail");

if (jobDetailContainer) {
    const params = new URLSearchParams(window.location.search);
    const jobId = params.get("id");

    const jobsData = {
        1: {
            title: "Frontend Developer",
            company: "ABC Corp",
            location: "New York",
            description: "We are looking for a talented frontend developer...",
            requirements: ["HTML", "CSS", "JavaScript", "React"]
        },
        2: {
            title: "Marketing Specialist",
            company: "XYZ Ltd",
            location: "London",
            description: "Join our creative marketing team...",
            requirements: ["SEO", "Content Marketing", "Social Media"]
        }
    };

    const job = jobsData[jobId];
    if (job) {
        jobDetailContainer.innerHTML = `
            <h2>${job.title}</h2>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <p>${job.description}</p>
            <h3>Requirements:</h3>
            <ul>${job.requirements.map(req => `<li>${req}</li>`).join("")}</ul>
        `;
    } else {
        jobDetailContainer.innerHTML = "<p>Job not found.</p>";
    }
}
document.getElementById('filter-btn').addEventListener('click', function () {
  const category = document.getElementById('category').value;
  const location = document.getElementById('location').value;

  const jobs = document.querySelectorAll('.job-card');

  jobs.forEach(job => {
    const jobCategory = job.dataset.category;
    const jobLocation = job.dataset.location;

    if (
      (category === '' || jobCategory === category) &&
      (location === '' || jobLocation === location)
    ) {
      job.style.display = 'block';
    } else {
      job.style.display = 'none';
    }
  });
});
// ============================
// SAVE JOB FEATURE
// ============================

// Function to save a job
function saveJob(job) {
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    // Check if job already exists
    if (!savedJobs.some(saved => saved.id === job.id)) {
        savedJobs.push(job);
        localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
        alert("Job saved successfully!");
    } else {
        alert("Job already saved!");
    }
}

// Function to render saved jobs in Saved Jobs page
function renderSavedJobs() {
  const container = document.querySelector(".saved-list");
  if (!container) return;

  const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

  if (savedJobs.length === 0) {
    container.innerHTML = "<p>No saved jobs yet.</p>";
    return;
  }

  container.innerHTML = savedJobs.map(job => `
    <div class="job-card" data-id="${job.id}">
      <h3>${job.title}</h3>
      <p>${job.company}</p>
      <p>${job.location}</p>
      <a href="job-details.html?id=${job.id}" class="btn">View Details</a>
    </div>
  `).join("");
}

// Call the function on page load (or whenever you want to update the list)
document.addEventListener("DOMContentLoaded", renderSavedJobs);


// Event listener for "Save Job" buttons
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("save-job-btn")) {
    const btn = e.target;
    const jobCard = btn.closest(".job-card");
    if (!jobCard) return;

    const job = {
      id: jobCard.dataset.id,
      title: jobCard.querySelector("h3")?.innerText || "No title",
      company: jobCard.querySelector("p:nth-of-type(1)")?.innerText || "No company",
      location: jobCard.querySelector("p:nth-of-type(2)")?.innerText || "No location"
    };

    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    if (!savedJobs.some(saved => saved.id === job.id)) {
      savedJobs.push(job);
      localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
      alert("Job saved successfully!");
      btn.classList.add("saved");
      btn.textContent = "Saved";
    } else {
      alert("Job already saved!");
    }
  }
});
