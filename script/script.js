// filter
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
buttons.forEach(btn =>
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => b.classList.toggle("active", b === btn));
      cards.forEach(card => {
        const column = card.parentElement;
        if (column) column.classList.toggle("d-none", filter !== "all" && !card.classList.contains(filter));
      });
    })
  );
});
// form validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm"),
        nameInput = document.getElementById("name"),
        emailInput = document.getElementById("email"),
        alertBox = document.getElementById("alertBox");
const showAlert = (msg, type) => alertBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${msg}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
form.addEventListener("submit", e => {
    e.preventDefault();
    const name = nameInput.value.trim(), email = emailInput.value.trim();
    if (!/^[A-Za-z\s]+$/.test(name)) return showAlert("Name must contain only letters and spaces.", "danger");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert("Please enter a valid email address.", "danger");
let registered = JSON.parse(localStorage.getItem("registeredEmails")) || [];
    if (registered.includes(email)) return showAlert("This email is already registered. Please use another email.", "danger");
registered.push(email);
    localStorage.setItem("registeredEmails", JSON.stringify(registered));
    showAlert("Form submitted successfully!", "success");
    form.submit();
  });
});
// smooth scrolling
document.querySelectorAll("a.nav-link").forEach(link =>
  link.addEventListener("click", e => {
    if (link.hash) {
      e.preventDefault();
      document.querySelector(link.hash)?.scrollIntoView({ behavior: "smooth" });
    }
  })
);
// navbar transparent
const navbar = document.querySelector(".custom-navbar");
window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 50)
);
// typing effect
const texts = ["Laiba Zaheer", "Aspiring Software Engineer", "Front-End Developer"];
let tIndex = 0, cIndex = 0;
const heading = document.querySelector(".hero h1");
function typeErase() {
  if (cIndex < texts[tIndex].length) {
    heading.textContent += texts[tIndex][cIndex++];
    setTimeout(typeErase, 120);
  } else {
    setTimeout(() => erase(), 1500);
  }
}
function erase() {
  if (cIndex > 0) {
    heading.textContent = texts[tIndex].slice(0, --cIndex);
    setTimeout(erase, 80);
  } else {
    tIndex = (tIndex + 1) % texts.length;
    setTimeout(typeErase, 300);
  }
}
document.addEventListener("DOMContentLoaded", () => setTimeout(typeErase, 500));
// Back to Top Button
const backToTop = document.getElementById("backToTop");
window.onscroll = () => 
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
backToTop.onclick = () => 
  window.scrollTo({ top: 0, behavior: "smooth" });
