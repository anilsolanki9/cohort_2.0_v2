// Form Validations
// - reading values from input, textarea, select
// - prevent default submission
// - inline vs JS based validation
// - Dhowing error messages conditionally'
// - pattern attribute vs custom regex
// - diff between value and textContent
// - Email password validator
// - interactive feedback form with error highlights

let form = document.querySelector("form");
let email = document.querySelector("#email");
let emailError = document.querySelector("#email-error");

let password = document.querySelector("#password");
let passwordError = document.querySelector("#password-error");

let output = document.querySelector("#output");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  let isValid = true;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!emailRegex.test(email.value)) {
    showError(emailError, "Email is of invalid pattern");
    isValid = false;
  }
  if (!passwordRegex.test(password.value)) {
    showError(passwordError, "Password is of invalid pattern");
    isValid = false;
  }
  if (isValid) {
    output.textContent = "Login Successful 🎊";
  }
});

function showError(elem, errorTxt) {
  elem.textContent = errorTxt;
  elem.classList.add("visible");
  setTimeout(() => elem.classList.remove("visible"), 4000);
}
