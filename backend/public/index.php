<?php

require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../middleware/RoleMiddleware.php';
require_once __DIR__ . '/../middleware/LoggingMiddleware.php';
require_once __DIR__ . '/../middleware/ErrorMiddleware.php';
require_once __DIR__ . '/../middleware/CorsMiddleware.php';

// Global request logging middleware
Flight::before('start', function () {
    LoggingMiddleware::before();
});

// CORS middleware
Flight::before('start', function () {
    CorsMiddleware::before();
});

// Reusable error response
function handleApiError(Throwable $error) {
    ErrorMiddleware::handle($error);
}

// Global error handling middleware
Flight::map('error', function (Throwable $error) {
    ErrorMiddleware::handle($error);
});

// Not found handler
Flight::map('notFound', function () {

    Flight::json([
        'error' => 'Endpoint not found',
        'status' => 404
    ], 404);
});

// API welcome endpoint
Flight::route('GET /', function () {

    Flight::json([
        'message' => 'Ace Tennis Academy API',
        'status' => 'running'
    ]);
});


// Public routes
require_once __DIR__ . '/../routes/AuthRoutes.php';
require_once __DIR__ . '/../routes/DocumentationRoutes.php';

// Protected routes
Flight::group('', function () {

    // Admin-only routes
    Flight::group('', function () {

        require_once __DIR__ . '/../routes/UserRoutes.php';

    }, [new RoleMiddleware(['admin'])]);

    // Booking routes for admins and students
    Flight::group('', function () {

        require_once __DIR__ . '/../routes/BookingRoutes.php';

    }, [new RoleMiddleware(['admin', 'student'])]);

    // Read access for authenticated users,
    // write access only for admins
    Flight::group('', function () {

        require_once __DIR__ . '/../routes/CoachRoutes.php';
        require_once __DIR__ . '/../routes/CourtRoutes.php';
        require_once __DIR__ . '/../routes/TrainingSessionRoutes.php';

    }, [new RoleMiddleware(
        ['admin'],
        ['POST', 'PUT', 'PATCH', 'DELETE']
    )]);

    // Available to all authenticated users
    require_once __DIR__ . '/../routes/WeatherRoutes.php';
    require_once __DIR__ . '/../routes/ProfileRoutes.php';

}, [new AuthMiddleware()]);

Flight::start();