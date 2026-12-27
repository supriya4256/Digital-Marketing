
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Automatic copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please complete all fields.";
    return;
  }

  // Replace this with your own email address
  const businessEmail = "your-email@example.com";

  const subject = encodeURIComponent("New Project Enquiry - Orbit Growth");

  const body = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\n\nProject Details:\n" + message
  );

  formMessage.textContent = "Opening your email application...";

  window.location.href =
    "mailto:" + businessEmail +
    "?subject=" + subject +
    "&body=" + body;
});
