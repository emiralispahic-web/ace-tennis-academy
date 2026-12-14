<?php

require_once __DIR__ . '/../services/BookingService.php';

// GET bookings
Flight::route('GET /bookings', function () {

    try {
        $bookingService = new BookingService();
        $user = Flight::get('auth_user');

        if ($user['role'] === 'admin') {
            Flight::json($bookingService->getAll());
        } else {
            Flight::json(
                $bookingService->getAllForStudent($user['id'])
            );
        }

    } catch (Throwable $error) {
        handleApiError($error);
    }
});

// GET booking by ID
Flight::route('GET /bookings/@id:[0-9]+', function ($id) {

    try {
        $bookingService = new BookingService();
        $user = Flight::get('auth_user');

        if ($user['role'] === 'admin') {
            Flight::json($bookingService->getById($id));
        } else {
            Flight::json(
                $bookingService->getForStudent($id, $user['id'])
            );
        }

    } catch (Throwable $error) {
        handleApiError($error);
    }
});

// POST - Create booking
Flight::route('POST /bookings', function () {

    try {
        $bookingService = new BookingService();
        $user = Flight::get('auth_user');
        $data = Flight::request()->data->getData();

        if ($user['role'] === 'admin') {
            $bookingService->create($data);
        } else {
            $bookingService->createForStudent(
                $user['id'],
                $data
            );
        }

        Flight::json([
            'message' => 'Booking created successfully'
        ], 201);

    } catch (Throwable $error) {
        handleApiError($error);
    }
});

// PUT - Update or cancel booking
Flight::route('PUT /bookings/@id:[0-9]+', function ($id) {

    try {
        $bookingService = new BookingService();
        $user = Flight::get('auth_user');
        $data = Flight::request()->data->getData();

        if ($user['role'] === 'admin') {
            $bookingService->update($id, $data);
        } else {
            $bookingService->cancelForStudent(
                $id,
                $user['id'],
                $data
            );
        }

        Flight::json([
            'message' => 'Booking updated successfully'
        ], 200);

    } catch (Throwable $error) {
        handleApiError($error);
    }
});

// DELETE - Admin only
Flight::route('DELETE /bookings/@id:[0-9]+', function ($id) {

    try {
        $bookingService = new BookingService();
        $bookingService->delete($id);

        Flight::json([
            'message' => 'Booking deleted successfully'
        ], 200);

    } catch (Throwable $error) {
        handleApiError($error);
    }

})->addMiddleware(new RoleMiddleware(['admin']));