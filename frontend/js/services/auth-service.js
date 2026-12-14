const AuthService = {

    async login(email, password) {

        const result = await RestClient.post(
            "/auth/login",
            {
                email: email,
                password: password
            },
            false
        );

        sessionStorage.setItem("ace_token", result.token);

        sessionStorage.setItem(
            "ace_user",
            JSON.stringify(result.user)
        );

        return result.user;
    },

    register(data) {
        return RestClient.post(
            "/auth/register",
            data,
            false
        );
    },

    getUser() {
        try {
            return JSON.parse(
                sessionStorage.getItem("ace_user")
            );
        } catch {
            return null;
        }
    },

    isLoggedIn() {
        return !!sessionStorage.getItem("ace_token")
            && !!this.getUser();
    },

    logout() {
        sessionStorage.removeItem("ace_token");
        sessionStorage.removeItem("ace_user");
    }
};