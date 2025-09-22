// Toggle mobile menu
const toggleBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");
if (toggleBtn && nav) {
  toggleBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// Form validation
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    const emailInput = document.getElementById("email");
    if (emailInput && !emailInput.value.includes("@")) {
      alert("Please enter a valid email address.");
      e.preventDefault();
    }
  });
}

// Toggle skills list
const toggleSkillsBtn = document.getElementById("toggle-skills");
const skillsList = document.getElementById("skills-list");
if (toggleSkillsBtn && skillsList) {
  toggleSkillsBtn.addEventListener("click", () => {
    const isVisible = skillsList.style.display === "block";
    skillsList.style.display = isVisible ? "none" : "block";
    toggleSkillsBtn.textContent = isVisible ? "Show Skills" : "Hide Skills";
  });
}

// Scroll animation for project cards
const cards = document.querySelectorAll(".project-card");
if (cards.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  });
  cards.forEach(card => observer.observe(card));
}