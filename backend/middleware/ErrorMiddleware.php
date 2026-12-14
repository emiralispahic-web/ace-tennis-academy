<?php

require_once __DIR__ . '/../utils/Logger.php';

class ErrorMiddleware {

    public static function handle(Throwable $error) {

        $status = $error->getCode();

        if ($error instanceof PDOException ||
            !in_array(
                $status,
                [400, 401, 403, 404, 500, 503],
                true
            )) {

            $status = 500;
        }

        $message = $error->getMessage();

        if ($status === 500) {

            $type = $error instanceof PDOException
                ? 'Database error'
                : 'Unhandled exception';

            Logger::error(
                $type
                . " type=" . get_class($error)
                . " code=" . $error->getCode()
                . " file=" . basename($error->getFile())
                . ":" . $error->getLine()
            );

            $message = 'Internal server error';
        }

        Flight::jsonHalt([
            'error' => $message,
            'status' => $status
        ], $status);
    }
}