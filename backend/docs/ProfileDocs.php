<?php

use OpenApi\Attributes as OA;

#[OA\Schema(
    schema: "AccountProfile",
    type: "object",
    properties: [
        new OA\Property(
            property: "id",
            type: "integer"
        ),
        new OA\Property(
            property: "full_name",
            type: "string"
        ),
        new OA\Property(
            property: "email",
            type: "string",
            format: "email"
        ),
        new OA\Property(
            property: "phone",
            type: "string",
            nullable: true
        ),
        new OA\Property(
            property: "role",
            type: "string",
            enum: ["admin", "coach", "student"]
        )
    ]
)]
class AccountProfileDocumentation
{
}

class ProfileDocumentation
{
    #[OA\Get(
        path: "/profile",
        summary: "Get authenticated user's profile",
        tags: ["Profile"],
        responses: [
            new OA\Response(
                response: 200,
                description: "Profile retrieved successfully",
                content: new OA\JsonContent(
                    ref: "#/components/schemas/AccountProfile"
                )
            ),
            new OA\Response(
                response: 401,
                description: "Missing, invalid or expired token"
            ),
            new OA\Response(
                response: 500,
                description: "Internal server error"
            )
        ]
    )]
    public function getProfile() {}

    #[OA\Put(
        path: "/profile",
        summary: "Update authenticated user's profile",
        description: "Only full name, email and phone can be modified.",
        tags: ["Profile"],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                properties: [
                    new OA\Property(
                        property: "full_name",
                        type: "string",
                        maxLength: 100
                    ),
                    new OA\Property(
                        property: "email",
                        type: "string",
                        format: "email",
                        maxLength: 150
                    ),
                    new OA\Property(
                        property: "phone",
                        type: "string",
                        maxLength: 30,
                        nullable: true
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: "Profile updated successfully",
                content: new OA\JsonContent(
                    ref: "#/components/schemas/AccountProfile"
                )
            ),
            new OA\Response(
                response: 400,
                description: "Invalid profile data or duplicate email"
            ),
            new OA\Response(
                response: 401,
                description: "Missing, invalid or expired token"
            ),
            new OA\Response(
                response: 403,
                description: "Attempt to modify a protected field"
            ),
            new OA\Response(
                response: 500,
                description: "Internal server error"
            )
        ]
    )]
    public function updateProfile() {}
}