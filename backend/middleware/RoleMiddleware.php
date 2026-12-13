<?php

class RoleMiddleware {

    private $allowedRoles;
    private $methods;

    public function __construct(
        array $allowedRoles,
        array $methods = []
    ) {
        $this->allowedRoles = $allowedRoles;
        $this->methods = $methods;
    }

    public function before(array $params) {

        $method = strtoupper(Flight::request()->method);

        if (!empty($this->methods) &&
            !in_array($method, $this->methods, true)) {
            return;
        }

        $user = Flight::get('auth_user');

        if (!$user) {
            Flight::jsonHalt([
                'error' => 'Unauthorized',
                'status' => 401
            ], 401);
        }

        if (!in_array(
            $user['role'],
            $this->allowedRoles,
            true
        )) {
            Flight::jsonHalt([
                'error' => 'Access forbidden',
                'status' => 403
            ], 403);
        }
    }
}