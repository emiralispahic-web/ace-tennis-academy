<?php

require_once __DIR__ . '/BaseService.php';
require_once __DIR__ . '/../dao/UserDao.php';

class UserService extends BaseService {

    public function __construct() {
        parent::__construct(new UserDao());
    }

    public function getAll() {
        $users = parent::getAll();

        foreach ($users as &$user) {
            unset($user['password_hash']);
        }

        return $users;
    }

    public function getById($id) {
        $user = parent::getById($id);

        unset($user['password_hash']);

        return $user;
    }

    public function create($data) {
        $this->validateUser($data);

        $this->checkDuplicateEmail($data['email']);

        $this->validatePassword($data['password'] ?? null);

        $user = [
            'full_name' => $data['full_name'],
            'email' => $data['email'],
            'password_hash' => password_hash(
                $data['password'],
                PASSWORD_DEFAULT
            ),
            'phone' => $data['phone'] ?? null,
            'role' => $data['role']
        ];

        return parent::create($user);
    }

    public function update($id, $data) {
        $existingUser = $this->dao->getById($id);

        if (!$existingUser) {
            throw new Exception("User not found", 404);
        }

        $updatedUser = [
            'full_name' => $data['full_name'] ?? $existingUser['full_name'],
            'email' => $data['email'] ?? $existingUser['email'],
            'password_hash' => $existingUser['password_hash'],
            'phone' => array_key_exists('phone', $data)
                ? $data['phone']
                : $existingUser['phone'],
            'role' => $data['role'] ?? $existingUser['role']
        ];

        $this->validateUser($updatedUser);

        $this->checkDuplicateEmail($updatedUser['email'], $id);

        if (isset($data['password'])) {

            $this->validatePassword($data['password']);

            $updatedUser['password_hash'] = password_hash(
                $data['password'],
                PASSWORD_DEFAULT
            );
        }

        return parent::update($id, $updatedUser);
    }

    private function validateUser($data) {

        if (!is_string($data['full_name'] ?? null) ||
            trim($data['full_name']) === '') {
            throw new Exception("Full name is required", 400);
        }

        if (strlen($data['full_name']) > 100) {
            throw new Exception(
                "Full name cannot exceed 100 characters",
                400
            );
        }

        if (!is_string($data['email'] ?? null) ||
            !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            throw new Exception("Invalid email address", 400);
        }

        if (strlen($data['email']) > 150) {
            throw new Exception(
                "Email cannot exceed 150 characters",
                400
            );
        }

        if (!isset($data['role']) ||
            !in_array($data['role'], ['admin', 'coach', 'student'], true)) {
            throw new Exception("Invalid user role", 400);
        }

        if (isset($data['phone'])) {

            if (!is_string($data['phone'])) {
                throw new Exception("Phone must be text", 400);
            }

            if (strlen($data['phone']) > 30) {
                throw new Exception(
                    "Phone cannot exceed 30 characters",
                    400
                );
            }
        }
    }

    private function validatePassword($password) {

        if (!is_string($password) ||
            strlen($password) < 8 ||
            strlen($password) > 72 ||
            str_contains($password, "\0")) {

            throw new Exception(
                "Password must contain 8 to 72 bytes and no null characters",
                400
            );
        }
    }

    private function checkDuplicateEmail($email, $id = null) {
        $users = $this->dao->getAll();

        foreach ($users as $user) {
            if (strcasecmp($user['email'], $email) === 0 &&
                ($id === null || $user['id'] != $id)) {
                throw new Exception("Email already exists", 400);
            }
        }
    }
}