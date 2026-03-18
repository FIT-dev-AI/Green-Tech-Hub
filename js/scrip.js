/**
 * script.js — Green Tech Hub
 * GTH-3: Contact Form Validation
 */

"use strict";

const form       = document.getElementById("contactForm");
const nameInput  = document.getElementById("name");
const emailInput = document.getElementById("email");
const msgInput   = document.getElementById("message");
const successMsg = document.getElementById("successMsg");

/** Validate email format */
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

/** Mark field as error or clear it */
function setError(inputEl, errorId, hasError) {
  const group = inputEl.closest(".form-group");
  const errorEl = document.getElementById(errorId);
  if (hasError) {
    group.classList.add("has-error");
    errorEl.style.display = "block";
  } else {
    group.classList.remove("has-error");
    errorEl.style.display = "none";
  }
}

/** Real-time clearing of errors on input */
[nameInput, emailInput, msgInput].forEach(input => {
  input.addEventListener("input", () => {
    const errorId = input.id + "Error";
    setError(input, errorId, false);
    successMsg.style.display = "none";
  });
});

/** Form submit handler */
form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Name: not empty
  if (!nameInput.value.trim()) {
    setError(nameInput, "nameError", true);
    isValid = false;
  } else {
    setError(nameInput, "nameError", false);
  }

  // Email: not empty + valid format
  if (!emailInput.value.trim()) {
    setError(emailInput, "emailError", true);
    document.getElementById("emailError").textContent = "Email is required.";
    isValid = false;
  } else if (!isValidEmail(emailInput.value)) {
    setError(emailInput, "emailError", true);
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
  } else {
    setError(emailInput, "emailError", false);
  }

  // Message: not empty
  if (!msgInput.value.trim()) {
    setError(msgInput, "messageError", true);
    isValid = false;
  } else {
    setError(msgInput, "messageError", false);
  }

  // If all valid — show success
  if (isValid) {
    form.reset();
    successMsg.style.display = "block";
    setTimeout(() => { successMsg.style.display = "none"; }, 5000);
  }
});