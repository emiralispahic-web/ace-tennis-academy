<?php

use OpenApi\Attributes as OA;

class AuthDocumentation
{
    #[OA\Post(
        path: "/auth/register",
        summary: "Register a student account",
        description: "Public registration creates a student account.",
        security: [],
        tags: ["Authentication"],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ["full_name", "email", "password"],
                properties: [
                    new OA\Property(
                        property: "full_name",
                        type: "string",
                        example: "Test Student"
                    ),
                    new OA\Property(
                        property: "email",
                        type: "string",
                        format: "email",
                        example: "student@example.com"
                    ),
                    new OA\Property(
                        property: "password",
                        type: "string",
                        format: "password",
                        minLength: 8
                    ),
                    new OA\Property(
                        property: "phone",
                        type: "string",
                        example: "061123456"
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 201,
                description: "Registration successful"
            ),
            new OA\Response(
                response: 400,
                description: "Invalid registration data or duplicate email"
            ),
            new OA\Response(
                response: 500,
                description: "Internal server error"
            )
        ]
    )]
    public function register() {}

    #[OA\Post(
        path: "/auth/login",
        summary: "Login and obtain JWT token",
        security: [],
        tags: ["Authentication"],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ["email", "password"],
                properties: [
                    new OA\Property(
                        property: "email",
                        type: "string",
                        format: "email",
                        example: "student@example.com"
                    ),
                    new OA\Property(
                        property: "password",
                        type: "string",
                        format: "password"
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: "Login successful",
                content: new OA\JsonContent(
                    properties: [
                        new OA\Property(
                            property: "message",
                            type: "string"
                        ),
                        new OA\Property(
                            property: "token",
                            type: "string"
                        ),
                        new OA\Property(
                            property: "user",
                            ref: "#/components/schemas/AccountProfile"
                        )
                    ]
                )
            ),
            new OA\Response(
                response: 400,
                description: "Invalid login data"
            ),
            new OA\Response(
                response: 401,
                description: "Invalid email or password"
            ),
            new OA\Response(
                response: 500,
                description: "Internal server error"
            )
        ]
    )]
    public function login() {}
}