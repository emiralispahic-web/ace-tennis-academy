<?php

require_once __DIR__ . '/../utils/Logger.php';

class LoggingMiddleware {

    public static function before() {

        $startTime = microtime(true);

        $method = $_SERVER['REQUEST_METHOD'] ?? 'UNKNOWN';

        $route = parse_url(
            $_SERVER['REQUEST_URI'] ?? '/',
            PHP_URL_PATH
        ) ?: '/';

        register_shutdown_function(function () use (
            $startTime,
            $method,
            $route
        ) {

            $status = http_response_code() ?: 200;

            $user = Flight::get('auth_user');

            $userId = $user['id'] ?? 'guest';
            $role = $user['role'] ?? 'guest';

            $duration = round(
                (microtime(true) - $startTime) * 1000
            );

            $message = "$method $route $status "
                . "user=$userId role=$role "
                . "{$duration}ms";

            Logger::info($message);

            if (in_array($status, [401, 403], true)) {
                Logger::error(
                    "Rejected request: " . $message
                );
            }

            if ($method === 'POST' &&
                $route === '/auth/login' &&
                $status >= 400) {

                Logger::error(
                    "Failed login: HTTP $status"
                );
            }
        });
    }
}