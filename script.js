const menuItems = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".section");
const cards = document.querySelectorAll(".option-card");

let currentIndex = 0;

// Sidebar navigation
menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    showSection(index);
  });
});

// Show section
function showSection(index) {
  menuItems.forEach(item =>
    item.classList.remove("active")
  );

  sections.forEach(section =>
    section.classList.remove("active-section")
  );

  menuItems[index].classList.add("active");
  sections[index].classList.add("active-section");

  currentIndex = index;
  updateStepper();
}

// Card selection
cards.forEach(card => {
  card.addEventListener("click", () => {
    const parent = card.parentElement;

    parent.querySelectorAll(".option-card")
      .forEach(c => c.classList.remove("selected"));

    card.classList.add("selected");
  });
});

// Buttons
document.querySelector(".next-btn")
.addEventListener("click", () => {
  if (currentIndex < sections.length - 1) {
    showSection(currentIndex + 1);
  }
});

document.querySelector(".prev-btn")
.addEventListener("click", () => {
  if (currentIndex > 0) {
    showSection(currentIndex - 1);
  }
});

// Stepper logic
function updateStepper() {
  const steps = document.querySelectorAll(".step");

  steps.forEach((step, index) => {
    step.classList.remove("active");

    if (index <= Math.floor(currentIndex / 2)) {
      step.classList.add("active");
    }
  });
}