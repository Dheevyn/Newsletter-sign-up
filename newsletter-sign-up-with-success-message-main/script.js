// Get elements
const emailInput = document.querySelector('.form input[type="email"]');
const subscribeBtn = document.querySelector(".btn");
const errorSpan = document.querySelector(".form h3 span");
const homeSection = document.querySelector(".container");
const successPage = document.querySelector(".success-page");
const successEmailSpan = document.querySelector(".email");
const dismissBtn = document.querySelector(".success-btn");

// Email validation function (basic regex)
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Subscribe button click handler
subscribeBtn.addEventListener("click", function (event) {
  event.preventDefault(); // Prevent form submission
  const email = emailInput.value.trim();

  // Reset previous errors
  emailInput.classList.remove("input-error");
  errorSpan.style.display = "none";

  // Inside the subscribeBtn click handler
  if (!email || !isValidEmail(email)) {
    // Invalid email: show error
    emailInput.classList.add("input-error");
    errorSpan.style.display = "inline";
  } else {
    // Valid email: remove error styling
    emailInput.classList.remove("input-error");
    successEmailSpan.textContent = email; // Update success page with email
    homeSection.style.display = "none";
    successPage.style.display = "block";
  }
});

// Dismiss button click handler
dismissBtn.addEventListener("click", function () {
  // Hide success page and show home
  successPage.style.display = "none";
  homeSection.style.display = "flex";
  // Reset form
  emailInput.value = "";
  emailInput.classList.remove("input-error");
  errorSpan.style.display = "none";
});
