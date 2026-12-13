<?php

require_once __DIR__ . '/../services/UserService.php';

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthMiddleware {

    public function before(array $params) {

        $header = Flight::request()->getHeader('Authorization');

        if (!$header ||
            !preg_match('/^Bearer\s+(\S+)$/i', $header, $matches)) {

            Flight::jsonHalt([
                'error' => 'Authorization token required',
                'status' => 401
            ], 401);
        }

        $token = $matches[1];

        $config = require __DIR__ . '/../config/config.php';

        if (strlen($config['jwt_secret'] ?? '') < 32) {
            throw new Exception("Invalid JWT configuration", 500);
        }

        try {
            $decoded = JWT::decode(
                $token,
                new Key($config['jwt_secret'], 'HS256')
            );

        } catch (UnexpectedValueException | DomainException $error) {
            Flight::jsonHalt([
                'error' => 'Invalid or expired token',
                'status' => 401
            ], 401);
        }

        if (!isset($decoded->sub, $decoded->role, $decoded->exp) ||
            !ctype_digit((string) $decoded->sub)) {

            Flight::jsonHalt([
                'error' => 'Invalid token',
                'status' => 401
            ], 401);
        }

        $userService = new UserService();

        try {
            $user = $userService->getById($decoded->sub);

        } catch (Throwable $error) {
            if ($error->getCode() === 404) {
                Flight::jsonHalt([
                    'error' => 'User no longer exists',
                    'status' => 401
                ], 401);
            }

            throw $error;
        }

        if (!$user || $user['role'] !== $decoded->role) {
            Flight::jsonHalt([
                'error' => 'Invalid user session',
                'status' => 401
            ], 401);
        }

        Flight::set('auth_user', $user);
    }
}