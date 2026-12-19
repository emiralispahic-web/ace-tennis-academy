const AdminController = {

    entities: {

        users: {
            label: "Users",
            singular: "User",
            fields: [
                {
                    name: "full_name",
                    label: "Full Name",
                    maxlength: 100
                },
                {
                    name: "email",
                    label: "Email",
                    type: "email",
                    maxlength: 150
                },
                {
                    name: "password",
                    label: "Password",
                    type: "password",
                    minlength: 8
                },
                {
                    name: "phone",
                    label: "Phone",
                    maxlength: 30,
                    optional: true
                },
                {
                    name: "role",
                    label: "Role",
                    options: ["student", "coach", "admin"],
                    defaultValue: "student"
                }
            ]
        },

        coaches: {
            label: "Coaches",
            singular: "Coach",
            fields: [
                {
                    name: "user_id",
                    label: "Coach Account",
                    reference: "users",
                    referenceLabel: "full_name",
                    role: "coach"
                },
                {
                    name: "specialization",
                    label: "Specialization",
                    maxlength: 100
                },
                {
                    name: "experience_years",
                    label: "Experience Years",
                    type: "number",
                    min: 0,
                    step: 1,
                    optional: true
                },
                {
                    name: "bio",
                    label: "Biography",
                    type: "textarea",
                    optional: true
                }
            ]
        },

        courts: {
            label: "Courts",
            singular: "Court",
            fields: [
                {
                    name: "name",
                    label: "Court Name",
                    maxlength: 100
                },
                {
                    name: "surface",
                    label: "Surface",
                    options: ["Clay", "Hard", "Grass"]
                },
                {
                    name: "court_type",
                    label: "Court Type",
                    options: ["Indoor", "Outdoor"]
                },
                {
                    name: "hourly_price",
                    label: "Hourly Price (KM)",
                    type: "number",
                    min: 0.01,
                    step: 0.01,
                    max: 99999999.99
                },
                {
                    name: "is_available",
                    label: "Availability",
                    options: ["1", "0"],
                    defaultValue: "1"
                }
            ]
        },

        "training-sessions": {
            label: "Training Sessions",
            singular: "Training Session",
            fields: [
                {
                    name: "title",
                    label: "Training Title",
                    maxlength: 150
                },
                {
                    name: "coach_id",
                    label: "Coach",
                    reference: "coaches",
                    referenceLabel: "full_name"
                },
                {
                    name: "court_id",
                    label: "Court",
                    reference: "courts",
                    referenceLabel: "name"
                },
                {
                    name: "session_date",
                    label: "Date",
                    type: "date"
                },
                {
                    name: "start_time",
                    label: "Start Time",
                    type: "time",
                    step: 1
                },
                {
                    name: "end_time",
                    label: "End Time",
                    type: "time",
                    step: 1
                },
                {
                    name: "price",
                    label: "Price (KM)",
                    type: "number",
                    min: 0.01,
                    step: 0.01,
                    max: 99999999.99
                },
                {
                    name: "capacity",
                    label: "Capacity",
                    type: "number",
                    min: 1,
                    step: 1,
                    max: 2147483647
                }
            ]
        },

        bookings: {
            label: "Bookings",
            singular: "Booking",
            fields: [
                {
                    name: "user_id",
                    label: "Student",
                    reference: "users",
                    referenceLabel: "full_name",
                    role: "student"
                },
                {
                    name: "training_session_id",
                    label: "Training Session",
                    reference: "training-sessions",
                    referenceLabel: "title"
                },
                {
                    name: "status",
                    label: "Status",
                    options: [
                        "pending",
                        "confirmed",
                        "cancelled"
                    ],
                    defaultValue: "pending"
                }
            ]
        }
    },

    async init() {

        const selector = document.getElementById("adminEntity");
        const form = document.getElementById("adminForm");
        const fieldsContainer = document.getElementById("adminFields");
        const message = document.getElementById("adminMessage");
        const tableHead = document.getElementById("adminTableHead");
        const tableBody = document.getElementById("adminTableBody");
        const formTitle = document.getElementById("adminFormTitle");
        const tableTitle = document.getElementById("adminTableTitle");
        const cancelButton = document.getElementById("adminCancelEdit");

        let entity = selector.value;
        let records = [];
        let references = {};
        let editingId = null;
        let busy = false;

        const showMessage = (text, error = false) => {
            message.textContent = text;
            message.style.color = error ? "red" : "green";
        };

        const setBusy = value => {

            busy = value;
            selector.disabled = value;

            form.querySelectorAll(
                "input, select, textarea, button"
            ).forEach(element => {
                element.disabled = value;
            });

            tableBody.querySelectorAll("button").forEach(button => {
                button.disabled = value;
            });
        };

        const getReferenceRecords = field => {

            let items = references[field.reference] ?? [];

            if (field.role) {
                items = items.filter(item => item.role === field.role);
            }

            return items;
        };

        const formatValue = (field, value) => {

            if (field.reference) {

                const item = getReferenceRecords(field).find(
                    row => String(row.id) === String(value)
                );

                return item?.[field.referenceLabel] ?? "#" + value;
            }

            if (field.name === "is_available") {
                return Number(value) === 1
                    ? "Available"
                    : "Unavailable";
            }

            return value ?? "-";
        };

        const renderForm = (record = null) => {

            const config = this.entities[entity];

            editingId = record?.id ?? null;

            formTitle.textContent = editingId !== null
                ? "Edit " + config.singular
                : "Add " + config.singular;

            fieldsContainer.replaceChildren();

            config.fields.forEach(field => {

                const group = document.createElement("div");
                group.className = "form-group";

                const label = document.createElement("label");

                label.htmlFor = "admin_" + field.name;
                label.textContent = field.label;

                let input;

                if (field.options || field.reference) {

                    input = document.createElement("select");

                    input.add(
                        new Option("Select " + field.label, "")
                    );

                    if (field.options) {

                        field.options.forEach(value => {

                            const text = field.name === "is_available"
                                ? formatValue(field, value)
                                : value;

                            input.add(new Option(text, value));
                        });

                    } else {

                        getReferenceRecords(field).forEach(item => {

                            input.add(new Option(
                                item[field.referenceLabel] ??
                                    "#" + item.id,
                                item.id
                            ));
                        });
                    }

                } else if (field.type === "textarea") {

                    input = document.createElement("textarea");

                } else {

                    input = document.createElement("input");
                    input.type = field.type ?? "text";
                }

                input.id = "admin_" + field.name;
                input.name = field.name;

                input.required = !field.optional;

                if (field.min !== undefined) {
                    input.min = field.min;
                }

                if (field.max !== undefined) {
                    input.max = field.max;
                }

                if (field.step !== undefined) {
                    input.step = field.step;
                }

                if (field.maxlength) {
                    input.maxLength = field.maxlength;
                }

                if (field.minlength) {
                    input.minLength = field.minlength;
                }

                if (field.name === "password") {

                    input.value = "";
                    input.autocomplete = "new-password";

                    if (editingId !== null) {

                        input.required = false;

                        input.placeholder =
                            "Leave empty to keep current password";
                    }

                } else {

                    input.value =
                        record?.[field.name] ??
                        field.defaultValue ??
                        "";
                }

                group.append(label, input);
                fieldsContainer.appendChild(group);
            });
        };

        const renderTable = () => {

            const config = this.entities[entity];

            const columns = config.fields.filter(
                field =>
                    field.name !== "password" &&
                    field.name !== "bio"
            );

            tableTitle.textContent = config.label + " List";

            tableHead.replaceChildren();
            tableBody.replaceChildren();

            const headers = [
                "ID",
                ...columns.map(field => field.label),
                "Actions"
            ];

            headers.forEach(text => {

                const th = document.createElement("th");
                th.textContent = text;

                tableHead.appendChild(th);
            });

            if (records.length === 0) {

                const row = tableBody.insertRow();
                const cell = row.insertCell();

                cell.colSpan = headers.length;
                cell.textContent = "No records found.";

                return;
            }

            records.forEach(record => {

                const row = tableBody.insertRow();

                row.insertCell().textContent = record.id;

                columns.forEach(field => {

                    row.insertCell().textContent =
                        formatValue(field, record[field.name]);
                });

                const actions = row.insertCell();

                const editButton = document.createElement("button");

                editButton.type = "button";
                editButton.className = "admin-add-btn";
                editButton.textContent = "Edit";

                editButton.addEventListener("click", () => {

                    if (busy) return;

                    showMessage("");
                    renderForm(record);

                    formTitle.scrollIntoView({
                        behavior: "smooth"
                    });
                });

                const deleteButton = document.createElement("button");

                deleteButton.type = "button";
                deleteButton.className = "admin-delete-btn";
                deleteButton.textContent = "Delete";

                deleteButton.addEventListener("click", async () => {

                    if (busy) return;

                    if (
                        entity === "users" &&
                        String(record.id) ===
                            String(AuthService.getUser().id)
                    ) {
                        showMessage(
                            "You cannot delete your own account here.",
                            true
                        );
                        return;
                    }

                    if (!confirm(
                        "Delete this record permanently?"
                    )) {
                        return;
                    }

                    setBusy(true);

                    try {

                        await AcademyService.remove(
                            entity,
                            record.id
                        );

                        await load("Record deleted successfully.");

                    } catch (error) {

                        showMessage(error.message, true);

                    } finally {

                        setBusy(false);
                    }
                });

                actions.append(
                    editButton,
                    document.createTextNode(" "),
                    deleteButton
                );
            });
        };

        const load = async (successMessage = "") => {

            setBusy(true);

            showMessage("Loading records...");

            tableHead.replaceChildren();
            tableBody.replaceChildren();

            fieldsContainer.replaceChildren();

            try {

                const config = this.entities[entity];

                const requiredReferences = [
                    ...new Set(
                        config.fields
                            .filter(field => field.reference)
                            .map(field => field.reference)
                    )
                ];

                const results = await Promise.all([
                    AcademyService.list(entity),

                    ...requiredReferences.map(name =>
                        AcademyService.list(name)
                    )
                ]);

                if (!form.isConnected) return;

                records = results[0];
                references = {};

                requiredReferences.forEach((name, index) => {
                    references[name] = results[index + 1];
                });

                renderForm();
                renderTable();

                setBusy(false);

                showMessage(successMessage);

            } catch (error) {

                showMessage(error.message, true);

                setBusy(false);

                form.querySelectorAll("button").forEach(button => {
                    button.disabled = true;
                });
            }
        };

        selector.addEventListener("change", async () => {

            entity = selector.value;

            await load();
        });

        cancelButton.addEventListener("click", () => {

            renderForm();
            showMessage("");
        });

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (busy) return;

            const config = this.entities[entity];

            const data = {};

            config.fields.forEach(field => {

                const input = form.elements.namedItem(field.name);

                const value = field.name === "password"
                    ? input.value
                    : input.value.trim();

                if (
                    field.name === "password" &&
                    editingId !== null &&
                    value === ""
                ) {
                    return;
                }

                data[field.name] =
                    field.optional && value === ""
                        ? null
                        : value;
            });

            if (
                entity === "users" &&
                String(editingId) ===
                    String(AuthService.getUser().id) &&
                data.role !== "admin"
            ) {
                showMessage(
                    "You cannot remove your own admin role here.",
                    true
                );
                return;
            }

            // Validate required fields

            for (const field of config.fields) {

                if (
                    field.name === "password" &&
                    editingId !== null &&
                    data.password === undefined
                ) {
                    continue;
                }

                if (!field.optional && !data[field.name]) {
                    showMessage(field.label + " is required.", true);
                    return;
                }
            }

            // Validate training session time

            if (entity === "training-sessions") {

                const toSeconds = time => {
                    const [hours, minutes, seconds = 0] =
                        time.split(":").map(Number);

                    return hours * 3600 + minutes * 60 + seconds;
                };

                if (toSeconds(data.end_time) <= toSeconds(data.start_time)) {
                    showMessage(
                        "End time must be after start time.",
                        true
                    );
                    return;
                }
            }

            setBusy(true);

            try {

                if (editingId !== null) {

                    await AcademyService.update(
                        entity,
                        editingId,
                        data
                    );

                    await load("Record updated successfully.");

                } else {

                    await AcademyService.create(
                        entity,
                        data
                    );

                    await load("Record created successfully.");
                }

            } catch (error) {

                showMessage(error.message, true);

            } finally {

                setBusy(false);
            }
        });

        await load();
    }
};