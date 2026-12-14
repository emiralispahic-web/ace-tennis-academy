<?php

require_once __DIR__ . '/UserService.php';
require_once __DIR__ . '/../dao/UserDao.php';

use Firebase\JWT\JWT;

class AuthService {

    private $userService;
    private $userDao;

    public function __construct() {
        $this->userService = new UserService();
        $this->userDao = new UserDao();
    }

    public function register($data) {

        if (!is_string($data['full_name'] ?? null) ||
            !is_string($data['email'] ?? null) ||
            !is_string($data['password'] ?? null) ||
            (isset($data['phone']) &&
             !is_string($data['phone']))) {

            throw new Exception("Invalid registration data", 400);
        }

        if (strlen($data['password']) > 72 ||
            str_contains($data['password'], "\0")) {

            throw new Exception("Invalid password", 400);
        }

        $user = [
            'full_name' => trim($data['full_name']),
            'email' => trim($data['email']),
            'password' => $data['password'],
            'phone' => $data['phone'] ?? null,
            'role' => 'student'
        ];

        if (!$this->userService->create($user)) {
            throw new Exception("Registration failed", 500);
        }

        $createdUser = $this->userDao->getByEmail($user['email']);

        return [
            'id' => $createdUser['id'],
            'role' => $createdUser['role']
        ];
    }

    public function login($data) {

        if (!is_string($data['email'] ?? null) ||
            !is_string($data['password'] ?? null) ||
            empty($data['email']) ||
            empty($data['password'])) {

            throw new Exception(
                "Email and password are required", 400
            );
        }

        $user = $this->userDao->getByEmail(trim($data['email']));

        if (!$user || !password_verify(
            $data['password'],
            $user['password_hash']
        )) {
            throw new Exception("Invalid email or password", 401);
        }

        $config = require __DIR__ . '/../config/config.php';

        if (strlen($config['jwt_secret'] ?? '') < 32) {
            throw new Exception("Invalid JWT configuration", 500);
        }

        $issuedAt = time();

        $payload = [
            'sub' => (string) $user['id'],
            'role' => $user['role'],
            'iat' => $issuedAt,
            'exp' => $issuedAt + $config['jwt_expiration']
        ];

        $token = JWT::encode(
            $payload,
            $config['jwt_secret'],
            'HS256'
        );

        unset($user['password_hash']);

        return [
            'message' => 'Login successful',
            'token' => $token,
            'user' => $user
        ];
    }
}