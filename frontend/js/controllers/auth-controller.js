const AuthController = {

    init() {
        document.addEventListener("submit", async (event) => {

            const form = event.target;

            if (!["loginForm", "registerForm"].includes(form.id)) {
                return;
            }

            event.preventDefault();

            const submitButton = form.querySelector(
                'button[type="submit"]'
            );

            submitButton.disabled = true;

            try {
                if (form.id === "loginForm") {
                    await this.login();
                }

                if (form.id === "registerForm") {
                    await this.register();
                }

            } catch (error) {
                alert(error.message);

            } finally {
                submitButton.disabled = false;
            }
        });
    },

    async login() {

        const email = document
            .getElementById("loginEmail").value.trim();

        const password = document
            .getElementById("loginPassword").value;

        await AuthService.login(email, password);

        window.location.hash = "dashboard";
    },

    async register() {

        const fullName = document
            .getElementById("fullName").value.trim();

        const email = document
            .getElementById("registerEmail").value.trim();

        const password = document
            .getElementById("registerPassword").value;

        const confirmPassword = document
            .getElementById("confirmPassword").value;


        if (!fullName) {
            throw new Error("Full name is required.");
        }

        if (!email) {
            throw new Error("Email is required.");
        }

        if (password !== confirmPassword) {
            throw new Error("Passwords do not match.");
        }

        if (password.length < 8) {
            throw new Error(
                "Password must be at least 8 characters long."
            );
        }

        await AuthService.register({
            full_name: fullName,
            email: email,
            password: password
        });

        alert("Registration successful! Please log in.");

        window.location.hash = "login";
    }
};