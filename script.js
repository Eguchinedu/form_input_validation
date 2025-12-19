
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const age = document.getElementById("age");

  function clearErrors() {
    [fullName, email, password, confirmPassword, age].forEach((input) => {
      input.classList.remove("error");
    });
    successMessage.style.display = "none";
  }

  clearErrors();
  let isValid = true;
  const nameValue = fullName.value.trim();
  if (nameValue.split(" ").filter((word) => word.length > 0).length < 2) {
    alert(
      "Error: Full Name must contain at least two words (First and Last Name)."
    );
    fullName.classList.add("error"); 
    isValid = false;
  }


  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (isValid && !emailPattern.test(email.value.trim())) {
    alert("Error: Please enter a valid email address.");
    email.classList.add("error");
    isValid = false;
  }

  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (isValid && !passwordPattern.test(password.value)) {
    alert(
      "Error: Password must be at least 8 characters long, contain 1 uppercase letter, 1 number, and 1 special character."
    );
    password.classList.add("error");
    isValid = false;
  }

  if (isValid && confirmPassword.value !== password.value) {
    alert("Error: Passwords do not match.");
    confirmPassword.classList.add("error");
    isValid = false;
  }

  if (isValid && (age.value === "" || parseInt(age.value) < 18)) {
    alert("Error: You must be 18 years or older to register.");
    age.classList.add("error");
    isValid = false;
  }

  if (isValid) {
    alert("Success! Form validation passed.");
    successMessage.style.display = "block";
    form.reset(); 
  }
});
