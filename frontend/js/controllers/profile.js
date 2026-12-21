const ProfileController = {

    displayProfile(user) {

        document.getElementById("profileName").value =
            user.full_name;

        document.getElementById("profileEmail").value =
            user.email;

        document.getElementById("profilePhone").value =
            user.phone ?? "";

        document.getElementById("profileRole").value =
            user.role.charAt(0).toUpperCase() +
            user.role.slice(1);

        document.getElementById("profileAvatar").textContent =
            user.full_name
                .trim()
                .split(/\s+/)
                .map(name => name.charAt(0))
                .slice(0, 2)
                .join("")
                .toUpperCase();

        document.getElementById("profileHeading").textContent =
            user.full_name;
    },

    async init() {

        const form = document.getElementById("profileForm");

        const message = document.getElementById("profileMessage");

        const button = form.querySelector("button");

        try {

            const user = await AcademyService.getProfile();

            if (!form.isConnected) {
                return;
            }

            this.displayProfile(user);

            button.disabled = false;

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

            return;
        }

        form.addEventListener("submit", async event => {

            event.preventDefault();

            button.disabled = true;

            message.textContent = "";

            const data = {

                full_name: document
                    .getElementById("profileName")
                    .value.trim(),

                email: document
                    .getElementById("profileEmail")
                    .value.trim(),

                phone: document
                    .getElementById("profilePhone")
                    .value.trim() || null
            };

            try {

                if (!data.full_name) {
                    throw new Error("Full name is required.");
                }

                if (!data.email) {
                    throw new Error("Email is required.");
                }

                const user = await AcademyService.updateProfile(data);

                sessionStorage.setItem(
                    "ace_user",
                    JSON.stringify(user)
                );

                if (form.isConnected) {

                    this.displayProfile(user);

                    message.textContent =
                        "Profile updated successfully!";

                    message.style.color = "green";
                }

            } catch (error) {

                message.textContent = error.message;
                message.style.color = "red";

            } finally {

                button.disabled = false;
            }
        });
    }
};