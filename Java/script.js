document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registerForm");
    const firstName = document.getElementById("first-name");
    const lastName = document.getElementById("last-name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const termsCheckbox = document.getElementById("terms");
    const messageBox = document.getElementById("formMessage");

    // Helper to display status messages
    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = `form-message ${type}`;
        messageBox.style.display = "block";
    }

    // Helper to clear status message
    function clearMessage() {
        messageBox.textContent = "";
        messageBox.className = "form-message";
        messageBox.style.display = "none";
    }

    // Email validation regex
    function isValidEmail(emailValue) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(emailValue);
    }

    // Form submit event
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearMessage();

        const firstVal = firstName.value.trim();
        const lastVal = lastName.value.trim();
        const emailVal = email.value.trim();
        const passVal = password.value;

        // Validation checks
        if (firstVal.length < 2) {
            showMessage("Please enter a valid first name (at least 2 characters).", "error");
            firstName.focus();
            return;
        }

        if (lastVal.length < 2) {
            showMessage("Please enter a valid last name (at least 2 characters).", "error");
            lastName.focus();
            return;
        }

        if (!isValidEmail(emailVal)) {
            showMessage("Please enter a valid email address.", "error");
            email.focus();
            return;
        }

        if (passVal.length < 8) {
            showMessage("Password must be at least 8 characters long.", "error");
            password.focus();
            return;
        }

        if (!termsCheckbox.checked) {
            showMessage("Please agree to the Terms & Conditions and Privacy Policy to register.", "error");
            return;
        }

        // Simulate successful registration
        showMessage(`Registration successful! Welcome, ${firstVal} ${lastVal}. Confirmation will be emailed to ${emailVal}.`, "success");

        // Reset the form after successful submission
        form.reset();
    });
});