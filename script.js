// Simple form submission message
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();
  formMessage.textContent = "✅ Thank you! Your message has been sent.";
  contactForm.reset();
});
