<?php

require_once __DIR__ . '/../services/UserService.php';

// GET authenticated user's profile
Flight::route('GET /profile', function () {

    try {
        $user = Flight::get('auth_user');
        $userService = new UserService();

        Flight::json(
            $userService->getById($user['id']),
            200
        );

    } catch (Throwable $error) {
        handleApiError($error);
    }
});

// PUT update authenticated user's profile
Flight::route('PUT /profile', function () {

    try {
        $user = Flight::get('auth_user');
        $userService = new UserService();

        $data = Flight::request()->data->getData();

        $allowedFields = ['full_name', 'email', 'phone'];

        foreach ($data as $field => $value) {

            if (!in_array($field, $allowedFields, true)) {
                throw new Exception(
                    "You cannot modify this field",
                    403
                );
            }

            if (!is_string($value) &&
                !($field === 'phone' && $value === null)) {
                throw new Exception("Invalid field value", 400);
            }
        }

        $userService->update($user['id'], $data);

        Flight::json(
            $userService->getById($user['id']),
            200
        );

    } catch (Throwable $error) {
        handleApiError($error);
    }
});