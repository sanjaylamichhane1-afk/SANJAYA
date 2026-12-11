document.addEventListener("DOMContentLoaded", () => {

    function getElement(id) {
        return document.getElementById(id);
    }

    function showError(input, message) {
        const errorElement = getElement(input.id + "Error");
        if (!errorElement) return;
        errorElement.textContent = message;
        input.setAttribute("aria-invalid", "true");
    }

    function clearError(input) {
        const errorElement = getElement(input.id + "Error");
        if (!errorElement) return;
        errorElement.textContent = "";
        input.removeAttribute("aria-invalid");
    }

    function isValidEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }

    function validateEmail(input) {
        const value = input.value.trim();
        if (!value) {
            showError(input, "Please enter your email address.");
            return false;
        }
        if (!isValidEmail(value)) {
            showError(input, "Please enter a valid email address.");
            return false;
        }
        clearError(input);
        return true;
    }

    const passwordToggleButtons = document.querySelectorAll("[data-toggle-password]");
    passwordToggleButtons.forEach(button => {
        button.addEventListener("click", () => {
            const inputId = button.dataset.togglePassword;
            const passwordInput = getElement(inputId);
            if (!passwordInput) return;
            const isHidden = passwordInput.type === "password";
            passwordInput.type = isHidden ? "text" : "password";
            button.textContent = isHidden ? "Hide" : "Show";
            button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
            button.setAttribute("aria-pressed", String(isHidden));
        });
    });

    const loginForm = getElement("loginForm");
    if (loginForm) {
        const email = getElement("loginEmail");
        const password = getElement("loginPassword");

        function validateLoginEmail() { return validateEmail(email); }
        function validateLoginPassword() {
            if (!password.value) { showError(password, "Please enter your password."); return false; }
            clearError(password); return true;
        }

        email.addEventListener("blur", validateLoginEmail);
        password.addEventListener("blur", validateLoginPassword);
        email.addEventListener("input", () => clearError(email));
        password.addEventListener("input", () => clearError(password));

        loginForm.addEventListener("submit", async event => {
            event.preventDefault();
            const checks = [[email, validateLoginEmail], [password, validateLoginPassword]];
            const results = checks.map(([, validate]) => validate());
            const firstErrorIndex = results.indexOf(false);
            if (firstErrorIndex !== -1) { checks[firstErrorIndex][0].focus(); return; }
            const status = getElement("loginStatus");
            const submitButton = loginForm.querySelector('button[type="submit"]');
            const buttonText = submitButton.querySelector(".button-text");
            submitButton.disabled = true;
            buttonText.textContent = "Please wait...";
            status.textContent = "";
            try {
                await Promise.resolve();
                status.textContent = "Thank you for visiting SANGAN Café! Online accounts are coming soon. Please check back later.";
                loginForm.reset();
            } catch (error) {
                status.textContent = "Something went wrong. Please try again.";
            } finally {
                submitButton.disabled = false;
                buttonText.textContent = "Log in";
            }
        });
    }

    const showForgot = getElement("showForgot");
    const backToLogin = getElement("backToLogin");
    const loginView = getElement("loginView");
    const forgotView = getElement("forgotView");
    if (showForgot && backToLogin) {
        showForgot.addEventListener("click", () => {
            loginView.hidden = true;
            forgotView.hidden = false;
            getElement("forgotEmail").focus();
        });
        backToLogin.addEventListener("click", () => {
            forgotView.hidden = true;
            loginView.hidden = false;
            getElement("loginEmail").focus();
        });
    }

    const forgotForm = getElement("forgotForm");
    if (forgotForm) {
        const forgotEmail = getElement("forgotEmail");
        forgotEmail.addEventListener("blur", () => validateEmail(forgotEmail));
        forgotEmail.addEventListener("input", () => clearError(forgotEmail));
        forgotForm.addEventListener("submit", async event => {
            event.preventDefault();
            if (!validateEmail(forgotEmail)) { forgotEmail.focus(); return; }
            const button = forgotForm.querySelector('button[type="submit"]');
            const buttonText = button.querySelector(".button-text");
            const status = getElement("forgotStatus");
            button.disabled = true;
            buttonText.textContent = "Please wait...";
            try {
                await Promise.resolve();
                status.textContent = "Password recovery will be available when SANGAN Café online accounts launch. No email has been sent.";
                forgotForm.reset();
            } finally {
                button.disabled = false;
                buttonText.textContent = "Send reset link";
            }
        });
    }

    const signupForm = getElement("signupForm");
    if (signupForm) {
        const fullName = getElement("fullName");
        const email = getElement("signupEmail");
        const phone = getElement("phone");
        const password = getElement("signupPassword");
        const confirmPassword = getElement("confirmPassword");
        const acceptTerms = getElement("acceptTerms");
        const strengthBar = getElement("strengthBar");
        const strengthText = getElement("passwordStrengthText");

        function validateName() {
            const value = fullName.value.trim();
            if (!value) { showError(fullName, "Please enter your full name."); return false; }
            if (value.length < 2) { showError(fullName, "Your name must contain at least 2 characters."); return false; }
            clearError(fullName); return true;
        }
        function validateSignupEmail() { return validateEmail(email); }
        function validatePassword() {
            const value = password.value;
            if (!value) { showError(password, "Please create a password."); return false; }
            if (value.length < 8) { showError(password, "Your password must contain at least 8 characters."); return false; }
            clearError(password); return true;
        }
        function validateConfirmPassword() {
            if (!confirmPassword.value) { showError(confirmPassword, "Please confirm your password."); return false; }
            if (confirmPassword.value !== password.value) { showError(confirmPassword, "Your passwords do not match."); return false; }
            clearError(confirmPassword); return true;
        }
        function validateTerms() {
            const error = getElement("termsError");
            if (!acceptTerms.checked) {
                error.textContent = "Please accept the Terms of Service and Privacy Policy.";
                acceptTerms.setAttribute("aria-invalid", "true");
                return false;
            }
            error.textContent = "";
            acceptTerms.removeAttribute("aria-invalid");
            return true;
        }

        function updatePasswordStrength() {
            const value = password.value;
            let score = 0;
            if (value.length >= 8) score++;
            if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
            if (/[0-9]/.test(value)) score++;
            if (/[^A-Za-z0-9]/.test(value)) score++;
            const widths = ["0%", "25%", "50%", "75%", "100%"];
            const labels = ["Not entered", "Weak", "Fair", "Good", "Strong"];
            strengthBar.style.width = widths[score];
            strengthText.textContent = "Password strength: " + labels[score];
        }

        fullName.addEventListener("blur", validateName);
        email.addEventListener("blur", validateSignupEmail);
        password.addEventListener("blur", () => { validatePassword(); if (confirmPassword.value) validateConfirmPassword(); });
        confirmPassword.addEventListener("blur", validateConfirmPassword);
        acceptTerms.addEventListener("change", validateTerms);
        fullName.addEventListener("input", () => clearError(fullName));
        email.addEventListener("input", () => clearError(email));
        phone.addEventListener("input", () => clearError(phone));
        password.addEventListener("input", () => { updatePasswordStrength(); clearError(password); if (confirmPassword.value) clearError(confirmPassword); });
        confirmPassword.addEventListener("input", () => clearError(confirmPassword));

        signupForm.addEventListener("submit", async event => {
            event.preventDefault();
            const checks = [[fullName, validateName], [email, validateSignupEmail], [password, validatePassword], [confirmPassword, validateConfirmPassword], [acceptTerms, validateTerms]];
            let firstError = null;
            checks.forEach(([input, validate]) => { if (!validate() && !firstError) firstError = input; });
            if (firstError) { firstError.focus(); return; }
            const submitButton = signupForm.querySelector('button[type="submit"]');
            const buttonText = submitButton.querySelector(".button-text");
            const status = getElement("signupStatus");
            submitButton.disabled = true;
            buttonText.textContent = "Creating account...";
            status.textContent = "";
            try {
                await Promise.resolve();
                status.textContent = "Thank you for your interest in SANGAN Café! Online accounts are coming soon. No account has been created and no information has been sent.";
                signupForm.reset();
                updatePasswordStrength();
            } catch (error) {
                status.textContent = "Something went wrong. Please try again.";
            } finally {
                submitButton.disabled = false;
                buttonText.textContent = "Create account";
            }
        });
    }

});