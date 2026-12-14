const CatalogController = {

    filter: null,

    element(tag, text, className = "") {

        const element = document.createElement(tag);

        element.textContent = text;

        if (className) {
            element.className = className;
        }

        return element;
    },

    button(text, className, action) {

        const button = this.element(
            "button",
            text,
            className
        );

        button.type = "button";
        button.addEventListener("click", action);

        return button;
    },

    viewTrainings(type, id, name) {

        this.filter = {
            type: type,
            id: id,
            name: name
        };

        window.location.hash = "trainings";
    },

    // Load coaches

    async loadCoaches() {

        const container = document.getElementById("coachesList");

        try {

            const coaches = await AcademyService.list("coaches");

            container.textContent = "";

            if (coaches.length === 0) {
                container.textContent = "No coaches available.";
                return;
            }

            coaches.forEach(coach => {

                const name = coach.full_name || "Coach #" + coach.id;

                const initials = name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map(word => word.charAt(0))
                    .join("")
                    .toUpperCase();

                const card = this.element("div", "", "coach-card");

                card.append(

                    this.element(
                        "div", initials, "coach-avatar"
                    ),

                    this.element("h3", name),

                    this.element(
                        "p",
                        coach.specialization,
                        "coach-specialty"
                    ),

                    this.element(
                        "p",
                        coach.experience_years + " years of experience"
                    ),

                    this.element("p", coach.bio || ""),

                    this.button("View Trainings", "", () => {
                        this.viewTrainings("coach", coach.id, name);
                    })
                );

                container.appendChild(card);
            });

        } catch (error) {
            container.textContent = error.message;
        }
    },

    // Load courts

    async loadCourts() {

        const container = document.getElementById("courtsList");

        try {

            const courts = await AcademyService.list("courts");

            container.textContent = "";

            if (courts.length === 0) {
                container.textContent = "No courts available.";
                return;
            }

            courts.forEach(court => {

                const available =
                    Number(court.is_available) === 1;

                const card = this.element("div", "", "court-card");

                card.append(

                    this.element("div", "\u{1F3BE}", "court-image"),

                    this.element("h3", court.name),

                    this.element("p", "Surface: " + court.surface),

                    this.element("p", "Type: " + court.court_type),

                    this.element(
                        "p",
                        "Price: " + court.hourly_price + " KM/hour"
                    ),

                    this.element(
                        "span",
                        available ? "Available" : "Unavailable",
                        "court-status " +
                        (available ? "available" : "unavailable")
                    ),

                    this.button("View Trainings", "", () => {
                        this.viewTrainings(
                            "court",
                            court.id,
                            court.name
                        );
                    })
                );

                container.appendChild(card);
            });

        } catch (error) {
            container.textContent = error.message;
        }
    },

    // Load training sessions

    async loadTrainings() {

        const tbody = document.getElementById("trainingsList");
        const filterBox = document.getElementById("trainingFilter");
        const errorBox = document.getElementById("trainingError");

        const user = AuthService.getUser();

        const filter = this.filter;
        this.filter = null;

        filterBox.textContent = "";
        errorBox.textContent = "";

        try {

            const [trainings, coaches, courts, bookings] =
                await Promise.all([

                    AcademyService.list("training-sessions"),

                    AcademyService.list("coaches"),

                    AcademyService.list("courts"),

                    user.role === "student"
                        ? AcademyService.list("bookings")
                        : Promise.resolve([])
                ]);

            tbody.textContent = "";

            let sessions = trainings;

            if (filter) {

                const field = filter.type === "coach"
                    ? "coach_id"
                    : "court_id";

                sessions = trainings.filter(training =>
                    Number(training[field]) === Number(filter.id)
                );

                filterBox.append(

                    this.element(
                        "p",
                        "Showing trainings for: " + filter.name
                    ),

                    this.button("Show All Trainings", "", () => {
                        this.loadTrainings();
                    })
                );
            }

            if (sessions.length === 0) {

                const row = tbody.insertRow();
                const cell = row.insertCell();

                cell.colSpan = 7;
                cell.textContent = "No training sessions found.";

                return;
            }

            sessions.forEach(training => {

                const coach = coaches.find(item =>
                    Number(item.id) === Number(training.coach_id)
                );

                const court = courts.find(item =>
                    Number(item.id) === Number(training.court_id)
                );

                const row = tbody.insertRow();

                [
                    training.title,
                    coach?.full_name || "Coach #" + training.coach_id,
                    training.session_date,
                    training.start_time,
                    court?.name || "Court #" + training.court_id,
                    training.price + " KM"

                ].forEach(value => {
                    row.insertCell().textContent = value;
                });

                const actionCell = row.insertCell();

                if (user.role === "student") {

                    const existing = bookings.find(booking =>
                        Number(booking.training_session_id) ===
                        Number(training.id)
                    );

                    const button = this.button(
                        "Book Training",
                        "book-btn",
                        () => this.bookTraining(training, button)
                    );

                    if (existing) {
                        button.disabled = true;

                        button.textContent =
                            existing.status === "cancelled"
                                ? "Previously Cancelled"
                                : "Already Booked";
                    }

                    actionCell.appendChild(button);

                } else if (user.role === "admin") {

                    actionCell.appendChild(
                        this.button("Manage", "book-btn", () => {
                            window.location.hash = "admin";
                        })
                    );

                } else {

                    actionCell.textContent = "View only";
                }
            });

        } catch (error) {
            errorBox.textContent = error.message;
        }
    },

    // Student booking

    async bookTraining(training, button) {

        if (!confirm(
            "Book " + training.title + "?"
        )) {
            return;
        }

        button.disabled = true;

        try {

            await AcademyService.create("bookings", {
                training_session_id: training.id
            });

            button.textContent = "Already Booked";

            alert("Booking created successfully!");

        } catch (error) {

            button.disabled = false;

            alert(error.message);
        }
    }
};