const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');

const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const surname = document.getElementById('surname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const genderInputs = document.getElementsByName('gender');
const country = document.getElementById('country');
const terms = document.getElementById('terms');
const summaryDiv = document.getElementById('summary');

function showError(input, message) {
    let error = input.parentNode.querySelector('.error');
    if (!error) {
        error = document.createElement('div');
        error.classList.add('error');
        input.parentNode.appendChild(error);
    }
    error.textContent = message;
}

function clearError(input) {
    const error = input.parentNode.querySelector('.error');
    if (error) error.textContent = '';
}

function validateFirstName() {
    return firstName.value.trim().length >= 5
        ? (clearError(firstName), true)
        : (showError(firstName, 'At least 5 characters required.'), false);
}

function validateEmail() {
    return email.value.includes('@')
        ? (clearError(email), true)
        : (showError(email, 'Email must contain @.'), false);
}

function validatePassword() {
    const regex = /^(?=.*[A-Z]).{8,}$/;
    return regex.test(password.value)
        ? (clearError(password), true)
        : (showError(password, 'Min 8 characters with 1 uppercase.'), false);
}

function validateConfirmPassword() {
    return confirmPassword.value === password.value && confirmPassword.value !== ''
        ? (clearError(confirmPassword), true)
        : (showError(confirmPassword, 'Passwords do not match.'), false);
}

function validateGender() {
    const selected = [...genderInputs].some(g => g.checked);
    let error = document.getElementById('genderError');

    if (!selected) {
        if (!error) {
            error = document.createElement('div');
            error.classList.add('error');
            error.id = 'genderError';
            genderInputs[0].parentNode.appendChild(error);
        }
        error.textContent = 'Select a gender.';
        return false;
    } else {
        if (error) error.textContent = '';
        return true;
    }
}

function validateCountry() {
    return country.value !== ''
        ? (clearError(country), true)
        : (showError(country, 'Select a country.'), false);
}

function validateTerms() {
    return terms.checked
        ? (clearError(terms), true)
        : (showError(terms, 'Accept the terms.'), false);
}

function validateForm() {
    const valid =
        validateFirstName() &&
        validateEmail() &&
        validatePassword() &&
        validateConfirmPassword() &&
        validateGender() &&
        validateCountry() &&
        validateTerms();

    submitBtn.disabled = !valid;
    return valid;
}


[firstName, lastName, surname, email, password, confirmPassword].forEach(input =>
    input.addEventListener('input', validateForm)
);

country.addEventListener('change', validateForm);
terms.addEventListener('change', validateForm);
genderInputs.forEach(input => input.addEventListener('change', validateForm));

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()) {
        summaryDiv.style.display = 'block';
        summaryDiv.innerHTML = `
            <h3>Registration Summary</h3>
            <p><strong>Name:</strong> ${firstName.value} ${lastName.value} ${surname.value}</p>
            <p><strong>Email:</strong> ${email.value}</p>
            <p><strong>Country:</strong> ${country.value}</p>
            <p><strong>Gender:</strong> ${[...genderInputs].find(i => i.checked).value}</p>
        `;

        form.reset();
        submitBtn.disabled = true;
    }
});
