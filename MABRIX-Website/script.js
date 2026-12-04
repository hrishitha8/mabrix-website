const menuButton = document.querySelector(".menu");
const navLinks = document.querySelector(".links");

menuButton.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries, currentObserver) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add("visible"); });
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Check required fields and email format before opening WhatsApp.
    if (!contactForm.reportValidity()) {
      formStatus.textContent = "Please complete the required fields before sending your enquiry.";
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const business = document.getElementById("business").value.trim();
    const service = document.getElementById("service").value;
    const projectDetails = document.getElementById("message").value.trim();

    // WhatsApp number must contain country code, without +, spaces or dashes.
    const whatsappNumber = "+91 81850 61517";

    const whatsappMessage =
      "Hello MABRIX! I would like to discuss a project.\n\n" +
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Business / Brand: " + (business || "Not provided") + "\n" +
      "Service: " + service + "\n" +
      "Project details:\n" + projectDetails;

    const whatsappURL =
      "https://wa.me/" + whatsappNumber + "?text=" +
      encodeURIComponent(whatsappMessage);

    formStatus.textContent =
      "Opening WhatsApp with your enquiry. If WhatsApp does not open, allow pop-ups or try again.";

    // Navigate in the same tab so the enquiry still works if pop-ups are blocked.
    window.location.href = whatsappURL;
  });
}
