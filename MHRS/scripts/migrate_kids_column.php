<?php
/**
 * Migration Script: Add kids_count column to reservations table
 */
require_once __DIR__ . '/../config/db.php';

try {
    $pdo = getDatabaseConnection();
    $cols = $pdo->query("SHOW COLUMNS FROM `reservations`")->fetchAll(PDO::FETCH_COLUMN);

    if (!in_array('kids_count', $cols, true)) {
        $pdo->exec("ALTER TABLE `reservations` ADD COLUMN `kids_count` INT NOT NULL DEFAULT 0 AFTER `guests_count`");
        echo "Added column 'kids_count' to reservations table.\n";
    } else {
        echo "Column 'kids_count' already exists in reservations table.\n";
    }
} catch (Throwable $e) {
    echo "Migration error: " . $e->getMessage() . "\n";
    exit(1);
}
