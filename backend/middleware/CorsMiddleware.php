<?php

class CorsMiddleware {

    public static function before() {

        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

        if ($origin !== 'http://localhost:5500') {
            return;
        }

        header('Access-Control-Allow-Origin: http://localhost:5500');
        header('Vary: Origin');

        header(
            'Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS'
        );

        header(
            'Access-Control-Allow-Headers: Content-Type, Authorization'
        );

        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(204);
            exit;
        }
    }
}