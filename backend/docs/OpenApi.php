<?php

use OpenApi\Attributes as OA;

#[OA\OpenApi(
    security: [
        ['bearerAuth' => []]
    ]
)]

#[OA\SecurityScheme(
    securityScheme: "bearerAuth",
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
    description: "JWT token obtained from the login endpoint."
)]

#[OA\Tag(
    name: "Authentication",
    description: "User registration and login"
)]

#[OA\Tag(
    name: "Profile",
    description: "Authenticated user profile management"
)]

#[OA\Info(
    title: "Ace Tennis Academy API",
    version: "1.1.0",
    description: "REST API for managing users, coaches, tennis courts, training sessions and bookings."
)]

#[OA\Server(
    url: "http://localhost:8000",
    description: "Local development server"
)]

#[OA\Tag(
    name: "Users",
    description: "User management operations. Administrator access only."
)]

#[OA\Tag(
    name: "Coaches",
    description: "Authenticated users can view coaches. Only administrators can create, update or delete coaches."
)]

#[OA\Tag(
    name: "Courts",
    description: "Authenticated users can view courts. Only administrators can create, update or delete courts."
)]

#[OA\Tag(
    name: "Training Sessions",
    description: "Authenticated users can view training sessions. Only administrators can create, update or delete sessions."
)]

#[OA\Tag(
    name: "Bookings",
    description: "Administrators manage all bookings. Students can view, create and cancel their own bookings."
)]
#[OA\Tag(
    name: "Weather",
    description: "Current weather information from OpenWeatherMap for outdoor tennis activities"
)]

class OpenApiDocumentation
{
}
