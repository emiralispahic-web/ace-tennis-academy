const RestClient = {

    baseUrl: (
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
    )
        ? "http://localhost:8000"
        : window.location.origin,

    async request(method, endpoint, data = null, auth = true) {

        const headers = {
            "Accept": "application/json"
        };

        if (data !== null) {
            headers["Content-Type"] = "application/json";
        }

        if (auth) {
            const token = sessionStorage.getItem("ace_token");

            if (!token) {
                window.location.hash = "login";
                throw new Error("Please log in first.");
            }

            headers["Authorization"] = "Bearer " + token;
        }

        const options = {
            method: method,
            headers: headers
        };

        if (data !== null) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(
            this.baseUrl + endpoint,
            options
        );

        const result = await response.json().catch(() => ({}));

        if (response.status === 401 && auth) {

            sessionStorage.removeItem("ace_token");
            sessionStorage.removeItem("ace_user");

            window.location.hash = "login";

            throw new Error("Please log in again.");
        }

        if (response.status === 403) {
            throw new Error(
                result.error || "Access forbidden."
            );
        }

        if (!response.ok) {
            throw new Error(
                result.error || "Something went wrong."
            );
        }

        return result;
    },

    get(endpoint) {
        return this.request("GET", endpoint);
    },

    post(endpoint, data, auth = true) {
        return this.request("POST", endpoint, data, auth);
    },

    put(endpoint, data) {
        return this.request("PUT", endpoint, data);
    },

    delete(endpoint) {
        return this.request("DELETE", endpoint);
    }
};