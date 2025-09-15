// contactForm.js

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form submission
    let isValid = true;

    // Clear previous error messages
    document.querySelectorAll(".error-message").forEach(el => el.remove());

    // Validate Name
    const nameInput = document.getElementById("Name");
    if (nameInput.value.trim().length < 2) {
      showError(nameInput, "Please enter a valid name (at least 2 characters).");
      isValid = false;
    }

    // Validate Email
    const emailInput = document.getElementById("Email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      isValid = false;
    }

    // Validate Phone Number
    const phoneInput = document.getElementById("Phone");
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phoneInput.value.trim())) {
      showError(phoneInput, "Please enter a valid phone number (10-15 digits).");
      isValid = false;
    }

    // Validate Subject
    const subjectInput = document.getElementById("Subject");
    if (subjectInput.value.trim().length < 3) {
      showError(subjectInput, "Subject must be at least 3 characters long.");
      isValid = false;
    }

    // Validate Query (Textarea)
    const queryInput = document.getElementById("Query");
    if (queryInput.value.trim().length < 10) {
      showError(queryInput, "Please enter a message with at least 10 characters.");
      isValid = false;
    }

    // If valid, simulate successful submission
    if (isValid) {
      alert("Form submitted successfully!");
      form.reset(); // Optional: clear form after submission
    }
  });

  // Function to show error message below input
  function showError(inputElement, message) {
    const error = document.createElement("div");
    error.className = "error-message text-danger mt-1";
    error.innerText = message;
    inputElement.classList.add("is-invalid");
    inputElement.parentNode.appendChild(error);
  }
});
