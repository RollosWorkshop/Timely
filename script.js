const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const signupForm = document.querySelector("#signup-form");
const formMessage = document.querySelector("#form-message");
const year = document.querySelector("#year");
const revealItems = document.querySelectorAll(".reveal");

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(signupForm).get("email");

  if (!email) {
    formMessage.textContent = "Add your email and we will keep you posted.";
    return;
  }

  formMessage.textContent = "Thanks. You are on the Timely launch list.";
  signupForm.reset();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));
