const app = document.getElementById("app");

const pages = [
    "home",
    "dashboard",
    "coaches",
    "trainings",
    "courts",
    "bookings",
    "profile",
    "admin",
    "login",
    "register"
];

const pageInitializers = {
    dashboard: () => DashboardController.init(),
    coaches: () => CatalogController.loadCoaches(),
    courts: () => CatalogController.loadCourts(),
    trainings: () => CatalogController.loadTrainings(),
    bookings: () => BookingController.init(),
    profile: () => ProfileController.init(),
    admin: () => AdminController.init()
};

let pageVersion = 0;

// Update navigation depending on authentication and role

function updateNavigation() {

    const user = AuthService.getUser();
    const loggedIn = AuthService.isLoggedIn();

    document.querySelectorAll("nav a").forEach(link => {

        const page = link.hash.substring(1);
        let visible = false;

        if (page === "home") {
            visible = true;
        } else if (page === "login" || page === "register") {
            visible = !loggedIn;
        } else if (page === "admin") {
            visible = loggedIn && user.role === "admin";
        } else if (page === "bookings") {
            visible = loggedIn &&
                ["admin", "student"].includes(user.role);
        } else {
            visible = loggedIn;
        }

        link.style.display = visible ? "" : "none";
    });
}

// SPA navigation

async function loadPage() {

    const version = ++pageVersion;

    const page = window.location.hash.substring(1) || "home";

    if (page === "logout") {
        AuthService.logout();
        window.location.hash = "login";
        return;
    }

    const loggedIn = AuthService.isLoggedIn();
    const user = AuthService.getUser();

    updateNavigation();

    if (!pages.includes(page)) {
        app.textContent = "Page not found.";
        return;
    }

    const publicPages = ["home", "login", "register"];

    if (!publicPages.includes(page) && !loggedIn) {
        window.location.hash = "login";
        return;
    }

    if (loggedIn &&
        ["login", "register"].includes(page)) {

        window.location.hash = "dashboard";
        return;
    }

    if (page === "admin" && user.role !== "admin") {
        app.textContent = "Access forbidden.";
        return;
    }

    if (page === "bookings" && user.role === "coach") {
        app.textContent = "Access forbidden.";
        return;
    }

    if (page === "home") {

        app.innerHTML = `
            <section id="home">
                <h2>Welcome to Ace Tennis Academy</h2>

                <p>
                    Manage your tennis training sessions,
                    coaches and bookings in one place.
                </p>

                <div>
                    <button onclick="location.hash='trainings'">
                        Explore Trainings
                    </button>

                    <button onclick="location.hash='${
                        loggedIn ? "dashboard" : "register"
                    }'">
                        ${loggedIn ? "Dashboard" : "Join Academy"}
                    </button>
                </div>
            </section>
        `;

        return;
    }

    try {
        const response = await fetch(`views/${page}.html`);

        if (!response.ok) {
            throw new Error("Page could not be loaded.");
        }

        const html = await response.text();

        if (version !== pageVersion) {
            return;
        }

        app.innerHTML = html;

        if (pageInitializers[page]) {
            await pageInitializers[page]();
        }

    } catch (error) {

        if (version === pageVersion) {
            app.textContent = error.message;
        }
    }
}

// Login and registration forms

document.addEventListener("submit", async function (event) {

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

            const email = document
                .getElementById("loginEmail").value.trim();

            const password = document
                .getElementById("loginPassword").value;

            await AuthService.login(email, password);

            window.location.hash = "dashboard";
        }

        if (form.id === "registerForm") {

            const fullName = document
                .getElementById("fullName").value.trim();

            const email = document
                .getElementById("registerEmail").value.trim();

            const password = document
                .getElementById("registerPassword").value;

            const confirmPassword = document
                .getElementById("confirmPassword").value;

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

    } catch (error) {

        alert(error.message);

    } finally {

        submitButton.disabled = false;
    }
});

window.addEventListener("hashchange", loadPage);

loadPage();