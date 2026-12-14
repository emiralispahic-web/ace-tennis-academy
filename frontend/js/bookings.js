const BookingController = {

    async init() {

        const tbody = document.getElementById("bookingsList");
        const errorElement = document.getElementById("bookingError");
        const user = AuthService.getUser();

        errorElement.textContent = "";

        if (user.role === "admin") {
            document.getElementById("bookingsTitle").textContent =
                "All Bookings";
        }

        try {

            const [bookings, trainings, coaches] = await Promise.all([
                AcademyService.list("bookings"),
                AcademyService.list("training-sessions"),
                AcademyService.list("coaches")
            ]);

            tbody.replaceChildren();

            if (bookings.length === 0) {

                const row = tbody.insertRow();
                const cell = row.insertCell();

                cell.colSpan = 7;
                cell.textContent = "No bookings found.";

                return;
            }

            bookings.forEach(booking => {

                const training = trainings.find(
                    item => Number(item.id) ===
                        Number(booking.training_session_id)
                );

                const coach = coaches.find(
                    item => Number(item.id) ===
                        Number(training?.coach_id)
                );

                const row = tbody.insertRow();

                const values = [
                    "#" + booking.id,
                    training?.title ?? "Unknown training",
                    coach?.full_name ?? "Unknown coach",
                    training?.session_date ?? "-",
                    training?.start_time ?? "-"
                ];

                values.forEach(value => {
                    row.insertCell().textContent = value;
                });

                const statusCell = row.insertCell();
                const status = document.createElement("span");

                status.className =
                    "booking-status " + booking.status;

                status.textContent =
                    booking.status.charAt(0).toUpperCase() +
                    booking.status.slice(1);

                statusCell.appendChild(status);

                const actionCell = row.insertCell();
                const button = document.createElement("button");

                button.type = "button";
                button.className = "cancel-btn";

                if (user.role === "admin") {

                    button.textContent = "Manage Booking";

                    button.addEventListener("click", () => {
                        location.hash = "admin";
                    });

                } else if (booking.status === "cancelled") {

                    button.textContent = "Cancelled";
                    button.disabled = true;

                } else {

                    button.textContent = "Cancel Booking";

                    button.addEventListener("click", async () => {

                        if (!confirm("Do you want to cancel this booking?")) {
                            return;
                        }

                        button.disabled = true;

                        try {

                            await AcademyService.update(
                                "bookings",
                                booking.id,
                                { status: "cancelled" }
                            );

                            await this.init();

                        } catch (error) {

                            errorElement.textContent = error.message;
                            button.disabled = false;
                        }
                    });
                }

                actionCell.appendChild(button);
            });

        } catch (error) {

            tbody.replaceChildren();
            errorElement.textContent = error.message;
        }
    }
};