<?php

require_once __DIR__ . '/../services/WeatherService.php';

Flight::route('GET /weather', function () {
    try {
        $weatherService = new WeatherService();

        $weather = $weatherService->getWeather();

        Flight::json($weather, 200);

    } catch (Throwable $error) {
        handleApiError($error);
    }
});