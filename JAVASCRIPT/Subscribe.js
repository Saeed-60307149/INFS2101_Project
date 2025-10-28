function validateName() {
    let name = document.getElementById("full-name");
    let nameValue = name.value.trim();

    if (nameValue === "") {
        name.classList.add("invalid");
        name.value = "";
        name.placeholder = "Enter a name, please!";
        return false;
    }

    if (!/^[A-Za-z\s]+$/.test(nameValue)) {
        name.classList.add("invalid");
        name.value = "";
        name.placeholder = "Enter a valid name, please!";
        return false;
    }

    name.classList.remove("invalid");
    name.classList.add("valid");
    return true;
}

function validateUsername() {
    let username = document.getElementById("username");
    let usernameValue = username.value.trim();

    if (usernameValue === "") {
        username.classList.add("invalid");
        username.placeholder = "Enter a username!";
        return false;
    }

    username.classList.remove("invalid");
    username.classList.add("valid");
    return true;
}

function validatePassword() {
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirm-password");

    if (password.value.length < 6) {
        password.classList.add("invalid");
        password.value = "";
        password.placeholder = "At least 6 characters!";
        return false;
    }

    password.classList.remove("invalid");
    password.classList.add("valid");

    if (confirmPassword.value !== "" && password.value !== confirmPassword.value) {
        confirmPassword.classList.add("invalid");
        confirmPassword.value = "";
        confirmPassword.placeholder = "Passwords do not match!";
        return false;
    }

    confirmPassword.classList.remove("invalid");
    confirmPassword.classList.add("valid");
    return true;
}

function validateEmail() {
    let email = document.getElementById("email");
    let confirmEmail = document.getElementById("confirm-email");
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let emailValue = email.value.trim();

    if (emailValue === "") {
        email.classList.add("invalid");
        email.placeholder = "Enter an email address!";
        return false;
    }

    if (!emailPattern.test(email.value)) {
        email.classList.add("invalid");
        email.value = "";
        email.placeholder = "Enter a valid email!";
        return false;
    }

    email.classList.remove("invalid");
    email.classList.add("valid");

    if (confirmEmail.value !== "" && email.value !== confirmEmail.value) {
        confirmEmail.classList.add("invalid");
        confirmEmail.value = "";
        confirmEmail.placeholder = "Emails do not match!";
        return false;
    }

    confirmEmail.classList.remove("invalid");
    confirmEmail.classList.add("valid");
    return true;
}

function validatePhone() {
    let phone = document.getElementById("phone");
    let phonePattern = /^\+?\d{7,15}$/;

    if (!phonePattern.test(phone.value)) {
        phone.classList.add("invalid");
        phone.value = "";
        phone.placeholder = "Enter a valid phone number!";
        return false;
    }

    phone.classList.remove("invalid");
    phone.classList.add("valid");
    return true;
}

function validateDOB() {
    let dob = document.getElementById("dob");

    if (dob.value === "") {
        dob.classList.add("invalid");
        return false;
    }

    dob.classList.remove("invalid");
    dob.classList.add("valid");
    return true;
}

function validateAge() {
    let age = document.getElementById("age");

    if (age.value < 18 || age.value === "") {
        age.classList.add("invalid");
        age.value = "";
        age.placeholder = "Must be 18 or older!";
        return false;
    }

    age.classList.remove("invalid");
    age.classList.add("valid");
    return true;
}

function validateSubscribeForm() {
    let isValid = true;

    if (!validateName()) isValid = false;
    if (!validateUsername()) isValid = false;
    if (!validatePassword()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validatePhone()) isValid = false;
    if (!validateDOB()) isValid = false;
    if (!validateAge()) isValid = false;

    return isValid;
}

function handleSubmit(event) {
    if (!validateSubscribeForm()) {
        event.preventDefault();
        return false;
    }
    return true;
}