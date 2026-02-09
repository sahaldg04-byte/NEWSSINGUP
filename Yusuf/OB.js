
// DOM ELEMENTS
const form = document.getElementById("newsForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const categoryInput = document.getElementById("category");
const jobInput = document.getElementById("job");
const skillsInput = document.getElementById("skills");
const summaryBox = document.getElementById("summary");
const toggleBtn = document.getElementById("themeToggle");

// JOB DATA OBJECT
const jobData = {
    onscreen: {
        Anchor: "Communication, Confidence",
        Presenter: "Public Speaking, Script Reading",
        Reporter: "Interviewing, Storytelling"
    },
    field: {
        Cameraman: "Camera Handling, Lighting",
        Videographer: "Shooting, Framing",
        Technician: "Broadcast Equipment"
    },
    editing: {
        Editor: "Video Editing, Storytelling",
        Writer: "Content Writing, Research",
        Producer: "Planning, Coordination"
    },
    language: {
        Translator: "Language Skills, Accuracy",
        Analyst: "Research, Critical Thinking"
    },
    sports: {
        Sportscaster: "Commentary, Sports Knowledge",
        Commentator: "Voice Control, Analysis"
    }
};

// APPLICANTS ARRAY
let applicants = [];

// LIVE VALIDATION
nameInput.addEventListener("input", () =>
    validate(nameInput.value.length >= 4, "nameMsg", "Name must be at least 4 characters")
);

emailInput.addEventListener("input", () =>
    validate(emailInput.value.endsWith("@gmail.com"), "emailMsg", "Email must be Gmail")
);

ageInput.addEventListener("input", () =>
    validate(ageInput.value >= 20, "ageMsg", "Age must be 20 or above")
);

skillsInput.addEventListener("input", () =>
    validate(skillsInput.value.length > 3, "skillsMsg", "Enter at least one skill")
);

// CATEGORY CHANGE
categoryInput.addEventListener("change", function () {
    jobInput.innerHTML = '<option value=""> Select Job Role </option>';
    skillsInput.value = "";
    summaryBox.style.display = "none";

    if (jobData[this.value]) {
        Object.keys(jobData[this.value]).forEach(job => {
            const option = document.createElement("option");
            option.textContent = job;
            jobInput.appendChild(option);
        });
        validate(true, "categoryMsg");
    } else {
        validate(false, "categoryMsg", "Select a category");
    }
});

// JOB CHANGE
jobInput.addEventListener("change", function () {
    const cat = categoryInput.value;
    const role = jobInput.value;

    if (jobData[cat] && jobData[cat][role]) {
        skillsInput.value = jobData[cat][role];
        validate(true, "jobMsg");

        summaryBox.style.display = "block";
        summaryBox.innerHTML = `
            <b style="color:#ffb300">Job Summary</b><br>
            Category: ${cat}<br>
            Role: ${role}<br>
            Skills: ${jobData[cat][role]}
        `;
    }
});

// FORM SUBMIT
form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (
        nameInput.value.length >= 3 &&
        emailInput.value.endsWith("@gmail.com") &&
        ageInput.value >= 20 &&
        categoryInput.value &&
        jobInput.value &&
        skillsInput.value.length > 3
    ) {
        applicants.push({
            name: nameInput.value,
            email: emailInput.value,
            age: ageInput.value,
            category: categoryInput.value,
            job: jobInput.value,
            skills: skillsInput.value
        });

        alert("Application submitted successfully!");
        console.log(applicants);
        form.reset();
        summaryBox.style.display = "none";
        document.querySelectorAll(".msg").forEach(m => m.textContent = "");
    }
});

// VALIDATE FUNCTION
function validate(condition, msgId, errorText = "") {
    const msg = document.getElementById(msgId);
    if (condition) {
        msg.textContent = "✔ Correct";
        msg.className = "msg success";
        return true;
    } else {
        msg.textContent = errorText;
        msg.className = "msg error";
        return false;
    }
}

// LIGHT/DARK MODE
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggleBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});
