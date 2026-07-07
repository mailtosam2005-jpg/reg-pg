// Get Form
const registrationForm = document.getElementById("registrationForm");

// Get Input Fields
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const ageInput = document.getElementById("age");

const mobileInput = document.getElementById("mobile");

// Get Error Elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const ageError = document.getElementById("ageError");
const mobileError = document.getElementById("mobileError");

// Name Validation
function validateName() {
    const name = nameInput.value.trim();

    if (name === "") {
        nameError.textContent = "Name is required.";
        return false;
    }

    nameError.textContent = "";
    return true;
}

// Email Validation
function validateEmail() {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Email is required.";
        return false;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email address.";
        return false;
    }

    emailError.textContent = "";
    return true;
}

// Password Validation
function validatePassword() {
    const password = passwordInput.value;

    if (password === "") {
        passwordError.textContent = "Password is required.";
        return false;
    }

    if (password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters.";
        return false;
    }

    passwordError.textContent = "";
    return true;
}

// Confirm Password Validation
function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Confirm Password is required.";
        return false;
    }

    if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match.";
        return false;
    }

    confirmPasswordError.textContent = "";
    return true;
}

// Age Validation
function validateAge() {
    const age = parseInt(ageInput.value);

    if (ageInput.value === "") {
        ageError.textContent = "Age is required.";
        return false;
    }

    if (age < 18 || age > 60) {
        ageError.textContent = "Age must be between 18 and 60.";
        return false;
    }

    ageError.textContent = "";
    return true;
}

// Mobile Number Validation
function validateMobile() {
    const mobile = mobileInput.value.trim();
    const mobilePattern = /^\+?\d{10,15}$/; // allow optional + and 10-15 digits

    if (mobile === "") {
        mobileError.textContent = "Mobile number is required.";
        return false;
    }

    if (!mobilePattern.test(mobile)) {
        mobileError.textContent = "Enter a valid mobile number (10-15 digits).";
        return false;
    }

    mobileError.textContent = "";
    return true;
}

// Validate on Submit
registrationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isAgeValid = validateAge();
    const isMobileValid = validateMobile();

    if (
        isNameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmPasswordValid &&
        isAgeValid
        && isMobileValid
    ) {
        alert("Registration Successful!");
        registrationForm.reset();
    }
});

// Live Validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
confirmPasswordInput.addEventListener("input", validateConfirmPassword);
ageInput.addEventListener("input", validateAge);
mobileInput.addEventListener("input", validateMobile);