const DashboardController = {

    async init() {

        const root = document.querySelector(".dashboard-page");
        const user = AuthService.getUser();
        const isAdmin = user.role === "admin";

        root.querySelector("#welcomeMessage").textContent =
            "Welcome back, " + user.full_name + "!";

        if (isAdmin) {
            root.querySelector("#firstCardTitle").textContent =
                "Total Players";

            root.querySelector("#firstCardDescription").textContent =
                "Registered students";

            root.querySelector("#bookingCardTitle").textContent =
                "Total Bookings";
        }

        if (user.role === "coach") {
            root.querySelector("#bookingCard").style.display =
                "none";
        }

        this.loadWeather(root);

        try {

            const [coaches, trainings, courts, bookings, users] =
                await Promise.all([

                    AcademyService.list("coaches"),

                    AcademyService.list("training-sessions"),

                    AcademyService.list("courts"),

                    user.role === "coach"
                        ? Promise.resolve([])
                        : AcademyService.list("bookings"),

                    isAdmin
                        ? AcademyService.list("users")
                        : Promise.resolve([])
                ]);

            root.querySelector("#firstCardCount").textContent =
                isAdmin
                    ? users.filter(
                        item => item.role === "student"
                    ).length
                    : courts.filter(
                        court => Number(court.is_available) === 1
                    ).length;

            root.querySelector("#coachCount").textContent =
                coaches.length;

            root.querySelector("#trainingCount").textContent =
                trainings.length;

            root.querySelector("#bookingCount").textContent =
                bookings.filter(
                    booking => booking.status !== "cancelled"
                ).length;

            this.renderTrainings(
                root,
                trainings,
                coaches,
                courts
            );

        } catch (error) {

            root.querySelector("#dashboardError").textContent =
                error.message;
        }
    },

    renderTrainings(root, trainings, coaches, courts) {

        const tbody = root.querySelector(
            "#dashboardTrainingList"
        );

        tbody.textContent = "";

        const upcoming = trainings.filter(training => {

            const starts = new Date(
                training.session_date + "T" + training.start_time
            );

            return starts >= new Date();

        }).sort((a, b) =>
            (a.session_date + " " + a.start_time).localeCompare(
                b.session_date + " " + b.start_time
            )
        ).slice(0, 5);

        if (upcoming.length === 0) {

            const row = tbody.insertRow();

            const cell = row.insertCell();
            cell.colSpan = 5;
            cell.textContent = "No upcoming training sessions.";

            return;
        }

        upcoming.forEach(training => {

            const coach = coaches.find(
                item => Number(item.id) === Number(training.coach_id)
            );

            const court = courts.find(
                item => Number(item.id) === Number(training.court_id)
            );

            const row = tbody.insertRow();

            [
                training.title,
                coach?.full_name || "Coach #" + training.coach_id,
                training.session_date,
                training.start_time,
                court?.name || "Court #" + training.court_id

            ].forEach(value => {

                const cell = row.insertCell();
                cell.textContent = value;
            });
        });
    },

    async loadWeather(root) {

        const container = root.querySelector("#weatherData");

        try {

            const weather = await AcademyService.weather();

            container.textContent = "";

            const lines = [
                weather.city,
                `Temperature: ${weather.temperature} °C`,
                `Feels like: ${weather.feels_like} °C`,
                `Conditions: ${weather.description}`,
                `Humidity: ${weather.humidity}%`,
                `Wind: ${weather.wind_speed} km/h`
            ];

            lines.forEach(line => {

                const paragraph = document.createElement("p");
                paragraph.textContent = line;
                container.appendChild(paragraph);
            });

        } catch (error) {

            container.textContent = error.message;
        }
    }
};