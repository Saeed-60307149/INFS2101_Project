function validateName() {
    let name = document.getElementById("name");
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

function validateEmail() {
    let email = document.getElementById("email");
    let emailValue = email.value.trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        email.classList.add("invalid");
        email.placeholder = "Enter an email address!";
        return false;
    }

    if (!emailPattern.test(emailValue)) {
        email.classList.add("invalid");
        email.value = "";
        email.placeholder = "Enter a valid email address!";
        return false;
    }

    email.classList.remove("invalid");
    email.style.border = "";
    return true;
}

function validateMessage() {
    let message = document.getElementById("message");
    let messageValue = message.value.trim();

    if (messageValue === "") {
        message.classList.add("invalid");
        message.placeholder = "Enter a message!";
        return false;
    }

    message.classList.remove("invalid");
    message.style.border = "";
    return true;
}

function validateContactForm() {
    let isValid = true;

    if (!validateName()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validateMessage()) isValid = false;

    return isValid;
}


function resetForm() {
    let form = document.getElementById("contact-form");
    form.reset();

    let inputs = form.querySelectorAll("input, textarea");
    inputs.forEach(function(input) {
        input.classList.remove("invalid");
        input.style.border = ""; 
    });
}

function handleSubmit(event) {
    if (!validateContactForm()) {
        event.preventDefault();
        return false;
    }
    return true;
}