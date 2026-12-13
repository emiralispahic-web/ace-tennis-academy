<?php

require_once __DIR__ . '/../services/AuthService.php';
require_once __DIR__ . '/../utils/Logger.php';

// Register
Flight::route('POST /auth/register', function () {
    try {
        $authService = new AuthService();
        $data = Flight::request()->data->getData();

        $user = $authService->register($data);

        Logger::info(
            "Successful registration user="
            . $user['id']
            . " role=" . $user['role']
        );

        Flight::json([
            'message' => 'Registration successful'
        ], 201);

    } catch (Throwable $error) {
        handleApiError($error);
    }
});

// Login
Flight::route('POST /auth/login', function () {
    try {
        $authService = new AuthService();
        $data = Flight::request()->data->getData();

        $result = $authService->login($data);

        Flight::set('auth_user', $result['user']);

        Logger::info(
            "Successful login user="
            . $result['user']['id']
            . " role=" . $result['user']['role']
        );

        Flight::json($result, 200);

    } catch (Throwable $error) {
        handleApiError($error);
    }
});