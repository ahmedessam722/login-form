let userNameError = document.getElementById("userNameError");
let lastNameError = document.getElementById("lastNameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");

let userName = document.getElementById("userName");
let lastName = document.getElementById("lastName");
let email = document.getElementById("email");
let password = document.getElementById("password");

let cont = document.getElementById("cout_form");

function validation(regex, value, fieldName, errorMessage) {
  if (regex.test(value)) {
    fieldName.innerHTML = "";
    return true;
  } else {
    fieldName.innerHTML = errorMessage;
    return false;
  }
}

cont.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  valid =
    validation(
      /^[A-Za-z]{3,10}$/,
      userName.value,
      userNameError,
      "the name must be between 3 and 10 characters"
    ) && valid;
  valid =
    validation(
      /^[A-Za-z]{3,10}$/,
      lastName.value,
      lastNameError,
      "the name must be between 3 and 10 characters"
    ) && valid;
  valid =
    validation(
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
      email.value,
      emailError,
      "Please enter a valid email address"
    ) && valid;
  valid =
    validation(
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,12}$/,
      password.value,
      passwordError,
      "it must consist of letters and number"
    ) && valid;

  if (valid) {
    e.target.submit();
  }
});
