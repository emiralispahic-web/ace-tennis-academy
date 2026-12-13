const AcademyService = {
    getProfile() {
        return RestClient.get("/profile");
    },

    updateProfile(data) {
        return RestClient.put("/profile", data);
    },

    list(entity) {
        return RestClient.get("/" + entity);
    },

    getById(entity, id) {
        return RestClient.get("/" + entity + "/" + id);
    },

    create(entity, data) {
        return RestClient.post("/" + entity, data);
    },

    update(entity, id, data) {
        return RestClient.put("/" + entity + "/" + id, data);
    },

    remove(entity, id) {
        return RestClient.delete("/" + entity + "/" + id);
    },

    weather() {
        return RestClient.get("/weather");
    }
};