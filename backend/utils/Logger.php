<?php

class Logger {

    public static function info($message) {
        self::write('info.log', 'INFO', $message);
    }

    public static function error($message) {
        self::write('error.log', 'ERROR', $message);
    }

    private static function write($file, $level, $message) {

        $directory = __DIR__ . '/../logs';

        if (!is_dir($directory)) {
            @mkdir($directory, 0755, true);
        }

        $message = str_replace(
            ["\r", "\n"],
            ' ',
            $message
        );

        $timestamp = date('Y-m-d H:i:s');

        $entry = "[$timestamp] $level $message"
            . PHP_EOL;

        $result = @file_put_contents(
            $directory . '/' . $file,
            $entry,
            FILE_APPEND | LOCK_EX
        );

        if ($result === false) {
            error_log("Unable to write application log");
        }
    }
}